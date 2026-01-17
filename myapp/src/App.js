import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>Selene Yu</h1>
        <p>Computer Science Student | Frontend Learner</p>
      </header>

      <section className="section">
        <h2>About Me</h2>
        <p>
          Hi, I'm Selene Yu, a passionate computer science student who loves
          building simple and user-friendly web applications. I am currently
          learning ReactJS and improving my frontend skills step by step.
        </p>
      </section>

      <section className="section">
        <h2>Skills</h2>
        <ul className="skills">
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>ReactJS (Beginner)</li>
          <li>Git & GitHub</li>
        </ul>
      </section>

      <section className="section">
        <h2>Projects</h2>
        <div className="project">
          <h3>Student Portfolio</h3>
          <p>
            A personal portfolio website built using ReactJS to showcase my
            skills and projects.
          </p>
        </div>

        <div className="project">
          <h3>To-Do App</h3>
          <p>
            A simple React-based to-do list application to manage daily tasks.
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Contact</h2>
        <p>Email: seleneyu@studentmail.com</p>
        <p>GitHub: github.com/seleneyu</p>
      </section>

      <footer className="footer">
        <p>© 2026 Selene Yu | Student Portfolio</p>
      </footer>
    </div>
  );
}

export default App;