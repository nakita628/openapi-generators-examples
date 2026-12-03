import { Elysia } from 'elysia'
import { ProductOptionAddJsonModel } from './model'

export const productOptionAddJson = new Elysia().post(
  '/product.option.add.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductOptionAddJsonModel.ProductOptionAddQuery,
    response: { 200: ProductOptionAddJsonModel.ProductOptionAddResponse200 },
    detail: {
      tags: ['product'],
      description: 'Add product option from store.',
      operationId: 'ProductOptionAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
