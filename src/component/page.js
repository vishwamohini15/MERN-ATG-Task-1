import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';


const ATGWorld = () => {
  const [activeTab, setActiveTab] = useState('All Posts(32)');
  const [location, setLocation] = useState('Noida, India');
  const [showLocationInput, setShowLocationInput] = useState(false);

  const tabs = ['All Posts(32)', 'Article', 'Event', 'Education', 'Job'];
  
   const posts = [
    {
      id: 1,
      type: 'Article',
      title: 'What if famous brands had regular fonts? Meet RegulaBrands!',
      description: "I've worked in UX for the better part of a decade. From now on, I plan to rei...",
      author: 'Sarthak Kamra',
      views: '1.4k views',
      image: '/Rectangle 5.png',
      authorImage: '/author1.jpg'
    },
    {
      id: 2,
      type: 'Education',
      title: 'Tax Benefits for Investment under National Pension Scheme launched by Government',
      description: "I've worked in UX for the better part of a decade. From now on, I plan to rei...",
      author: 'Sarah West',
      views: '1.4k views',
      image: '/Rectangle 5 (1).png',
      authorImage:' /Rectangle 3.6.png'
    },
    {
      id: 3,
      type: 'Meetup',
      title: 'Finance & Investment Elite Social Mixer @Lujiazui',
      author: 'Ronal Jones',
      views: '1.4k views',
      date: 'Fri, 12 Oct, 2018',
      location: 'Ahmedabad, India',
      image: '/Rectangle 5 (2).png',
      authorImage: '/Rectangle 3.8.png'
    },
    {
      id: 4,
      type: 'Job',
      title: 'Software Developer',
      company: 'Innovaccer Analytics Private Ltd.',
      location: 'Noida, India',
      author: 'Joseph Gray',
      views: '1.4k views',
      authorImage: '/Rectangle 3.10.png'
    }
  ];
 

  const recommendedGroups = [
    { name: 'Leisure', image: '/Rectangle 6.png' },
    { name: 'Activism', image: '/Rectangle 6 (1).png' },
    { name: 'MBA', image: '/Rectangle 6 (2).png' },
    { name: 'Philosophy', image: '/Rectangle 6 (3).png' }
  ];

  const getPostIcon = (type) => {
    switch(type) {
      case 'Article': return '✏️';
      case 'Education': return '🎓';
      case 'Meetup': return '📅';
      case 'Job': return '💼';
      default: return '📝';
    }
  };

  return (
    <div className="min-vh-100" style={{backgroundColor: '#f8f9fa'}}>
      {/* Header */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container">
<a className="navbar-brand fw-bold" href="#" style={{color: '#008080'}}>
            ATG.W🌍RLD
          </a>
          
          <div className="d-none d-lg-flex mx-auto" style={{width: '400px'}}>
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <i className="bi bi-search"></i>🔍
              </span>
              <input 
                type="text" 
                className="form-control border-start-0" 
                placeholder="Search for your favorite groups in ATG"
                style={{backgroundColor: '#f8f9fa'}}
              />
            </div>
          </div>

          <div className="d-flex align-items-center">
            <span className="me-3 d-none d-md-inline">Create account. <strong>It's free!</strong></span>
            <div className="dropdown">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&q=80"
                alt="Profile" 
                className="rounded-circle"
                width="40" 
                height="40"
                style={{cursor: 'pointer'}}
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="position-relative" style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '300px'
      }}>
        <div className="container h-100 d-flex align-items-end pb-4">
          <div className="text-white">
            <h1 className="display-4 fw-bold mb-2">Computer Engineering</h1>
            <p className="mb-0">142,765 Computer Engineers follow this</p>
          </div>
        </div>
      </div>

      <div className="container mt-4">
        <div className="row">
          {/* Main Content */}
          <div className="col-lg-8">
            {/* Navigation Tabs */}
            <div className="bg-white rounded shadow-sm mb-4">
              <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
                <ul className="nav nav-pills flex-nowrap overflow-auto">
                  {tabs.map((tab) => (
  <li className="nav-item me-2" key={tab}>
    <button
      className={`nav-link px-3 py-2 ${activeTab === tab ? 'active' : 'text-muted'}`}
      onClick={() => setActiveTab(tab)}
      style={{
        backgroundColor: activeTab === tab ? '#000' : 'transparent',
        color: activeTab === tab ? '#fff' : '#6c757d',
        border: 'none',
        borderRadius: '20px',
        fontSize: '0.9rem',
        whiteSpace: 'nowrap'
      }}
    >
      {tab}
    </button>
  </li>
))}

                </ul>
                
                <div className="d-flex">
                  <button className="btn btn-light me-2">
                    Write a Post
                    <span className="ms-2">▼</span>
                  </button>
                  <button className="btn btn-primary">
                    <span className="me-2">👥</span>
                    Join Group
                  </button>
                </div>
              </div>
            </div>

            {/* Posts */}
            <div className="space-y-4">
              {posts.map((post) => (
                <div key={post.id} className="card border-0 shadow-sm mb-4">
{post.image && post.type !== 'Job' && (
                    <img 
                      src={post.image} 
                      className="card-img-top" 
                      alt={post.title}
                      style={{height: '200px', objectFit: 'cover'}}
                    />
                  )}
                  
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-2">
                      <span className="me-2">{getPostIcon(post.type)}</span>
                      <span className="badge bg-light text-dark me-2">{post.type}</span>
                    </div>
                    
                    <h5 className="card-title fw-bold mb-2">{post.title}</h5>
                    
                    {post.description && (
                      <p className="card-text text-muted mb-3">{post.description}</p>
                    )}
                    
                    {post.company && (
                      <p className="card-text mb-2">
                        <strong>{post.company}</strong>
                      </p>
                    )}
                    
                    {post.date && (
                      <div className="d-flex align-items-center mb-2">
                        <i className="bi bi-calendar me-2">📅</i>
                        <span className="me-3">{post.date}</span>
                        <i className="bi bi-geo-alt me-2">📍</i>
                        <span>{post.location}</span>
                      </div>
                    )}
                    
                    {post.type === 'Meetup' && (
                      <button className="btn btn-outline-danger mb-3">
                        Visit Website
                      </button>
                    )}
                    
                    {post.type === 'Job' && (
                      <button className="btn btn-success mb-3">
                        Apply on Timesjobs
                      </button>
                    )}
                    
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="d-flex align-items-center">
                        <img 
                          src={post.authorImage} 
                          alt={post.author}
                          className="rounded-circle me-2"
                          width="32"
                          height="32"
                        />
                        <span className="fw-medium">{post.author}</span>
                      </div>
                      
                      <div className="d-flex align-items-center">
                        <span className="text-muted me-3">👁️ {post.views}</span>
                        <button className="btn btn-link p-0 text-muted">
                          <i className="bi bi-share">📤</i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="col-lg-4">
            {/* Location Input */}
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-geo-alt me-2">📍</i>
                    <input 
                      type="text" 
                      className="form-control border-0 p-0" 
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Enter your location"
                      style={{fontSize: '0.9rem'}}
/>
                  </div>
                  <button className="btn btn-link p-0">
                    <i className="bi bi-pencil">✏️</i>
                  </button>
                </div>
                <small className="text-muted">
                  <i className="bi bi-info-circle me-1">ℹ️</i>
                  Your location will help us serve better and extend a personalised experience.
                </small>
              </div>
            </div>

            {/* Recommended Groups */}
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h6 className="mb-0 fw-bold">
                    <i className="bi bi-hand-thumbs-up me-2">👍</i>
                    RECOMMENDED GROUPS
                  </h6>
                </div>
                
                <div className="space-y-3">
                  {recommendedGroups.map((group, index) => (
                    <div key={index} className="d-flex align-items-center justify-content-between mb-3">
                      <div className="d-flex align-items-center">
                        <img 
                          src={group.image} 
                          alt={group.name}
                          className="rounded-circle me-3"
                          width="36"
                          height="36"
                        />
                        <span className="fw-medium">{group.name}</span>
                      </div>
                      <button className="btn btn-light btn-sm px-3">
                        Follow
                      </button>
                    </div>
                  ))}
                </div>
                
                <button className="btn btn-link p-0 text-primary text-decoration-none">
                  See More...
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ATGWorld;