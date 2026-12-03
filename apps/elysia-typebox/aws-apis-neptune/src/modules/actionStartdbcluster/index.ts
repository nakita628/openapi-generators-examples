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
        'Starts an Amazon Neptune DB cluster that was stopped using the Amazon console, the Amazon CLI stop-db-cluster command, or the StopDBCluster API.',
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
        'Starts an Amazon Neptune DB cluster that was stopped using the Amazon console, the Amazon CLI stop-db-cluster command, or the StopDBCluster API.',
      operationId: 'POST_StartDBCluster',
    },
  })
