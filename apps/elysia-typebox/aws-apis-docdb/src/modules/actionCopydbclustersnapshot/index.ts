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
        '<p>Copies a snapshot of a cluster.</p> <p>To copy a cluster snapshot from a shared manual cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared cluster snapshot. You can only copy a shared DB cluster snapshot, whether encrypted or not, in the same Amazon Web Services Region.</p> <p>To cancel the copy operation after it is in progress, delete the target cluster snapshot identified by <code>TargetDBClusterSnapshotIdentifier</code> while that cluster snapshot is in the <i>copying</i> status.</p>',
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
        '<p>Copies a snapshot of a cluster.</p> <p>To copy a cluster snapshot from a shared manual cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared cluster snapshot. You can only copy a shared DB cluster snapshot, whether encrypted or not, in the same Amazon Web Services Region.</p> <p>To cancel the copy operation after it is in progress, delete the target cluster snapshot identified by <code>TargetDBClusterSnapshotIdentifier</code> while that cluster snapshot is in the <i>copying</i> status.</p>',
      operationId: 'POST_CopyDBClusterSnapshot',
    },
  })
