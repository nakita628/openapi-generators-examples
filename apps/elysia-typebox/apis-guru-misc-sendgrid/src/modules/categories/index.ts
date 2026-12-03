import { Elysia } from 'elysia'
import { CategoryStatsSchema } from '../../components/schemas'
import { CategoriesModel } from './model'

export const categories = new Elysia()
  .model({ CategoryStats: CategoryStatsSchema })
  .get('/categories', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CategoriesModel.GET_categoriesQuery,
    headers: CategoriesModel.GET_categoriesHeaders,
    response: {
      200: CategoriesModel.GET_categoriesResponse200,
      400: CategoriesModel.GET_categoriesResponse400,
    },
    detail: {
      tags: ['Categories'],
      summary: 'Retrieve all categories',
      description: '**This endpoint allows you to retrieve a list of all of your categories.**',
      operationId: 'GET_categories',
      security: [{ Authorization: [] }],
    },
  })
  .get('/categories/stats', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CategoriesModel.GETCategoriesStatsQuery,
    headers: CategoriesModel.GETCategoriesStatsHeaders,
    response: { 200: CategoriesModel.GETCategoriesStatsResponse200 },
    detail: {
      tags: ['Categories'],
      summary: 'Retrieve Email Statistics for Categories',
      description:
        '**This endpoint allows you to retrieve all of your email statistics for each of your categories.**\n\nIf you do not define any query parameters, this endpoint will return a sum for each category in groups of 10.',
      operationId: 'GET_categories-stats',
      security: [{ Authorization: [] }],
    },
  })
  .get('/categories/stats/sums', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CategoriesModel.GETCategoriesStatsSumsQuery,
    headers: CategoriesModel.GETCategoriesStatsSumsHeaders,
    response: { 200: 'CategoryStats' },
    detail: {
      tags: ['Categories'],
      summary:
        'Retrieve sums of email stats for each category [Needs: Stats object defined, has category ID?]',
      description:
        '**This endpoint allows you to retrieve the total sum of each email statistic for every category over the given date range.**\n\nIf you do not define any query parameters, this endpoint will return a sum for each category in groups of 10.',
      operationId: 'GET_categories-stats-sums',
      security: [{ Authorization: [] }],
    },
  })
