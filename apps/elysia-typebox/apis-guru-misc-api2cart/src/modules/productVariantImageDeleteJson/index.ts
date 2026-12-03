import { Elysia } from 'elysia'
import { ProductVariantImageDeleteJsonModel } from './model'

export const productVariantImageDeleteJson = new Elysia().delete(
  '/product.variant.image.delete.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductVariantImageDeleteJsonModel.ProductVariantImageDeleteQuery,
    response: { 200: ProductVariantImageDeleteJsonModel.ProductVariantImageDeleteResponse200 },
    detail: {
      tags: ['product'],
      description: 'Delete  image to product',
      operationId: 'ProductVariantImageDelete',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
