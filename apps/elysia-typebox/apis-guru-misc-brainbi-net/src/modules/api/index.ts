import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/analyze/pricing', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.betaScrapeProductCopyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Products'],
      summary: '[BETA] Scrape Product Copy',
      description: 'To update a product, please use the listed attributes listed underneath. ',
      operationId: '[beta]ScrapeProductCopy',
    },
  })
  .get('/api/customers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.customersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Customers'],
      summary: 'Customers',
      description: 'This resource lists all cusomters that are currently saved in your account.',
      operationId: 'customers',
    },
  })
  .post('/api/login', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.loginAndGetBearerTokenQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Login and get bearer token',
      description:
        'Use this endpoint to make the initial call with your email and password (same as on brainbi.net) and get your bearer token in response.',
      operationId: 'loginAndGetBearerToken',
    },
  })
  .post('/api/logout', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.logoutQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Logout',
      description: 'Once you are done, call this endpoint to lock your account!',
      operationId: 'logout',
    },
  })
  .get('/api/orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ordersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Orders',
      description: 'This resource lists all orders that are currently saved in your account.',
      operationId: 'orders',
    },
  })
  .delete('/api/orders/1137', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.orders1Query,
    response: { 200: t.Void() },
    detail: { tags: ['Orders'], summary: 'Orders', description: 'Orders', operationId: 'orders1' },
  })
  .get('/api/products', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.productsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'Products',
      description: 'This resource lists all products that are currently saved in you account.',
      operationId: 'products',
    },
  })
  .delete('/api/products/1137', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.products1Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'Products',
      description: 'Products',
      operationId: 'products1',
    },
  })
  .post('/api/register', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.registerQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Register',
      description:
        'Use this endpoint to make the initial call with your email and password (same as on brainbi.net) and get your bearer token in response.',
      operationId: 'register',
    },
  })
  .post('/api/register_woocommerce', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.registerAndCreateStoreConnectionForWooCommerceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Register and Create Store Connection for WooCommerce',
      description:
        'Use this endpoint to make the initial call with your email and password (same as on brainbi.net) and get your bearer token in response.',
      operationId: 'registerAndCreateStoreConnectionForWooCommerce',
    },
  })
  .get('/api/rule', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.rulesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Pricing Rules'],
      summary: 'Rules',
      description: 'This resource lists all pricing rules that are currently saved in you account.',
      operationId: 'rules',
    },
  })
  .get('/api/rule/ruleData/1', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ruleDataQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Pricing Rules'],
      summary: 'Rule Data',
      description: 'This resource lists all data that wa saved for pricing rules.',
      operationId: 'ruleData',
    },
  })
  .get('/api/rule/ruleData/1/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ruleDataLatestQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Pricing Rules'],
      summary: 'Rule Data Latest',
      description:
        'This resource lists only the latest data point that wa saved for a pricing rule.',
      operationId: 'ruleDataLatest',
    },
  })
  .get('/api/seo/ranking/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.seoLatestRankingsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['SEO'],
      summary: 'SEO Latest Rankings',
      description: 'This resource lists all pricing rules that are currently saved in you account.',
      operationId: 'seoLatestRankings',
    },
  })
