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
        '<p>Creates an Aurora global database spread across multiple Amazon Web Services Regions. The global database contains a single primary cluster with read-write capability, and a read-only secondary cluster that receives data from the primary cluster through high-speed replication performed by the Aurora storage subsystem.</p> <p>You can create a global database that is initially empty, and then create the primary and secondary DB clusters in the global database. Or you can specify an existing Aurora cluster during the create operation, and this cluster becomes the primary cluster of the global database.</p> <note> <p>This operation applies only to Aurora DB clusters.</p> </note>',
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
        '<p>Creates an Aurora global database spread across multiple Amazon Web Services Regions. The global database contains a single primary cluster with read-write capability, and a read-only secondary cluster that receives data from the primary cluster through high-speed replication performed by the Aurora storage subsystem.</p> <p>You can create a global database that is initially empty, and then create the primary and secondary DB clusters in the global database. Or you can specify an existing Aurora cluster during the create operation, and this cluster becomes the primary cluster of the global database.</p> <note> <p>This operation applies only to Aurora DB clusters.</p> </note>',
      operationId: 'POST_CreateGlobalCluster',
    },
  })
