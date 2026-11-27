const initialTasks = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const storageKey = "to-do-tasks";
const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = formElement.querySelector(".to-do__input");
const template = document.querySelector("#to-do__item-template");
const itemPrototype = template.content.querySelector(".to-do__item");

function loadTasks() {
  const savedTasks = localStorage.getItem(storageKey);
  const texts = savedTasks === null ? initialTasks : JSON.parse(savedTasks);
  return texts.map((text) => ({ text }));
}

function saveTasks() {
  const texts = tasks.map((task) => task.text);
  localStorage.setItem(storageKey, JSON.stringify(texts));
}

function addTask(text) {
  const task = { text };
  tasks.unshift(task);
  listElement.prepend(createItem(task));
  saveTasks();
}

function createItem(task) {
  const item = itemPrototype.cloneNode(true);
  const textElement = item.querySelector(".to-do__item-text");
  const editButton = item.querySelector(".to-do__item-button_type_edit");
  const duplicateButton = item.querySelector(".to-do__item-button_type_duplicate");
  const deleteButton = item.querySelector(".to-do__item-button_type_delete");

  textElement.textContent = task.text;

  editButton.addEventListener("click", () => {
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    task.text = textElement.textContent.trim() || task.text;
    textElement.textContent = task.text;
    textElement.setAttribute("contenteditable", "false");
    saveTasks();
  });

  duplicateButton.addEventListener("click", () => {
    addTask(task.text);
  });

  deleteButton.addEventListener("click", () => {
    tasks.splice(tasks.indexOf(task), 1);
    item.remove();
    saveTasks();
  });

  return item;
}

function handleFormSubmit(event) {
  event.preventDefault();
  const text = inputElement.value.trim();

  if (text) {
    addTask(text);
    formElement.reset();
  }
}

const tasks = loadTasks();
tasks.forEach((task) => listElement.append(createItem(task)));
saveTasks();
formElement.addEventListener("submit", handleFormSubmit);
