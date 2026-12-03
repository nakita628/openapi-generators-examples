import { Elysia } from 'elysia'
import { CategoryDeleteJsonModel } from './model'

export const categoryDeleteJson = new Elysia().delete('/category.delete.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CategoryDeleteJsonModel.CategoryDeleteQuery,
  response: { 200: CategoryDeleteJsonModel.CategoryDeleteResponse200 },
  detail: {
    tags: ['category'],
    description: 'Delete category in store',
    operationId: 'CategoryDelete',
    security: [{ api_key: [], store_key: [] }],
  },
})
