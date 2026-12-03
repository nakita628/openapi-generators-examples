import { Elysia } from 'elysia'
import { ProductVariantAddSchema } from '../../components/schemas'
import { ProductVariantAddJsonModel } from './model'

export const productVariantAddJson = new Elysia()
  .model({ ProductVariantAdd: ProductVariantAddSchema })
  .post('/product.variant.add.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProductVariantAdd',
    response: { 200: ProductVariantAddJsonModel.ProductVariantAddResponse200 },
    detail: {
      tags: ['product'],
      description: 'Add variant to product.',
      operationId: 'ProductVariantAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  })
