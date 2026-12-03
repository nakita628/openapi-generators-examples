import { Elysia } from 'elysia'
import { ProductVariantPriceDeleteJsonModel } from './model'

export const productVariantPriceDeleteJson = new Elysia().delete(
  '/product.variant.price.delete.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductVariantPriceDeleteJsonModel.ProductVariantPriceDeleteQuery,
    response: { 200: ProductVariantPriceDeleteJsonModel.ProductVariantPriceDeleteResponse200 },
    detail: {
      tags: ['product'],
      description: 'Delete some prices of the product variant.',
      operationId: 'ProductVariantPriceDelete',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
