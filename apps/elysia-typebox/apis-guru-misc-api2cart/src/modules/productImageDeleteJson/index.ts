import { Elysia } from 'elysia'
import { ProductImageDeleteJsonModel } from './model'

export const productImageDeleteJson = new Elysia().delete(
  '/product.image.delete.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductImageDeleteJsonModel.ProductImageDeleteQuery,
    response: { 200: ProductImageDeleteJsonModel.ProductImageDeleteResponse200 },
    detail: {
      tags: ['product'],
      description: 'Delete image',
      operationId: 'ProductImageDelete',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
