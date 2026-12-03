import { Elysia } from 'elysia'
import { CategoryAssignJsonModel } from './model'

export const categoryAssignJson = new Elysia().post('/category.assign.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CategoryAssignJsonModel.CategoryAssignQuery,
  response: { 200: CategoryAssignJsonModel.CategoryAssignResponse200 },
  detail: {
    tags: ['category'],
    description: 'Assign category to product',
    operationId: 'CategoryAssign',
    security: [{ api_key: [], store_key: [] }],
  },
})
