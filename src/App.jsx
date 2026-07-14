import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [taskInput, setTaskInput] = useState('')
  const [descInput, setDescInput] = useState('')

  function handleAddTask() {
    if (taskInput.trim() === '') {
      alert('Please enter a task')
      return
    }

    const newTask = {
      id: Date.now(),
      task: taskInput,
      description: descInput,
      completed: false
    }

    setTasks([...tasks, newTask])
    setTaskInput('')
    setDescInput('')
  }

  function handleDeleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  function handleToggleComplete(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  function handleKeyPress(e) {
    if (e.key === 'Enter') {
      handleAddTask()
    }
  }

  return (
    <div className="app-container">
      <h1> Todo App</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter task"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />

        <input
          type="text"
          placeholder="Enter description"
          value={descInput}
          onChange={(e) => setDescInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />

        <button onClick={handleAddTask}>Add Task</button>
      </div>

      <div className="tasks-container">
        {tasks.length === 0 ? (
          <p className="no-tasks">No tasks yet. Add one above!</p>
        ) : (
          tasks.map(task => (
            <div key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
              <div className="task-content">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleComplete(task.id)}
                />
                <div className="task-text">
                  <h3>{task.task}</h3>
                  {task.description && <p>{task.description}</p>}
                </div>
              </div>
              <button
                className="delete-btn"
                onClick={() => handleDeleteTask(task.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      {tasks.length > 0 && (
        <div className="task-stats">
          <p>Total: {tasks.length} | Completed: {tasks.filter(t => t.completed).length}</p>
        </div>
      )}
    </div>
  )
}

export default App