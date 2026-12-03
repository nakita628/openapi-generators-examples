import { Elysia, t } from 'elysia'
import { ActionCreateglobalclusterModel } from './model'

export const actionCreateglobalcluster = new Elysia()
  .get('/#Action=CreateGlobalCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateglobalclusterModel.GET_CreateGlobalClusterQuery,
    headers: ActionCreateglobalclusterModel.GET_CreateGlobalClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a Neptune global database spread across multiple Amazon Regions. The global database contains a single primary cluster with read-write capability, and read-only secondary clusters that receive data from the primary cluster through high-speed replication performed by the Neptune storage subsystem.</p> <p>You can create a global database that is initially empty, and then add a primary cluster and secondary clusters to it, or you can specify an existing Neptune cluster during the create operation to become the primary cluster of the global database.</p>',
      operationId: 'GET_CreateGlobalCluster',
    },
  })
  .post('/#Action=CreateGlobalCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateglobalclusterModel.POST_CreateGlobalClusterQuery,
    headers: ActionCreateglobalclusterModel.POST_CreateGlobalClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a Neptune global database spread across multiple Amazon Regions. The global database contains a single primary cluster with read-write capability, and read-only secondary clusters that receive data from the primary cluster through high-speed replication performed by the Neptune storage subsystem.</p> <p>You can create a global database that is initially empty, and then add a primary cluster and secondary clusters to it, or you can specify an existing Neptune cluster during the create operation to become the primary cluster of the global database.</p>',
      operationId: 'POST_CreateGlobalCluster',
    },
  })
