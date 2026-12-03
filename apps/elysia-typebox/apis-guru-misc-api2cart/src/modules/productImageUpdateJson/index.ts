import { Elysia } from 'elysia'
import { ProductImageUpdateJsonModel } from './model'

export const productImageUpdateJson = new Elysia().put(
  '/product.image.update.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductImageUpdateJsonModel.ProductImageUpdateQuery,
    response: { 200: ProductImageUpdateJsonModel.ProductImageUpdateResponse200 },
    detail: {
      tags: ['product'],
      description: 'Update details of image',
      operationId: 'ProductImageUpdate',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
