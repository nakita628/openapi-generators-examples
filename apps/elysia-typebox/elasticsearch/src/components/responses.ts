import { t } from 'elysia'
import {
  AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema,
  AsyncSearchTypesAsyncSearchResponseExceptionSchema,
  CatAliasesAliasesRecordSchema,
  CatAllocationAllocationRecordSchema,
  CatCircuitBreakerCircuitBreakerRecordSchema,
  CatComponentTemplatesComponentTemplateSchema,
  CatCountCountRecordSchema,
  CatFielddataFielddataRecordSchema,
  CatIndicesIndicesRecordSchema,
  CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema,
  CatMlDatafeedsDatafeedsRecordSchema,
  CatMlJobsJobsRecordSchema,
  CatMlTrainedModelsTrainedModelsRecordSchema,
  CatRecoveryRecoveryRecordSchema,
  CatSegmentsSegmentsRecordSchema,
  CatShardsShardsRecordSchema,
  CatSnapshotsSnapshotsRecordSchema,
  CatTemplatesTemplatesRecordSchema,
  CatThreadPoolThreadPoolRecordSchema,
  CatTransformsTransformsRecordSchema,
  CcrGetAutoFollowPatternAutoFollowPatternSchema,
  ClusterAllocationExplainAllocationDecisionSchema,
  ClusterAllocationExplainClusterInfoSchema,
  ClusterAllocationExplainCurrentNodeSchema,
  ClusterAllocationExplainDecisionSchema,
  ClusterAllocationExplainNodeAllocationExplanationSchema,
  ClusterAllocationExplainUnassignedInformationSchema,
  ClusterHealthHealthResponseBodySchema,
  ClusterStatsStatsResponseBaseSchema,
  ClusterTypesComponentTemplateSchema,
  EnrichTypesSummarySchema,
  EqlTypesEqlSearchResponseBaseSchema,
  EsqlTypesESQLDataSourceSchema,
  EsqlTypesESQLDatasetSchema,
  EsqlTypesESQLViewSchema,
  GlobalBulkResponseItemSchema,
  GlobalExplainExplanationDetailSchema,
  GlobalFieldCapsFieldCapabilitySchema,
  GlobalHealthReportIndicatorHealthStatusSchema,
  GlobalHealthReportIndicatorsSchema,
  GlobalKnnEvalKnnEvalFailureSchema,
  GlobalKnnEvalKnnEvalQuerySourceSummarySchema,
  GlobalKnnEvalKnnEvalReportedSettingsSchema,
  GlobalKnnEvalKnnEvalResultSchema,
  GlobalKnnEvalKnnEvalVectorOpsKindSchema,
  GlobalMgetResponseItemSchema,
  GlobalMsearchMultiSearchResultSchema,
  GlobalMsearchResponseItemSchema,
  GlobalMtermvectorsTermVectorsResultSchema,
  GlobalRankEvalRankEvalMetricDetailSchema,
  GlobalSearchResponseBodySchema,
  GlobalSearchShardsSearchShardsNodeAttributesSchema,
  GlobalSearchShardsShardStoreIndexSchema,
  GlobalSearchTypesHitsMetadataSchema,
  GlobalSearchTypesProfileSchema,
  GlobalSearchTypesSourceConfigSchema,
  GlobalSearchTypesSuggestSchema,
  GlobalSearchTypesTrackHitsSchema,
  GlobalTermvectorsTermVectorSchema,
  GraphTypesConnectionSchema,
  GraphTypesVertexSchema,
  IlmGetLifecycleLifecycleSchema,
  IndicesAnalyzeAnalyzeDetailSchema,
  IndicesAnalyzeAnalyzeTokenSchema,
  IndicesDataStreamsStatsDataStreamsStatsItemSchema,
  IndicesForcemergeTypesForceMergeResponseBodySchema,
  IndicesGetAliasTypesIndexAliasesSchema,
  IndicesGetAliasTypesNotFoundAliasesSchema,
  IndicesGetFieldMappingTypeFieldMappingsSchema,
  IndicesGetIndexTemplateIndexTemplateItemSchema,
  IndicesGetMappingIndexMappingRecordSchema,
  IndicesRecoveryRecoveryStatusSchema,
  IndicesReloadSearchAnalyzersReloadResultSchema,
  IndicesResolveClusterResolveClusterInfoSchema,
  IndicesResolveIndexResolveIndexAliasItemSchema,
  IndicesResolveIndexResolveIndexDataStreamsItemSchema,
  IndicesResolveIndexResolveIndexItemSchema,
  IndicesSegmentsIndexSegmentSchema,
  IndicesShardStoresIndicesShardStoresSchema,
  IndicesSimulateTemplateOverlappingSchema,
  IndicesSimulateTemplateTemplateSchema,
  IndicesStatsIndicesStatsSchema,
  IndicesTypesAliasesResponseBodySchema,
  IndicesTypesDataStreamSchema,
  IndicesTypesIndexStateSchema,
  IndicesTypesTemplateMappingSchema,
  IndicesValidateQueryIndicesValidationExplanationSchema,
  InferenceTypesDeleteInferenceEndpointResultSchema,
  InferenceTypesInferenceEndpointInfoSchema,
  InferenceTypesInferenceResultSchema,
  IngestGetGeoipDatabaseDatabaseConfigurationMetadataSchema,
  IngestGetIpLocationDatabaseDatabaseConfigurationMetadataSchema,
  IngestTypesPipelineConfigSchema,
  IngestTypesPipelineSchema,
  IngestTypesSimulateDocumentResultSchema,
  LicensePostAcknowledgementSchema,
  LicenseTypesLicenseStatusSchema,
  LogstashTypesPipelineSchema,
  MigrationDeprecationsDeprecationSchema,
  MlGetCalendarsCalendarSchema,
  MlGetMemoryStatsMemorySchema,
  MlTypesAnomalySchema,
  MlTypesBucketSummarySchema,
  MlTypesCategorySchema,
  MlTypesDatafeedSchema,
  MlTypesDatafeedStatsSchema,
  MlTypesDataframeAnalyticsFieldSelectionSchema,
  MlTypesDataframeAnalyticsMemoryEstimationSchema,
  MlTypesDataframeAnalyticsSchema,
  MlTypesDataframeAnalyticsSummarySchema,
  MlTypesFilterSchema,
  MlTypesInfluencerSchema,
  MlTypesJobSchema,
  MlTypesJobStatsSchema,
  MlTypesModelSnapshotSchema,
  MlTypesOverallBucketSchema,
  MlTypesTrainedModelConfigSchema,
  MlTypesTrainedModelStatsSchema,
  NodesInfoResponseBaseSchema,
  NodesReloadSecureSettingsResponseBaseSchema,
  NodesStatsResponseBaseSchema,
  NodesUsageResponseBaseSchema,
  PrometheusMetadataMetricMetadataSchema,
  PrometheusQueryExemplarsExemplarSeriesSchema,
  PrometheusStatusBuildinfoBuildInfoSchema,
  PrometheusTypesErrorBodySchema,
  PrometheusTypesQueryResultSchema,
  RollupGetJobsRollupJobSchema,
  RollupGetRollupCapsRollupCapabilitiesSchema,
  SearchApplicationTypesAnalyticsCollectionSchema,
  SearchableSnapshotsCacheStatsNodeSchema,
  SecurityCreateServiceTokenTokenSchema,
  SecurityGetRoleRoleSchema,
  SecurityGetServiceAccountsServiceAccountInfoSchema,
  SecurityHasPrivilegesApplicationsPrivilegesSchema,
  SecurityHasPrivilegesPrivilegesSchema,
  SecurityHasPrivilegesUserProfileHasPrivilegesUserProfileErrorsSchema,
  SecurityPutPrivilegesActionsSchema,
  SecurityQueryApiKeysApiKeyAggregateSchema,
  SecurityQueryRoleQueryRoleSchema,
  SecurityQueryUserQueryUserSchema,
  SecuritySuggestUserProfilesTotalUserProfilesSchema,
  SecurityTypesApiKeySchema,
  SecurityTypesCreatedStatusSchema,
  SecurityTypesRoleMappingSchema,
  SecurityTypesUserProfileIdSchema,
  SecurityTypesUserProfileSchema,
  SecurityTypesUserSchema,
  SimulateIngestSimulateIngestDocumentResultSchema,
  SlmTypesSnapshotLifecycleSchema,
  SnapshotTypesRepositorySchema,
  SnapshotTypesSnapshotInfoSchema,
  SnapshotTypesStatusSchema,
  SqlTypesColumnSchema,
  SqlTypesRowSchema,
  TasksTypesTaskListResponseBaseSchema,
  TextStructureTestGrokPatternMatchedTextSchema,
  TextStructureTypesEcsCompatibilityTypeSchema,
  TextStructureTypesFieldStatSchema,
  TextStructureTypesFormatTypeSchema,
  TransformGetTransformTransformSummarySchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesAggregationsAggregateSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesByteSizeSchema,
  TypesClusterStatisticsSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesErrorResponseBaseSchema,
  TypesFieldSchema,
  TypesGrokPatternSchema,
  TypesIdSchema,
  TypesIndexNameSchema,
  TypesIndicesResponseBaseSchema,
  TypesIndicesSchema,
  TypesInlineGetSchema,
  TypesMapboxVectorTilesSchema,
  TypesMappingTypeMappingSchema,
  TypesNameSchema,
  TypesNodeShardSchema,
  TypesNodeStatisticsSchema,
  TypesQueryDslFieldAndFormatSchema,
  TypesQueryDslQueryContainerSchema,
  TypesResultSchema,
  TypesScrollIdSchema,
  TypesSequenceNumberSchema,
  TypesShardFailureSchema,
  TypesShardStatisticsSchema,
  TypesShardsOperationResponseBaseSchema,
  TypesSortSchema,
  TypesTaskIdSchema,
  TypesUsernameSchema,
  TypesVersionNumberSchema,
  TypesWriteResponseBaseSchema,
  WatcherExecuteWatchWatchRecordSchema,
  WatcherStatsWatcherNodeStatsSchema,
  WatcherTypesActivationStatusSchema,
  WatcherTypesQueryWatchSchema,
  WatcherTypesWatchStatusSchema,
} from './schemas'

