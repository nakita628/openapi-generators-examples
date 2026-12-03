import { Elysia } from 'elysia'
import { CategoryCountJsonModel } from './model'

export const categoryCountJson = new Elysia().get('/category.count.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CategoryCountJsonModel.CategoryCountQuery,
  response: { 200: CategoryCountJsonModel.CategoryCountResponse200 },
  detail: {
    tags: ['category'],
    description: 'Count categories in store.',
    operationId: 'CategoryCount',
    security: [{ api_key: [], store_key: [] }],
  },
})
