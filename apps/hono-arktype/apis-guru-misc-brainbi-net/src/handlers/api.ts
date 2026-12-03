import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get('/api/analyze/pricing', sValidator('query', type({ 'url?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/customers', sValidator('query', type({ '?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/login',
    sValidator('query', type({ 'email?': 'string', 'password?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/logout', sValidator('query', type({ 'email?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/orders', sValidator('query', type({ '?': 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/orders/1137', sValidator('query', type({ '?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/products', sValidator('query', type({ '?': 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/products/1137', sValidator('query', type({ '?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/register',
    sValidator(
      'query',
      type({
        'first_name?': 'string',
        'last_name?': 'string',
        'company_name?': 'string',
        'shop_url?': 'string',
        'email?': 'string',
        'store_name?': 'string',
        'store_url?': 'string',
        'password?': 'string',
        'fromuser?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/register_woocommerce',
    sValidator(
      'query',
      type({
        'first_name?': 'string',
        'last_name?': 'string',
        'company_name?': 'string',
        'shop_url?': 'string',
        'email?': 'string',
        'store_name?': 'string',
        'store_url?': 'string',
        'password?': 'string',
        'fromuser?': 'string',
        'api_url?': 'string',
        'consumer_key?': 'string',
        'consumer_secret?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rule', sValidator('query', type({ '?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/rule/ruleData/1', sValidator('query', type({ '?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/rule/ruleData/1/latest', sValidator('query', type({ '?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/seo/ranking/latest', sValidator('query', type({ '?': 'string' })), (c) => { throw new Error('Not implemented') })
