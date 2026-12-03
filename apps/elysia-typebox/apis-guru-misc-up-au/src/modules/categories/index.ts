import { Elysia } from 'elysia'
import {
  CategoryResourceSchema,
  GetCategoryResponseSchema,
  ListCategoriesResponseSchema,
} from '../../components/schemas'
import { CategoriesModel } from './model'

export const categories = new Elysia()
  .model({
    CategoryResource: CategoryResourceSchema,
    GetCategoryResponse: GetCategoryResponseSchema,
    ListCategoriesResponse: ListCategoriesResponseSchema,
  })
  .get('/categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: CategoriesModel.getCategoriesQuery,
    response: { 200: 'ListCategoriesResponse' },
    detail: {
      tags: ['Categories'],
      summary: 'List categories',
      description:
        'Retrieve a list of all categories and their ancestry. The returned list\nis not paginated.\n',
      operationId: 'getCategories',
    },
  })
  .get('/categories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.getCategoriesByIdParams,
    response: { 200: 'GetCategoryResponse' },
    detail: {
      tags: ['Categories'],
      summary: 'Retrieve category',
      description: 'Retrieve a specific category by providing its unique identifier.\n',
      operationId: 'getCategoriesById',
    },
  })
