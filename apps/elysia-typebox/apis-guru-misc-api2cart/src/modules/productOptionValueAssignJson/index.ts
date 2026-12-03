import { Elysia } from 'elysia'
import { ProductOptionValueAssignJsonModel } from './model'

export const productOptionValueAssignJson = new Elysia().post(
  '/product.option.value.assign.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductOptionValueAssignJsonModel.ProductOptionValueAssignQuery,
    response: { 200: ProductOptionValueAssignJsonModel.ProductOptionValueAssignResponse200 },
    detail: {
      tags: ['product'],
      description: 'Assign product option item from product.',
      operationId: 'ProductOptionValueAssign',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
