import { Elysia, t } from 'elysia'
import { ActionModifydbsnapshotModel } from './model'

export const actionModifydbsnapshot = new Elysia()
  .get('/#Action=ModifyDBSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbsnapshotModel.GET_ModifyDBSnapshotQuery,
    headers: ActionModifydbsnapshotModel.GET_ModifyDBSnapshotHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Updates a manual DB snapshot with a new engine version. The snapshot can be encrypted or unencrypted, but not shared or public. </p> <p>Amazon RDS supports upgrading DB snapshots for MySQL, PostgreSQL, and Oracle. This command doesn't apply to RDS Custom.</p>",
      operationId: 'GET_ModifyDBSnapshot',
    },
  })
  .post('/#Action=ModifyDBSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbsnapshotModel.POST_ModifyDBSnapshotQuery,
    headers: ActionModifydbsnapshotModel.POST_ModifyDBSnapshotHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Updates a manual DB snapshot with a new engine version. The snapshot can be encrypted or unencrypted, but not shared or public. </p> <p>Amazon RDS supports upgrading DB snapshots for MySQL, PostgreSQL, and Oracle. This command doesn't apply to RDS Custom.</p>",
      operationId: 'POST_ModifyDBSnapshot',
    },
  })
