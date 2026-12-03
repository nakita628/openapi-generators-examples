import { Elysia, t } from 'elysia'
import { ActionStartdbclusterModel } from './model'

export const actionStartdbcluster = new Elysia()
  .get('/#Action=StartDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStartdbclusterModel.GET_StartDBClusterQuery,
    headers: ActionStartdbclusterModel.GET_StartDBClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Starts an Amazon Aurora DB cluster that was stopped using the Amazon Web Services console, the stop-db-cluster CLI command, or the StopDBCluster action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-cluster-stop-start.html"> Stopping and Starting an Aurora Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      operationId: 'GET_StartDBCluster',
    },
  })
  .post('/#Action=StartDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStartdbclusterModel.POST_StartDBClusterQuery,
    headers: ActionStartdbclusterModel.POST_StartDBClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Starts an Amazon Aurora DB cluster that was stopped using the Amazon Web Services console, the stop-db-cluster CLI command, or the StopDBCluster action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-cluster-stop-start.html"> Stopping and Starting an Aurora Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      operationId: 'POST_StartDBCluster',
    },
  })
