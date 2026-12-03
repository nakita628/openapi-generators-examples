import { Elysia, t } from 'elysia'
import { ActionDescribeaccountattributesModel } from './model'

export const actionDescribeaccountattributes = new Elysia()
  .get('/#Action=DescribeAccountAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeaccountattributesModel.GET_DescribeAccountAttributesQuery,
    headers: ActionDescribeaccountattributesModel.GET_DescribeAccountAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of attributes attached to an account',
      operationId: 'GET_DescribeAccountAttributes',
    },
  })
  .post('/#Action=DescribeAccountAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeaccountattributesModel.POST_DescribeAccountAttributesQuery,
    headers: ActionDescribeaccountattributesModel.POST_DescribeAccountAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of attributes attached to an account',
      operationId: 'POST_DescribeAccountAttributes',
    },
  })
