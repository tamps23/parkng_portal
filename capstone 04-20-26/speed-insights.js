/**
 * Vercel Speed Insights initialization
 * This script manually injects the Speed Insights tracking script
 * as recommended for HTML-based projects
 */

(function() {
  'use strict';
  
  // Initialize the Speed Insights queue
  if (!window.si) {
    window.si = function() {
      window.siq = window.siq || [];
      window.siq.push(arguments);
    };
  }

  // Inject the Speed Insights script
  var script = document.createElement('script');
  script.defer = true;
  
  // Use the production script URL
  // In development, this won't track data (as per Speed Insights design)
  script.src = 'https://va.vercel-scripts.com/v1/speed-insights/script.js';
  
  // Add error handling
  script.onerror = function() {
    console.warn('Vercel Speed Insights script failed to load');
  };
  
  // Inject into document head
  var firstScript = document.getElementsByTagName('script')[0];
  if (firstScript && firstScript.parentNode) {
    firstScript.parentNode.insertBefore(script, firstScript);
  } else {
    document.head.appendChild(script);
  }
})();
