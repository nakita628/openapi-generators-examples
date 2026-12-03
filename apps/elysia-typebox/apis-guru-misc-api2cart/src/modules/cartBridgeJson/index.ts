import { Elysia } from 'elysia'
import { CartBridgeJsonModel } from './model'

export const cartBridgeJson = new Elysia().get('/cart.bridge.json', () => { throw new Error('Not implemented') }, {
  response: { 200: CartBridgeJsonModel.CartBridgeResponse200 },
  detail: {
    tags: ['cart'],
    description: 'Get bridge key and store key',
    operationId: 'CartBridge',
    security: [{ api_key: [] }],
  },
})
