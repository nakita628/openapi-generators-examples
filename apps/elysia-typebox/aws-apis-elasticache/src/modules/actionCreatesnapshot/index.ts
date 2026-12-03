import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatesnapshotModel } from './model'

export const actionCreatesnapshot = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatesnapshotModel.GET_CreateSnapshotQuery,
    headers: ActionCreatesnapshotModel.GET_CreateSnapshotHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a copy of an entire cluster or replication group at a specific moment in time.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      operationId: 'GET_CreateSnapshot',
    },
  })
  .post('/#Action=CreateSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatesnapshotModel.POST_CreateSnapshotQuery,
    headers: ActionCreatesnapshotModel.POST_CreateSnapshotHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a copy of an entire cluster or replication group at a specific moment in time.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      operationId: 'POST_CreateSnapshot',
    },
  })
