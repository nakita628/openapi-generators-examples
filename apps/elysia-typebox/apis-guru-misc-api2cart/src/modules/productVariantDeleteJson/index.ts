import { Elysia } from 'elysia'
import { ProductVariantDeleteJsonModel } from './model'

export const productVariantDeleteJson = new Elysia().delete(
  '/product.variant.delete.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductVariantDeleteJsonModel.ProductVariantDeleteQuery,
    response: { 200: ProductVariantDeleteJsonModel.ProductVariantDeleteResponse200 },
    detail: {
      tags: ['product'],
      description: 'Delete variant.',
      operationId: 'ProductVariantDelete',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
