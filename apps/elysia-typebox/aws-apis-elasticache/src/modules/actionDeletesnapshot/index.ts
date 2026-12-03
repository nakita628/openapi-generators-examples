import { Elysia, t } from 'elysia'
import { ActionDeletesnapshotModel } from './model'

export const actionDeletesnapshot = new Elysia()
  .get('/#Action=DeleteSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesnapshotModel.GET_DeleteSnapshotQuery,
    headers: ActionDeletesnapshotModel.GET_DeleteSnapshotHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes an existing snapshot. When you receive a successful response from this operation, ElastiCache immediately begins deleting the snapshot; you cannot cancel or revert this operation.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      operationId: 'GET_DeleteSnapshot',
    },
  })
  .post('/#Action=DeleteSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesnapshotModel.POST_DeleteSnapshotQuery,
    headers: ActionDeletesnapshotModel.POST_DeleteSnapshotHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes an existing snapshot. When you receive a successful response from this operation, ElastiCache immediately begins deleting the snapshot; you cannot cancel or revert this operation.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      operationId: 'POST_DeleteSnapshot',
    },
  })
