import { Elysia } from 'elysia'
import { CategoryImageDeleteJsonModel } from './model'

export const categoryImageDeleteJson = new Elysia().delete(
  '/category.image.delete.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: CategoryImageDeleteJsonModel.CategoryImageDeleteQuery,
    response: { 200: CategoryImageDeleteJsonModel.CategoryImageDeleteResponse200 },
    detail: {
      tags: ['category'],
      description: 'Delete image',
      operationId: 'CategoryImageDelete',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
