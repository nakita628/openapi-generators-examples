import { Elysia } from 'elysia'
import { CategoryFindJsonModel } from './model'

export const categoryFindJson = new Elysia().get('/category.find.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CategoryFindJsonModel.CategoryFindQuery,
  response: { 200: CategoryFindJsonModel.CategoryFindResponse200 },
  detail: {
    tags: ['category'],
    description: 'Search category in store. "Laptop" is specified here by default.',
    operationId: 'CategoryFind',
    security: [{ api_key: [], store_key: [] }],
  },
})
