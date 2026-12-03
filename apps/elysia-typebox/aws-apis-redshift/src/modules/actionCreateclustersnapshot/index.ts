import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreateclustersnapshotModel } from './model'

export const actionCreateclustersnapshot = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateClusterSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateclustersnapshotModel.GET_CreateClusterSnapshotQuery,
    headers: ActionCreateclustersnapshotModel.GET_CreateClusterSnapshotHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a manual snapshot of the specified cluster. The cluster must be in the <code>available</code> state. </p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'GET_CreateClusterSnapshot',
    },
  })
  .post('/#Action=CreateClusterSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateclustersnapshotModel.POST_CreateClusterSnapshotQuery,
    headers: ActionCreateclustersnapshotModel.POST_CreateClusterSnapshotHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a manual snapshot of the specified cluster. The cluster must be in the <code>available</code> state. </p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'POST_CreateClusterSnapshot',
    },
  })
