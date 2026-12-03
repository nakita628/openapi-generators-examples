import { Elysia, t } from 'elysia'
import { ActionDeleteclustersnapshotModel } from './model'

export const actionDeleteclustersnapshot = new Elysia()
  .get('/#Action=DeleteClusterSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteclustersnapshotModel.GET_DeleteClusterSnapshotQuery,
    headers: ActionDeleteclustersnapshotModel.GET_DeleteClusterSnapshotHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified manual snapshot. The snapshot must be in the <code>available</code> state, with no other users authorized to access the snapshot. </p> <p>Unlike automated snapshots, manual snapshots are retained even after you delete your cluster. Amazon Redshift does not delete your manual snapshots. You must delete manual snapshot explicitly to avoid getting charged. If other accounts are authorized to access the snapshot, you must revoke all of the authorizations before you can delete the snapshot.</p>',
      operationId: 'GET_DeleteClusterSnapshot',
    },
  })
  .post('/#Action=DeleteClusterSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteclustersnapshotModel.POST_DeleteClusterSnapshotQuery,
    headers: ActionDeleteclustersnapshotModel.POST_DeleteClusterSnapshotHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified manual snapshot. The snapshot must be in the <code>available</code> state, with no other users authorized to access the snapshot. </p> <p>Unlike automated snapshots, manual snapshots are retained even after you delete your cluster. Amazon Redshift does not delete your manual snapshots. You must delete manual snapshot explicitly to avoid getting charged. If other accounts are authorized to access the snapshot, you must revoke all of the authorizations before you can delete the snapshot.</p>',
      operationId: 'POST_DeleteClusterSnapshot',
    },
  })
