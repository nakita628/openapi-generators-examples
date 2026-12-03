import { Elysia } from 'elysia'
import { CartDeleteJsonModel } from './model'

export const cartDeleteJson = new Elysia().delete('/cart.delete.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CartDeleteJsonModel.CartDeleteQuery,
  response: { 200: CartDeleteJsonModel.CartDeleteResponse200 },
  detail: {
    tags: ['cart'],
    description: 'Remove store from API2Cart',
    operationId: 'CartDelete',
    security: [{ api_key: [], store_key: [] }],
  },
})
