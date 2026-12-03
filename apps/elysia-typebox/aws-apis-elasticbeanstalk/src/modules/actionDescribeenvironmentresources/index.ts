import { Elysia, t } from 'elysia'
import { ActionDescribeenvironmentresourcesModel } from './model'

export const actionDescribeenvironmentresources = new Elysia()
  .get('/#Action=DescribeEnvironmentResources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeenvironmentresourcesModel.GET_DescribeEnvironmentResourcesQuery,
    headers: ActionDescribeenvironmentresourcesModel.GET_DescribeEnvironmentResourcesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Returns AWS resources for this environment.',
      operationId: 'GET_DescribeEnvironmentResources',
    },
  })
  .post('/#Action=DescribeEnvironmentResources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeenvironmentresourcesModel.POST_DescribeEnvironmentResourcesQuery,
    headers: ActionDescribeenvironmentresourcesModel.POST_DescribeEnvironmentResourcesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Returns AWS resources for this environment.',
      operationId: 'POST_DescribeEnvironmentResources',
    },
  })
