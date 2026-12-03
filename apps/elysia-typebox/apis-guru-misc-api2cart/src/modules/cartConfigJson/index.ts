import { Elysia } from 'elysia'
import { CartConfigJsonModel } from './model'

export const cartConfigJson = new Elysia().get('/cart.config.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CartConfigJsonModel.CartConfigQuery,
  response: { 200: CartConfigJsonModel.CartConfigResponse200 },
  detail: {
    tags: ['cart'],
    description: 'Get list of cart configs',
    operationId: 'CartConfig',
    security: [{ api_key: [], store_key: [] }],
  },
})