export const AsyncSearchSubmit200ResponseSchema =
  AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema

export const AsyncSearchSubmit404ResponseSchema = AsyncSearchTypesAsyncSearchResponseExceptionSchema

export const AsyncSearchSubmit400ResponseSchema = AsyncSearchTypesAsyncSearchResponseExceptionSchema

export const AsyncSearchSubmit500ResponseSchema = AsyncSearchTypesAsyncSearchResponseExceptionSchema

export const AsyncSearchSubmit429ResponseSchema = AsyncSearchTypesAsyncSearchResponseExceptionSchema

export const Bulk200ResponseSchema = t.Object({
  errors: t.Boolean({
    description:
      'If `true`, one or more of the operations in the bulk request did not complete successfully.',
  }),
  items: t.Array(
    t.Record(t.String(), GlobalBulkResponseItemSchema, { minProperties: 1, maxProperties: 1 }),
    {
      description:
        'The result of each operation in the bulk request, in the order they were submitted.',
    },
  ),
  took: t.Number({
    description: 'The length of time, in milliseconds, it took to process the bulk request.',
  }),
  ingest_took: t.Optional(t.Number()),
})

export const CatAliases200ResponseSchema = t.Array(CatAliasesAliasesRecordSchema)

export const CatAllocation200ResponseSchema = t.Array(CatAllocationAllocationRecordSchema)

export const CatCircuitBreaker200ResponseSchema = t.Array(
  CatCircuitBreakerCircuitBreakerRecordSchema,
)

export const CatComponentTemplates200ResponseSchema = t.Array(
  CatComponentTemplatesComponentTemplateSchema,
)

export const CatCount200ResponseSchema = t.Array(CatCountCountRecordSchema)

export const CatFielddata200ResponseSchema = t.Array(CatFielddataFielddataRecordSchema)

export const CatIndices200ResponseSchema = t.Array(CatIndicesIndicesRecordSchema)

export const CatMlDataFrameAnalytics200ResponseSchema = t.Array(
  CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema,
)

export const CatMlDatafeeds200ResponseSchema = t.Array(CatMlDatafeedsDatafeedsRecordSchema)

export const CatMlJobs200ResponseSchema = t.Array(CatMlJobsJobsRecordSchema)

export const CatMlTrainedModels200ResponseSchema = t.Array(
  CatMlTrainedModelsTrainedModelsRecordSchema,
)

export const CatRecovery200ResponseSchema = t.Array(CatRecoveryRecoveryRecordSchema)

export const CatSegments200ResponseSchema = t.Array(CatSegmentsSegmentsRecordSchema)

export const CatShards200ResponseSchema = t.Array(CatShardsShardsRecordSchema)

export const CatSnapshots200ResponseSchema = t.Array(CatSnapshotsSnapshotsRecordSchema)

export const CatTemplates200ResponseSchema = t.Array(CatTemplatesTemplatesRecordSchema)

export const CatThreadPool200ResponseSchema = t.Array(CatThreadPoolThreadPoolRecordSchema)

export const CatTransforms200ResponseSchema = t.Array(CatTransformsTransformsRecordSchema)

export const CcrGetAutoFollowPattern200ResponseSchema = t.Object({
  patterns: t.Array(CcrGetAutoFollowPatternAutoFollowPatternSchema),
})

