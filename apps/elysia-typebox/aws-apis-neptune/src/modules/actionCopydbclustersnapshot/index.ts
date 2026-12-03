import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCopydbclustersnapshotModel } from './model'

export const actionCopydbclustersnapshot = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CopyDBClusterSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCopydbclustersnapshotModel.GET_CopyDBClusterSnapshotQuery,
    headers: ActionCopydbclustersnapshotModel.GET_CopyDBClusterSnapshotHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Copies a snapshot of a DB cluster.</p> <p>To copy a DB cluster snapshot from a shared manual DB cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared DB cluster snapshot.</p>',
      operationId: 'GET_CopyDBClusterSnapshot',
    },
  })
  .post('/#Action=CopyDBClusterSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCopydbclustersnapshotModel.POST_CopyDBClusterSnapshotQuery,
    headers: ActionCopydbclustersnapshotModel.POST_CopyDBClusterSnapshotHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Copies a snapshot of a DB cluster.</p> <p>To copy a DB cluster snapshot from a shared manual DB cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared DB cluster snapshot.</p>',
      operationId: 'POST_CopyDBClusterSnapshot',
    },
  })
