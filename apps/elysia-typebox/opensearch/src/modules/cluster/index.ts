import { Elysia, t } from 'elysia'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonByteCountSchema,
  CommonCompletionStatsSchema,
  CommonDateTimeSchema,
  CommonDocStatsSchema,
  CommonDurationSchema,
  CommonErrorCauseSchema,
  CommonFieldMemoryUsageSchema,
  CommonFieldSizeUsageSchema,
  CommonFielddataStatsSchema,
  CommonHealthStatusSchema,
  CommonHumanReadableByteCountSchema,
  CommonIdSchema,
  CommonIndexNameSchema,
  CommonNameSchema,
  CommonNodeNameSchema,
  CommonNodeStatisticsSchema,
  CommonPercentageNumberSchema,
  CommonPercentageStringSchema,
  CommonPluginStatsSchema,
  CommonQueryCacheStatsSchema,
  CommonRemoteStoreDownloadStatsSchema,
  CommonRemoteStoreStatsSchema,
  CommonRemoteStoreUploadDownloadStatsSchema,
  CommonRemoteStoreUploadPressureStatsSchema,
  CommonRemoteStoreUploadRefreshSizeLagStatsSchema,
  CommonRemoteStoreUploadStatsSchema,
  CommonSegmentReplicationStatsSchema,
  CommonSegmentsStatsSchema,
  CommonStoreStatsSchema,
  CommonStringOrStringArraySchema,
  CommonTransportAddressSchema,
  CommonUnitMillisSchema,
  CommonUuidSchema,
  CommonVersionNumberSchema,
  CommonVersionStringSchema,
  ClusterAllocationExplainAllocationDecisionSchema,
  ClusterAllocationExplainAllocationExplainDecisionSchema,
  ClusterAllocationExplainAllocationStoreSchema,
  ClusterAllocationExplainClusterInfoSchema,
  ClusterAllocationExplainCurrentNodeSchema,
  ClusterAllocationExplainDecisionSchema,
  ClusterAllocationExplainDiskUsageSchema,
  ClusterAllocationExplainNodeAllocationExplanationSchema,
  ClusterAllocationExplainNodeDiskUsageSchema,
  ClusterAllocationExplainReservedSizeSchema,
  ClusterAllocationExplainUnassignedInformationSchema,
  ClusterAllocationExplainUnassignedInformationReasonSchema,
  ClusterDecommissionAwarenessDecommissionStatusSchema,
  ClusterHealthAwarenessAttributeStatsSchema,
  ClusterHealthHealthResponseBodySchema,
  ClusterHealthIndexHealthStatsSchema,
  ClusterHealthShardHealthStatsSchema,
  ClusterPendingTasksPendingTaskSchema,
  ClusterRerouteCommandSchema,
  ClusterRerouteCommandAllocatePrimaryActionSchema,
  ClusterRerouteCommandAllocateReplicaActionSchema,
  ClusterRerouteCommandCancelActionSchema,
  ClusterRerouteCommandMoveActionSchema,
  ClusterRerouteRerouteDecisionSchema,
  ClusterRerouteRerouteExplanationSchema,
  ClusterRerouteRerouteParametersSchema,
  ClusterStatsCharFilterTypesSchema,
  ClusterStatsClusterFileSystemSchema,
  ClusterStatsClusterIndicesSchema,
  ClusterStatsClusterIndicesShardsSchema,
  ClusterStatsClusterIndicesShardsIndexSchema,
  ClusterStatsClusterIngestSchema,
  ClusterStatsClusterJvmSchema,
  ClusterStatsClusterJvmMemorySchema,
  ClusterStatsClusterJvmVersionSchema,
  ClusterStatsClusterNetworkTypesSchema,
  ClusterStatsClusterNodeCountSchema,
  ClusterStatsClusterNodesSchema,
  ClusterStatsClusterOperatingSystemSchema,
  ClusterStatsClusterOperatingSystemArchitectureSchema,
  ClusterStatsClusterOperatingSystemNameSchema,
  ClusterStatsClusterOperatingSystemPrettyNameSchema,
  ClusterStatsClusterProcessSchema,
  ClusterStatsClusterProcessCpuSchema,
  ClusterStatsClusterProcessOpenFileDescriptorsSchema,
  ClusterStatsClusterProcessorSchema,
  ClusterStatsClusterShardMetricsSchema,
  ClusterStatsFieldTypesSchema,
  ClusterStatsFieldTypesMappingsSchema,
  ClusterStatsIndexingPressureSchema,
  ClusterStatsIndexingPressureMemorySchema,
  ClusterStatsIndexingPressureMemorySummarySchema,
  ClusterStatsIndicesVersionsSchema,
  ClusterStatsNodePackagingTypeSchema,
  ClusterStatsOperatingSystemMemoryInfoSchema,
  ClusterWeightedRoutingWeightsBaseSchema,
  IndicesStatsShardFileSizeInfoSchema,
  NodesCommonNodesResponseBaseSchema,
} from '../../components/schemas'
import { ClusterModel } from './model'