export const ClearScroll200ResponseSchema = t.Object({
  succeeded: t.Boolean({
    description:
      'If `true`, the request succeeded.\nThis does not indicate whether any scrolling search requests were cleared.',
  }),
  num_freed: t.Number({ description: 'The number of scrolling search requests cleared.' }),
})

export const ClearScroll404ResponseSchema = t.Object({
  succeeded: t.Boolean(),
  num_freed: t.Number(),
})

export const ClusterAllocationExplain200ResponseSchema = t.Object({
  allocate_explanation: t.Optional(t.String()),
  allocation_delay: t.Optional(TypesDurationSchema),
  allocation_delay_in_millis: t.Optional(TypesDurationValueUnitMillisSchema),
  can_allocate: t.Optional(ClusterAllocationExplainDecisionSchema),
  can_move_to_other_node: t.Optional(ClusterAllocationExplainDecisionSchema),
  can_rebalance_cluster: t.Optional(ClusterAllocationExplainDecisionSchema),
  can_rebalance_cluster_decisions: t.Optional(
    t.Array(ClusterAllocationExplainAllocationDecisionSchema),
  ),
  can_rebalance_to_other_node: t.Optional(ClusterAllocationExplainDecisionSchema),
  can_remain_decisions: t.Optional(t.Array(ClusterAllocationExplainAllocationDecisionSchema)),
  can_remain_on_current_node: t.Optional(ClusterAllocationExplainDecisionSchema),
  cluster_info: t.Optional(ClusterAllocationExplainClusterInfoSchema),
  configured_delay: t.Optional(TypesDurationSchema),
  configured_delay_in_millis: t.Optional(TypesDurationValueUnitMillisSchema),
  current_node: t.Optional(ClusterAllocationExplainCurrentNodeSchema),
  current_state: t.String(),
  index: TypesIndexNameSchema,
  move_explanation: t.Optional(t.String()),
  node_allocation_decisions: t.Optional(
    t.Array(ClusterAllocationExplainNodeAllocationExplanationSchema),
  ),
  primary: t.Boolean(),
  rebalance_explanation: t.Optional(t.String()),
  remaining_delay: t.Optional(TypesDurationSchema),
  remaining_delay_in_millis: t.Optional(TypesDurationValueUnitMillisSchema),
  shard: t.Number(),
  unassigned_info: t.Optional(ClusterAllocationExplainUnassignedInformationSchema),
  note: t.Optional(t.String()),
})

export const ClusterGetComponentTemplate200ResponseSchema = t.Object({
  component_templates: t.Array(ClusterTypesComponentTemplateSchema),
})

export const ClusterHealth200ResponseSchema = ClusterHealthHealthResponseBodySchema

export const ClusterHealth408ResponseSchema = ClusterHealthHealthResponseBodySchema

export const ClusterPutComponentTemplate200ResponseSchema = TypesAcknowledgedResponseBaseSchema

export const ClusterState200ResponseSchema = t.Object({})

export const ClusterStats200ResponseSchema = ClusterStatsStatsResponseBaseSchema

export const ConnectorPut200ResponseSchema = t.Object({
  result: TypesResultSchema,
  id: TypesIdSchema,
})

export const Count200ResponseSchema = t.Object({
  count: t.Number(),
  _shards: TypesShardStatisticsSchema,
})

export const Create200ResponseSchema = TypesWriteResponseBaseSchema

export const EnrichGetPolicy200ResponseSchema = t.Object({
  policies: t.Array(EnrichTypesSummarySchema),
})

export const EqlSearch200ResponseSchema = EqlTypesEqlSearchResponseBaseSchema

export const EsqlGetDataSource200ResponseSchema = t.Object({
  data_sources: t.Array(EsqlTypesESQLDataSourceSchema, {
    description:
      "The matching data sources.\nCredential values in each data source's settings are redacted as `::es_redacted::` in the response.",
  }),
})

export const EsqlGetDataset200ResponseSchema = t.Object({
  datasets: t.Array(EsqlTypesESQLDatasetSchema, { description: 'The matching datasets.' }),
})

export const EsqlGetView200ResponseSchema = t.Object({ views: t.Array(EsqlTypesESQLViewSchema) })

export const Explain200ResponseSchema = t.Object({
  _index: TypesIndexNameSchema,
  _id: TypesIdSchema,
  matched: t.Boolean(),
  explanation: t.Optional(GlobalExplainExplanationDetailSchema),
  get: t.Optional(TypesInlineGetSchema),
})

export const FieldCaps200ResponseSchema = t.Object({
  indices: TypesIndicesSchema,
  fields: t.Record(t.String(), t.Record(t.String(), GlobalFieldCapsFieldCapabilitySchema)),
})

export const FleetMsearch200ResponseSchema = t.Object({
  docs: t.Array(GlobalMsearchResponseItemSchema),
})

export const FleetSearch200ResponseSchema = t.Object({
  took: t.Number(),
  timed_out: t.Boolean(),
  _shards: TypesShardStatisticsSchema,
  hits: GlobalSearchTypesHitsMetadataSchema,
  aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregateSchema)),
  _clusters: t.Optional(TypesClusterStatisticsSchema),
  fields: t.Optional(t.Record(t.String(), t.Object({}))),
  max_score: t.Optional(t.Number()),
  num_reduce_phases: t.Optional(t.Number()),
  profile: t.Optional(GlobalSearchTypesProfileSchema),
  pit_id: t.Optional(TypesIdSchema),
  _scroll_id: t.Optional(TypesScrollIdSchema),
  suggest: t.Optional(t.Record(t.String(), t.Array(GlobalSearchTypesSuggestSchema))),
  terminated_early: t.Optional(t.Boolean()),
})

export const GraphExplore200ResponseSchema = t.Object({
  connections: t.Array(GraphTypesConnectionSchema),
  failures: t.Array(TypesShardFailureSchema),
  timed_out: t.Boolean(),
  took: t.Number(),
  vertices: t.Array(GraphTypesVertexSchema),
})

export const HealthReport200ResponseSchema = t.Object({
  cluster_name: t.String(),
  indicators: GlobalHealthReportIndicatorsSchema,
  status: t.Optional(GlobalHealthReportIndicatorHealthStatusSchema),
})

export const IlmGetLifecycle200ResponseSchema = t.Record(t.String(), IlmGetLifecycleLifecycleSchema)

export const Index200ResponseSchema = TypesWriteResponseBaseSchema

export const IndicesAnalyze200ResponseSchema = t.Object({
  detail: t.Optional(IndicesAnalyzeAnalyzeDetailSchema),
  tokens: t.Optional(t.Array(IndicesAnalyzeAnalyzeTokenSchema)),
})

export const IndicesClearCache200ResponseSchema = TypesShardsOperationResponseBaseSchema

export const IndicesClone200ResponseSchema = t.Object({
  acknowledged: t.Boolean(),
  index: TypesIndexNameSchema,
  shards_acknowledged: t.Boolean(),
})

