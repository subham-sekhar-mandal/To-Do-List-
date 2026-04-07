// 1. Select the elements from HTML
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const addBtn = document.getElementById('add-btn');
const adviceDiv = document.getElementById('advice');

// 2. SOURCE A: Fetch random advice from an API
// This runs as soon as the page loads
fetch('https://api.adviceslip.com/advice')
    .then(response => response.json())
    .then(data => {
        adviceDiv.innerText = "💡 Tip: " + data.slip.advice;
    })
    .catch(err => {
        adviceDiv.innerText = "Keep moving forward!";
    });

// 3. SOURCE B: Fetch starting tasks from another API
fetch('https://jsonplaceholder.typicode.com/todos?_limit=3')
    .then(response => response.json())
    .then(data => {
        data.forEach(task => {
            createTaskElement(task.title);
        });
    });

// 4. FUNCTION: Create a new task item
function createTaskElement(text) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${text}</span>
        <button class="del-btn">Delete</button>
    `;
    
    // Add delete functionality to the button inside the LI
    li.querySelector('.del-btn').onclick = function() {
        li.remove();
    };

    list.appendChild(li);
}

// 5. EVENT: When user clicks "Add"
addBtn.onclick = function() {
    const taskValue = input.value.trim();
    
    if (taskValue !== "") {
        createTaskElement(taskValue);
        input.value = ""; // Clear the box
    } else {
        alert("Please enter a task!");
    }
};