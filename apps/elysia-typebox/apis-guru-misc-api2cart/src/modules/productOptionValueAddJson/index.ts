import { Elysia } from 'elysia'
import { ProductOptionValueAddJsonModel } from './model'

export const productOptionValueAddJson = new Elysia().post(
  '/product.option.value.add.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductOptionValueAddJsonModel.ProductOptionValueAddQuery,
    response: { 200: ProductOptionValueAddJsonModel.ProductOptionValueAddResponse200 },
    detail: {
      tags: ['product'],
      description: 'Add product option item from option.',
      operationId: 'ProductOptionValueAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
