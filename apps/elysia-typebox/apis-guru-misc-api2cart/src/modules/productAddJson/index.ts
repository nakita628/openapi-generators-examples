import { Elysia } from 'elysia'
import { ProductAddSchema } from '../../components/schemas'
import { ProductAddJsonModel } from './model'

export const productAddJson = new Elysia()
  .model({ ProductAdd: ProductAddSchema })
  .post('/product.add.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProductAdd',
    response: { 200: ProductAddJsonModel.ProductAddResponse200 },
    detail: {
      tags: ['product'],
      description: 'Add new product to store.',
      operationId: 'ProductAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  })
