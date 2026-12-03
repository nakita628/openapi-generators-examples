import { Elysia } from 'elysia'
import { CartCreateJsonModel } from './model'

export const cartCreateJson = new Elysia().post('/cart.create.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CartCreateJsonModel.CartCreateQuery,
  response: { 200: CartCreateJsonModel.CartCreateResponse200 },
  detail: {
    tags: ['cart'],
    description: 'Add store to the account',
    operationId: 'CartCreate',
    security: [{ api_key: [] }],
  },
})
