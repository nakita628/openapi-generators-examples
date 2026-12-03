import { Elysia, t } from 'elysia'
import {
  FilterSchema,
  FilterNameSchema,
  FilterValueSchema,
  FilterValueListSchema,
} from '../../components/schemas'
import { ActionDescribeusersModel } from './model'

export const actionDescribeusers = new Elysia()
  .model({
    Filter: FilterSchema,
    FilterName: FilterNameSchema,
    FilterValue: FilterValueSchema,
    FilterValueList: FilterValueListSchema,
  })
  .get('/#Action=DescribeUsers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeusersModel.GET_DescribeUsersQuery,
    headers: ActionDescribeusersModel.GET_DescribeUsersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: { tags: [], description: 'Returns a list of users.', operationId: 'GET_DescribeUsers' },
  })
  .post('/#Action=DescribeUsers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeusersModel.POST_DescribeUsersQuery,
    headers: ActionDescribeusersModel.POST_DescribeUsersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of users.',
      operationId: 'POST_DescribeUsers',
    },
  })
