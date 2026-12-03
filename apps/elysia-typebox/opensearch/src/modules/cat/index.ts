import { Elysia, t } from 'elysia'
import {
  CommonDateTimeSchema,
  CommonDurationSchema,
  CommonHostSchema,
  CommonHumanReadableByteCountSchema,
  CommonIdSchema,
  CommonIndexNameSchema,
  CommonIpSchema,
  CommonNameSchema,
  CommonNodeIdSchema,
  CommonPercentageStringSchema,
  CommonStringifiedEpochTimeUnitMillisSchema,
  CommonStringifiedEpochTimeUnitSecondsSchema,
  CommonTimeOfDaySchema,
  CommonUnitMillisSchema,
  CommonUnitSecondsSchema,
  CommonVersionStringSchema,
  CatAliasesAliasesRecordSchema,
  CatAllocationAllocationRecordSchema,
  CatClusterManagerClusterManagerRecordSchema,
  CatCountCountRecordSchema,
  CatFielddataFielddataRecordSchema,
  CatHealthHealthRecordSchema,
  CatIndicesIndicesRecordSchema,
  CatMasterMasterRecordSchema,
  CatNodeattrsNodeAttributesRecordSchema,
  CatNodesNodesRecordSchema,
  CatPendingTasksPendingTasksRecordSchema,
  CatPluginsPluginsRecordSchema,
  CatRecoveryRecoveryRecordSchema,
  CatRepositoriesRepositoriesRecordSchema,
  CatSegmentReplicationSegmentReplicationRecordSchema,
  CatSegmentsSegmentsRecordSchema,
  CatShardsShardsRecordSchema,
  CatSnapshotsSnapshotsRecordSchema,
  CatTasksTasksRecordSchema,
  CatTemplatesTemplatesRecordSchema,
  CatThreadPoolThreadPoolRecordSchema,
} from '../../components/schemas'
import { CatModel } from './model'