export const cluster = new Elysia()
  .model({
    CommonAcknowledgedResponseBase: CommonAcknowledgedResponseBaseSchema,
    CommonByteCount: CommonByteCountSchema,
    CommonCompletionStats: CommonCompletionStatsSchema,
    CommonDateTime: CommonDateTimeSchema,
    CommonDocStats: CommonDocStatsSchema,
    CommonDuration: CommonDurationSchema,
    CommonErrorCause: CommonErrorCauseSchema,
    CommonFieldMemoryUsage: CommonFieldMemoryUsageSchema,
    CommonFieldSizeUsage: CommonFieldSizeUsageSchema,
    CommonFielddataStats: CommonFielddataStatsSchema,
    CommonHealthStatus: CommonHealthStatusSchema,
    CommonHumanReadableByteCount: CommonHumanReadableByteCountSchema,
    CommonId: CommonIdSchema,
    CommonIndexName: CommonIndexNameSchema,
    CommonName: CommonNameSchema,
    CommonNodeName: CommonNodeNameSchema,
    CommonNodeStatistics: CommonNodeStatisticsSchema,
    CommonPercentageNumber: CommonPercentageNumberSchema,
    CommonPercentageString: CommonPercentageStringSchema,
    CommonPluginStats: CommonPluginStatsSchema,
    CommonQueryCacheStats: CommonQueryCacheStatsSchema,
    CommonRemoteStoreDownloadStats: CommonRemoteStoreDownloadStatsSchema,
    CommonRemoteStoreStats: CommonRemoteStoreStatsSchema,
    CommonRemoteStoreUploadDownloadStats: CommonRemoteStoreUploadDownloadStatsSchema,
    CommonRemoteStoreUploadPressureStats: CommonRemoteStoreUploadPressureStatsSchema,
    CommonRemoteStoreUploadRefreshSizeLagStats: CommonRemoteStoreUploadRefreshSizeLagStatsSchema,
    CommonRemoteStoreUploadStats: CommonRemoteStoreUploadStatsSchema,
    CommonSegmentReplicationStats: CommonSegmentReplicationStatsSchema,
    CommonSegmentsStats: CommonSegmentsStatsSchema,
    CommonStoreStats: CommonStoreStatsSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonTransportAddress: CommonTransportAddressSchema,
    CommonUnitMillis: CommonUnitMillisSchema,
    CommonUuid: CommonUuidSchema,
    CommonVersionNumber: CommonVersionNumberSchema,
    CommonVersionString: CommonVersionStringSchema,
    ClusterAllocationExplainAllocationDecision: ClusterAllocationExplainAllocationDecisionSchema,
    ClusterAllocationExplainAllocationExplainDecision:
      ClusterAllocationExplainAllocationExplainDecisionSchema,
    ClusterAllocationExplainAllocationStore: ClusterAllocationExplainAllocationStoreSchema,
    ClusterAllocationExplainClusterInfo: ClusterAllocationExplainClusterInfoSchema,
    ClusterAllocationExplainCurrentNode: ClusterAllocationExplainCurrentNodeSchema,
    ClusterAllocationExplainDecision: ClusterAllocationExplainDecisionSchema,
    ClusterAllocationExplainDiskUsage: ClusterAllocationExplainDiskUsageSchema,
    ClusterAllocationExplainNodeAllocationExplanation:
      ClusterAllocationExplainNodeAllocationExplanationSchema,
    ClusterAllocationExplainNodeDiskUsage: ClusterAllocationExplainNodeDiskUsageSchema,
    ClusterAllocationExplainReservedSize: ClusterAllocationExplainReservedSizeSchema,
    ClusterAllocationExplainUnassignedInformation:
      ClusterAllocationExplainUnassignedInformationSchema,
    ClusterAllocationExplainUnassignedInformationReason:
      ClusterAllocationExplainUnassignedInformationReasonSchema,
    ClusterDecommissionAwarenessDecommissionStatus:
      ClusterDecommissionAwarenessDecommissionStatusSchema,
    ClusterHealthAwarenessAttributeStats: ClusterHealthAwarenessAttributeStatsSchema,
    ClusterHealthHealthResponseBody: ClusterHealthHealthResponseBodySchema,
    ClusterHealthIndexHealthStats: ClusterHealthIndexHealthStatsSchema,
    ClusterHealthShardHealthStats: ClusterHealthShardHealthStatsSchema,
    ClusterPendingTasksPendingTask: ClusterPendingTasksPendingTaskSchema,
    ClusterRerouteCommand: ClusterRerouteCommandSchema,
    ClusterRerouteCommandAllocatePrimaryAction: ClusterRerouteCommandAllocatePrimaryActionSchema,
    ClusterRerouteCommandAllocateReplicaAction: ClusterRerouteCommandAllocateReplicaActionSchema,
    ClusterRerouteCommandCancelAction: ClusterRerouteCommandCancelActionSchema,
    ClusterRerouteCommandMoveAction: ClusterRerouteCommandMoveActionSchema,
    ClusterRerouteRerouteDecision: ClusterRerouteRerouteDecisionSchema,
    ClusterRerouteRerouteExplanation: ClusterRerouteRerouteExplanationSchema,
    ClusterRerouteRerouteParameters: ClusterRerouteRerouteParametersSchema,
    ClusterStatsCharFilterTypes: ClusterStatsCharFilterTypesSchema,
    ClusterStatsClusterFileSystem: ClusterStatsClusterFileSystemSchema,
    ClusterStatsClusterIndices: ClusterStatsClusterIndicesSchema,
    ClusterStatsClusterIndicesShards: ClusterStatsClusterIndicesShardsSchema,
    ClusterStatsClusterIndicesShardsIndex: ClusterStatsClusterIndicesShardsIndexSchema,
    ClusterStatsClusterIngest: ClusterStatsClusterIngestSchema,
    ClusterStatsClusterJvm: ClusterStatsClusterJvmSchema,
    ClusterStatsClusterJvmMemory: ClusterStatsClusterJvmMemorySchema,
    ClusterStatsClusterJvmVersion: ClusterStatsClusterJvmVersionSchema,
    ClusterStatsClusterNetworkTypes: ClusterStatsClusterNetworkTypesSchema,
    ClusterStatsClusterNodeCount: ClusterStatsClusterNodeCountSchema,
    ClusterStatsClusterNodes: ClusterStatsClusterNodesSchema,
    ClusterStatsClusterOperatingSystem: ClusterStatsClusterOperatingSystemSchema,
    ClusterStatsClusterOperatingSystemArchitecture:
      ClusterStatsClusterOperatingSystemArchitectureSchema,
    ClusterStatsClusterOperatingSystemName: ClusterStatsClusterOperatingSystemNameSchema,
    ClusterStatsClusterOperatingSystemPrettyName:
      ClusterStatsClusterOperatingSystemPrettyNameSchema,
    ClusterStatsClusterProcess: ClusterStatsClusterProcessSchema,
    ClusterStatsClusterProcessCpu: ClusterStatsClusterProcessCpuSchema,
    ClusterStatsClusterProcessOpenFileDescriptors:
      ClusterStatsClusterProcessOpenFileDescriptorsSchema,
    ClusterStatsClusterProcessor: ClusterStatsClusterProcessorSchema,
    ClusterStatsClusterShardMetrics: ClusterStatsClusterShardMetricsSchema,
    ClusterStatsFieldTypes: ClusterStatsFieldTypesSchema,
    ClusterStatsFieldTypesMappings: ClusterStatsFieldTypesMappingsSchema,
    ClusterStatsIndexingPressure: ClusterStatsIndexingPressureSchema,
    ClusterStatsIndexingPressureMemory: ClusterStatsIndexingPressureMemorySchema,
    ClusterStatsIndexingPressureMemorySummary: ClusterStatsIndexingPressureMemorySummarySchema,
    ClusterStatsIndicesVersions: ClusterStatsIndicesVersionsSchema,
    ClusterStatsNodePackagingType: ClusterStatsNodePackagingTypeSchema,
    ClusterStatsOperatingSystemMemoryInfo: ClusterStatsOperatingSystemMemoryInfoSchema,
    ClusterWeightedRoutingWeightsBase: ClusterWeightedRoutingWeightsBaseSchema,
    IndicesStatsShardFileSizeInfo: IndicesStatsShardFileSizeInfoSchema,
    NodesCommonNodesResponseBase: NodesCommonNodesResponseBaseSchema,
  })
  .get('/_cluster/allocation/explain', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.clusterAllocationExplain0Query,
    body: ClusterModel.clusterAllocationExplain0Body,
    response: { 200: ClusterModel.clusterAllocationExplain0Response200 },
    detail: {
      tags: [],
      description:
        "Explains how shards are allocated in the current cluster and provides an explanation for why unassigned shards can't be allocated to a node.",
      operationId: 'cluster.allocation_explain.0',
    },
  })
  .post('/_cluster/allocation/explain', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.clusterAllocationExplain1Query,
    body: ClusterModel.clusterAllocationExplain1Body,
    response: { 200: ClusterModel.clusterAllocationExplain1Response200 },
    detail: {
      tags: [],
      description:
        "Explains how shards are allocated in the current cluster and provides an explanation for why unassigned shards can't be allocated to a node.",
      operationId: 'cluster.allocation_explain.1',
    },
  })
  .delete('/_cluster/decommission/awareness', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.clusterDeleteDecommissionAwareness0Query,
    response: { 200: 'CommonAcknowledgedResponseBase' },
    detail: {
      tags: [],
      description: 'Recommissions a decommissioned zone.',
      operationId: 'cluster.delete_decommission_awareness.0',
    },
  })
  .get(
    '/_cluster/decommission/awareness/:awareness_attribute_name/_status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ClusterModel.clusterGetDecommissionAwareness0Params,
      query: ClusterModel.clusterGetDecommissionAwareness0Query,
      response: { 200: ClusterModel.clusterGetDecommissionAwareness0Response200 },
      detail: {
        tags: [],
        description: 'Retrieves the decommission status for all zones.',
        operationId: 'cluster.get_decommission_awareness.0',
      },
    },
  )
  .put(
    '/_cluster/decommission/awareness/:awareness_attribute_name/:awareness_attribute_value',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ClusterModel.clusterPutDecommissionAwareness0Params,
      query: ClusterModel.clusterPutDecommissionAwareness0Query,
      response: { 200: 'CommonAcknowledgedResponseBase' },
      detail: {
        tags: [],
        description:
          'Decommissions a cluster zone based on awareness. This can greatly benefit multi-zone deployments, where awareness attributes can aid in applying new upgrades to a cluster in a controlled fashion.',
        operationId: 'cluster.put_decommission_awareness.0',
      },
    },
  )
  .get('/_cluster/health', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.clusterHealth0Query,
    response: { 200: 'ClusterHealthHealthResponseBody' },
    detail: {
      tags: [],
      description: 'Returns basic information about the health of the cluster.',
      operationId: 'cluster.health.0',
    },
  })
  .get('/_cluster/health/:index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.clusterHealth1Params,
    query: ClusterModel.clusterHealth1Query,
    response: { 200: 'ClusterHealthHealthResponseBody' },
    detail: {
      tags: [],
      description: 'Returns basic information about the health of the cluster.',
      operationId: 'cluster.health.1',
    },
  })
  .get('/_cluster/nodes/:node_id/hot_threads', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.nodesHotThreads2Params,
    query: ClusterModel.nodesHotThreads2Query,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns information about hot threads on each node in the cluster.',
      operationId: 'nodes.hot_threads.2',
    },
  })
  .get('/_cluster/nodes/hot_threads', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.nodesHotThreads0Query,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns information about hot threads on each node in the cluster.',
      operationId: 'nodes.hot_threads.0',
    },
  })
  .get('/_cluster/pending_tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.clusterPendingTasks0Query,
    response: { 200: ClusterModel.clusterPendingTasks0Response200 },
    detail: {
      tags: [],
      description:
        'Returns a list of pending cluster-level tasks, such as index creation, mapping updates,\nor new allocations.',
      operationId: 'cluster.pending_tasks.0',
    },
  })
  .post('/_cluster/reroute', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.clusterReroute0Query,
    body: ClusterModel.clusterReroute0Body,
    response: { 200: ClusterModel.clusterReroute0Response200 },
    detail: {
      tags: [],
      description: 'Allows to manually change the allocation of individual shards in the cluster.',
      operationId: 'cluster.reroute.0',
    },
  })
  .get('/_cluster/routing/awareness/:attribute/weights', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.clusterGetWeightedRouting0Params,
    query: ClusterModel.clusterGetWeightedRouting0Query,
    response: { 200: ClusterModel.clusterGetWeightedRouting0Response200 },
    detail: {
      tags: [],
      description: 'Fetches weighted shard routing weights.',
      operationId: 'cluster.get_weighted_routing.0',
    },
  })
  .put('/_cluster/routing/awareness/:attribute/weights', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.clusterPutWeightedRouting0Params,
    query: ClusterModel.clusterPutWeightedRouting0Query,
    body: ClusterModel.clusterPutWeightedRouting0Body,
    response: { 200: 'CommonAcknowledgedResponseBase' },
    detail: {
      tags: [],
      description: 'Updates weighted shard routing weights.',
      operationId: 'cluster.put_weighted_routing.0',
    },
  })
  .delete('/_cluster/routing/awareness/weights', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.clusterDeleteWeightedRouting0Query,
    body: ClusterModel.clusterDeleteWeightedRouting0Body,
    response: { 200: 'CommonAcknowledgedResponseBase' },
    detail: {
      tags: [],
      description: 'Delete weighted shard routing weights.',
      operationId: 'cluster.delete_weighted_routing.0',
    },
  })
  .get('/_cluster/settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.clusterGetSettings0Query,
    response: { 200: ClusterModel.clusterGetSettings0Response200 },
    detail: {
      tags: [],
      description: 'Returns cluster settings.',
      operationId: 'cluster.get_settings.0',
    },
  })
  .put('/_cluster/settings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.clusterPutSettings0Query,
    body: ClusterModel.clusterPutSettings0Body,
    response: { 200: ClusterModel.clusterPutSettings0Response200 },
    detail: {
      tags: [],
      description: 'Updates the cluster settings.',
      operationId: 'cluster.put_settings.0',
    },
  })
  .get('/_cluster/state', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.clusterState0Query,
    response: { 200: ClusterModel.clusterState0Response200 },
    detail: {
      tags: [],
      description: 'Returns comprehensive information about the state of the cluster.',
      operationId: 'cluster.state.0',
    },
  })
  .get('/_cluster/state/:metric', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.clusterState1Params,
    query: ClusterModel.clusterState1Query,
    response: { 200: ClusterModel.clusterState1Response200 },
    detail: {
      tags: [],
      description: 'Returns comprehensive information about the state of the cluster.',
      operationId: 'cluster.state.1',
    },
  })
  .get('/_cluster/state/:metric/:index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.clusterState2Params,
    query: ClusterModel.clusterState2Query,
    response: { 200: ClusterModel.clusterState2Response200 },
    detail: {
      tags: [],
      description: 'Returns comprehensive information about the state of the cluster.',
      operationId: 'cluster.state.2',
    },
  })
  .get('/_cluster/stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.clusterStats0Query,
    response: { 200: ClusterModel.clusterStats0Response200 },
    detail: {
      tags: [],
      description: 'Returns a high-level overview of cluster statistics.',
      operationId: 'cluster.stats.0',
    },
  })
  .get('/_cluster/stats/:metric/:index_metric/nodes/:node_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.clusterStats3Params,
    query: ClusterModel.clusterStats3Query,
    response: { 200: ClusterModel.clusterStats3Response200 },
    detail: {
      tags: [],
      description: 'Returns a high-level overview of cluster statistics.',
      operationId: 'cluster.stats.3',
    },
  })
  .get('/_cluster/stats/:metric/nodes/:node_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.clusterStats2Params,
    query: ClusterModel.clusterStats2Query,
    response: { 200: ClusterModel.clusterStats2Response200 },
    detail: {
      tags: [],
      description: 'Returns a high-level overview of cluster statistics.',
      operationId: 'cluster.stats.2',
    },
  })
  .get('/_cluster/stats/nodes/:node_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.clusterStats1Params,
    query: ClusterModel.clusterStats1Query,
    response: { 200: ClusterModel.clusterStats1Response200 },
    detail: {
      tags: [],
      description: 'Returns a high-level overview of cluster statistics.',
      operationId: 'cluster.stats.1',
    },
  })
  .post('/_cluster/voting_config_exclusions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.clusterPostVotingConfigExclusions0Query,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Updates the cluster voting configuration by excluding certain node IDs or names.',
      operationId: 'cluster.post_voting_config_exclusions.0',
    },
  })
  .delete('/_cluster/voting_config_exclusions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.clusterDeleteVotingConfigExclusions0Query,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Clears any cluster voting configuration exclusions.',
      operationId: 'cluster.delete_voting_config_exclusions.0',
    },
  })
  .get('/_cluster/nodes/hotthreads', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.nodesHotThreads0SupersededQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns information about hot threads on each node in the cluster.',
      operationId: 'nodes.hot_threads.0_superseded',
    },
  })
  .get('/_cluster/nodes/:node_id/hotthreads', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.nodesHotThreads2SupersededParams,
    query: ClusterModel.nodesHotThreads2SupersededQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns information about hot threads on each node in the cluster.',
      operationId: 'nodes.hot_threads.2_superseded',
    },
  })
