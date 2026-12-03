import { Elysia } from 'elysia'
import { CategoryAddJsonModel } from './model'

export const categoryAddJson = new Elysia().post('/category.add.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CategoryAddJsonModel.CategoryAddQuery,
  response: { 200: CategoryAddJsonModel.CategoryAddResponse200 },
  detail: {
    tags: ['category'],
    description: 'Add new category in store',
    operationId: 'CategoryAdd',
    security: [{ api_key: [], store_key: [] }],
  },
})
