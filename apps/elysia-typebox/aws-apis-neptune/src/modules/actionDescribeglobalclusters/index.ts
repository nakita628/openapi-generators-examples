import { Elysia, t } from 'elysia'
import { ActionDescribeglobalclustersModel } from './model'

export const actionDescribeglobalclusters = new Elysia()
  .get('/#Action=DescribeGlobalClusters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeglobalclustersModel.GET_DescribeGlobalClustersQuery,
    headers: ActionDescribeglobalclustersModel.GET_DescribeGlobalClustersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about Neptune global database clusters. This API supports pagination.',
      operationId: 'GET_DescribeGlobalClusters',
    },
  })
  .post('/#Action=DescribeGlobalClusters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeglobalclustersModel.POST_DescribeGlobalClustersQuery,
    headers: ActionDescribeglobalclustersModel.POST_DescribeGlobalClustersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about Neptune global database clusters. This API supports pagination.',
      operationId: 'POST_DescribeGlobalClusters',
    },
  })
