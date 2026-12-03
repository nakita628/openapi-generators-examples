import { Elysia } from 'elysia'
import { CategoryUpdateJsonModel } from './model'

export const categoryUpdateJson = new Elysia().put('/category.update.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CategoryUpdateJsonModel.CategoryUpdateQuery,
  response: { 200: CategoryUpdateJsonModel.CategoryUpdateResponse200 },
  detail: {
    tags: ['category'],
    description: 'Update category in store',
    operationId: 'CategoryUpdate',
    security: [{ api_key: [], store_key: [] }],
  },
})
