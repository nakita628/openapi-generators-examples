import { Elysia } from 'elysia'
import { ProductImageAddSchema } from '../../components/schemas'
import { ProductImageAddJsonModel } from './model'

export const productImageAddJson = new Elysia()
  .model({ ProductImageAdd: ProductImageAddSchema })
  .post('/product.image.add.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProductImageAdd',
    response: { 200: ProductImageAddJsonModel.ProductImageAddResponse200 },
    detail: {
      tags: ['product'],
      description: 'Add image to product',
      operationId: 'ProductImageAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  })
