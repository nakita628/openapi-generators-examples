import { Elysia } from 'elysia'
import { ProductOptionValueUpdateJsonModel } from './model'

export const productOptionValueUpdateJson = new Elysia().put(
  '/product.option.value.update.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductOptionValueUpdateJsonModel.ProductOptionValueUpdateQuery,
    response: { 200: ProductOptionValueUpdateJsonModel.ProductOptionValueUpdateResponse200 },
    detail: {
      tags: ['product'],
      description: 'Update product option item from option.',
      operationId: 'ProductOptionValueUpdate',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
