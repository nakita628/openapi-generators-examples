import { Elysia } from 'elysia'
import { ProductUpdateJsonModel } from './model'

export const productUpdateJson = new Elysia().put('/product.update.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: ProductUpdateJsonModel.ProductUpdateQuery,
  response: { 200: ProductUpdateJsonModel.ProductUpdateResponse200 },
  detail: {
    tags: ['product'],
    description: 'Update price and quantity for a specific product',
    operationId: 'ProductUpdate',
    security: [{ api_key: [], store_key: [] }],
  },
})
