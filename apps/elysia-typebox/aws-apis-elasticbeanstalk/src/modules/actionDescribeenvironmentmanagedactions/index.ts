import { Elysia, t } from 'elysia'
import { ActionDescribeenvironmentmanagedactionsModel } from './model'

export const actionDescribeenvironmentmanagedactions = new Elysia()
  .get('/#Action=DescribeEnvironmentManagedActions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeenvironmentmanagedactionsModel.GET_DescribeEnvironmentManagedActionsQuery,
    headers:
      ActionDescribeenvironmentmanagedactionsModel.GET_DescribeEnvironmentManagedActionsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: "Lists an environment's upcoming and in-progress managed actions.",
      operationId: 'GET_DescribeEnvironmentManagedActions',
    },
  })
  .post('/#Action=DescribeEnvironmentManagedActions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeenvironmentmanagedactionsModel.POST_DescribeEnvironmentManagedActionsQuery,
    headers:
      ActionDescribeenvironmentmanagedactionsModel.POST_DescribeEnvironmentManagedActionsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: "Lists an environment's upcoming and in-progress managed actions.",
      operationId: 'POST_DescribeEnvironmentManagedActions',
    },
  })