export const cat = new Elysia()
  .model({
    CommonDateTime: CommonDateTimeSchema,
    CommonDuration: CommonDurationSchema,
    CommonHost: CommonHostSchema,
    CommonHumanReadableByteCount: CommonHumanReadableByteCountSchema,
    CommonId: CommonIdSchema,
    CommonIndexName: CommonIndexNameSchema,
    CommonIp: CommonIpSchema,
    CommonName: CommonNameSchema,
    CommonNodeId: CommonNodeIdSchema,
    CommonPercentageString: CommonPercentageStringSchema,
    CommonStringifiedEpochTimeUnitMillis: CommonStringifiedEpochTimeUnitMillisSchema,
    CommonStringifiedEpochTimeUnitSeconds: CommonStringifiedEpochTimeUnitSecondsSchema,
    CommonTimeOfDay: CommonTimeOfDaySchema,
    CommonUnitMillis: CommonUnitMillisSchema,
    CommonUnitSeconds: CommonUnitSecondsSchema,
    CommonVersionString: CommonVersionStringSchema,
    CatAliasesAliasesRecord: CatAliasesAliasesRecordSchema,
    CatAllocationAllocationRecord: CatAllocationAllocationRecordSchema,
    CatClusterManagerClusterManagerRecord: CatClusterManagerClusterManagerRecordSchema,
    CatCountCountRecord: CatCountCountRecordSchema,
    CatFielddataFielddataRecord: CatFielddataFielddataRecordSchema,
    CatHealthHealthRecord: CatHealthHealthRecordSchema,
    CatIndicesIndicesRecord: CatIndicesIndicesRecordSchema,
    CatMasterMasterRecord: CatMasterMasterRecordSchema,
    CatNodeattrsNodeAttributesRecord: CatNodeattrsNodeAttributesRecordSchema,
    CatNodesNodesRecord: CatNodesNodesRecordSchema,
    CatPendingTasksPendingTasksRecord: CatPendingTasksPendingTasksRecordSchema,
    CatPluginsPluginsRecord: CatPluginsPluginsRecordSchema,
    CatRecoveryRecoveryRecord: CatRecoveryRecoveryRecordSchema,
    CatRepositoriesRepositoriesRecord: CatRepositoriesRepositoriesRecordSchema,
    CatSegmentReplicationSegmentReplicationRecord:
      CatSegmentReplicationSegmentReplicationRecordSchema,
    CatSegmentsSegmentsRecord: CatSegmentsSegmentsRecordSchema,
    CatShardsShardsRecord: CatShardsShardsRecordSchema,
    CatSnapshotsSnapshotsRecord: CatSnapshotsSnapshotsRecordSchema,
    CatTasksTasksRecord: CatTasksTasksRecordSchema,
    CatTemplatesTemplatesRecord: CatTemplatesTemplatesRecordSchema,
    CatThreadPoolThreadPoolRecord: CatThreadPoolThreadPoolRecordSchema,
  })
  .get('/_cat', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catHelp0Query,
    response: { 200: t.Void() },
    detail: { tags: [], description: 'Returns help for the Cat APIs.', operationId: 'cat.help.0' },
  })
  .get('/_cat/aliases', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catAliases0Query,
    response: { 200: CatModel.catAliases0Response200 },
    detail: {
      tags: [],
      description:
        'Shows information about aliases currently configured to indexes, including filter and routing information.',
      operationId: 'cat.aliases.0',
    },
  })
  .get('/_cat/aliases/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catAliases1Params,
    query: CatModel.catAliases1Query,
    response: { 200: CatModel.catAliases1Response200 },
    detail: {
      tags: [],
      description:
        'Shows information about aliases currently configured to indexes, including filter and routing information.',
      operationId: 'cat.aliases.1',
    },
  })
  .get('/_cat/allocation', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catAllocation0Query,
    response: { 200: CatModel.catAllocation0Response200 },
    detail: {
      tags: [],
      description:
        'Provides a snapshot of how many shards are allocated to each data node and how much disk space they are using.',
      operationId: 'cat.allocation.0',
    },
  })
  .get('/_cat/allocation/:node_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catAllocation1Params,
    query: CatModel.catAllocation1Query,
    response: { 200: CatModel.catAllocation1Response200 },
    detail: {
      tags: [],
      description:
        'Provides a snapshot of how many shards are allocated to each data node and how much disk space they are using.',
      operationId: 'cat.allocation.1',
    },
  })
  .get('/_cat/cluster_manager', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catClusterManager0Query,
    response: { 200: CatModel.catClusterManager0Response200 },
    detail: {
      tags: [],
      description: 'Returns information about the cluster-manager node.',
      operationId: 'cat.cluster_manager.0',
    },
  })
  .get('/_cat/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catCount0Query,
    response: { 200: CatModel.catCount0Response200 },
    detail: {
      tags: [],
      description:
        'Provides quick access to the document count of the entire cluster or of an individual index.',
      operationId: 'cat.count.0',
    },
  })
  .get('/_cat/count/:index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catCount1Params,
    query: CatModel.catCount1Query,
    response: { 200: CatModel.catCount1Response200 },
    detail: {
      tags: [],
      description:
        'Provides quick access to the document count of the entire cluster or of an individual index.',
      operationId: 'cat.count.1',
    },
  })
  .get('/_cat/fielddata', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catFielddata0Query,
    response: { 200: CatModel.catFielddata0Response200 },
    detail: {
      tags: [],
      description:
        'Shows how much heap memory is currently being used by field data on every data node in the cluster.',
      operationId: 'cat.fielddata.0',
    },
  })
  .get('/_cat/fielddata/:fields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catFielddata1Params,
    query: CatModel.catFielddata1Query,
    response: { 200: CatModel.catFielddata1Response200 },
    detail: {
      tags: [],
      description:
        'Shows how much heap memory is currently being used by field data on every data node in the cluster.',
      operationId: 'cat.fielddata.1',
    },
  })
  .get('/_cat/health', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catHealth0Query,
    response: { 200: CatModel.catHealth0Response200 },
    detail: {
      tags: [],
      description: 'Returns a concise representation of the cluster health.',
      operationId: 'cat.health.0',
    },
  })
  .get('/_cat/indices', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catIndices0Query,
    response: { 200: CatModel.catIndices0Response200 },
    detail: {
      tags: [],
      description:
        'Lists information related to indexes, that is, how much disk space they are using, how many shards they have, their health status, and so on.',
      operationId: 'cat.indices.0',
    },
  })
  .get('/_cat/indices/:index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catIndices1Params,
    query: CatModel.catIndices1Query,
    response: { 200: CatModel.catIndices1Response200 },
    detail: {
      tags: [],
      description:
        'Lists information related to indexes, that is, how much disk space they are using, how many shards they have, their health status, and so on.',
      operationId: 'cat.indices.1',
    },
  })
  .get('/_cat/master', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catMaster0Query,
    response: { 200: CatModel.catMaster0Response200 },
    detail: {
      tags: [],
      description: 'Returns information about the cluster-manager node.',
      operationId: 'cat.master.0',
    },
  })
  .get('/_cat/nodeattrs', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catNodeattrs0Query,
    response: { 200: CatModel.catNodeattrs0Response200 },
    detail: {
      tags: [],
      description: 'Returns information about custom node attributes.',
      operationId: 'cat.nodeattrs.0',
    },
  })
  .get('/_cat/nodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catNodes0Query,
    response: { 200: CatModel.catNodes0Response200 },
    detail: {
      tags: [],
      description: 'Returns basic statistics about the performance of cluster nodes.',
      operationId: 'cat.nodes.0',
    },
  })
  .get('/_cat/pending_tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catPendingTasks0Query,
    response: { 200: CatModel.catPendingTasks0Response200 },
    detail: {
      tags: [],
      description: "Returns a concise representation of the cluster's pending tasks.",
      operationId: 'cat.pending_tasks.0',
    },
  })
  .get('/_cat/pit_segments', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CatModel.catPitSegments0Query,
    body: CatModel.catPitSegments0Body,
    response: { 200: CatModel.catPitSegments0Response200 },
    detail: {
      tags: [],
      description: 'Lists one or several CAT point-in-time segments.',
      operationId: 'cat.pit_segments.0',
    },
  })
  .get('/_cat/pit_segments/_all', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catAllPitSegments0Query,
    response: { 200: CatModel.catAllPitSegments0Response200 },
    detail: {
      tags: [],
      description: 'Lists all active CAT point-in-time segments.',
      operationId: 'cat.all_pit_segments.0',
    },
  })
  .get('/_cat/plugins', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catPlugins0Query,
    response: { 200: CatModel.catPlugins0Response200 },
    detail: {
      tags: [],
      description:
        'Returns information about the names, components, and versions of the installed plugins.',
      operationId: 'cat.plugins.0',
    },
  })
  .get('/_cat/recovery', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catRecovery0Query,
    response: { 200: CatModel.catRecovery0Response200 },
    detail: {
      tags: [],
      description: 'Returns all completed and ongoing index and shard recoveries.',
      operationId: 'cat.recovery.0',
    },
  })
  .get('/_cat/recovery/:index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catRecovery1Params,
    query: CatModel.catRecovery1Query,
    response: { 200: CatModel.catRecovery1Response200 },
    detail: {
      tags: [],
      description: 'Returns all completed and ongoing index and shard recoveries.',
      operationId: 'cat.recovery.1',
    },
  })
  .get('/_cat/repositories', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catRepositories0Query,
    response: { 200: CatModel.catRepositories0Response200 },
    detail: {
      tags: [],
      description: 'Returns information about all snapshot repositories for a cluster.',
      operationId: 'cat.repositories.0',
    },
  })
  .get('/_cat/segment_replication', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catSegmentReplication0Query,
    response: { 200: CatModel.catSegmentReplication0Response200 },
    detail: {
      tags: [],
      description:
        'Returns information about active and last-completed segment replication events on each replica shard, including related shard-level metrics. \nThese metrics provide information about how far behind the primary shard the replicas are lagging.',
      operationId: 'cat.segment_replication.0',
    },
  })
  .get('/_cat/segment_replication/:index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catSegmentReplication1Params,
    query: CatModel.catSegmentReplication1Query,
    response: { 200: CatModel.catSegmentReplication1Response200 },
    detail: {
      tags: [],
      description:
        'Returns information about active and last-completed segment replication events on each replica shard, including related shard-level metrics. \nThese metrics provide information about how far behind the primary shard the replicas are lagging.',
      operationId: 'cat.segment_replication.1',
    },
  })
  .get('/_cat/segments', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catSegments0Query,
    response: { 200: CatModel.catSegments0Response200 },
    detail: {
      tags: [],
      description: 'Provides low-level information about the segments in the shards of an index.',
      operationId: 'cat.segments.0',
    },
  })
  .get('/_cat/segments/:index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catSegments1Params,
    query: CatModel.catSegments1Query,
    response: { 200: CatModel.catSegments1Response200 },
    detail: {
      tags: [],
      description: 'Provides low-level information about the segments in the shards of an index.',
      operationId: 'cat.segments.1',
    },
  })
  .get('/_cat/shards', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catShards0Query,
    response: { 200: CatModel.catShards0Response200 },
    detail: {
      tags: [],
      description:
        'Lists the states of all primary and replica shards and how they are distributed.',
      operationId: 'cat.shards.0',
    },
  })
  .get('/_cat/shards/:index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catShards1Params,
    query: CatModel.catShards1Query,
    response: { 200: CatModel.catShards1Response200 },
    detail: {
      tags: [],
      description:
        'Lists the states of all primary and replica shards and how they are distributed.',
      operationId: 'cat.shards.1',
    },
  })
  .get('/_cat/snapshots', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catSnapshots0Query,
    response: { 200: CatModel.catSnapshots0Response200 },
    detail: {
      tags: [],
      description: 'Lists all of the snapshots stored in a specific repository.',
      operationId: 'cat.snapshots.0',
    },
  })
  .get('/_cat/snapshots/:repository', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catSnapshots1Params,
    query: CatModel.catSnapshots1Query,
    response: { 200: CatModel.catSnapshots1Response200 },
    detail: {
      tags: [],
      description: 'Lists all of the snapshots stored in a specific repository.',
      operationId: 'cat.snapshots.1',
    },
  })
  .get('/_cat/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catTasks0Query,
    response: { 200: CatModel.catTasks0Response200 },
    detail: {
      tags: [],
      description: 'Lists the progress of all tasks currently running on the cluster.',
      operationId: 'cat.tasks.0',
    },
  })
  .get('/_cat/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catTemplates0Query,
    response: { 200: CatModel.catTemplates0Response200 },
    detail: {
      tags: [],
      description:
        'Lists the names, patterns, order numbers, and version numbers of index templates.',
      operationId: 'cat.templates.0',
    },
  })
  .get('/_cat/templates/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catTemplates1Params,
    query: CatModel.catTemplates1Query,
    response: { 200: CatModel.catTemplates1Response200 },
    detail: {
      tags: [],
      description:
        'Lists the names, patterns, order numbers, and version numbers of index templates.',
      operationId: 'cat.templates.1',
    },
  })
  .get('/_cat/thread_pool', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catThreadPool0Query,
    response: { 200: CatModel.catThreadPool0Response200 },
    detail: {
      tags: [],
      description:
        'Returns cluster-wide thread pool statistics per node.\nBy default the active, queued, and rejected statistics are returned for all thread pools.',
      operationId: 'cat.thread_pool.0',
    },
  })
  .get('/_cat/thread_pool/:thread_pool_patterns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catThreadPool1Params,
    query: CatModel.catThreadPool1Query,
    response: { 200: CatModel.catThreadPool1Response200 },
    detail: {
      tags: [],
      description:
        'Returns cluster-wide thread pool statistics per node.\nBy default the active, queued, and rejected statistics are returned for all thread pools.',
      operationId: 'cat.thread_pool.1',
    },
  })
