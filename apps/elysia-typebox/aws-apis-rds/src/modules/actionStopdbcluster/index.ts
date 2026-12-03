import { Elysia, t } from 'elysia'
import { ActionStopdbclusterModel } from './model'

export const actionStopdbcluster = new Elysia()
  .get('/#Action=StopDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStopdbclusterModel.GET_StopDBClusterQuery,
    headers: ActionStopdbclusterModel.GET_StopDBClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Stops an Amazon Aurora DB cluster. When you stop a DB cluster, Aurora retains the DB cluster\'s metadata, including its endpoints and DB parameter groups. Aurora also retains the transaction logs so you can do a point-in-time restore if necessary.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-cluster-stop-start.html"> Stopping and Starting an Aurora Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      operationId: 'GET_StopDBCluster',
    },
  })
  .post('/#Action=StopDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStopdbclusterModel.POST_StopDBClusterQuery,
    headers: ActionStopdbclusterModel.POST_StopDBClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Stops an Amazon Aurora DB cluster. When you stop a DB cluster, Aurora retains the DB cluster\'s metadata, including its endpoints and DB parameter groups. Aurora also retains the transaction logs so you can do a point-in-time restore if necessary.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-cluster-stop-start.html"> Stopping and Starting an Aurora Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      operationId: 'POST_StopDBCluster',
    },
  })
