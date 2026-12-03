import { Elysia } from 'elysia'
import { ProductVariantUpdateJsonModel } from './model'

export const productVariantUpdateJson = new Elysia().put(
  '/product.variant.update.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductVariantUpdateJsonModel.ProductVariantUpdateQuery,
    response: { 200: ProductVariantUpdateJsonModel.ProductVariantUpdateResponse200 },
    detail: {
      tags: ['product'],
      description: 'Update variant.',
      operationId: 'ProductVariantUpdate',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
