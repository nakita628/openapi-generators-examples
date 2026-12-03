import { Elysia, t } from 'elysia'
import { ActionDeletedbclustersnapshotModel } from './model'

export const actionDeletedbclustersnapshot = new Elysia()
  .get('/#Action=DeleteDBClusterSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbclustersnapshotModel.GET_DeleteDBClusterSnapshotQuery,
    headers: ActionDeletedbclustersnapshotModel.GET_DeleteDBClusterSnapshotHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB cluster snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
      operationId: 'GET_DeleteDBClusterSnapshot',
    },
  })
  .post('/#Action=DeleteDBClusterSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbclustersnapshotModel.POST_DeleteDBClusterSnapshotQuery,
    headers: ActionDeletedbclustersnapshotModel.POST_DeleteDBClusterSnapshotHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB cluster snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
      operationId: 'POST_DeleteDBClusterSnapshot',
    },
  })