export const IndicesCreateFrom200ResponseSchema = t.Object({
  acknowledged: t.Boolean(),
  index: TypesIndexNameSchema,
  shards_acknowledged: t.Boolean(),
})

export const IndicesDataStreamsStats200ResponseSchema = t.Object({
  _shards: TypesShardStatisticsSchema,
  backing_indices: t.Number({
    description: 'Total number of backing indices for the selected data streams.',
  }),
  data_stream_count: t.Number({ description: 'Total number of selected data streams.' }),
  data_streams: t.Array(IndicesDataStreamsStatsDataStreamsStatsItemSchema, {
    description: 'Contains statistics for the selected data streams.',
  }),
  total_store_sizes: t.Optional(TypesByteSizeSchema),
  total_store_size_bytes: t.Number({
    description: 'Total size, in bytes, of all shards for the selected data streams.',
  }),
})

export const IndicesDeleteAlias200ResponseSchema = IndicesTypesAliasesResponseBodySchema

export const IndicesExistsAlias200ResponseSchema = t.Void()

export const IndicesFlush200ResponseSchema = TypesShardsOperationResponseBaseSchema

export const IndicesForcemerge200ResponseSchema = IndicesForcemergeTypesForceMergeResponseBodySchema

export const IndicesGetAlias200ResponseSchema = t.Record(
  t.String(),
  IndicesGetAliasTypesIndexAliasesSchema,
)

export const IndicesGetAlias404ResponseSchema = t.Union([
  IndicesGetAliasTypesNotFoundAliasesSchema,
  TypesErrorResponseBaseSchema,
])

export const IndicesGetDataStream200ResponseSchema = t.Object({
  data_streams: t.Array(IndicesTypesDataStreamSchema),
})

export const IndicesGetFieldMapping200ResponseSchema = t.Record(
  t.String(),
  IndicesGetFieldMappingTypeFieldMappingsSchema,
)

export const IndicesGetIndexTemplate200ResponseSchema = t.Object({
  index_templates: t.Array(IndicesGetIndexTemplateIndexTemplateItemSchema),
})

export const IndicesGetMapping200ResponseSchema = t.Record(
  t.String(),
  IndicesGetMappingIndexMappingRecordSchema,
)

export const IndicesGetSettings200ResponseSchema = t.Record(
  t.String(),
  IndicesTypesIndexStateSchema,
)

export const IndicesGetTemplate200ResponseSchema = t.Record(
  t.String(),
  IndicesTypesTemplateMappingSchema,
)

export const IndicesPutAlias200ResponseSchema = IndicesTypesAliasesResponseBodySchema

export const IndicesPutIndexTemplate200ResponseSchema = TypesAcknowledgedResponseBaseSchema

export const IndicesPutMapping200ResponseSchema = TypesIndicesResponseBaseSchema

export const IndicesPutSettings200ResponseSchema = TypesAcknowledgedResponseBaseSchema

export const IndicesPutTemplate200ResponseSchema = TypesAcknowledgedResponseBaseSchema

export const IndicesRecovery200ResponseSchema = t.Record(
  t.String(),
  IndicesRecoveryRecoveryStatusSchema,
)

export const IndicesRefresh200ResponseSchema = TypesShardsOperationResponseBaseSchema

export const IndicesReloadSearchAnalyzers200ResponseSchema =
  IndicesReloadSearchAnalyzersReloadResultSchema

export const IndicesResolveCluster200ResponseSchema = t.Record(
  t.String(),
  IndicesResolveClusterResolveClusterInfoSchema,
)

export const IndicesResolveIndex200ResponseSchema = t.Object({
  indices: t.Array(IndicesResolveIndexResolveIndexItemSchema),
  aliases: t.Array(IndicesResolveIndexResolveIndexAliasItemSchema),
  data_streams: t.Array(IndicesResolveIndexResolveIndexDataStreamsItemSchema),
})

export const IndicesRollover200ResponseSchema = t.Object({
  acknowledged: t.Boolean(),
  conditions: t.Record(t.String(), t.Boolean()),
  dry_run: t.Boolean(),
  new_index: t.String(),
  old_index: t.String(),
  rolled_over: t.Boolean(),
  shards_acknowledged: t.Boolean(),
})

export const IndicesSegments200ResponseSchema = t.Object({
  indices: t.Record(t.String(), IndicesSegmentsIndexSegmentSchema),
  _shards: TypesShardStatisticsSchema,
})

export const IndicesShardStores200ResponseSchema = t.Object({
  indices: t.Record(t.String(), IndicesShardStoresIndicesShardStoresSchema),
})

export const IndicesShrink200ResponseSchema = t.Object({
  acknowledged: t.Boolean(),
  shards_acknowledged: t.Boolean(),
  index: TypesIndexNameSchema,
})

export const IndicesSimulateTemplate200ResponseSchema = t.Object({
  overlapping: t.Optional(t.Array(IndicesSimulateTemplateOverlappingSchema)),
  template: IndicesSimulateTemplateTemplateSchema,
})

export const IndicesSplit200ResponseSchema = t.Object({
  acknowledged: t.Boolean(),
  shards_acknowledged: t.Boolean(),
  index: TypesIndexNameSchema,
})

export const IndicesStats200ResponseSchema = t.Object({
  indices: t.Optional(t.Record(t.String(), IndicesStatsIndicesStatsSchema)),
  _shards: TypesShardStatisticsSchema,
  _all: IndicesStatsIndicesStatsSchema,
})

export const IndicesValidateQuery200ResponseSchema = t.Object({
  explanations: t.Optional(t.Array(IndicesValidateQueryIndicesValidationExplanationSchema)),
  _shards: t.Optional(TypesShardStatisticsSchema),
  valid: t.Boolean(),
  error: t.Optional(t.String()),
})

export const InferenceDelete200ResponseSchema = InferenceTypesDeleteInferenceEndpointResultSchema

export const InferenceGet200ResponseSchema = t.Object({
  endpoints: t.Array(InferenceTypesInferenceEndpointInfoSchema),
})

export const InferenceInference200ResponseSchema = InferenceTypesInferenceResultSchema

export const InferencePut200ResponseSchema = InferenceTypesInferenceEndpointInfoSchema

export const InferenceUpdate200ResponseSchema = InferenceTypesInferenceEndpointInfoSchema

export const IngestGetGeoipDatabase200ResponseSchema = t.Object({
  databases: t.Array(IngestGetGeoipDatabaseDatabaseConfigurationMetadataSchema),
})

export const IngestGetIpLocationDatabase200ResponseSchema = t.Object({
  databases: t.Array(IngestGetIpLocationDatabaseDatabaseConfigurationMetadataSchema),
})

export const IngestGetPipeline200ResponseSchema = t.Record(t.String(), IngestTypesPipelineSchema)

