import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbsnapshotsModel } from './model'

export const actionDescribedbsnapshots = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBSnapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbsnapshotsModel.GET_DescribeDBSnapshotsQuery,
    headers: ActionDescribedbsnapshotsModel.GET_DescribeDBSnapshotsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Returns information about DB snapshots. This API action supports pagination.',
      operationId: 'GET_DescribeDBSnapshots',
    },
  })
  .post('/#Action=DescribeDBSnapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbsnapshotsModel.POST_DescribeDBSnapshotsQuery,
    headers: ActionDescribedbsnapshotsModel.POST_DescribeDBSnapshotsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Returns information about DB snapshots. This API action supports pagination.',
      operationId: 'POST_DescribeDBSnapshots',
    },
  })
