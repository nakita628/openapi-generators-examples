import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribecoippoolsModel } from './model'

export const actionDescribecoippools = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeCoipPools', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecoippoolsModel.GET_DescribeCoipPoolsQuery,
    headers: ActionDescribecoippoolsModel.GET_DescribeCoipPoolsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified customer-owned address pools or all of your customer-owned address pools.',
      operationId: 'GET_DescribeCoipPools',
    },
  })
  .post('/#Action=DescribeCoipPools', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecoippoolsModel.POST_DescribeCoipPoolsQuery,
    headers: ActionDescribecoippoolsModel.POST_DescribeCoipPoolsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified customer-owned address pools or all of your customer-owned address pools.',
      operationId: 'POST_DescribeCoipPools',
    },
  })
