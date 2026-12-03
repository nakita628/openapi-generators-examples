import { Elysia } from 'elysia'
import { CartMethodsJsonModel } from './model'

export const cartMethodsJson = new Elysia().get('/cart.methods.json', () => { throw new Error('Not implemented') }, {
  response: { 200: CartMethodsJsonModel.CartMethodsResponse200 },
  detail: {
    tags: ['cart'],
    description: 'Get list of cart methods',
    operationId: 'CartMethods',
    security: [{ api_key: [], store_key: [] }],
  },
})
