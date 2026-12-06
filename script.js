const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");
const taskCount = document.getElementById("taskCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function updateCount() {
    taskCount.textContent = tasks.length + " tugas";
}
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }
        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;
        const actions = document.createElement("div");
        actions.className = "task-actions";
        const completeButton = document.createElement("button");
        completeButton.className = "complete-btn";
        completeButton.textContent = task.completed
            ? "Batal"
            : "Selesai";
        completeButton.type = "button";
        completeButton.addEventListener("click", function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        });
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Hapus";
        deleteButton.type = "button";
        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);

            saveTasks();
            displayTasks();
        });
        actions.appendChild(completeButton);
        actions.appendChild(deleteButton);
        li.appendChild(span);
        li.appendChild(actions);

        taskList.appendChild(li);
    });
    updateCount();
}

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        message.textContent = "Tugas tidak boleh kosong!";
        return;
    }
    tasks.push({
        text: taskText,
        completed: false
    });
    saveTasks();
    displayTasks();
    taskInput.value = "";
    message.textContent = "";
}
addButton.addEventListener("click", addTask);
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});
displayTasks();