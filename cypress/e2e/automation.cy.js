/// <reference types="Cypress" />

describe('Automation Exercise E-commerce Suite', () => {
  let uniqueEmail;
  const password = 'TestPassword123';
  const name = 'QA Student';

  
  beforeEach(() => {
    cy.visit('https://automationexercise.com');
    
    cy.get('body').then(($body) => {
      if ($body.find('.modal-content').length > 0) {
        cy.get('.modal-content').invoke('remove');
      }
    });
    
    uniqueEmail = `student${Date.now()}@test.com`;
  });

  
  it('Test Case 1: Verify Homepage Loads', () => {
    cy.url().should('include', 'automationexercise.com');
    cy.get('.logo img').should('be-visible');
    cy.get('.nav.navbar-nav').should('be.visible');
    cy.contains('Signup / Login').should('be.visible');
  });

 
  it('Test Case 2: Register a New User', () => {
    cy.contains('Signup / Login').click();
    cy.get('[data-qa="signup-name"]').type(name);
    cy.get('[data-qa="signup-email"]').type(uniqueEmail);
    cy.get('[data-qa="signup-button"]').click();

   
    cy.get('#id_gender1').check(); 
    cy.get('[data-qa="password"]').type(password);
    
    
    cy.get('[data-qa="days"]').select('15');
    cy.get('[data-qa="months"]').select('January');
    cy.get('[data-qa="years"]').select('2000');

 
    cy.get('[data-qa="first_name"]').type('First');
    cy.get('[data-qa="last_name"]').type('Last');
    cy.get('[data-qa="address"]').type('123 QA Lane');
    cy.get('[data-qa="country"]').select('United States');
    cy.get('[data-qa="state"]').type('California');
    cy.get('[data-qa="city"]').type('Los Angeles');
    cy.get('[data-qa="zipcode"]').type('90001');
    cy.get('[data-qa="mobile_number"]').type('1234567890');
    
    cy.get('[data-qa="create-account"]').click();

    
    cy.get('[data-qa="account-created"]').should('be.visible').and('contain', 'Account Created!');
    cy.get('[data-qa="continue-button"]').click();
    cy.contains(`Logged in as ${name}`).should('be.visible');

    
    cy.get('.shop-menu').contains('Delete Account').click();
    cy.get('[data-qa="account-deleted"]').should('be.visible');
    cy.get('[data-qa="continue-button"]').click();
  });

  
  it('Test Case 3: Login With Valid Credentials', () => {
  
    cy.contains('Signup / Login').click();
    cy.get('[data-qa="signup-name"]').type(name);
    cy.get('[data-qa="signup-email"]').type(uniqueEmail);
    cy.get('[data-qa="signup-button"]').click();
    cy.get('[data-qa="password"]').type(password);
    cy.get('[data-qa="first_name"]').type('First');
    cy.get('[data-qa="last_name"]').type('Last');
    cy.get('[data-qa="address"]').type('123 QA Lane');
    cy.get('[data-qa="country"]').select('United States');
    cy.get('[data-qa="state"]').type('California');
    cy.get('[data-qa="city"]').type('Los Angeles');
    cy.get('[data-qa="zipcode"]').type('90001');
    cy.get('[data-qa="mobile_number"]').type('1234567890');
    cy.get('[data-qa="create-account"]').click();
    cy.get('[data-qa="continue-button"]').click();
    cy.contains('Logout').click();

   
    cy.login(uniqueEmail, password);
    cy.contains(`Logged in as ${name}`).should('be.visible');
    
    cy.contains('Logout').click();
    cy.url().should('include', '/login');
  });

  it('Test Case 4: Login With Invalid Credentials', () => {
    cy.login('fakeuser9999@invalid.com', 'wrongpassword');
    cy.get('form[action="/login"] p').should('be.visible')
      .and('contain', 'Your email or password is incorrect!');
  });

  
  it('Test Case 5: Search for a Product', () => {
    cy.contains('Products').click();
    cy.url().should('include', '/products');
    cy.get('#search_product').type('dress');
    cy.get('#submit_search').click();
    cy.get('.title.text-center').should('contain', 'Searched Products');
    
  
    cy.get('.features_items').should('contain', 'Dress');
  });

 
  it('Test Case 6: View Product Details', () => {
    cy.contains('Products').click();
    cy.get('.choose a').first().click(); 
    cy.url().should('include', '/product_details/');
    
   
    cy.get('.product-information h2').should('be.visible'); 
    cy.get('.product-information p').eq(0).should('contain', 'Category:');
    cy.get('.product-information span span').should('be.visible'); 
    cy.get('.product-information p').eq(1).should('contain', 'Availability:');
    cy.get('.product-information p').eq(2).should('contain', 'Condition:');
    cy.get('.product-information p').eq(3).should('contain', 'Brand:');
  });

 
  it('Test Case 7: Add Product to Cart', () => {
    cy.contains('Products').click();
    cy.get('.add-to-cart').first().click();
    cy.get('.modal-confirm').contains('View Cart').click();
    
    cy.url().should('include', '/view_cart');
    cy.get('#cart_info_table tbody tr').should('have.length', 1);
    cy.get('.cart_price').should('be.visible');
    cy.get('.cart_quantity').should('be.visible');
  });

  it('Test Case 8: Remove Product From Cart', () => {
    cy.contains('Products').click();
    cy.get('.add-to-cart').first().click();
    cy.get('.modal-confirm').contains('View Cart').click();
    
    
    cy.get('.cart_quantity_delete').click();
    cy.get('#empty_cart').should('be.visible');
  });


  it('Test Case 9: Submit Contact Us Form', () => {
    cy.contains('Contact us').click();
    cy.get('[data-qa="name"]').type('John Doe');
    cy.get('[data-qa="email"]').type('johndoe@test.com');
    cy.get('[data-qa="subject"]').type('Support Query');
    cy.get('[data-qa="message"]').type('Automated testing message details.');
    
   
    cy.on('window:confirm', (text) => {
      expect(text).to.contains('Press OK to proceed');
      return true; 
    });

    cy.get('[data-qa="submit-button"]').click();
    cy.get('.status.alert.alert-success').should('contain', 'Success! Your details have been submitted successfully.');
  });
});
