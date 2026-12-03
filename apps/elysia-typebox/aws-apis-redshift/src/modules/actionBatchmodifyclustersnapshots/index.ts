import { Elysia, t } from 'elysia'
import { ActionBatchmodifyclustersnapshotsModel } from './model'

export const actionBatchmodifyclustersnapshots = new Elysia()
  .get('/#Action=BatchModifyClusterSnapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBatchmodifyclustersnapshotsModel.GET_BatchModifyClusterSnapshotsQuery,
    headers: ActionBatchmodifyclustersnapshotsModel.GET_BatchModifyClusterSnapshotsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the settings for a set of cluster snapshots.',
      operationId: 'GET_BatchModifyClusterSnapshots',
    },
  })
  .post('/#Action=BatchModifyClusterSnapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBatchmodifyclustersnapshotsModel.POST_BatchModifyClusterSnapshotsQuery,
    headers: ActionBatchmodifyclustersnapshotsModel.POST_BatchModifyClusterSnapshotsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the settings for a set of cluster snapshots.',
      operationId: 'POST_BatchModifyClusterSnapshots',
    },
  })