export const IngestSimulate200ResponseSchema = t.Object({
  docs: t.Array(IngestTypesSimulateDocumentResultSchema),
})

export const KnnEval200ResponseSchema = t.Object({
  query_source: t.Optional(GlobalKnnEvalKnnEvalQuerySourceSummarySchema),
  baseline: t.Optional(GlobalKnnEvalKnnEvalReportedSettingsSchema),
  baseline_took_ms: t.Optional(TypesDurationValueUnitMillisSchema),
  baseline_vector_ops: t.Optional(
    t.Number({
      description:
        'The number of vector operations of the baseline searches.\nNot returned when `wait_for_completion` is `false`.',
    }),
  ),
  baseline_vector_ops_kind: t.Optional(GlobalKnnEvalKnnEvalVectorOpsKindSchema),
  results: t.Optional(
    t.Array(GlobalKnnEvalKnnEvalResultSchema, {
      description:
        'The results of each `knn_settings` entry, in the order of the request.\nNot returned when `wait_for_completion` is `false`.',
    }),
  ),
  failures: t.Optional(
    t.Record(t.String(), GlobalKnnEvalKnnEvalFailureSchema, {
      description:
        'The queries that failed, by query identifier.\nNot returned when `wait_for_completion` is `false`.',
    }),
  ),
  task: t.Optional(TypesTaskIdSchema),
})

export const LicensePost200ResponseSchema = t.Object({
  acknowledge: t.Optional(LicensePostAcknowledgementSchema),
  acknowledged: t.Boolean(),
  license_status: LicenseTypesLicenseStatusSchema,
})

export const LogstashGetPipeline200ResponseSchema = t.Record(
  t.String(),
  LogstashTypesPipelineSchema,
)

export const Mget200ResponseSchema = t.Object({
  docs: t.Array(GlobalMgetResponseItemSchema, {
    description:
      'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
  }),
})

export const MigrationDeprecations200ResponseSchema = t.Object({
  cluster_settings: t.Array(MigrationDeprecationsDeprecationSchema, {
    description: 'Cluster-level deprecation warnings.',
  }),
  index_settings: t.Record(t.String(), t.Array(MigrationDeprecationsDeprecationSchema), {
    description:
      'Index warnings are sectioned off per index and can be filtered using an index-pattern in the query.\nThis section includes warnings for the backing indices of data streams specified in the request path.',
  }),
  data_streams: t.Record(t.String(), t.Array(MigrationDeprecationsDeprecationSchema)),
  node_settings: t.Array(MigrationDeprecationsDeprecationSchema, {
    description:
      'Node-level deprecation warnings.\nSince only a subset of your nodes might incorporate these settings, it is important to read the details section for more information about which nodes are affected.',
  }),
  ml_settings: t.Array(MigrationDeprecationsDeprecationSchema, {
    description: 'Machine learning-related deprecation warnings.',
  }),
  templates: t.Record(t.String(), t.Array(MigrationDeprecationsDeprecationSchema), {
    description:
      'Template warnings are sectioned off per template and include deprecations for both component templates and\nindex templates.',
  }),
  ilm_policies: t.Record(t.String(), t.Array(MigrationDeprecationsDeprecationSchema), {
    description: 'ILM policy warnings are sectioned off per policy.',
  }),
  repositories: t.Record(t.String(), t.Array(MigrationDeprecationsDeprecationSchema), {
    description: 'Snapshot repository warnings are sectioned off per repository.',
  }),
})

export const MlDeleteExpiredData200ResponseSchema = t.Object({ deleted: t.Boolean() })

export const MlDeleteForecast200ResponseSchema = TypesAcknowledgedResponseBaseSchema

export const MlExplainDataFrameAnalytics200ResponseSchema = t.Object({
  field_selection: t.Array(MlTypesDataframeAnalyticsFieldSelectionSchema, {
    description:
      'An array of objects that explain selection for each field, sorted by the field names.',
  }),
  memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema,
})

export const MlGetBuckets200ResponseSchema = t.Object({
  buckets: t.Array(MlTypesBucketSummarySchema),
  count: t.Number(),
})

export const MlGetCalendars200ResponseSchema = t.Object({
  calendars: t.Array(MlGetCalendarsCalendarSchema),
  count: t.Number(),
})

export const MlGetCategories200ResponseSchema = t.Object({
  categories: t.Array(MlTypesCategorySchema),
  count: t.Number(),
})

export const MlGetDataFrameAnalytics200ResponseSchema = t.Object({
  count: t.Number(),
  data_frame_analytics: t.Array(MlTypesDataframeAnalyticsSummarySchema, {
    description:
      'An array of data frame analytics job resources, which are sorted by the id value in ascending order.',
  }),
})

export const MlGetDataFrameAnalyticsStats200ResponseSchema = t.Object({
  count: t.Number(),
  data_frame_analytics: t.Array(MlTypesDataframeAnalyticsSchema, {
    description:
      'An array of objects that contain usage information for data frame analytics jobs, which are sorted by the id value in ascending order.',
  }),
})

export const MlGetDatafeedStats200ResponseSchema = t.Object({
  count: t.Number(),
  datafeeds: t.Array(MlTypesDatafeedStatsSchema),
})

export const MlGetDatafeeds200ResponseSchema = t.Object({
  count: t.Number(),
  datafeeds: t.Array(MlTypesDatafeedSchema),
})

export const MlGetFilters200ResponseSchema = t.Object({
  count: t.Number(),
  filters: t.Array(MlTypesFilterSchema),
})

export const MlGetInfluencers200ResponseSchema = t.Object({
  count: t.Number(),
  influencers: t.Array(MlTypesInfluencerSchema, { description: 'Array of influencer objects' }),
})

export const MlGetJobStats200ResponseSchema = t.Object({
  count: t.Number(),
  jobs: t.Array(MlTypesJobStatsSchema),
})

export const MlGetJobs200ResponseSchema = t.Object({
  count: t.Number(),
  jobs: t.Array(MlTypesJobSchema),
})

export const MlGetMemoryStats200ResponseSchema = t.Object({
  _nodes: TypesNodeStatisticsSchema,
  cluster_name: TypesNameSchema,
  nodes: t.Record(t.String(), MlGetMemoryStatsMemorySchema),
})

export const MlGetModelSnapshots200ResponseSchema = t.Object({
  count: t.Number(),
  model_snapshots: t.Array(MlTypesModelSnapshotSchema),
})

export const MlGetOverallBuckets200ResponseSchema = t.Object({
  count: t.Number(),
  overall_buckets: t.Array(MlTypesOverallBucketSchema, {
    description: 'Array of overall bucket objects',
  }),
})

export const MlGetRecords200ResponseSchema = t.Object({
  count: t.Number(),
  records: t.Array(MlTypesAnomalySchema),
})

