import { Elysia } from 'elysia'
import { ProductVariantImageAddSchema } from '../../components/schemas'
import { ProductVariantImageAddJsonModel } from './model'

export const productVariantImageAddJson = new Elysia()
  .model({ ProductVariantImageAdd: ProductVariantImageAddSchema })
  .post('/product.variant.image.add.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProductVariantImageAdd',
    response: { 200: ProductVariantImageAddJsonModel.ProductVariantImageAddResponse200 },
    detail: {
      tags: ['product'],
      description: 'Add image to product',
      operationId: 'ProductVariantImageAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  })
