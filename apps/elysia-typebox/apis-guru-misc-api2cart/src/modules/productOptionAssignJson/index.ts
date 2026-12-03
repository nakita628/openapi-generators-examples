import { Elysia } from 'elysia'
import { ProductOptionAssignJsonModel } from './model'

export const productOptionAssignJson = new Elysia().post(
  '/product.option.assign.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductOptionAssignJsonModel.ProductOptionAssignQuery,
    response: { 200: ProductOptionAssignJsonModel.ProductOptionAssignResponse200 },
    detail: {
      tags: ['product'],
      description: 'Assign option from product.',
      operationId: 'ProductOptionAssign',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
