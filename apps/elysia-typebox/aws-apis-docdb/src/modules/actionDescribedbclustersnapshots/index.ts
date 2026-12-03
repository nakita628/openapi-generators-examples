import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbclustersnapshotsModel } from './model'

export const actionDescribedbclustersnapshots = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBClusterSnapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclustersnapshotsModel.GET_DescribeDBClusterSnapshotsQuery,
    headers: ActionDescribedbclustersnapshotsModel.GET_DescribeDBClusterSnapshotsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about cluster snapshots. This API operation supports pagination.',
      operationId: 'GET_DescribeDBClusterSnapshots',
    },
  })
  .post('/#Action=DescribeDBClusterSnapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclustersnapshotsModel.POST_DescribeDBClusterSnapshotsQuery,
    headers: ActionDescribedbclustersnapshotsModel.POST_DescribeDBClusterSnapshotsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about cluster snapshots. This API operation supports pagination.',
      operationId: 'POST_DescribeDBClusterSnapshots',
    },
  })
