import { Elysia } from 'elysia'
import { CartConfigUpdateSchema } from '../../components/schemas'
import { CartConfigUpdateJsonModel } from './model'

export const cartConfigUpdateJson = new Elysia()
  .model({ CartConfigUpdate: CartConfigUpdateSchema })
  .put('/cart.config.update.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CartConfigUpdate',
    response: { 200: CartConfigUpdateJsonModel.CartConfigUpdateResponse200 },
    detail: {
      tags: ['cart'],
      description: 'Use this API method to update custom data in client database.',
      operationId: 'CartConfigUpdate',
      security: [{ api_key: [], store_key: [] }],
    },
  })
