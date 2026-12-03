import { Elysia, t } from 'elysia'
import { DeleteClusterSnapshotMessageSchema, StringSchema } from '../../components/schemas'
import { ActionBatchdeleteclustersnapshotsModel } from './model'

export const actionBatchdeleteclustersnapshots = new Elysia()
  .model({ DeleteClusterSnapshotMessage: DeleteClusterSnapshotMessageSchema, String: StringSchema })
  .get('/#Action=BatchDeleteClusterSnapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBatchdeleteclustersnapshotsModel.GET_BatchDeleteClusterSnapshotsQuery,
    headers: ActionBatchdeleteclustersnapshotsModel.GET_BatchDeleteClusterSnapshotsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a set of cluster snapshots.',
      operationId: 'GET_BatchDeleteClusterSnapshots',
    },
  })
  .post('/#Action=BatchDeleteClusterSnapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBatchdeleteclustersnapshotsModel.POST_BatchDeleteClusterSnapshotsQuery,
    headers: ActionBatchdeleteclustersnapshotsModel.POST_BatchDeleteClusterSnapshotsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a set of cluster snapshots.',
      operationId: 'POST_BatchDeleteClusterSnapshots',
    },
  })
