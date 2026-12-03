import { Elysia } from 'elysia'
import { CategoryImageAddJsonModel } from './model'

export const categoryImageAddJson = new Elysia().post(
  '/category.image.add.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: CategoryImageAddJsonModel.CategoryImageAddQuery,
    response: { 200: CategoryImageAddJsonModel.CategoryImageAddResponse200 },
    detail: {
      tags: ['category'],
      description: 'Add image to category',
      operationId: 'CategoryImageAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
