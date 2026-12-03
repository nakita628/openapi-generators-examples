import { Elysia } from 'elysia'
import { CartValidateJsonModel } from './model'

export const cartValidateJson = new Elysia().get('/cart.validate.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CartValidateJsonModel.CartValidateQuery,
  response: { 200: CartValidateJsonModel.CartValidateResponse200 },
  detail: {
    tags: ['cart'],
    description:
      'Check store availability, bridge connection for the downloadable carts, identify DB prefix, validate API accesses for API carts.',
    operationId: 'CartValidate',
    security: [{ api_key: [], store_key: [] }],
  },
})
