import { Elysia, t } from 'elysia'
import { ActionDeletedbsnapshotModel } from './model'

export const actionDeletedbsnapshot = new Elysia()
  .get('/#Action=DeleteDBSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbsnapshotModel.GET_DeleteDBSnapshotQuery,
    headers: ActionDeletedbsnapshotModel.GET_DeleteDBSnapshotHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a DB snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
      operationId: 'GET_DeleteDBSnapshot',
    },
  })
  .post('/#Action=DeleteDBSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbsnapshotModel.POST_DeleteDBSnapshotQuery,
    headers: ActionDeletedbsnapshotModel.POST_DeleteDBSnapshotHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a DB snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
      operationId: 'POST_DeleteDBSnapshot',
    },
  })