export const MlGetTrainedModels200ResponseSchema = t.Object({
  count: t.Number(),
  trained_model_configs: t.Array(MlTypesTrainedModelConfigSchema, {
    description:
      'An array of trained model resources, which are sorted by the model_id value in ascending order.',
  }),
})

export const MlGetTrainedModelsStats200ResponseSchema = t.Object({
  count: t.Number({
    description:
      'The total number of trained model statistics that matched the requested ID patterns. Could be higher than the number of items in the trained_model_stats array as the size of the array is restricted by the supplied size parameter.',
  }),
  trained_model_stats: t.Array(MlTypesTrainedModelStatsSchema, {
    description:
      'An array of trained model statistics, which are sorted by the model_id value in ascending order.',
  }),
})

export const MlPreviewDataFrameAnalytics200ResponseSchema = t.Object({
  feature_values: t.Array(t.Record(t.String(), t.String()), {
    description:
      'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
  }),
})

export const MlPreviewDatafeed200ResponseSchema = t.Array(t.Object({}))

export const Msearch200ResponseSchema = GlobalMsearchMultiSearchResultSchema

export const MsearchTemplate200ResponseSchema = GlobalMsearchMultiSearchResultSchema

export const Mtermvectors200ResponseSchema = t.Object({
  docs: t.Array(GlobalMtermvectorsTermVectorsResultSchema),
})

export const NodesHotThreads200ResponseSchema = t.Object({})

export const NodesInfo200ResponseSchema = NodesInfoResponseBaseSchema

export const NodesReloadSecureSettings200ResponseSchema =
  NodesReloadSecureSettingsResponseBaseSchema

export const NodesStats200ResponseSchema = NodesStatsResponseBaseSchema

export const NodesUsage200ResponseSchema = NodesUsageResponseBaseSchema

export const PrometheusLabelValues200ResponseSchema = t.Object({
  status: t.String({ description: 'The status of the request: `success`.' }),
  data: t.Array(t.String(), { description: 'The sorted label values.' }),
  warnings: t.Optional(
    t.Array(t.String(), {
      description: 'Warnings, such as a notice that the results were truncated because of `limit`.',
    }),
  ),
})

export const PrometheusLabelValues400ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusLabelValues403ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusLabelValues500ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusLabels200ResponseSchema = t.Object({
  status: t.String({ description: 'The status of the request: `success`.' }),
  data: t.Array(t.String(), { description: 'The sorted label names.' }),
  warnings: t.Optional(
    t.Array(t.String(), {
      description: 'Warnings, such as a notice that the results were truncated because of `limit`.',
    }),
  ),
})

export const PrometheusLabels400ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusLabels403ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusLabels406ResponseSchema = TypesErrorResponseBaseSchema

export const PrometheusLabels500ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusMetadata200ResponseSchema = t.Object({
  status: t.String({ description: 'The status of the request: `success`.' }),
  data: t.Record(t.String(), t.Array(PrometheusMetadataMetricMetadataSchema), {
    description: 'The metadata entries, keyed by metric name.',
  }),
  warnings: t.Optional(
    t.Array(t.String(), {
      description: 'Warnings, such as a notice that the results were truncated because of `limit`.',
    }),
  ),
})

export const PrometheusMetadata400ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusMetadata403ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusMetadata500ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusQuery200ResponseSchema = t.Object({
  status: t.String({ description: 'The status of the request: `success`.' }),
  data: PrometheusTypesQueryResultSchema,
  warnings: t.Optional(
    t.Array(t.String(), {
      description: 'Warnings, such as a notice that the results were truncated because of `limit`.',
    }),
  ),
})

export const PrometheusQuery400ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusQuery403ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusQuery406ResponseSchema = TypesErrorResponseBaseSchema

export const PrometheusQuery500ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusQuery503ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusQueryExemplars200ResponseSchema = t.Object({
  status: t.String({ description: 'The status of the request: `success`.' }),
  data: t.Array(PrometheusQueryExemplarsExemplarSeriesSchema, {
    description: 'The exemplars, grouped by series.',
  }),
})

export const PrometheusQueryExemplars400ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusQueryExemplars403ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusQueryExemplars406ResponseSchema = TypesErrorResponseBaseSchema

export const PrometheusQueryExemplars500ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusQueryExemplars503ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusQueryRange200ResponseSchema = t.Object({
  status: t.String({ description: 'The status of the request: `success`.' }),
  data: PrometheusTypesQueryResultSchema,
  warnings: t.Optional(
    t.Array(t.String(), {
      description: 'Warnings, such as a notice that the results were truncated because of `limit`.',
    }),
  ),
})

export const PrometheusQueryRange400ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusQueryRange403ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusQueryRange406ResponseSchema = TypesErrorResponseBaseSchema

export const PrometheusQueryRange500ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusQueryRange503ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusRemoteWrite200ResponseSchema = t.Void()

export const PrometheusSeries200ResponseSchema = t.Object({
  status: t.String({ description: 'The status of the request: `success`.' }),
  data: t.Array(t.Record(t.String(), t.String()), {
    description: 'The label sets of the matching series.',
  }),
  warnings: t.Optional(
    t.Array(t.String(), {
      description: 'Warnings, such as a notice that the results were truncated because of `limit`.',
    }),
  ),
})

export const PrometheusSeries400ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusSeries403ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusSeries406ResponseSchema = TypesErrorResponseBaseSchema

export const PrometheusSeries500ResponseSchema = PrometheusTypesErrorBodySchema

export const PrometheusStatusBuildinfo200ResponseSchema = t.Object({
  status: t.String({ description: 'The status of the request. It is always `success`.' }),
  data: PrometheusStatusBuildinfoBuildInfoSchema,
})

export const PutScript200ResponseSchema = TypesAcknowledgedResponseBaseSchema

export const RankEval200ResponseSchema = t.Object({
  metric_score: t.Number({
    description: 'The overall evaluation quality calculated by the defined metric',
  }),
  details: t.Record(t.String(), GlobalRankEvalRankEvalMetricDetailSchema, {
    description:
      'The details section contains one entry for every query in the original requests section, keyed by the search request id',
  }),
  failures: t.Record(t.String(), t.Object({})),
})

export const RenderSearchTemplate200ResponseSchema = t.Object({
  template_output: t.Record(t.String(), t.Object({})),
})

export const RollupGetJobs200ResponseSchema = t.Object({
  jobs: t.Array(RollupGetJobsRollupJobSchema),
})

export const RollupGetRollupCaps200ResponseSchema = t.Record(
  t.String(),
  RollupGetRollupCapsRollupCapabilitiesSchema,
)

export const RollupRollupSearch200ResponseSchema = t.Object({
  took: t.Number(),
  timed_out: t.Boolean(),
  terminated_early: t.Optional(t.Boolean()),
  _shards: TypesShardStatisticsSchema,
  hits: GlobalSearchTypesHitsMetadataSchema,
  aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregateSchema)),
})

export const ScriptsPainlessExecute200ResponseSchema = t.Object({ result: t.Object({}) })

