import { Elysia } from 'elysia'
import { CartMetaDataUnsetJsonModel } from './model'

export const cartMetaDataUnsetJson = new Elysia().delete(
  '/cart.meta_data.unset.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: CartMetaDataUnsetJsonModel.CartMetaDataUnsetQuery,
    response: { 200: CartMetaDataUnsetJsonModel.CartMetaDataUnsetResponse200 },
    detail: {
      tags: ['cart'],
      description: 'Unset meta data for a specific entity',
      operationId: 'CartMetaDataUnset',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
