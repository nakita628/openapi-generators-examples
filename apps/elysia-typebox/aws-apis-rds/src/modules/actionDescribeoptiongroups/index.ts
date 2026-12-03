import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribeoptiongroupsModel } from './model'

export const actionDescribeoptiongroups = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeOptionGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeoptiongroupsModel.GET_DescribeOptionGroupsQuery,
    headers: ActionDescribeoptiongroupsModel.GET_DescribeOptionGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the available option groups.',
      operationId: 'GET_DescribeOptionGroups',
    },
  })
  .post('/#Action=DescribeOptionGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeoptiongroupsModel.POST_DescribeOptionGroupsQuery,
    headers: ActionDescribeoptiongroupsModel.POST_DescribeOptionGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the available option groups.',
      operationId: 'POST_DescribeOptionGroups',
    },
  })