export const Scroll200ResponseSchema = GlobalSearchResponseBodySchema

export const Search200ResponseSchema = GlobalSearchResponseBodySchema

export const SearchApplicationGetBehavioralAnalytics200ResponseSchema = t.Record(
  t.String(),
  SearchApplicationTypesAnalyticsCollectionSchema,
)

export const SearchApplicationSearch200ResponseSchema = GlobalSearchResponseBodySchema

export const SearchMvt200ResponseSchema = TypesMapboxVectorTilesSchema

export const SearchShards200ResponseSchema = t.Object({
  nodes: t.Record(t.String(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
  shards: t.Array(t.Array(TypesNodeShardSchema)),
  indices: t.Record(t.String(), GlobalSearchShardsShardStoreIndexSchema),
})

export const SearchTemplate200ResponseSchema = t.Object({
  took: t.Number(),
  timed_out: t.Boolean(),
  _shards: TypesShardStatisticsSchema,
  hits: GlobalSearchTypesHitsMetadataSchema,
  aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregateSchema)),
  _clusters: t.Optional(TypesClusterStatisticsSchema),
  fields: t.Optional(t.Record(t.String(), t.Object({}))),
  max_score: t.Optional(t.Number()),
  num_reduce_phases: t.Optional(t.Number()),
  profile: t.Optional(GlobalSearchTypesProfileSchema),
  pit_id: t.Optional(TypesIdSchema),
  _scroll_id: t.Optional(TypesScrollIdSchema),
  suggest: t.Optional(t.Record(t.String(), t.Array(GlobalSearchTypesSuggestSchema))),
  terminated_early: t.Optional(t.Boolean()),
})

export const SearchableSnapshotsCacheStats200ResponseSchema = t.Object({
  nodes: t.Record(t.String(), SearchableSnapshotsCacheStatsNodeSchema),
})

export const SearchableSnapshotsClearCache200ResponseSchema = t.Object({})

export const SearchableSnapshotsStats200ResponseSchema = t.Object({
  stats: t.Object({}),
  total: t.Object({}),
})

export const SecurityChangePassword200ResponseSchema = t.Object({})

export const SecurityCloneApiKey200ResponseSchema = t.Object({
  api_key: t.String({ description: 'The generated API key value for the cloned key.' }),
  expiration: t.Optional(t.Number({ description: 'Expiration in milliseconds for the API key.' })),
  id: TypesIdSchema,
  name: TypesNameSchema,
  encoded: t.String({
    description:
      'API key credentials which is the base64-encoding of\nthe UTF-8 representation of `id` and `api_key` joined\nby a colon (`:`).',
  }),
})

export const SecurityCreateApiKey200ResponseSchema = t.Object({
  api_key: t.String({ description: 'Generated API key.' }),
  expiration: t.Optional(t.Number({ description: 'Expiration in milliseconds for the API key.' })),
  id: TypesIdSchema,
  name: TypesNameSchema,
  encoded: t.String({
    description:
      'API key credentials which is the base64-encoding of\nthe UTF-8 representation of `id` and `api_key` joined\nby a colon (`:`).',
  }),
})

export const SecurityCreateServiceToken200ResponseSchema = t.Object({
  created: t.Boolean(),
  token: SecurityCreateServiceTokenTokenSchema,
})

export const SecurityDisableUser200ResponseSchema = t.Object({})

export const SecurityDisableUserProfile200ResponseSchema = TypesAcknowledgedResponseBaseSchema

export const SecurityEnableUser200ResponseSchema = t.Object({})

export const SecurityEnableUserProfile200ResponseSchema = TypesAcknowledgedResponseBaseSchema

export const SecurityGetPrivileges200ResponseSchema = t.Record(
  t.String(),
  t.Record(t.String(), SecurityPutPrivilegesActionsSchema),
)

export const SecurityGetRole200ResponseSchema = t.Record(t.String(), SecurityGetRoleRoleSchema)

export const SecurityGetRoleMapping200ResponseSchema = t.Record(
  t.String(),
  SecurityTypesRoleMappingSchema,
)

export const SecurityGetServiceAccounts200ResponseSchema = t.Record(
  t.String(),
  SecurityGetServiceAccountsServiceAccountInfoSchema,
)

export const SecurityGetUser200ResponseSchema = t.Record(t.String(), SecurityTypesUserSchema)

export const SecurityHasPrivileges200ResponseSchema = t.Object({
  application: SecurityHasPrivilegesApplicationsPrivilegesSchema,
  cluster: t.Record(t.String(), t.Boolean()),
  has_all_requested: t.Boolean(),
  index: t.Record(t.String(), SecurityHasPrivilegesPrivilegesSchema),
  username: TypesUsernameSchema,
})

export const SecurityHasPrivilegesUserProfile200ResponseSchema = t.Object({
  has_privilege_uids: t.Array(SecurityTypesUserProfileIdSchema, {
    description:
      'The subset of the requested profile IDs of the users that\nhave all the requested privileges.',
  }),
  errors: t.Optional(SecurityHasPrivilegesUserProfileHasPrivilegesUserProfileErrorsSchema),
})

export const SecurityPutPrivileges200ResponseSchema = t.Record(
  t.String(),
  t.Record(t.String(), SecurityTypesCreatedStatusSchema),
)

export const SecurityPutRole200ResponseSchema = t.Object({ role: SecurityTypesCreatedStatusSchema })

export const SecurityPutRoleMapping200ResponseSchema = t.Object({
  created: t.Optional(t.Boolean()),
  role_mapping: SecurityTypesCreatedStatusSchema,
})

export const SecurityPutUser200ResponseSchema = t.Object({
  created: t.Boolean({
    description:
      'A successful call returns a JSON structure that shows whether the user has been created or updated.\nWhen an existing user is updated, `created` is set to `false`.',
  }),
})

export const SecurityQueryApiKeys200ResponseSchema = t.Object({
  total: t.Number({ description: 'The total number of API keys found.' }),
  count: t.Number({ description: 'The number of API keys returned in the response.' }),
  api_keys: t.Array(SecurityTypesApiKeySchema, { description: 'A list of API key information.' }),
  aggregations: t.Optional(
    t.Record(t.String(), SecurityQueryApiKeysApiKeyAggregateSchema, {
      description: 'The aggregations result, if requested.',
    }),
  ),
})

export const SecurityQueryRole200ResponseSchema = t.Object({
  total: t.Number({ description: 'The total number of roles found.' }),
  count: t.Number({ description: 'The number of roles returned in the response.' }),
  roles: t.Array(SecurityQueryRoleQueryRoleSchema, {
    description:
      'A list of roles that match the query.\nThe returned role format is an extension of the role definition format.\nIt adds the `transient_metadata.enabled` and the `_sort` fields.\n`transient_metadata.enabled` is set to `false` in case the role is automatically disabled, for example when the role grants privileges that are not allowed by the installed license.\n`_sort` is present when the search query sorts on some field.\nIt contains the array of values that have been used for sorting.',
  }),
})

