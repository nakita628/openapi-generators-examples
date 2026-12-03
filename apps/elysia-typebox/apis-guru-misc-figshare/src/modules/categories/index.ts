import { Elysia, t } from 'elysia'
import { CategorySchema } from '../../components/schemas'
import { CategoriesModel } from './model'

export const categories = new Elysia()
  .model({ Category: CategorySchema })
  .get('/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: CategoriesModel.categories_listResponse200, 500: t.Void() },
    detail: {
      tags: ['other'],
      summary: 'Public Categories',
      description: 'Returns a list of public categories',
      operationId: 'categories_list',
    },
  })
