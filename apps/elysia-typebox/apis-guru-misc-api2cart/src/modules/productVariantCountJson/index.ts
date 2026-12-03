import { Elysia } from 'elysia'
import { ProductVariantCountJsonModel } from './model'

export const productVariantCountJson = new Elysia().get(
  '/product.variant.count.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductVariantCountJsonModel.ProductVariantCountQuery,
    response: { 200: ProductVariantCountJsonModel.ProductVariantCountResponse200 },
    detail: {
      tags: ['product'],
      description: 'Get count variants.',
      operationId: 'ProductVariantCount',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
