import { Elysia, t } from 'elysia'
import { ActionModifyclustersnapshotModel } from './model'

export const actionModifyclustersnapshot = new Elysia()
  .get('/#Action=ModifyClusterSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyclustersnapshotModel.GET_ModifyClusterSnapshotQuery,
    headers: ActionModifyclustersnapshotModel.GET_ModifyClusterSnapshotHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the settings for a snapshot.</p> <p>This exanmple modifies the manual retention period setting for a cluster snapshot.</p>',
      operationId: 'GET_ModifyClusterSnapshot',
    },
  })
  .post('/#Action=ModifyClusterSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyclustersnapshotModel.POST_ModifyClusterSnapshotQuery,
    headers: ActionModifyclustersnapshotModel.POST_ModifyClusterSnapshotHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the settings for a snapshot.</p> <p>This exanmple modifies the manual retention period setting for a cluster snapshot.</p>',
      operationId: 'POST_ModifyClusterSnapshot',
    },
  })
