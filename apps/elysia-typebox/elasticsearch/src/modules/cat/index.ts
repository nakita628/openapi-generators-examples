import { Elysia } from 'elysia'
import {
  SpecUtilsStringifiedEpochTimeUnitSecondsSchema,
  SpecUtilsStringifieddoubleSchema,
  TypesByteSizeSchema,
  TypesDateTimeSchema,
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesEpochTimeUnitSecondsSchema,
  TypesHostSchema,
  TypesIdSchema,
  TypesIndexNameSchema,
  TypesIpSchema,
  TypesNameSchema,
  TypesNodeIdSchema,
  TypesPercentageSchema,
  TypesTimeOfDaySchema,
  TypesUnitMillisSchema,
  TypesUnitSecondsSchema,
  TypesVersionStringSchema,
  CatAliasesAliasesRecordSchema,
  CatAllocationAllocationRecordSchema,
  CatCircuitBreakerCircuitBreakerRecordSchema,
  CatComponentTemplatesComponentTemplateSchema,
  CatCountCountRecordSchema,
  CatFielddataFielddataRecordSchema,
  CatHealthHealthRecordSchema,
  CatIndicesIndicesRecordSchema,
  CatMasterMasterRecordSchema,
  CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema,
  CatMlDatafeedsDatafeedsRecordSchema,
  CatMlJobsJobsRecordSchema,
  CatMlTrainedModelsTrainedModelsRecordSchema,
  CatNodeattrsNodeAttributesRecordSchema,
  CatNodesNodesRecordSchema,
  CatPendingTasksPendingTasksRecordSchema,
  CatPluginsPluginsRecordSchema,
  CatRecoveryRecoveryRecordSchema,
  CatRepositoriesRepositoriesRecordSchema,
  CatSegmentsSegmentsRecordSchema,
  CatShardsShardsRecordSchema,
  CatSnapshotsSnapshotsRecordSchema,
  CatTasksTasksRecordSchema,
  CatTemplatesTemplatesRecordSchema,
  CatThreadPoolThreadPoolRecordSchema,
  CatTransformsTransformsRecordSchema,
  MlTypesCategorizationStatusSchema,
  MlTypesDatafeedStateSchema,
  MlTypesJobStateSchema,
  MlTypesMemoryStatusSchema,
  WatcherTypesHourAndMinuteSchema,
  WatcherTypesScheduleTimeOfDaySchema,
} from '../../components/schemas'
import { CatModel } from './model'

