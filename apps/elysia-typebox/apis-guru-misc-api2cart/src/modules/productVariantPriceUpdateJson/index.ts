import { Elysia } from 'elysia'
import { ProductVariantPriceUpdateSchema } from '../../components/schemas'
import { ProductVariantPriceUpdateJsonModel } from './model'

export const productVariantPriceUpdateJson = new Elysia()
  .model({ ProductVariantPriceUpdate: ProductVariantPriceUpdateSchema })
  .put('/product.variant.price.update.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProductVariantPriceUpdate',
    response: { 200: ProductVariantPriceUpdateJsonModel.ProductVariantPriceUpdateResponse200 },
    detail: {
      tags: ['product'],
      description: 'Update some prices of the product variant.',
      operationId: 'ProductVariantPriceUpdate',
      security: [{ api_key: [], store_key: [] }],
    },
  })
