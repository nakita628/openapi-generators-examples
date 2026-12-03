import { Elysia, t } from 'elysia'
import { ActionDescribesnapshotsModel } from './model'

export const actionDescribesnapshots = new Elysia()
  .get('/#Action=DescribeSnapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesnapshotsModel.GET_DescribeSnapshotsQuery,
    headers: ActionDescribesnapshotsModel.GET_DescribeSnapshotsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about cluster or replication group snapshots. By default, <code>DescribeSnapshots</code> lists all of your snapshots; it can optionally describe a single snapshot, or just the snapshots associated with a particular cache cluster.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      operationId: 'GET_DescribeSnapshots',
    },
  })
  .post('/#Action=DescribeSnapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesnapshotsModel.POST_DescribeSnapshotsQuery,
    headers: ActionDescribesnapshotsModel.POST_DescribeSnapshotsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about cluster or replication group snapshots. By default, <code>DescribeSnapshots</code> lists all of your snapshots; it can optionally describe a single snapshot, or just the snapshots associated with a particular cache cluster.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      operationId: 'POST_DescribeSnapshots',
    },
  })
