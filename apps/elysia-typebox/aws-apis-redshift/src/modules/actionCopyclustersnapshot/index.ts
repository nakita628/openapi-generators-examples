import { Elysia, t } from 'elysia'
import { ActionCopyclustersnapshotModel } from './model'

export const actionCopyclustersnapshot = new Elysia()
  .get('/#Action=CopyClusterSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCopyclustersnapshotModel.GET_CopyClusterSnapshotQuery,
    headers: ActionCopyclustersnapshotModel.GET_CopyClusterSnapshotHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Copies the specified automated cluster snapshot to a new manual cluster snapshot. The source must be an automated snapshot and it must be in the available state.</p> <p>When you delete a cluster, Amazon Redshift deletes any automated snapshots of the cluster. Also, when the retention period of the snapshot expires, Amazon Redshift automatically deletes it. If you want to keep an automated snapshot for a longer period, you can make a manual copy of the snapshot. Manual snapshots are retained until you delete them.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'GET_CopyClusterSnapshot',
    },
  })
  .post('/#Action=CopyClusterSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCopyclustersnapshotModel.POST_CopyClusterSnapshotQuery,
    headers: ActionCopyclustersnapshotModel.POST_CopyClusterSnapshotHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Copies the specified automated cluster snapshot to a new manual cluster snapshot. The source must be an automated snapshot and it must be in the available state.</p> <p>When you delete a cluster, Amazon Redshift deletes any automated snapshots of the cluster. Also, when the retention period of the snapshot expires, Amazon Redshift automatically deletes it. If you want to keep an automated snapshot for a longer period, you can make a manual copy of the snapshot. Manual snapshots are retained until you delete them.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'POST_CopyClusterSnapshot',
    },
  })
