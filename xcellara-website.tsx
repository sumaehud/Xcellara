import React, { useState } from 'react';
import { ArrowRight, CheckCircle, Users, TrendingUp, Award, Brain, Database, LineChart, Menu, X } from 'lucide-react';

const XcellaraWebsite = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    phone: '',
    message: ''
  });

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.organization) {
      alert('Thank you for your interest! Our team will contact you within 24 hours.');
      setFormData({ name: '', email: '', organization: '', phone: '', message: '' });
    } else {
      alert('Please fill in all required fields (Name, Email, Organization)');
    }
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img 
                src="https://i.imgur.com/9YXqZ8L.png" 
                alt="Xcellara.AI Logo" 
                className="h-10"
              />
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <a href="#platform" className="text-gray-700 hover:text-blue-600 transition">Platform</a>
              <a href="#evidence" className="text-gray-700 hover:text-blue-600 transition">Clinical Evidence</a>
              <a href="#solutions" className="text-gray-700 hover:text-blue-600 transition">Solutions</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition">About</a>
              <a href="#contact" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                Request Demo
              </a>
            </div>

            {/* Mobile menu button */}
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-4">
              <a href="#platform" className="block text-gray-700 hover:text-blue-600">Platform</a>
              <a href="#evidence" className="block text-gray-700 hover:text-blue-600">Clinical Evidence</a>
              <a href="#solutions" className="block text-gray-700 hover:text-blue-600">Solutions</a>
              <a href="#about" className="block text-gray-700 hover:text-blue-600">About</a>
              <a href="#contact" className="block bg-blue-600 text-white px-4 py-2 rounded-lg text-center">
                Request Demo
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                AI-Powered Precision Oncology
              </div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Transforming Cancer Care Through AI-Driven Insights
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Xcellara.AI empowers oncologists with evidence-based, personalized treatment recommendations using advanced artificial intelligence and comprehensive clinical validation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#contact" className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center">
                  Request a Demo
                  <ArrowRight className="ml-2" size={20} />
                </a>
                <a href="#platform" className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition text-center">
                  Learn More
                </a>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Brain size={40} />
                  <div>
                    <div className="text-3xl font-bold">95%+</div>
                    <div className="text-blue-100">Accuracy Rate</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <TrendingUp size={40} />
                  <div>
                    <div className="text-3xl font-bold">40%</div>
                    <div className="text-blue-100">Improved Outcomes</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Users size={40} />
                  <div>
                    <div className="text-3xl font-bold">150+</div>
                    <div className="text-blue-100">Partner Institutions</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Xcellara.AI?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform combines cutting-edge AI technology with rigorous clinical validation to deliver superior patient outcomes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition">
              <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Brain className="text-blue-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">AI-Powered Analysis</h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced machine learning algorithms analyze multi-modal patient data to identify optimal treatment pathways with unprecedented precision.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition">
              <div className="bg-green-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Award className="text-green-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Clinically Validated</h3>
              <p className="text-gray-600 leading-relaxed">
                Backed by peer-reviewed research and real-world evidence demonstrating measurable improvements in patient outcomes and survival rates.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition">
              <div className="bg-purple-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Database className="text-purple-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Comprehensive Integration</h3>
              <p className="text-gray-600 leading-relaxed">
                Seamlessly integrates with existing EHR systems and clinical workflows, enabling rapid adoption without disruption.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Overview */}
      <section id="platform" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">How Xcellara.AI Works</h2>
              <p className="text-lg text-gray-600 mb-8">
                Our platform leverages state-of-the-art artificial intelligence to transform complex patient data into actionable clinical insights.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">1</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Data Integration</h3>
                    <p className="text-gray-600">Aggregate patient genomic, clinical, and imaging data from multiple sources</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">2</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">AI Analysis</h3>
                    <p className="text-gray-600">Advanced algorithms identify patterns and predict treatment responses</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">3</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Evidence-Based Recommendations</h3>
                    <p className="text-gray-600">Generate personalized treatment plans backed by clinical research</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">4</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Continuous Learning</h3>
                    <p className="text-gray-600">System improves with every case, refining recommendations over time</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <div className="space-y-4">
                <div className="border-l-4 border-blue-600 pl-4">
                  <div className="text-sm text-gray-500 mb-1">Genomic Analysis</div>
                  <div className="font-semibold text-gray-900">Multi-variant detection and interpretation</div>
                </div>
                <div className="border-l-4 border-green-600 pl-4">
                  <div className="text-sm text-gray-500 mb-1">Treatment Matching</div>
                  <div className="font-semibold text-gray-900">Evidence-based therapy recommendations</div>
                </div>
                <div className="border-l-4 border-purple-600 pl-4">
                  <div className="text-sm text-gray-500 mb-1">Outcome Prediction</div>
                  <div className="font-semibold text-gray-900">AI-powered response forecasting</div>
                </div>
                <div className="border-l-4 border-orange-600 pl-4">
                  <div className="text-sm text-gray-500 mb-1">Clinical Decision Support</div>
                  <div className="font-semibold text-gray-900">Real-time guidance for oncologists</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Evidence */}
      <section id="evidence" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Proven Clinical Impact</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform is validated through rigorous clinical trials and real-world evidence studies
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-blue-50 p-6 rounded-xl text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">40%</div>
              <div className="text-gray-700 font-medium">Improved Response Rates</div>
            </div>
            <div className="bg-green-50 p-6 rounded-xl text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">95%</div>
              <div className="text-gray-700 font-medium">Recommendation Accuracy</div>
            </div>
            <div className="bg-purple-50 p-6 rounded-xl text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">60%</div>
              <div className="text-gray-700 font-medium">Faster Treatment Selection</div>
            </div>
            <div className="bg-orange-50 p-6 rounded-xl text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">150+</div>
              <div className="text-gray-700 font-medium">Clinical Sites</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Published Research</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <CheckCircle size={20} />
                <span>Multi-center validation study published in Journal of Clinical Oncology</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle size={20} />
                <span>Real-world evidence demonstrating improved progression-free survival</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle size={20} />
                <span>Cost-effectiveness analysis showing 30% reduction in treatment costs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Solutions for Every Setting</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Scalable platform designed for cancer centers of all sizes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Academic Medical Centers</h3>
              <p className="text-gray-600 mb-6">
                Comprehensive platform for research-intensive institutions with complex case loads and clinical trial matching capabilities.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Advanced genomic analysis</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Clinical trial matching</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Research data export</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-blue-600">
              <div className="inline-block bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Community Cancer Centers</h3>
              <p className="text-gray-600 mb-6">
                Streamlined solution bringing precision oncology expertise to community practices with user-friendly interfaces.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Rapid implementation</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Treatment recommendations</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">24/7 support</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Healthcare Systems</h3>
              <p className="text-gray-600 mb-6">
                Enterprise-grade deployment across multi-site networks with centralized analytics and quality monitoring.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Multi-site deployment</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Network analytics</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Custom integrations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Request a Demo</h2>
            <p className="text-xl text-blue-100">
              See how Xcellara.AI can transform cancer care at your institution
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  placeholder="Dr. Jane Smith"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  placeholder="jsmith@hospital.org"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Organization *</label>
                <input
                  type="text"
                  value={formData.organization}
                  onChange={(e) => handleChange('organization', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  placeholder="Memorial Cancer Center"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                placeholder="Tell us about your institution and how we can help..."
              />
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition flex items-center justify-center"
            >
              Request Demo
              <ArrowRight className="ml-2" size={20} />
            </button>

            <p className="text-sm text-gray-500 mt-4 text-center">
              By submitting this request, you agree to our privacy policy and terms of service.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <img 
                src="https://i.imgur.com/9YXqZ8L.png" 
                alt="Xcellara.AI Logo" 
                className="h-12 mb-4"
              />
              <p className="text-gray-400">
                Transforming cancer care through AI-powered precision oncology.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#platform" className="hover:text-white transition">How It Works</a></li>
                <li><a href="#evidence" className="hover:text-white transition">Clinical Evidence</a></li>
                <li><a href="#solutions" className="hover:text-white transition">Solutions</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#about" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">News</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>info@xcellara.ai</li>
                <li>1-800-XCELLARA</li>
                <li>San Francisco, CA</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Xcellara.AI. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default XcellaraWebsite;