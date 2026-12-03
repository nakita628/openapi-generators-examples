import { Elysia } from 'elysia'
import { ProductStoreAssignJsonModel } from './model'

export const productStoreAssignJson = new Elysia().post(
  '/product.store.assign.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductStoreAssignJsonModel.ProductStoreAssignQuery,
    response: { 200: ProductStoreAssignJsonModel.ProductStoreAssignResponse200 },
    detail: {
      tags: ['product'],
      description: 'Assign product to store',
      operationId: 'ProductStoreAssign',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
