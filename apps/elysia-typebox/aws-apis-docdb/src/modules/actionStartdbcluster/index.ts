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
        'Restarts the stopped cluster that is specified by <code>DBClusterIdentifier</code>. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/db-cluster-stop-start.html">Stopping and Starting an Amazon DocumentDB Cluster</a>.',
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
        'Restarts the stopped cluster that is specified by <code>DBClusterIdentifier</code>. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/db-cluster-stop-start.html">Stopping and Starting an Amazon DocumentDB Cluster</a>.',
      operationId: 'POST_StartDBCluster',
    },
  })
