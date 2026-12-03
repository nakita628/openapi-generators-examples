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
        'Stops the running cluster that is specified by <code>DBClusterIdentifier</code>. The cluster must be in the <i>available</i> state. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/db-cluster-stop-start.html">Stopping and Starting an Amazon DocumentDB Cluster</a>.',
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
        'Stops the running cluster that is specified by <code>DBClusterIdentifier</code>. The cluster must be in the <i>available</i> state. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/db-cluster-stop-start.html">Stopping and Starting an Amazon DocumentDB Cluster</a>.',
      operationId: 'POST_StopDBCluster',
    },
  })
