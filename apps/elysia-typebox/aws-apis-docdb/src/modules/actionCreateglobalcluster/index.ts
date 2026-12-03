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
        '<p>Creates an Amazon DocumentDB global cluster that can span multiple multiple Amazon Web Services Regions. The global cluster contains one primary cluster with read-write capability, and up-to give read-only secondary clusters. Global clusters uses storage-based fast replication across regions with latencies less than one second, using dedicated infrastructure with no impact to your workload’s performance.</p> <p/> <p>You can create a global cluster that is initially empty, and then add a primary and a secondary to it. Or you can specify an existing cluster during the create operation, and this cluster becomes the primary of the global cluster. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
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
        '<p>Creates an Amazon DocumentDB global cluster that can span multiple multiple Amazon Web Services Regions. The global cluster contains one primary cluster with read-write capability, and up-to give read-only secondary clusters. Global clusters uses storage-based fast replication across regions with latencies less than one second, using dedicated infrastructure with no impact to your workload’s performance.</p> <p/> <p>You can create a global cluster that is initially empty, and then add a primary and a secondary to it. Or you can specify an existing cluster during the create operation, and this cluster becomes the primary of the global cluster. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      operationId: 'POST_CreateGlobalCluster',
    },
  })
