import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribeeventcategoriesModel } from './model'

export const actionDescribeeventcategories = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeEventCategories', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeeventcategoriesModel.GET_DescribeEventCategoriesQuery,
    headers: ActionDescribeeventcategoriesModel.GET_DescribeEventCategoriesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Displays a list of categories for all event source types, or, if specified, for a specified source type. ',
      operationId: 'GET_DescribeEventCategories',
    },
  })
  .post('/#Action=DescribeEventCategories', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeeventcategoriesModel.POST_DescribeEventCategoriesQuery,
    headers: ActionDescribeeventcategoriesModel.POST_DescribeEventCategoriesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Displays a list of categories for all event source types, or, if specified, for a specified source type. ',
      operationId: 'POST_DescribeEventCategories',
    },
  })
