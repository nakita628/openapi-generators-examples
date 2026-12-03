import { Elysia } from 'elysia'
import { ProductFindJsonModel } from './model'

export const productFindJson = new Elysia().get('/product.find.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: ProductFindJsonModel.ProductFindQuery,
  response: { 200: ProductFindJsonModel.ProductFindResponse200 },
  detail: {
    tags: ['product'],
    description: 'Search product in store catalog. "Apple" is specified here by default.',
    operationId: 'ProductFind',
    security: [{ api_key: [], store_key: [] }],
  },
})
