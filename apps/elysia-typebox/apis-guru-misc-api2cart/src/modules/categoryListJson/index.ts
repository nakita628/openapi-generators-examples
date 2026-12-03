import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  CategorySchema,
  ImageSchema,
  ModelResponseCategoryListSchema,
  PaginationSchema,
  ResponseCategoryListResultSchema,
} from '../../components/schemas'
import { CategoryListJsonModel } from './model'

export const categoryListJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    Category: CategorySchema,
    Image: ImageSchema,
    ModelResponseCategoryList: ModelResponseCategoryListSchema,
    Pagination: PaginationSchema,
    ResponseCategoryListResult: ResponseCategoryListResultSchema,
  })
  .get('/category.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: CategoryListJsonModel.CategoryListQuery,
    response: { 200: 'ModelResponseCategoryList' },
    detail: {
      tags: ['category'],
      description: 'Get list of categories from store.',
      operationId: 'CategoryList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