export const cat = new Elysia()
  .model({
    SpecUtilsStringifiedEpochTimeUnitSeconds: SpecUtilsStringifiedEpochTimeUnitSecondsSchema,
    SpecUtilsStringifieddouble: SpecUtilsStringifieddoubleSchema,
    TypesByteSize: TypesByteSizeSchema,
    TypesDateTime: TypesDateTimeSchema,
    TypesDuration: TypesDurationSchema,
    TypesEpochTimeUnitMillis: TypesEpochTimeUnitMillisSchema,
    TypesEpochTimeUnitSeconds: TypesEpochTimeUnitSecondsSchema,
    TypesHost: TypesHostSchema,
    TypesId: TypesIdSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesIp: TypesIpSchema,
    TypesName: TypesNameSchema,
    TypesNodeId: TypesNodeIdSchema,
    TypesPercentage: TypesPercentageSchema,
    TypesTimeOfDay: TypesTimeOfDaySchema,
    TypesUnitMillis: TypesUnitMillisSchema,
    TypesUnitSeconds: TypesUnitSecondsSchema,
    TypesVersionString: TypesVersionStringSchema,
    CatAliasesAliasesRecord: CatAliasesAliasesRecordSchema,
    CatAllocationAllocationRecord: CatAllocationAllocationRecordSchema,
    CatCircuitBreakerCircuitBreakerRecord: CatCircuitBreakerCircuitBreakerRecordSchema,
    CatComponentTemplatesComponentTemplate: CatComponentTemplatesComponentTemplateSchema,
    CatCountCountRecord: CatCountCountRecordSchema,
    CatFielddataFielddataRecord: CatFielddataFielddataRecordSchema,
    CatHealthHealthRecord: CatHealthHealthRecordSchema,
    CatIndicesIndicesRecord: CatIndicesIndicesRecordSchema,
    CatMasterMasterRecord: CatMasterMasterRecordSchema,
    CatMlDataFrameAnalyticsDataFrameAnalyticsRecord:
      CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema,
    CatMlDatafeedsDatafeedsRecord: CatMlDatafeedsDatafeedsRecordSchema,
    CatMlJobsJobsRecord: CatMlJobsJobsRecordSchema,
    CatMlTrainedModelsTrainedModelsRecord: CatMlTrainedModelsTrainedModelsRecordSchema,
    CatNodeattrsNodeAttributesRecord: CatNodeattrsNodeAttributesRecordSchema,
    CatNodesNodesRecord: CatNodesNodesRecordSchema,
    CatPendingTasksPendingTasksRecord: CatPendingTasksPendingTasksRecordSchema,
    CatPluginsPluginsRecord: CatPluginsPluginsRecordSchema,
    CatRecoveryRecoveryRecord: CatRecoveryRecoveryRecordSchema,
    CatRepositoriesRepositoriesRecord: CatRepositoriesRepositoriesRecordSchema,
    CatSegmentsSegmentsRecord: CatSegmentsSegmentsRecordSchema,
    CatShardsShardsRecord: CatShardsShardsRecordSchema,
    CatSnapshotsSnapshotsRecord: CatSnapshotsSnapshotsRecordSchema,
    CatTasksTasksRecord: CatTasksTasksRecordSchema,
    CatTemplatesTemplatesRecord: CatTemplatesTemplatesRecordSchema,
    CatThreadPoolThreadPoolRecord: CatThreadPoolThreadPoolRecordSchema,
    CatTransformsTransformsRecord: CatTransformsTransformsRecordSchema,
    MlTypesCategorizationStatus: MlTypesCategorizationStatusSchema,
    MlTypesDatafeedState: MlTypesDatafeedStateSchema,
    MlTypesJobState: MlTypesJobStateSchema,
    MlTypesMemoryStatus: MlTypesMemoryStatusSchema,
    WatcherTypesHourAndMinute: WatcherTypesHourAndMinuteSchema,
    WatcherTypesScheduleTimeOfDay: WatcherTypesScheduleTimeOfDaySchema,
  })
  .get('/_cat/aliases', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catAliasesQuery,
    response: { 200: CatModel.catAliasesResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get a compact list of aliases',
      description:
        "Get the cluster's index aliases, including filter and routing information.\nThis API does not return data stream aliases.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or the Kibana console. They are not intended for use by applications. For application consumption, use the aliases API.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n",
      operationId: 'cat-aliases',
    },
  })
  .get('/_cat/aliases/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catAliases1Params,
    query: CatModel.catAliases1Query,
    response: { 200: CatModel.catAliases1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get a compact list of aliases',
      description:
        "Get the cluster's index aliases, including filter and routing information.\nThis API does not return data stream aliases.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or the Kibana console. They are not intended for use by applications. For application consumption, use the aliases API.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n",
      operationId: 'cat-aliases-1',
    },
  })
  .get('/_cat/allocation', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catAllocationQuery,
    response: { 200: CatModel.catAllocationResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get shard allocation information',
      description:
        'Get a snapshot of the number of shards allocated to each data node and their disk space.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-allocation',
    },
  })
  .get('/_cat/allocation/:node_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catAllocation1Params,
    query: CatModel.catAllocation1Query,
    response: { 200: CatModel.catAllocation1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get shard allocation information',
      description:
        'Get a snapshot of the number of shards allocated to each data node and their disk space.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-allocation-1',
    },
  })
  .get('/_cat/circuit_breaker', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catCircuitBreakerQuery,
    response: { 200: CatModel.catCircuitBreakerResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get circuit breakers statistics',
      description:
        'IMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-circuit-breaker',
    },
  })
  .get('/_cat/circuit_breaker/:circuit_breaker_patterns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catCircuitBreaker1Params,
    query: CatModel.catCircuitBreaker1Query,
    response: { 200: CatModel.catCircuitBreaker1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get circuit breakers statistics',
      description:
        'IMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-circuit-breaker-1',
    },
  })
  .get('/_cat/component_templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catComponentTemplatesQuery,
    response: { 200: CatModel.catComponentTemplatesResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get a compact list of component templates',
      description:
        'Get information about component templates in a cluster.\nComponent templates are building blocks for constructing index templates that specify index mappings, settings, and aliases.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the get component template API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-component-templates',
    },
  })
  .get('/_cat/component_templates/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catComponentTemplates1Params,
    query: CatModel.catComponentTemplates1Query,
    response: { 200: CatModel.catComponentTemplates1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get a compact list of component templates',
      description:
        'Get information about component templates in a cluster.\nComponent templates are building blocks for constructing index templates that specify index mappings, settings, and aliases.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the get component template API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-component-templates-1',
    },
  })
  .get('/_cat/count', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CatModel.catCount1Query,
    body: CatModel.catCount1Body,
    response: { 200: CatModel.catCount1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get a document count',
      description:
        'Get quick access to a document count for a data stream, an index, or an entire cluster.\nThe document count only includes live documents, not deleted documents which have not yet been removed by the merge process.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the count API.\n\nNOTE: Starting in Elasticsearch 9.3.0, this endpoint also supports the `POST` method. This is primarily intended for project routing in serverless environments.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'cat-count-1',
    },
  })
  .post('/_cat/count', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CatModel.catCountQuery,
    body: CatModel.catCountBody,
    response: { 200: CatModel.catCountResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get a document count',
      description:
        'Get quick access to a document count for a data stream, an index, or an entire cluster.\nThe document count only includes live documents, not deleted documents which have not yet been removed by the merge process.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the count API.\n\nNOTE: Starting in Elasticsearch 9.3.0, this endpoint also supports the `POST` method. This is primarily intended for project routing in serverless environments.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'cat-count',
    },
  })
  .get('/_cat/count/:index', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CatModel.catCount3Params,
    query: CatModel.catCount3Query,
    body: CatModel.catCount3Body,
    response: { 200: CatModel.catCount3Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get a document count',
      description:
        'Get quick access to a document count for a data stream, an index, or an entire cluster.\nThe document count only includes live documents, not deleted documents which have not yet been removed by the merge process.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the count API.\n\nNOTE: Starting in Elasticsearch 9.3.0, this endpoint also supports the `POST` method. This is primarily intended for project routing in serverless environments.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'cat-count-3',
    },
  })
  .post('/_cat/count/:index', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CatModel.catCount2Params,
    query: CatModel.catCount2Query,
    body: CatModel.catCount2Body,
    response: { 200: CatModel.catCount2Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get a document count',
      description:
        'Get quick access to a document count for a data stream, an index, or an entire cluster.\nThe document count only includes live documents, not deleted documents which have not yet been removed by the merge process.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the count API.\n\nNOTE: Starting in Elasticsearch 9.3.0, this endpoint also supports the `POST` method. This is primarily intended for project routing in serverless environments.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'cat-count-2',
    },
  })
  .get('/_cat/fielddata', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catFielddataQuery,
    response: { 200: CatModel.catFielddataResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get field data cache information',
      description:
        'Get the amount of heap memory currently used by the field data cache on every data node in the cluster.\n\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the nodes stats API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-fielddata',
    },
  })
  .get('/_cat/fielddata/:fields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catFielddata1Params,
    query: CatModel.catFielddata1Query,
    response: { 200: CatModel.catFielddata1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get field data cache information',
      description:
        'Get the amount of heap memory currently used by the field data cache on every data node in the cluster.\n\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the nodes stats API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-fielddata-1',
    },
  })
  .get('/_cat/health', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catHealthQuery,
    response: { 200: CatModel.catHealthResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get a compact cluster health summary',
      description:
        'IMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the cluster health API.\nThis API is often used to check malfunctioning clusters.\nTo help you track cluster health alongside log files and alerting systems, the API returns timestamps in two formats:\n`HH:MM:SS`, which is human-readable but includes no date information;\n`Unix epoch time`, which is machine-sortable and includes date information.\nThe latter format is useful for cluster recoveries that take multiple days.\nYou can use the cat health API to verify cluster health across multiple nodes.\nYou also can use the API to track the recovery of a large cluster over a longer period of time.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-health',
    },
  })
  .get('/_cat', () => { throw new Error('Not implemented') }, {
    response: { 200: CatModel.catHelpResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get CAT help',
      description: 'Get help for the CAT APIs.',
      operationId: 'cat-help',
    },
  })
  .get('/_cat/indices', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catIndicesQuery,
    response: { 200: CatModel.catIndicesResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get a compact list of indices',
      description:
        'Get high-level information about indices in a cluster, including backing indices for data streams.\n\nUse this request to get the following information for each index in a cluster:\n- shard count\n- document count\n- deleted document count\n- primary store size\n- total store size of all shards, including shard replicas\n\nThese metrics are retrieved directly from Lucene, which Elasticsearch uses internally to power indexing and search. As a result, all document counts include hidden nested documents.\nTo get an accurate count of Elasticsearch documents, use the cat count or count APIs.\n\nNOTE: Storage metrics reported by this API reflect the post-compression size of the indices on disk. Because these values are calculated after Elasticsearch compresses the data and processes deletions, they are typically significantly smaller than the raw, uncompressed data volume ingested.\n\nIMPORTANT: For Elastic Cloud Serverless, ingest billing is based on the raw, uncompressed data volume, not the post-compression metrics reported here. To learn more, refer to [Elasticsearch billing dimensions](https://www.elastic.co/docs/deploy-manage/cloud-organization/billing/elasticsearch-billing-dimensions).\n\nCAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use an index endpoint.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-indices',
    },
  })
  .get('/_cat/indices/:index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catIndices1Params,
    query: CatModel.catIndices1Query,
    response: { 200: CatModel.catIndices1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get a compact list of indices',
      description:
        'Get high-level information about indices in a cluster, including backing indices for data streams.\n\nUse this request to get the following information for each index in a cluster:\n- shard count\n- document count\n- deleted document count\n- primary store size\n- total store size of all shards, including shard replicas\n\nThese metrics are retrieved directly from Lucene, which Elasticsearch uses internally to power indexing and search. As a result, all document counts include hidden nested documents.\nTo get an accurate count of Elasticsearch documents, use the cat count or count APIs.\n\nNOTE: Storage metrics reported by this API reflect the post-compression size of the indices on disk. Because these values are calculated after Elasticsearch compresses the data and processes deletions, they are typically significantly smaller than the raw, uncompressed data volume ingested.\n\nIMPORTANT: For Elastic Cloud Serverless, ingest billing is based on the raw, uncompressed data volume, not the post-compression metrics reported here. To learn more, refer to [Elasticsearch billing dimensions](https://www.elastic.co/docs/deploy-manage/cloud-organization/billing/elasticsearch-billing-dimensions).\n\nCAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use an index endpoint.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-indices-1',
    },
  })
  .get('/_cat/master', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catMasterQuery,
    response: { 200: CatModel.catMasterResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get master node information',
      description:
        'Get information about the master node, including the ID, bound IP address, and name.\n\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-master',
    },
  })
  .get('/_cat/ml/data_frame/analytics', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catMlDataFrameAnalyticsQuery,
    response: { 200: CatModel.catMlDataFrameAnalyticsResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get data frame analytics jobs',
      description:
        'Get configuration and usage information about data frame analytics jobs.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get data frame analytics jobs statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'cat-ml-data-frame-analytics',
    },
  })
  .get('/_cat/ml/data_frame/analytics/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catMlDataFrameAnalytics1Params,
    query: CatModel.catMlDataFrameAnalytics1Query,
    response: { 200: CatModel.catMlDataFrameAnalytics1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get data frame analytics jobs',
      description:
        'Get configuration and usage information about data frame analytics jobs.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get data frame analytics jobs statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'cat-ml-data-frame-analytics-1',
    },
  })
  .get('/_cat/ml/datafeeds', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catMlDatafeedsQuery,
    response: { 200: CatModel.catMlDatafeedsResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get datafeeds',
      description:
        'Get configuration and usage information about datafeeds.\nThis API returns a maximum of 10,000 datafeeds.\nIf the Elasticsearch security features are enabled, you must have `monitor_ml`, `monitor`, `manage_ml`, or `manage`\ncluster privileges to use this API.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get datafeed statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'cat-ml-datafeeds',
    },
  })
  .get('/_cat/ml/datafeeds/:datafeed_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catMlDatafeeds1Params,
    query: CatModel.catMlDatafeeds1Query,
    response: { 200: CatModel.catMlDatafeeds1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get datafeeds',
      description:
        'Get configuration and usage information about datafeeds.\nThis API returns a maximum of 10,000 datafeeds.\nIf the Elasticsearch security features are enabled, you must have `monitor_ml`, `monitor`, `manage_ml`, or `manage`\ncluster privileges to use this API.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get datafeed statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'cat-ml-datafeeds-1',
    },
  })
  .get('/_cat/ml/anomaly_detectors', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catMlJobsQuery,
    response: { 200: CatModel.catMlJobsResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get anomaly detection jobs',
      description:
        'Get configuration and usage information for anomaly detection jobs.\nThis API returns a maximum of 10,000 jobs.\nIf the Elasticsearch security features are enabled, you must have `monitor_ml`,\n`monitor`, `manage_ml`, or `manage` cluster privileges to use this API.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get anomaly detection job statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'cat-ml-jobs',
    },
  })
  .get('/_cat/ml/anomaly_detectors/:job_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catMlJobs1Params,
    query: CatModel.catMlJobs1Query,
    response: { 200: CatModel.catMlJobs1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get anomaly detection jobs',
      description:
        'Get configuration and usage information for anomaly detection jobs.\nThis API returns a maximum of 10,000 jobs.\nIf the Elasticsearch security features are enabled, you must have `monitor_ml`,\n`monitor`, `manage_ml`, or `manage` cluster privileges to use this API.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get anomaly detection job statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'cat-ml-jobs-1',
    },
  })
  .get('/_cat/ml/trained_models', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catMlTrainedModelsQuery,
    response: { 200: CatModel.catMlTrainedModelsResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get trained models',
      description:
        'Get configuration and usage information about inference trained models.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get trained models statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'cat-ml-trained-models',
    },
  })
  .get('/_cat/ml/trained_models/:model_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catMlTrainedModels1Params,
    query: CatModel.catMlTrainedModels1Query,
    response: { 200: CatModel.catMlTrainedModels1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get trained models',
      description:
        'Get configuration and usage information about inference trained models.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get trained models statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'cat-ml-trained-models-1',
    },
  })
  .get('/_cat/nodeattrs', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catNodeattrsQuery,
    response: { 200: CatModel.catNodeattrsResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get node attribute information',
      description:
        'Get information about custom node attributes.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-nodeattrs',
    },
  })
  .get('/_cat/nodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catNodesQuery,
    response: { 200: CatModel.catNodesResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get a compact list of nodes',
      description:
        'Get information about the nodes in a cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-nodes',
    },
  })
  .get('/_cat/pending_tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catPendingTasksQuery,
    response: { 200: CatModel.catPendingTasksResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get pending task information',
      description:
        'Get information about cluster-level changes that have not yet taken effect.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the pending cluster tasks API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-pending-tasks',
    },
  })
  .get('/_cat/plugins', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catPluginsQuery,
    response: { 200: CatModel.catPluginsResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get plugin information',
      description:
        'Get a list of plugins running on each node of a cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-plugins',
    },
  })
  .get('/_cat/recovery', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catRecoveryQuery,
    response: { 200: CatModel.catRecoveryResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get shard recovery information',
      description:
        'Get information about ongoing and completed shard recoveries.\nShard recovery is the process of initializing a shard copy, such as restoring a primary shard from a snapshot or syncing a replica shard from a primary shard. When a shard recovery completes, the recovered shard is available for search and indexing.\nFor data streams, the API returns information about the stream’s backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the index recovery API.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-recovery',
    },
  })
  .get('/_cat/recovery/:index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catRecovery1Params,
    query: CatModel.catRecovery1Query,
    response: { 200: CatModel.catRecovery1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get shard recovery information',
      description:
        'Get information about ongoing and completed shard recoveries.\nShard recovery is the process of initializing a shard copy, such as restoring a primary shard from a snapshot or syncing a replica shard from a primary shard. When a shard recovery completes, the recovered shard is available for search and indexing.\nFor data streams, the API returns information about the stream’s backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the index recovery API.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-recovery-1',
    },
  })
  .get('/_cat/repositories', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catRepositoriesQuery,
    response: { 200: CatModel.catRepositoriesResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get a compact list of snapshot repositories',
      description:
        'Get a list of snapshot repositories for a cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the get snapshot repository API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_snapshot`\n',
      operationId: 'cat-repositories',
    },
  })
  .get('/_cat/segments', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catSegmentsQuery,
    response: { 200: CatModel.catSegmentsResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get segment information',
      description:
        'Get low-level information about the Lucene segments in index shards.\nFor data streams, the API returns information about the backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the index segments API.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-segments',
    },
  })
  .get('/_cat/segments/:index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catSegments1Params,
    query: CatModel.catSegments1Query,
    response: { 200: CatModel.catSegments1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get segment information',
      description:
        'Get low-level information about the Lucene segments in index shards.\nFor data streams, the API returns information about the backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the index segments API.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-segments-1',
    },
  })
  .get('/_cat/shards', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catShardsQuery,
    response: { 200: CatModel.catShardsResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get shard information',
      description:
        'Get information about the shards in a cluster.\nFor data streams, the API returns information about the backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-shards',
    },
  })
  .get('/_cat/shards/:index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catShards1Params,
    query: CatModel.catShards1Query,
    response: { 200: CatModel.catShards1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get shard information',
      description:
        'Get information about the shards in a cluster.\nFor data streams, the API returns information about the backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-shards-1',
    },
  })
  .get('/_cat/snapshots', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catSnapshotsQuery,
    response: { 200: CatModel.catSnapshotsResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get a compact list of snapshots',
      description:
        'Get information about the snapshots stored in one or more repositories.\nA snapshot is a backup of an index or running Elasticsearch cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the get snapshot API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_snapshot`\n',
      operationId: 'cat-snapshots',
    },
  })
  .get('/_cat/snapshots/:repository', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catSnapshots1Params,
    query: CatModel.catSnapshots1Query,
    response: { 200: CatModel.catSnapshots1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get a compact list of snapshots',
      description:
        'Get information about the snapshots stored in one or more repositories.\nA snapshot is a backup of an index or running Elasticsearch cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the get snapshot API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_snapshot`\n',
      operationId: 'cat-snapshots-1',
    },
  })
  .get('/_cat/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catTasksQuery,
    response: { 200: CatModel.catTasksResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get a compact list of running tasks',
      description:
        'Get information about tasks currently running in the cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the task management API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-tasks',
    },
  })
  .get('/_cat/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catTemplatesQuery,
    response: { 200: CatModel.catTemplatesResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get index template information',
      description:
        'Get information about the index templates in a cluster.\nYou can use index templates to apply index settings and field mappings to new indices at creation.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the get index template API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-templates',
    },
  })
  .get('/_cat/templates/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catTemplates1Params,
    query: CatModel.catTemplates1Query,
    response: { 200: CatModel.catTemplates1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get index template information',
      description:
        'Get information about the index templates in a cluster.\nYou can use index templates to apply index settings and field mappings to new indices at creation.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the get index template API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-templates-1',
    },
  })
  .get('/_cat/thread_pool', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catThreadPoolQuery,
    response: { 200: CatModel.catThreadPoolResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get thread pool statistics',
      description:
        'Get thread pool statistics for each node in a cluster.\nReturned information includes all built-in thread pools and custom thread pools.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-thread-pool',
    },
  })
  .get('/_cat/thread_pool/:thread_pool_patterns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catThreadPool1Params,
    query: CatModel.catThreadPool1Query,
    response: { 200: CatModel.catThreadPool1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get thread pool statistics',
      description:
        'Get thread pool statistics for each node in a cluster.\nReturned information includes all built-in thread pools and custom thread pools.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cat-thread-pool-1',
    },
  })
  .get('/_cat/transforms', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatModel.catTransformsQuery,
    response: { 200: CatModel.catTransformsResponse200 },
    detail: {
      tags: ['cat'],
      summary: 'Get transform information',
      description:
        'Get configuration and usage information about transforms.\n\nCAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get transform statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_transform`\n',
      operationId: 'cat-transforms',
    },
  })
  .get('/_cat/transforms/:transform_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatModel.catTransforms1Params,
    query: CatModel.catTransforms1Query,
    response: { 200: CatModel.catTransforms1Response200 },
    detail: {
      tags: ['cat'],
      summary: 'Get transform information',
      description:
        'Get configuration and usage information about transforms.\n\nCAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get transform statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_transform`\n',
      operationId: 'cat-transforms-1',
    },
  })
