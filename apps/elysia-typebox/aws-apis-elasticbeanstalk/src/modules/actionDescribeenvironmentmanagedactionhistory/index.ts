import { Elysia, t } from 'elysia'
import { ActionDescribeenvironmentmanagedactionhistoryModel } from './model'

export const actionDescribeenvironmentmanagedactionhistory = new Elysia()
  .get('/#Action=DescribeEnvironmentManagedActionHistory', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeenvironmentmanagedactionhistoryModel.GET_DescribeEnvironmentManagedActionHistoryQuery,
    headers:
      ActionDescribeenvironmentmanagedactionhistoryModel.GET_DescribeEnvironmentManagedActionHistoryHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: "Lists an environment's completed and failed managed actions.",
      operationId: 'GET_DescribeEnvironmentManagedActionHistory',
    },
  })
  .post('/#Action=DescribeEnvironmentManagedActionHistory', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeenvironmentmanagedactionhistoryModel.POST_DescribeEnvironmentManagedActionHistoryQuery,
    headers:
      ActionDescribeenvironmentmanagedactionhistoryModel.POST_DescribeEnvironmentManagedActionHistoryHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: "Lists an environment's completed and failed managed actions.",
      operationId: 'POST_DescribeEnvironmentManagedActionHistory',
    },
  })