export const SecurityQueryUser200ResponseSchema = t.Object({
  total: t.Number({ description: 'The total number of users found.' }),
  count: t.Number({ description: 'The number of users returned in the response.' }),
  users: t.Array(SecurityQueryUserQueryUserSchema, {
    description: 'A list of users that match the query.',
  }),
})

export const SecuritySuggestUserProfiles200ResponseSchema = t.Object({
  total: SecuritySuggestUserProfilesTotalUserProfilesSchema,
  took: t.Number({
    description: 'The number of milliseconds it took Elasticsearch to run the request.',
  }),
  profiles: t.Array(SecurityTypesUserProfileSchema, {
    description:
      'A list of profile documents, ordered by relevance, that match the search criteria.',
  }),
})

export const SecurityUpdateUserProfileData200ResponseSchema = TypesAcknowledgedResponseBaseSchema

export const SimulateIngest200ResponseSchema = t.Object({
  docs: t.Array(SimulateIngestSimulateIngestDocumentResultSchema),
})

export const SlmGetLifecycle200ResponseSchema = t.Record(
  t.String(),
  SlmTypesSnapshotLifecycleSchema,
)

export const SnapshotCreate200ResponseSchema = t.Object({
  accepted: t.Optional(
    t.Boolean({
      description:
        'Equals `true` if the snapshot was accepted. Present when the request had `wait_for_completion` set to `false`',
    }),
  ),
  snapshot: t.Optional(SnapshotTypesSnapshotInfoSchema),
})

export const SnapshotCreateRepository200ResponseSchema = TypesAcknowledgedResponseBaseSchema

export const SnapshotGetRepository200ResponseSchema = t.Record(
  t.String(),
  SnapshotTypesRepositorySchema,
)

export const SnapshotStatus200ResponseSchema = t.Object({
  snapshots: t.Array(SnapshotTypesStatusSchema),
})

export const SqlQuery200ResponseSchema = t.Object({
  columns: t.Optional(
    t.Array(SqlTypesColumnSchema, {
      description: 'Column headings for the search results. Each object is a column.',
    }),
  ),
  cursor: t.Optional(
    t.String({
      description:
        'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
    }),
  ),
  id: t.Optional(TypesIdSchema),
  is_running: t.Optional(
    t.Boolean({
      description:
        'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
    }),
  ),
  is_partial: t.Optional(
    t.Boolean({
      description:
        'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
    }),
  ),
  rows: t.Array(SqlTypesRowSchema, { description: 'The values for the search results.' }),
})

export const SqlTranslate200ResponseSchema = t.Object({
  aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregationContainerSchema)),
  size: t.Optional(t.Number()),
  _source: t.Optional(GlobalSearchTypesSourceConfigSchema),
  fields: t.Optional(t.Array(TypesQueryDslFieldAndFormatSchema)),
  query: t.Optional(TypesQueryDslQueryContainerSchema),
  sort: t.Optional(TypesSortSchema),
  track_total_hits: t.Optional(GlobalSearchTypesTrackHitsSchema),
})

export const TasksCancel200ResponseSchema = TasksTypesTaskListResponseBaseSchema

export const TermsEnum200ResponseSchema = t.Object({
  _shards: TypesShardStatisticsSchema,
  terms: t.Array(t.String()),
  complete: t.Boolean({
    description:
      'If `false`, the returned terms set may be incomplete and should be treated as approximate.\nThis can occur due to a few reasons, such as a request timeout or a node error.',
  }),
})

export const Termvectors200ResponseSchema = t.Object({
  found: t.Boolean(),
  _id: t.Optional(TypesIdSchema),
  _index: TypesIndexNameSchema,
  term_vectors: t.Optional(t.Record(t.String(), GlobalTermvectorsTermVectorSchema)),
  took: t.Number(),
  _version: TypesVersionNumberSchema,
})

export const TextStructureFindMessageStructure200ResponseSchema = t.Object({
  charset: t.String(),
  ecs_compatibility: t.Optional(TextStructureTypesEcsCompatibilityTypeSchema),
  field_stats: t.Record(t.String(), TextStructureTypesFieldStatSchema),
  format: TextStructureTypesFormatTypeSchema,
  grok_pattern: t.Optional(TypesGrokPatternSchema),
  java_timestamp_formats: t.Optional(t.Array(t.String())),
  joda_timestamp_formats: t.Optional(t.Array(t.String())),
  ingest_pipeline: IngestTypesPipelineConfigSchema,
  mappings: TypesMappingTypeMappingSchema,
  multiline_start_pattern: t.Optional(t.String()),
  need_client_timezone: t.Boolean(),
  num_lines_analyzed: t.Number(),
  num_messages_analyzed: t.Number(),
  sample_start: t.String(),
  timestamp_field: t.Optional(TypesFieldSchema),
})

export const TextStructureTestGrokPattern200ResponseSchema = t.Object({
  matches: t.Array(TextStructureTestGrokPatternMatchedTextSchema),
})

export const TransformGetTransform200ResponseSchema = t.Object({
  count: t.Number(),
  transforms: t.Array(TransformGetTransformTransformSummarySchema),
})

export const TransformPreviewTransform200ResponseSchema = t.Object({
  generated_dest_index: IndicesTypesIndexStateSchema,
  preview: t.Array(t.Object({})),
})

export const WatcherAckWatch200ResponseSchema = t.Object({ status: WatcherTypesWatchStatusSchema })

export const WatcherActivateWatch200ResponseSchema = t.Object({
  status: WatcherTypesActivationStatusSchema,
})

export const WatcherDeactivateWatch200ResponseSchema = t.Object({
  status: WatcherTypesActivationStatusSchema,
})

export const WatcherExecuteWatch200ResponseSchema = t.Object({
  _id: TypesIdSchema,
  watch_record: WatcherExecuteWatchWatchRecordSchema,
})

export const WatcherPutWatch200ResponseSchema = t.Object({
  created: t.Boolean(),
  _id: TypesIdSchema,
  _primary_term: t.Number(),
  _seq_no: TypesSequenceNumberSchema,
  _version: TypesVersionNumberSchema,
})

export const WatcherQueryWatches200ResponseSchema = t.Object({
  count: t.Number({ description: 'The total number of watches found.' }),
  watches: t.Array(WatcherTypesQueryWatchSchema, {
    description:
      'A list of watches based on the `from`, `size`, or `search_after` request body parameters.',
  }),
})

export const WatcherStats200ResponseSchema = t.Object({
  _nodes: TypesNodeStatisticsSchema,
  cluster_name: TypesNameSchema,
  manually_stopped: t.Boolean(),
  stats: t.Array(WatcherStatsWatcherNodeStatsSchema),
})
