import { Elysia } from 'elysia'
import { CategoriesJsonModel } from './model'

export const categoriesJson = new Elysia()
  .get('/categories.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: CategoriesJsonModel.listCategoriesQuery,
    response: { 200: CategoriesJsonModel.listCategoriesResponse200 },
    detail: {
      tags: ['Categories'],
      summary: 'Retrieves a list of categories',
      operationId: 'listCategories',
    },
  })
  .post('/categories.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: CategoriesJsonModel.createCategoryBody,
    response: { 200: CategoriesJsonModel.createCategoryResponse200 },
    detail: { tags: ['Categories'], summary: 'Creates a category', operationId: 'createCategory' },
  })
