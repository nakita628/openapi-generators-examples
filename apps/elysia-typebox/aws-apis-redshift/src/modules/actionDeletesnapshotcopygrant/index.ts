import { Elysia, t } from 'elysia'
import { ActionDeletesnapshotcopygrantModel } from './model'

export const actionDeletesnapshotcopygrant = new Elysia()
  .get('/#Action=DeleteSnapshotCopyGrant', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesnapshotcopygrantModel.GET_DeleteSnapshotCopyGrantQuery,
    headers: ActionDeletesnapshotcopygrantModel.GET_DeleteSnapshotCopyGrantHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified snapshot copy grant.',
      operationId: 'GET_DeleteSnapshotCopyGrant',
    },
  })
  .post('/#Action=DeleteSnapshotCopyGrant', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesnapshotcopygrantModel.POST_DeleteSnapshotCopyGrantQuery,
    headers: ActionDeletesnapshotcopygrantModel.POST_DeleteSnapshotCopyGrantHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified snapshot copy grant.',
      operationId: 'POST_DeleteSnapshotCopyGrant',
    },
  })
