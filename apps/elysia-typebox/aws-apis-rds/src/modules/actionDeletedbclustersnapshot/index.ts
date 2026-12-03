import { Elysia, t } from 'elysia'
import { ActionDeletedbclustersnapshotModel } from './model'

export const actionDeletedbclustersnapshot = new Elysia()
  .get('/#Action=DeleteDBClusterSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbclustersnapshotModel.GET_DeleteDBClusterSnapshotQuery,
    headers: ActionDeletedbclustersnapshotModel.GET_DeleteDBClusterSnapshotHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB cluster snapshot must be in the <code>available</code> state to be deleted.</p> </note> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      operationId: 'GET_DeleteDBClusterSnapshot',
    },
  })
  .post('/#Action=DeleteDBClusterSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbclustersnapshotModel.POST_DeleteDBClusterSnapshotQuery,
    headers: ActionDeletedbclustersnapshotModel.POST_DeleteDBClusterSnapshotHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB cluster snapshot must be in the <code>available</code> state to be deleted.</p> </note> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      operationId: 'POST_DeleteDBClusterSnapshot',
    },
  })
