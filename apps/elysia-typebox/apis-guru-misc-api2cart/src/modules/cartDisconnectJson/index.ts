import { Elysia } from 'elysia'
import { CartDisconnectJsonModel } from './model'

export const cartDisconnectJson = new Elysia().get('/cart.disconnect.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CartDisconnectJsonModel.CartDisconnectQuery,
  response: { 200: CartDisconnectJsonModel.CartDisconnectResponse200 },
  detail: {
    tags: ['cart'],
    description: 'Disconnect with the store and clear store session data.',
    operationId: 'CartDisconnect',
    security: [{ api_key: [], store_key: [] }],
  },
})
