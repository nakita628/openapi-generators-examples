import { Elysia } from 'elysia'
import { ProductVariantPriceAddSchema } from '../../components/schemas'
import { ProductVariantPriceAddJsonModel } from './model'

export const productVariantPriceAddJson = new Elysia()
  .model({ ProductVariantPriceAdd: ProductVariantPriceAddSchema })
  .post('/product.variant.price.add.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProductVariantPriceAdd',
    response: { 200: ProductVariantPriceAddJsonModel.ProductVariantPriceAddResponse200 },
    detail: {
      tags: ['product'],
      description: 'Add some prices to the product variant.',
      operationId: 'ProductVariantPriceAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  })
