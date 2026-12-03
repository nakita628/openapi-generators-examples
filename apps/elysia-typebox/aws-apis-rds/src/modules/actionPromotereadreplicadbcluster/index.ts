import { Elysia, t } from 'elysia'
import { ActionPromotereadreplicadbclusterModel } from './model'

export const actionPromotereadreplicadbcluster = new Elysia()
  .get('/#Action=PromoteReadReplicaDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPromotereadreplicadbclusterModel.GET_PromoteReadReplicaDBClusterQuery,
    headers: ActionPromotereadreplicadbclusterModel.GET_PromoteReadReplicaDBClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Promotes a read replica DB cluster to a standalone DB cluster.',
      operationId: 'GET_PromoteReadReplicaDBCluster',
    },
  })
  .post('/#Action=PromoteReadReplicaDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPromotereadreplicadbclusterModel.POST_PromoteReadReplicaDBClusterQuery,
    headers: ActionPromotereadreplicadbclusterModel.POST_PromoteReadReplicaDBClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Promotes a read replica DB cluster to a standalone DB cluster.',
      operationId: 'POST_PromoteReadReplicaDBCluster',
    },
  })
