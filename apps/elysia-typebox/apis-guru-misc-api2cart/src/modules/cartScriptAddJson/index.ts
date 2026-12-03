import { Elysia } from 'elysia'
import { CartScriptAddJsonModel } from './model'

export const cartScriptAddJson = new Elysia().post('/cart.script.add.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CartScriptAddJsonModel.CartScriptAddQuery,
  response: { 200: CartScriptAddJsonModel.CartScriptAddResponse200 },
  detail: {
    tags: ['cart'],
    description: 'Add new script to the storefront',
    operationId: 'CartScriptAdd',
    security: [{ api_key: [], store_key: [] }],
  },
})
