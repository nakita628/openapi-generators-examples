import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatedbsnapshotModel } from './model'

export const actionCreatedbsnapshot = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateDBSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbsnapshotModel.GET_CreateDBSnapshotQuery,
    headers: ActionCreatedbsnapshotModel.GET_CreateDBSnapshotHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a snapshot of a DB instance. The source DB instance must be in the <code>available</code> or <code>storage-optimization</code> state.',
      operationId: 'GET_CreateDBSnapshot',
    },
  })
  .post('/#Action=CreateDBSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbsnapshotModel.POST_CreateDBSnapshotQuery,
    headers: ActionCreatedbsnapshotModel.POST_CreateDBSnapshotHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a snapshot of a DB instance. The source DB instance must be in the <code>available</code> or <code>storage-optimization</code> state.',
      operationId: 'POST_CreateDBSnapshot',
    },
  })
