
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const BASE = import.meta.env.BASE_URL;

const projects = [
  {
    id: 'west',
    name: 'GoFurtherOutWest',
    subtitle: '미국 서부 라이프스타일 브랜드 디자인',
    category: 'Brand Identity · Art Direction · Digital',
    color: '#332820',
    ink: '#f0a445',
    image: 'west.jpg',
  },
  {
    id: 'retune',
    name: 'Retune',
    subtitle: '개인화 영양 서비스 브랜딩 및 UX/UI',
    category: 'Brand Identity · UX/UI',
    color: '#90ff00',
    ink: '#151515',
    image: 'retune.jpg',
  },
  {
    id: 'ceramics',
    name: '광주왕실도자',
    subtitle: '광주왕실도자 아이덴티티 리디자인',
    category: 'Brand Identity',
    color: '#9bbdc8',
    ink: '#173b4d',
    image: 'ceramics.jpg',
  },
  {
    id: 'alter',
    name: 'ALTER',
    subtitle: '리스닝 실험실 브랜드 디자인',
    category: 'Brand Identity',
    color: '#242424',
    ink: '#fafafa',
    image: 'alter.jpg',
  },
  {
    id: 'contents',
    name: 'Other Contents',
    subtitle: '기타 콘텐츠 및 시각 디자인 작업',
    category: 'Graphic · 3D · Motion',
    color: '#e5e3df',
    ink: '#303030',
    image: 'contents.jpg',
  },
  {
    id: 'collaborations',
    name: 'Collaborative Projects',
    subtitle: '참여 프로젝트',
    category: 'Collaborative Works',
    color: '#c7c7c7',
    ink: '#222222',
    image: 'collaborations.jpg',
  },
];

// 썸네일 이미지
function Cover({ p }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className="cover"
      style={{ background: p.color, color: p.ink }}
    >
      {!failed ? (
        <img
          src={`${BASE}images/${p.image}`}
          alt={p.name}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="placeholder">
          <span>IMAGE / COMING SOON</span>
          <strong>{p.name}</strong>
          <small>{p.category}</small>
        </div>
      )}
    </div>
  );
}

// 프로젝트 카드
function ProjectCard({ project }) {
  return (
    <a className="project" href={`#${project.id}`}>
      <div className="project-heading">
        <h2>{project.name}</h2>
        <p>{project.subtitle}</p>
        <span className="arrow">↗</span>
      </div>

      <Cover p={project} />
    </a>
  );
}

// 공통 헤더
function Header({ route, project }) {
  return (
    <header>
      <div className="masthead">
        {[0, 1, 2].map((i) => (
          <div key={i}>
            <span>Visual Design & Art Direction</span>
            <span>이승민 · 디자인 포트폴리오</span>
          </div>
        ))}
      </div>

      <div className="nav">
        <nav>
          <a
            className={route === 'work' || project ? 'active' : ''}
            href="#work"
          >
            Project
          </a>

          <a
            className={route === 'about' ? 'active' : ''}
            href="#about"
          >
            About
          </a>
        </nav>

        <a className="wordmark" href="#work">
          xxeungmin
        </a>

        <div className="contact">
          <a href="#contact">Get In Touch</a>
        </div>
      </div>
    </header>
  );
}

// 메인 페이지
function Home() {
  return (
    <section className="work-grid">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
        />
      ))}
    </section>
  );
}

// 프로젝트 상세페이지
function ProjectDetail({ project }) {
  const [imageFailed, setImageFailed] = useState(false);

  const otherProjects = projects.filter(
    (p) => p.id !== project.id
  );

  return (
    <article className="project-detail">

      {/* 프로젝트 제목 */}
      <section className="detail-header">
        <div className="detail-top">
          <a href="#work">← All Projects</a>
          <span>2026 / Selected Works</span>
        </div>

        <h1>{project.name}</h1>

        <p className="detail-subtitle">
          {project.subtitle}
        </p>

        <p className="detail-category">
          {project.category}
        </p>
      </section>

      {/* 긴 상세 이미지 */}
      <section className="detail-content">
        {!imageFailed ? (
          <img
            className="detail-image"
            src={`${BASE}projects/${project.id}/01.png`}
            alt={`${project.name} Portfolio`}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="detail-empty">
            <span>PROJECT DETAILS</span>
            <h2>{project.name}</h2>
            <p>상세 이미지 준비 중입니다.</p>
          </div>
        )}
      </section>

      {/* 다른 프로젝트 */}
      <section className="related-projects">
        <div className="related-heading">
          <h2>More Projects</h2>
          <a href="#work">View All ↗</a>
        </div>

        <div className="related-grid">
          {otherProjects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
            />
          ))}
        </div>
      </section>

      <div className="back-to-top">
        <button
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: 'smooth',
            })
          }
        >
          Back to Top ↑
        </button>
      </div>

    </article>
  );
}

// About 페이지
function About() {
  return (
    <section className="info">
      <span>XXEUNGMIN / 2026</span>

      <h1>About</h1>

      <p>Seungmin Lee / 이승민</p>

      <p>
        Brand Identity · Visual Design · Digital Experience
      </p>

      <a href="#work">← Selected Works</a>
    </section>
  );
}

// Contact 페이지
function Contact() {
  return (
    <section className="info">
      <span>XXEUNGMIN / 2026</span>

      <h1>Get In Touch</h1>

      <p>연락처는 추후 업데이트 예정입니다.</p>

      <a href="#work">← Selected Works</a>
    </section>
  );
}

// 공통 푸터
function Footer() {
  return (
    <footer>
      <span>© 2026 Seungmin Lee</span>
      <span>Selected Works / xxeungmin</span>
      <a href="#contact">Contact ↗</a>
    </footer>
  );
}

// 전체 웹사이트
function App() {
  const [route, setRoute] = useState(
    window.location.hash.slice(1) || 'work'
  );

  useEffect(() => {
    const updateRoute = () => {
      setRoute(
        window.location.hash.slice(1) || 'work'
      );
    };

    window.addEventListener('hashchange', updateRoute);

    return () => {
      window.removeEventListener('hashchange', updateRoute);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  const project = projects.find(
    (p) => p.id === route
  );

  return (
    <>
      <Header route={route} project={project} />

      <main>
        {project ? (
          <ProjectDetail
            key={project.id}
            project={project}
          />
        ) : route === 'about' ? (
          <About />
        ) : route === 'contact' ? (
          <Contact />
        ) : (
          <Home />
        )}
      </main>

      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);
