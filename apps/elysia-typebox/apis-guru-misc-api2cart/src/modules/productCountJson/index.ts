import { Elysia } from 'elysia'
import { ProductCountJsonModel } from './model'

export const productCountJson = new Elysia().get('/product.count.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: ProductCountJsonModel.ProductCountQuery,
  response: { 200: ProductCountJsonModel.ProductCountResponse200 },
  detail: {
    tags: ['product'],
    description: 'Count products in store.',
    operationId: 'ProductCount',
    security: [{ api_key: [], store_key: [] }],
  },
})
