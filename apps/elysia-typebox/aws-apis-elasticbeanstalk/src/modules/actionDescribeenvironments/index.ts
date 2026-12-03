import { Elysia, t } from 'elysia'
import { ActionDescribeenvironmentsModel } from './model'

export const actionDescribeenvironments = new Elysia()
  .get('/#Action=DescribeEnvironments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeenvironmentsModel.GET_DescribeEnvironmentsQuery,
    headers: ActionDescribeenvironmentsModel.GET_DescribeEnvironmentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns descriptions for existing environments.',
      operationId: 'GET_DescribeEnvironments',
    },
  })
  .post('/#Action=DescribeEnvironments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeenvironmentsModel.POST_DescribeEnvironmentsQuery,
    headers: ActionDescribeenvironmentsModel.POST_DescribeEnvironmentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns descriptions for existing environments.',
      operationId: 'POST_DescribeEnvironments',
    },
  })
