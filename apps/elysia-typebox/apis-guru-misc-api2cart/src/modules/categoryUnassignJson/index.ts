import { Elysia } from 'elysia'
import { CategoryUnassignJsonModel } from './model'

export const categoryUnassignJson = new Elysia().post(
  '/category.unassign.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: CategoryUnassignJsonModel.CategoryUnassignQuery,
    response: { 200: CategoryUnassignJsonModel.CategoryUnassignResponse200 },
    detail: {
      tags: ['category'],
      description: 'Unassign category to product',
      operationId: 'CategoryUnassign',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
