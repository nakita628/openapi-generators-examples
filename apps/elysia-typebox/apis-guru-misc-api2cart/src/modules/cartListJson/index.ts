import { Elysia } from 'elysia'
import { CartListJsonModel } from './model'

export const cartListJson = new Elysia().get('/cart.list.json', () => { throw new Error('Not implemented') }, {
  response: { 200: CartListJsonModel.CartListResponse200 },
  detail: {
    tags: ['cart'],
    description: 'Get list of supported carts',
    operationId: 'CartList',
    security: [{ api_key: [] }],
  },
})
