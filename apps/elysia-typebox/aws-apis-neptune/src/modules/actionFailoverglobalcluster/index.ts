import { Elysia, t } from 'elysia'
import { ActionFailoverglobalclusterModel } from './model'

export const actionFailoverglobalcluster = new Elysia()
  .get('/#Action=FailoverGlobalCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionFailoverglobalclusterModel.GET_FailoverGlobalClusterQuery,
    headers: ActionFailoverglobalclusterModel.GET_FailoverGlobalClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Initiates the failover process for a Neptune global database.</p> <p>A failover for a Neptune global database promotes one of secondary read-only DB clusters to be the primary DB cluster and demotes the primary DB cluster to being a secondary (read-only) DB cluster. In other words, the role of the current primary DB cluster and the selected target secondary DB cluster are switched. The selected secondary DB cluster assumes full read/write capabilities for the Neptune global database.</p> <note> <p>This action applies <b>only</b> to Neptune global databases. This action is only intended for use on healthy Neptune global databases with healthy Neptune DB clusters and no region-wide outages, to test disaster recovery scenarios or to reconfigure the global database topology.</p> </note>',
      operationId: 'GET_FailoverGlobalCluster',
    },
  })
  .post('/#Action=FailoverGlobalCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionFailoverglobalclusterModel.POST_FailoverGlobalClusterQuery,
    headers: ActionFailoverglobalclusterModel.POST_FailoverGlobalClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Initiates the failover process for a Neptune global database.</p> <p>A failover for a Neptune global database promotes one of secondary read-only DB clusters to be the primary DB cluster and demotes the primary DB cluster to being a secondary (read-only) DB cluster. In other words, the role of the current primary DB cluster and the selected target secondary DB cluster are switched. The selected secondary DB cluster assumes full read/write capabilities for the Neptune global database.</p> <note> <p>This action applies <b>only</b> to Neptune global databases. This action is only intended for use on healthy Neptune global databases with healthy Neptune DB clusters and no region-wide outages, to test disaster recovery scenarios or to reconfigure the global database topology.</p> </note>',
      operationId: 'POST_FailoverGlobalCluster',
    },
  })
