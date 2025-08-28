import "./styles.css";
const todoList = document.querySelector(".todoList");

// initial todos
// DO NOT EDIT THIS ARRAY
// You may add props to objects if needed.
let todos = [
  {
    todoID: 0,
    todoText: "Finish Homework",
    todoComplete: false,
  },
  {
    todoID: 1,
    todoText: "Walk the dog",
    todoComplete: true,
  },
  {
    todoID: 2,
    todoText: "Clean my room",
    todoComplete: false,
  },
];

function renderTodos() {
  if (!todoList) return;
  todoList.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");

    // Create Delete Button
    const deleteSpan = document.createElement("span");
    deleteSpan.innerHTML = '<i class="fa fa-trash"></i>';

    // Delete todo on a click
    deleteSpan.addEventListener("click", (event) => {
      event.stopPropagation(); // Prevent toggling complete
      todos = todos.filter((t) => t.todoID !== todo.todoID);
      renderTodos();

      
    });

    // Adds new task button
    const input = document.querySelector(
      ".inputField input"
    ) as HTMLInputElement;
    const addButton = document.querySelector(".inputField button");

    // adds new task when clicked
    addButton?.addEventListener("click", () => {
      const text = input.value.trim();
      if (text) {
        const newID = todos.length ? todos[todos.length - 1].todoID + 1 : 0;
        todos.push({
          todoID: newID,
          todoText: text,
          todoComplete: false,
        });
        input.value = ""; // Clear the input field
        renderTodos(); // Update the UI
      }
    });

    // adds new task when enter is pressed
    input?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        const text = input.value.trim();
        if (text) {
          const newID = todos.length ? todos[todos.length - 1].todoID + 1 : 0;
          todos.push({
            todoID: newID,
            todoText: text,
            todoComplete: false,
          });
          input.value = "";
          renderTodos();
        }
      }
    });

    // update pending tasks count
    const pendingCount = todos.filter((todo) => !todo.todoComplete).length;
    const footerSpan = document.querySelector(".footer span");
    if (footerSpan) {
      footerSpan.textContent = `You have ${pendingCount} pending tasks.`;
    }

    li.textContent = todo.todoText + " (Complete: " + todo.todoComplete + ")";
    li.className = todo.todoComplete ? "completed" : "";

    // Toggle complete on Click
    li.addEventListener("click", () => {
      todo.todoComplete = !todo.todoComplete;
      renderTodos();
    });

    todoList.appendChild(li);
    li.appendChild(deleteSpan);
  });
}

renderTodos();
