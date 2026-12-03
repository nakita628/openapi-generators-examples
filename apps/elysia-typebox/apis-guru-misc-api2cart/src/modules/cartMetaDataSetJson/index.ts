import { Elysia } from 'elysia'
import { CartMetaDataSetJsonModel } from './model'

export const cartMetaDataSetJson = new Elysia().post(
  '/cart.meta_data.set.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: CartMetaDataSetJsonModel.CartMetaDataSetQuery,
    response: { 200: CartMetaDataSetJsonModel.CartMetaDataSetResponse200 },
    detail: {
      tags: ['cart'],
      description: 'Set meta data for a specific entity',
      operationId: 'CartMetaDataSet',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
