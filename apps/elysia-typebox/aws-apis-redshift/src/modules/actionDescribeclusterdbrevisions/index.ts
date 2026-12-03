import { Elysia, t } from 'elysia'
import { ActionDescribeclusterdbrevisionsModel } from './model'

export const actionDescribeclusterdbrevisions = new Elysia()
  .get('/#Action=DescribeClusterDbRevisions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclusterdbrevisionsModel.GET_DescribeClusterDbRevisionsQuery,
    headers: ActionDescribeclusterdbrevisionsModel.GET_DescribeClusterDbRevisionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Returns an array of <code>ClusterDbRevision</code> objects.',
      operationId: 'GET_DescribeClusterDbRevisions',
    },
  })
  .post('/#Action=DescribeClusterDbRevisions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclusterdbrevisionsModel.POST_DescribeClusterDbRevisionsQuery,
    headers: ActionDescribeclusterdbrevisionsModel.POST_DescribeClusterDbRevisionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Returns an array of <code>ClusterDbRevision</code> objects.',
      operationId: 'POST_DescribeClusterDbRevisions',
    },
  })
