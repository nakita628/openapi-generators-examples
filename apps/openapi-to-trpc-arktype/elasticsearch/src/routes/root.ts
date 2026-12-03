import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema,
  CcrFollowInfoFollowerIndexSchema,
  CcrTypesFollowIndexStatsSchema,
  EqlSearchResultPositionSchema,
  EqlTypesEqlSearchResponseBaseSchema,
  FleetTypesCheckpointSchema,
  GlobalBulkOperationContainerSchema,
  GlobalBulkResponseItemSchema,
  GlobalBulkUpdateActionSchema,
  GlobalExplainExplanationDetailSchema,
  GlobalFieldCapsFieldCapabilitySchema,
  GlobalGetGetResultSchema,
  GlobalKnnEvalKnnEvalFailureSchema,
  GlobalKnnEvalKnnEvalQuerySourceSchema,
  GlobalKnnEvalKnnEvalQuerySourceSummarySchema,
  GlobalKnnEvalKnnEvalReportedSettingsSchema,
  GlobalKnnEvalKnnEvalResultSchema,
  GlobalKnnEvalKnnEvalSettingsSchema,
  GlobalKnnEvalKnnEvalVectorOpsKindSchema,
  GlobalMgetOperationSchema,
  GlobalMgetResponseItemSchema,
  GlobalMsearchMultiSearchResultSchema,
  GlobalMsearchRequestItemSchema,
  GlobalMsearchResponseItemSchema,
  GlobalMsearchTemplateRequestItemSchema,
  GlobalMtermvectorsOperationSchema,
  GlobalMtermvectorsTermVectorsResultSchema,
  GlobalRankEvalRankEvalMetricDetailSchema,
  GlobalRankEvalRankEvalMetricSchema,
  GlobalRankEvalRankEvalRequestItemSchema,
  GlobalRankEvalRankEvalTemplateSchema,
  GlobalSearchMvtTypesCoordinateSchema,
  GlobalSearchMvtTypesGridAggregationTypeSchema,
  GlobalSearchMvtTypesGridTypeSchema,
  GlobalSearchMvtTypesZoomLevelSchema,
  GlobalSearchResponseBodySchema,
  GlobalSearchShardsSearchShardsNodeAttributesSchema,
  GlobalSearchShardsShardStoreIndexSchema,
  GlobalSearchTypesFieldCollapseSchema,
  GlobalSearchTypesHighlightSchema,
  GlobalSearchTypesHitsMetadataSchema,
  GlobalSearchTypesPointInTimeReferenceSchema,
  GlobalSearchTypesProfileSchema,
  GlobalSearchTypesRescoreSchema,
  GlobalSearchTypesSourceConfigParamSchema,
  GlobalSearchTypesSuggestSchema,
  GlobalSearchTypesSuggesterSchema,
  GlobalSearchTypesTrackHitsSchema,
  GlobalTermvectorsFilterSchema,
  GlobalTermvectorsTermVectorSchema,
  GlobalUpdateUpdateWriteResponseBaseSchema,
  GraphTypesConnectionSchema,
  GraphTypesExploreControlsSchema,
  GraphTypesHopSchema,
  GraphTypesVertexDefinitionSchema,
  GraphTypesVertexSchema,
  IlmExplainLifecycleLifecycleExplainSchema,
  IndicesAddBlockAddIndicesBlockStatusSchema,
  IndicesAnalyzeAnalyzeDetailSchema,
  IndicesAnalyzeAnalyzeTokenSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
  IndicesCloseCloseIndexResultSchema,
  IndicesExplainDataLifecycleDataStreamLifecycleExplainSchema,
  IndicesFieldUsageStatsFieldsUsageBodySchema,
  IndicesForcemergeTypesForceMergeResponseBodySchema,
  IndicesGetAliasTypesIndexAliasesSchema,
  IndicesGetFeaturesSchema,
  IndicesGetFieldMappingTypeFieldMappingsSchema,
  IndicesGetMappingIndexMappingRecordSchema,
  IndicesRecoveryRecoveryStatusSchema,
  IndicesReloadSearchAnalyzersReloadResultSchema,
  IndicesRemoveBlockRemoveIndicesBlockStatusSchema,
  IndicesRolloverRolloverConditionsSchema,
  IndicesSegmentsIndexSegmentSchema,
  IndicesShardStoresIndicesShardStoresSchema,
  IndicesShardStoresShardStoreStatusSchema,
  IndicesStatsIndicesStatsSchema,
  IndicesTypesAliasSchema,
  IndicesTypesAliasesResponseBodySchema,
  IndicesTypesIndexCheckOnStartupSchema,
  IndicesTypesIndexRoutingSchema,
  IndicesTypesIndexSegmentSortSchema,
  IndicesTypesIndexSettingBlocksSchema,
  IndicesTypesIndexSettingsAnalysisSchema,
  IndicesTypesIndexSettingsLifecycleSchema,
  IndicesTypesIndexSettingsSchema,
  IndicesTypesIndexSettingsTimeSeriesSchema,
  IndicesTypesIndexSettingsUnassignedSchema,
  IndicesTypesIndexStateSchema,
  IndicesTypesIndexVersioningSchema,
  IndicesTypesIndexingPressureSchema,
  IndicesTypesIndexingSlowlogSettingsSchema,
  IndicesTypesIndicesBlockOptionsSchema,
  IndicesTypesMappingLimitSettingsSchema,
  IndicesTypesMergeSchema,
  IndicesTypesQueriesSchema,
  IndicesTypesRequestsSchema,
  IndicesTypesSamplingMethodSchema,
  IndicesTypesSettingsAnalyzeSchema,
  IndicesTypesSettingsHighlightSchema,
  IndicesTypesSettingsQueryStringSchema,
  IndicesTypesSettingsSearchSchema,
  IndicesTypesSettingsSimilaritySchema,
  IndicesTypesSoftDeletesSchema,
  IndicesTypesStorageSchema,
  IndicesTypesTranslogSchema,
  IndicesValidateQueryIndicesValidationExplanationSchema,
  MigrationDeprecationsDeprecationSchema,
  RollupGetRollupIndexCapsIndexCapabilitiesSchema,
  SearchableSnapshotsTypesStatsLevelSchema,
  SpecUtilsNullValueSchema,
  SpecUtilsStringifiedEpochTimeUnitMillisSchema,
  SpecUtilsStringifiedintegerSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesAggregationsAggregateSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesAnalysisCharFilterSchema,
  TypesAnalysisTokenFilterSchema,
  TypesAnalysisTokenizerSchema,
  TypesBulkByPaginatedSearchFailureSchema,
  TypesByteSizeSchema,
  TypesClusterStatisticsSchema,
  TypesCommonStatsFlagsSchema,
  TypesConflictsSchema,
  TypesDateTimeSchema,
  TypesDurationLargeSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesElasticsearchVersionInfoSchema,
  TypesExpandWildcardsSchema,
  TypesFieldSchema,
  TypesFieldsSchema,
  TypesIdSchema,
  TypesIdsSchema,
  TypesIndexAliasSchema,
  TypesIndexNameSchema,
  TypesIndicesResponseBaseSchema,
  TypesIndicesSchema,
  TypesInlineGetSchema,
  TypesKnnSearchSchema,
  TypesLevelSchema,
  TypesMapboxVectorTilesSchema,
  TypesMappingDynamicMappingSchema,
  TypesMappingDynamicTemplateSchema,
  TypesMappingFieldNamesFieldSchema,
  TypesMappingPropertySchema,
  TypesMappingRoutingFieldSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesMappingSourceFieldSchema,
  TypesMappingTypeMappingSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesNodeShardSchema,
  TypesOpTypeSchema,
  TypesPipelineNameSchema,
  TypesQueryDslFieldAndFormatSchema,
  TypesQueryDslOperatorSchema,
  TypesQueryDslQueryContainerSchema,
  TypesRankContainerSchema,
  TypesRefreshSchema,
  TypesReindexStatusSchema,
  TypesRetriesSchema,
  TypesRetrieverContainerSchema,
  TypesRoutingSchema,
  TypesScriptFieldSchema,
  TypesScriptSchema,
  TypesScriptSourceSchema,
  TypesScrollIdSchema,
  TypesSearchTypeSchema,
  TypesSequenceNumberSchema,
  TypesShardFailureSchema,
  TypesShardStatisticsSchema,
  TypesShardsOperationResponseBaseSchema,
  TypesSlicedScrollSchema,
  TypesSlicesSchema,
  TypesSortResultsSchema,
  TypesSortSchema,
  TypesSuggestModeSchema,
  TypesTaskIdSchema,
  TypesUintSchema,
  TypesUuidSchema,
  TypesVersionNumberSchema,
  TypesVersionTypeSchema,
  TypesWaitForActiveShardsSchema,
  TypesWriteResponseBaseSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postIndexAsyncSearch: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'wait_for_completion_timeout?': TypesDurationSchema,
        'keep_alive?': TypesDurationSchema,
        'keep_on_completion?': 'boolean',
        'allow_no_indices?': 'boolean',
        'allow_partial_search_results?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'batched_reduce_size?': 'number',
        'ccs_minimize_roundtrips?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'docvalue_fields?': TypesFieldsSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'explain?': 'boolean',
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'lenient?': 'boolean',
        'max_concurrent_shard_requests?': 'number',
        'preference?': 'string',
        'request_cache?': 'boolean',
        'routing?': TypesRoutingSchema,
        'search_type?': TypesSearchTypeSchema,
        'stats?': 'string[]',
        'stored_fields?': TypesFieldsSchema,
        'suggest_field?': TypesFieldSchema,
        'suggest_mode?': TypesSuggestModeSchema,
        'suggest_size?': 'number',
        'suggest_text?': 'string',
        'terminate_after?': 'number',
        'timeout?': TypesDurationSchema,
        'track_total_hits?': GlobalSearchTypesTrackHitsSchema,
        'track_scores?': 'boolean',
        'typed_keys?': 'boolean',
        'rest_total_hits_as_int?': 'boolean',
        'version?': 'boolean',
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'seq_no_primary_term?': 'boolean',
        'q?': 'string',
        'size?': 'number',
        'from?': 'number',
        'sort?': 'string | string[]',
        'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }),
        'collapse?': GlobalSearchTypesFieldCollapseSchema,
        'ext?': type({ '[string]': type({}) }).describe(
          'Configuration of search extensions defined by Elasticsearch plugins.',
        ),
        'highlight?': GlobalSearchTypesHighlightSchema,
        'indices_boost?': type(type({ '[string]': 'number' }))
          .array()
          .describe('Boosts the _score of documents from specified indices.'),
        'knn?': type(TypesKnnSearchSchema)
          .or(type(TypesKnnSearchSchema).array())
          .describe('Defines the approximate kNN search to run.'),
        'min_score?': type('number').describe(
          'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
        ),
        'post_filter?': TypesQueryDslQueryContainerSchema,
        'profile?': 'boolean',
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'Defines the search definition using the Query DSL.',
        ),
        'rescore?': type(GlobalSearchTypesRescoreSchema).or(
          type(GlobalSearchTypesRescoreSchema).array(),
        ),
        'script_fields?': type({ '[string]': TypesScriptFieldSchema }).describe(
          'Retrieve a script evaluation (based on different fields) for each hit.',
        ),
        'search_after?': TypesSortResultsSchema,
        'slice?': TypesSlicedScrollSchema,
        'fields?': type(TypesQueryDslFieldAndFormatSchema)
          .array()
          .describe(
            'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
          ),
        'suggest?': GlobalSearchTypesSuggesterSchema,
        'pit?': GlobalSearchTypesPointInTimeReferenceSchema.describe(
          'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        ),
      }),
    )
    .output(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexBulk: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'include_source_on_error?': 'boolean',
        'list_executed_pipelines?': 'boolean',
        'pipeline?': 'string',
        'refresh?': TypesRefreshSchema,
        'routing?': TypesRoutingSchema,
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'require_alias?': 'boolean',
        'require_data_stream?': 'boolean',
        body: type(
          type(type(GlobalBulkOperationContainerSchema).or(GlobalBulkUpdateActionSchema)).or(
            type({}),
          ),
        ).array(),
      }),
    )
    .output(
      type({
        errors: type('boolean').describe(
          'If `true`, one or more of the operations in the bulk request did not complete successfully.',
        ),
        items: type(type({ '[string]': GlobalBulkResponseItemSchema }))
          .array()
          .describe(
            'The result of each operation in the bulk request, in the order they were submitted.',
          ),
        took: type('number').describe(
          'The length of time, in milliseconds, it took to process the bulk request.',
        ),
        'ingest_took?': 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexBulk: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'include_source_on_error?': 'boolean',
        'list_executed_pipelines?': 'boolean',
        'pipeline?': 'string',
        'refresh?': TypesRefreshSchema,
        'routing?': TypesRoutingSchema,
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'require_alias?': 'boolean',
        'require_data_stream?': 'boolean',
        body: type(
          type(type(GlobalBulkOperationContainerSchema).or(GlobalBulkUpdateActionSchema)).or(
            type({}),
          ),
        ).array(),
      }),
    )
    .output(
      type({
        errors: type('boolean').describe(
          'If `true`, one or more of the operations in the bulk request did not complete successfully.',
        ),
        items: type(type({ '[string]': GlobalBulkResponseItemSchema }))
          .array()
          .describe(
            'The result of each operation in the bulk request, in the order they were submitted.',
          ),
        took: type('number').describe(
          'The length of time, in milliseconds, it took to process the bulk request.',
        ),
        'ingest_took?': 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCcrFollow: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'master_timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'data_stream_name?': type('string').describe(
          'If the leader index is part of a data stream, the name to which the local data stream for the followed index should be renamed.',
        ),
        leader_index: TypesIndexNameSchema.describe(
          'The name of the index in the leader cluster to follow.',
        ),
        'max_outstanding_read_requests?': type('number').describe(
          'The maximum number of outstanding reads requests from the remote cluster.',
        ),
        'max_outstanding_write_requests?': type('number').describe(
          'The maximum number of outstanding write requests on the follower.',
        ),
        'max_read_request_operation_count?': type('number').describe(
          'The maximum number of operations to pull per read from the remote cluster.',
        ),
        'max_read_request_size?': TypesByteSizeSchema.describe(
          'The maximum size in bytes of per read of a batch of operations pulled from the remote cluster.',
        ),
        'max_retry_delay?': TypesDurationSchema.describe(
          'The maximum time to wait before retrying an operation that failed exceptionally. An exponential backoff strategy is employed when\nretrying.',
        ),
        'max_write_buffer_count?': type('number').describe(
          'The maximum number of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be\ndeferred until the number of queued operations goes below the limit.',
        ),
        'max_write_buffer_size?': TypesByteSizeSchema.describe(
          'The maximum total bytes of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will\nbe deferred until the total bytes of queued operations goes below the limit.',
        ),
        'max_write_request_operation_count?': type('number').describe(
          'The maximum number of operations per bulk write request executed on the follower.',
        ),
        'max_write_request_size?': TypesByteSizeSchema.describe(
          'The maximum total bytes of operations per bulk write request executed on the follower.',
        ),
        'read_poll_timeout?': TypesDurationSchema.describe(
          'The maximum time to wait for new operations on the remote cluster when the follower index is synchronized with the leader index.\nWhen the timeout has elapsed, the poll for operations will return to the follower so that it can update some statistics.\nThen the follower will immediately attempt to read from the leader again.',
        ),
        remote_cluster: type('string').describe('The remote cluster containing the leader index.'),
        'settings?': IndicesTypesIndexSettingsSchema.describe(
          'Settings to override from the leader index.',
        ),
      }),
    )
    .output(
      type({
        follow_index_created: 'boolean',
        follow_index_shards_acked: 'boolean',
        index_following_started: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexCcrInfo: t.procedure
    .input(type({ index: TypesIndicesSchema, 'master_timeout?': TypesDurationSchema }))
    .output(type({ follower_indices: type(CcrFollowInfoFollowerIndexSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexCcrStats: t.procedure
    .input(type({ index: TypesIndicesSchema, 'timeout?': TypesDurationSchema }))
    .output(
      type({
        indices: type(CcrTypesFollowIndexStatsSchema)
          .array()
          .describe('An array of follower index statistics.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCcrForgetFollower: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'timeout?': TypesDurationSchema,
        'follower_cluster?': 'string',
        'follower_index?': TypesIndexNameSchema,
        'follower_index_uuid?': TypesUuidSchema,
        'leader_remote_cluster?': 'string',
      }),
    )
    .output(type({ _shards: TypesShardStatisticsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCcrPauseFollow: t.procedure
    .input(type({ index: TypesIndexNameSchema, 'master_timeout?': TypesDurationSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCcrResumeFollow: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'master_timeout?': TypesDurationSchema,
        'max_outstanding_read_requests?': 'number',
        'max_outstanding_write_requests?': 'number',
        'max_read_request_operation_count?': 'number',
        'max_read_request_size?': 'string',
        'max_retry_delay?': TypesDurationSchema,
        'max_write_buffer_count?': 'number',
        'max_write_buffer_size?': 'string',
        'max_write_request_operation_count?': 'number',
        'max_write_request_size?': 'string',
        'read_poll_timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCcrUnfollow: t.procedure
    .input(type({ index: TypesIndexNameSchema, 'master_timeout?': TypesDurationSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexCount: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'lenient?': 'boolean',
        'min_score?': 'number',
        'preference?': 'string',
        'routing?': TypesRoutingSchema,
        'stats?': 'string[] | string',
        'terminate_after?': 'number',
        'q?': 'string',
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
        ),
      }),
    )
    .output(type({ count: 'number', _shards: TypesShardStatisticsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCount: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'lenient?': 'boolean',
        'min_score?': 'number',
        'preference?': 'string',
        'routing?': TypesRoutingSchema,
        'stats?': 'string[] | string',
        'terminate_after?': 'number',
        'q?': 'string',
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
        ),
      }),
    )
    .output(type({ count: 'number', _shards: TypesShardStatisticsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCreateId: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        'include_source_on_error?': 'boolean',
        'pipeline?': 'string',
        'refresh?': TypesRefreshSchema,
        'require_alias?': 'boolean',
        'require_data_stream?': 'boolean',
        'routing?': TypesRoutingSchema,
        'timeout?': TypesDurationSchema,
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        body: type({}),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCreateId: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        'include_source_on_error?': 'boolean',
        'pipeline?': 'string',
        'refresh?': TypesRefreshSchema,
        'require_alias?': 'boolean',
        'require_data_stream?': 'boolean',
        'routing?': TypesRoutingSchema,
        'timeout?': TypesDurationSchema,
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        body: type({}),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexDocId: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        'preference?': 'string',
        'realtime?': 'boolean',
        'refresh?': 'boolean',
        'routing?': TypesRoutingSchema,
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_exclude_vectors?': 'boolean',
        '_source_includes?': TypesFieldsSchema,
        'stored_fields?': TypesFieldsSchema,
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
      }),
    )
    .output(GlobalGetGetResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexDocId: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        'if_primary_term?': 'number',
        'if_seq_no?': TypesSequenceNumberSchema,
        'include_source_on_error?': 'boolean',
        'op_type?': TypesOpTypeSchema,
        'pipeline?': 'string',
        'refresh?': TypesRefreshSchema,
        'routing?': TypesRoutingSchema,
        'timeout?': TypesDurationSchema,
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'require_alias?': 'boolean',
        'require_data_stream?': 'boolean',
        body: type({}),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDocId: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        'if_primary_term?': 'number',
        'if_seq_no?': TypesSequenceNumberSchema,
        'include_source_on_error?': 'boolean',
        'op_type?': TypesOpTypeSchema,
        'pipeline?': 'string',
        'refresh?': TypesRefreshSchema,
        'routing?': TypesRoutingSchema,
        'timeout?': TypesDurationSchema,
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'require_alias?': 'boolean',
        'require_data_stream?': 'boolean',
        body: type({}),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexDocId: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        'if_primary_term?': 'number',
        'if_seq_no?': TypesSequenceNumberSchema,
        'refresh?': TypesRefreshSchema,
        'routing?': TypesRoutingSchema,
        'timeout?': TypesDurationSchema,
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexDocId: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        'preference?': 'string',
        'realtime?': 'boolean',
        'refresh?': 'boolean',
        'routing?': TypesRoutingSchema,
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'stored_fields?': TypesFieldsSchema,
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDeleteByQuery: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'conflicts?': TypesConflictsSchema,
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'from?': 'number',
        'ignore_unavailable?': 'boolean',
        'lenient?': 'boolean',
        'max_docs?': 'number',
        'preference?': 'string',
        'refresh?': 'boolean',
        'request_cache?': 'boolean',
        'requests_per_second?': 'number',
        'routing?': TypesRoutingSchema,
        'q?': 'string',
        'scroll?': TypesDurationSchema,
        'scroll_size?': 'number',
        'search_timeout?': TypesDurationSchema,
        'search_type?': TypesSearchTypeSchema,
        'slices?': TypesSlicesSchema,
        'sort?': 'string[]',
        'stats?': 'string[]',
        'terminate_after?': 'number',
        'timeout?': TypesDurationSchema,
        'version?': 'boolean',
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'wait_for_completion?': 'boolean',
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'The documents to delete specified with Query DSL.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
        ),
        'slice?': TypesSlicedScrollSchema.describe(
          'Slice the request manually using the provided slice ID and total number of slices.',
        ),
      }),
    )
    .output(
      type({
        'batches?': type('number').describe(
          'The number of scroll responses pulled back by the delete by query.',
        ),
        'deleted?': type('number').describe(
          'The number of documents that were successfully deleted.',
        ),
        'failures?': type(TypesBulkByPaginatedSearchFailureSchema)
          .array()
          .describe(
            'An array of failures if there were any unrecoverable errors during the process.\nIf this array is not empty, the request ended abnormally because of those failures.\nDelete by query is implemented using batches and any failures cause the entire process to end but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent reindex from ending on version conflicts.',
          ),
        'noops?': type('number').describe(
          'This field is always equal to zero for delete by query.\nIt exists only so that delete by query, update by query, and reindex APIs return responses with the same structure.',
        ),
        'requests_per_second?': type('number').describe(
          'The number of requests per second effectively run during the delete by query.',
        ),
        'retries?': TypesRetriesSchema.describe(
          'The number of retries attempted by delete by query.\n`bulk` is the number of bulk actions retried.\n`search` is the number of search actions retried.',
        ),
        'slice_id?': 'number',
        'slices?': type(TypesReindexStatusSchema)
          .array()
          .describe('Status of each slice if the delete by query was sliced'),
        'task?': TypesTaskIdSchema,
        'throttled?': TypesDurationSchema,
        'throttled_millis?': TypesDurationValueUnitMillisSchema.describe(
          'The number of milliseconds the request slept to conform to `requests_per_second`.',
        ),
        'throttled_until?': TypesDurationSchema,
        'throttled_until_millis?': TypesDurationValueUnitMillisSchema.describe(
          'This field should always be equal to zero in a `_delete_by_query` response.\nIt has meaning only when using the task API, where it indicates the next time (in milliseconds since epoch) a throttled request will be run again in order to conform to `requests_per_second`.',
        ),
        'timed_out?': type('boolean').describe(
          'If `true`, some requests run during the delete by query operation timed out.',
        ),
        'took?': TypesDurationValueUnitMillisSchema.describe(
          'The number of milliseconds from start to end of the whole operation.',
        ),
        'total?': type('number').describe(
          'The number of documents that were successfully processed.',
        ),
        'version_conflicts?': type('number').describe(
          'The number of version conflicts that the delete by query hit.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexEqlSearch: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'allow_partial_search_results?': 'boolean',
        'allow_partial_sequence_results?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ccs_minimize_roundtrips?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'keep_alive?': TypesDurationSchema,
        'keep_on_completion?': 'boolean',
        'wait_for_completion_timeout?': TypesDurationSchema,
        query: type('string').describe('EQL query you wish to run.'),
        'case_sensitive?': 'boolean',
        'event_category_field?': TypesFieldSchema.describe(
          'Field containing the event classification, such as process, file, or network.',
        ),
        'tiebreaker_field?': TypesFieldSchema.describe(
          'Field used to sort hits with the same timestamp in ascending order',
        ),
        'timestamp_field?': TypesFieldSchema.describe('Field containing event timestamp.'),
        'fetch_size?': TypesUintSchema.describe(
          'Maximum number of events to search at a time for sequence queries.',
        ),
        'filter?': type(TypesQueryDslQueryContainerSchema)
          .or(type(TypesQueryDslQueryContainerSchema).array())
          .describe(
            'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
          ),
        'size?': TypesUintSchema.describe(
          'For basic queries, the maximum number of matching events to return. Defaults to 10',
        ),
        'fields?': type(TypesQueryDslFieldAndFormatSchema)
          .or(type(TypesQueryDslFieldAndFormatSchema).array())
          .describe(
            'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
          ),
        'result_position?': EqlSearchResultPositionSchema,
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema,
        'max_samples_per_key?': type('number').describe(
          'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
        ),
      }),
    )
    .output(EqlTypesEqlSearchResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexEqlSearch: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'allow_partial_search_results?': 'boolean',
        'allow_partial_sequence_results?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ccs_minimize_roundtrips?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'keep_alive?': TypesDurationSchema,
        'keep_on_completion?': 'boolean',
        'wait_for_completion_timeout?': TypesDurationSchema,
        query: type('string').describe('EQL query you wish to run.'),
        'case_sensitive?': 'boolean',
        'event_category_field?': TypesFieldSchema.describe(
          'Field containing the event classification, such as process, file, or network.',
        ),
        'tiebreaker_field?': TypesFieldSchema.describe(
          'Field used to sort hits with the same timestamp in ascending order',
        ),
        'timestamp_field?': TypesFieldSchema.describe('Field containing event timestamp.'),
        'fetch_size?': TypesUintSchema.describe(
          'Maximum number of events to search at a time for sequence queries.',
        ),
        'filter?': type(TypesQueryDslQueryContainerSchema)
          .or(type(TypesQueryDslQueryContainerSchema).array())
          .describe(
            'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
          ),
        'size?': TypesUintSchema.describe(
          'For basic queries, the maximum number of matching events to return. Defaults to 10',
        ),
        'fields?': type(TypesQueryDslFieldAndFormatSchema)
          .or(type(TypesQueryDslFieldAndFormatSchema).array())
          .describe(
            'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
          ),
        'result_position?': EqlSearchResultPositionSchema,
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema,
        'max_samples_per_key?': type('number').describe(
          'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
        ),
      }),
    )
    .output(EqlTypesEqlSearchResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSourceId: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        'preference?': 'string',
        'realtime?': 'boolean',
        'refresh?': 'boolean',
        'routing?': TypesRoutingSchema,
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexSourceId: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        'preference?': 'string',
        'realtime?': 'boolean',
        'refresh?': 'boolean',
        'routing?': TypesRoutingSchema,
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexExplainId: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'lenient?': 'boolean',
        'preference?': 'string',
        'routing?': TypesRoutingSchema,
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'stored_fields?': TypesFieldsSchema,
        'q?': 'string',
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'Defines the search definition using the Query DSL.',
        ),
      }),
    )
    .output(
      type({
        _index: TypesIndexNameSchema,
        _id: TypesIdSchema,
        matched: 'boolean',
        'explanation?': GlobalExplainExplanationDetailSchema,
        'get?': TypesInlineGetSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexExplainId: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'lenient?': 'boolean',
        'preference?': 'string',
        'routing?': TypesRoutingSchema,
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'stored_fields?': TypesFieldsSchema,
        'q?': 'string',
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'Defines the search definition using the Query DSL.',
        ),
      }),
    )
    .output(
      type({
        _index: TypesIndexNameSchema,
        _id: TypesIdSchema,
        matched: 'boolean',
        'explanation?': GlobalExplainExplanationDetailSchema,
        'get?': TypesInlineGetSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFieldCaps: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'fields?': TypesFieldsSchema,
        'ignore_unavailable?': 'boolean',
        'include_unmapped?': 'boolean',
        'filters?': 'string | string[]',
        'types?': 'string[]',
        'include_empty_fields?': 'boolean',
        'index_filter?': TypesQueryDslQueryContainerSchema.describe(
          'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
        ),
      }),
    )
    .output(
      type({
        indices: TypesIndicesSchema.describe(
          'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
        ),
        fields: type({ '[string]': type({ '[string]': GlobalFieldCapsFieldCapabilitySchema }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFieldCaps: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'fields?': TypesFieldsSchema,
        'ignore_unavailable?': 'boolean',
        'include_unmapped?': 'boolean',
        'filters?': 'string | string[]',
        'types?': 'string[]',
        'include_empty_fields?': 'boolean',
        'index_filter?': TypesQueryDslQueryContainerSchema.describe(
          'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
        ),
      }),
    )
    .output(
      type({
        indices: TypesIndicesSchema.describe(
          'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
        ),
        fields: type({ '[string]': type({ '[string]': GlobalFieldCapsFieldCapabilitySchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFleetGlobalCheckpoints: t.procedure
    .input(
      type({
        index: type(TypesIndexNameSchema).or(TypesIndexAliasSchema),
        'wait_for_advance?': 'boolean',
        'wait_for_index?': 'boolean',
        'checkpoints?': type(FleetTypesCheckpointSchema).array(),
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(
      type({ global_checkpoints: type(FleetTypesCheckpointSchema).array(), timed_out: 'boolean' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFleetFleetMsearch: t.procedure
    .input(
      type({
        index: type(TypesIndexNameSchema).or(TypesIndexAliasSchema),
        'allow_no_indices?': 'boolean',
        'ccs_minimize_roundtrips?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'max_concurrent_searches?': 'number',
        'max_concurrent_shard_requests?': 'number',
        'pre_filter_shard_size?': 'number',
        'search_type?': TypesSearchTypeSchema,
        'rest_total_hits_as_int?': 'boolean',
        'typed_keys?': 'boolean',
        'wait_for_checkpoints?': type(FleetTypesCheckpointSchema).array(),
        'allow_partial_search_results?': 'boolean',
        body: type(GlobalMsearchRequestItemSchema).array(),
      }),
    )
    .output(type({ docs: type(GlobalMsearchResponseItemSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFleetFleetMsearch: t.procedure
    .input(
      type({
        index: type(TypesIndexNameSchema).or(TypesIndexAliasSchema),
        'allow_no_indices?': 'boolean',
        'ccs_minimize_roundtrips?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'max_concurrent_searches?': 'number',
        'max_concurrent_shard_requests?': 'number',
        'pre_filter_shard_size?': 'number',
        'search_type?': TypesSearchTypeSchema,
        'rest_total_hits_as_int?': 'boolean',
        'typed_keys?': 'boolean',
        'wait_for_checkpoints?': type(FleetTypesCheckpointSchema).array(),
        'allow_partial_search_results?': 'boolean',
        body: type(GlobalMsearchRequestItemSchema).array(),
      }),
    )
    .output(type({ docs: type(GlobalMsearchResponseItemSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFleetFleetSearch: t.procedure
    .input(
      type({
        index: type(TypesIndexNameSchema).or(TypesIndexAliasSchema),
        'allow_no_indices?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'batched_reduce_size?': 'number',
        'ccs_minimize_roundtrips?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'docvalue_fields?': TypesFieldsSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'explain?': 'boolean',
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'lenient?': 'boolean',
        'max_concurrent_shard_requests?': 'number',
        'preference?': 'string',
        'pre_filter_shard_size?': 'number',
        'request_cache?': 'boolean',
        'routing?': TypesRoutingSchema,
        'scroll?': TypesDurationSchema,
        'search_type?': TypesSearchTypeSchema,
        'stats?': 'string[]',
        'stored_fields?': TypesFieldsSchema,
        'suggest_field?': TypesFieldSchema,
        'suggest_mode?': TypesSuggestModeSchema,
        'suggest_size?': 'number',
        'suggest_text?': 'string',
        'terminate_after?': 'number',
        'timeout?': TypesDurationSchema,
        'track_total_hits?': GlobalSearchTypesTrackHitsSchema,
        'track_scores?': 'boolean',
        'typed_keys?': 'boolean',
        'rest_total_hits_as_int?': 'boolean',
        'version?': 'boolean',
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'seq_no_primary_term?': 'boolean',
        'q?': 'string',
        'size?': 'number',
        'from?': 'number',
        'sort?': 'string | string[]',
        'wait_for_checkpoints?': type(FleetTypesCheckpointSchema).array(),
        'wait_for_checkpoints_timeout?': TypesDurationSchema,
        'allow_partial_search_results?': 'boolean',
        'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }),
        'collapse?': GlobalSearchTypesFieldCollapseSchema,
        'ext?': type({ '[string]': type({}) }).describe(
          'Configuration of search extensions defined by Elasticsearch plugins.',
        ),
        'highlight?': GlobalSearchTypesHighlightSchema,
        'indices_boost?': type(type({ '[string]': 'number' }))
          .array()
          .describe('Boosts the _score of documents from specified indices.'),
        'min_score?': type('number').describe(
          'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
        ),
        'post_filter?': TypesQueryDslQueryContainerSchema,
        'profile?': 'boolean',
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'Defines the search definition using the Query DSL.',
        ),
        'rescore?': type(GlobalSearchTypesRescoreSchema).or(
          type(GlobalSearchTypesRescoreSchema).array(),
        ),
        'script_fields?': type({ '[string]': TypesScriptFieldSchema }).describe(
          'Retrieve a script evaluation (based on different fields) for each hit.',
        ),
        'search_after?': TypesSortResultsSchema,
        'slice?': TypesSlicedScrollSchema,
        'fields?': type(TypesQueryDslFieldAndFormatSchema)
          .array()
          .describe(
            'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
          ),
        'suggest?': GlobalSearchTypesSuggesterSchema,
        'pit?': GlobalSearchTypesPointInTimeReferenceSchema.describe(
          'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        ),
      }),
    )
    .output(
      type({
        took: 'number',
        timed_out: 'boolean',
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        'aggregations?': type({ '[string]': TypesAggregationsAggregateSchema }),
        '_clusters?': TypesClusterStatisticsSchema,
        'fields?': type({ '[string]': type({}) }),
        'max_score?': 'number',
        'num_reduce_phases?': 'number',
        'profile?': GlobalSearchTypesProfileSchema,
        'pit_id?': TypesIdSchema,
        '_scroll_id?': TypesScrollIdSchema,
        'suggest?': type({ '[string]': type(GlobalSearchTypesSuggestSchema).array() }),
        'terminated_early?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFleetFleetSearch: t.procedure
    .input(
      type({
        index: type(TypesIndexNameSchema).or(TypesIndexAliasSchema),
        'allow_no_indices?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'batched_reduce_size?': 'number',
        'ccs_minimize_roundtrips?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'docvalue_fields?': TypesFieldsSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'explain?': 'boolean',
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'lenient?': 'boolean',
        'max_concurrent_shard_requests?': 'number',
        'preference?': 'string',
        'pre_filter_shard_size?': 'number',
        'request_cache?': 'boolean',
        'routing?': TypesRoutingSchema,
        'scroll?': TypesDurationSchema,
        'search_type?': TypesSearchTypeSchema,
        'stats?': 'string[]',
        'stored_fields?': TypesFieldsSchema,
        'suggest_field?': TypesFieldSchema,
        'suggest_mode?': TypesSuggestModeSchema,
        'suggest_size?': 'number',
        'suggest_text?': 'string',
        'terminate_after?': 'number',
        'timeout?': TypesDurationSchema,
        'track_total_hits?': GlobalSearchTypesTrackHitsSchema,
        'track_scores?': 'boolean',
        'typed_keys?': 'boolean',
        'rest_total_hits_as_int?': 'boolean',
        'version?': 'boolean',
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'seq_no_primary_term?': 'boolean',
        'q?': 'string',
        'size?': 'number',
        'from?': 'number',
        'sort?': 'string | string[]',
        'wait_for_checkpoints?': type(FleetTypesCheckpointSchema).array(),
        'wait_for_checkpoints_timeout?': TypesDurationSchema,
        'allow_partial_search_results?': 'boolean',
        'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }),
        'collapse?': GlobalSearchTypesFieldCollapseSchema,
        'ext?': type({ '[string]': type({}) }).describe(
          'Configuration of search extensions defined by Elasticsearch plugins.',
        ),
        'highlight?': GlobalSearchTypesHighlightSchema,
        'indices_boost?': type(type({ '[string]': 'number' }))
          .array()
          .describe('Boosts the _score of documents from specified indices.'),
        'min_score?': type('number').describe(
          'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
        ),
        'post_filter?': TypesQueryDslQueryContainerSchema,
        'profile?': 'boolean',
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'Defines the search definition using the Query DSL.',
        ),
        'rescore?': type(GlobalSearchTypesRescoreSchema).or(
          type(GlobalSearchTypesRescoreSchema).array(),
        ),
        'script_fields?': type({ '[string]': TypesScriptFieldSchema }).describe(
          'Retrieve a script evaluation (based on different fields) for each hit.',
        ),
        'search_after?': TypesSortResultsSchema,
        'slice?': TypesSlicedScrollSchema,
        'fields?': type(TypesQueryDslFieldAndFormatSchema)
          .array()
          .describe(
            'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
          ),
        'suggest?': GlobalSearchTypesSuggesterSchema,
        'pit?': GlobalSearchTypesPointInTimeReferenceSchema.describe(
          'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        ),
      }),
    )
    .output(
      type({
        took: 'number',
        timed_out: 'boolean',
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        'aggregations?': type({ '[string]': TypesAggregationsAggregateSchema }),
        '_clusters?': TypesClusterStatisticsSchema,
        'fields?': type({ '[string]': type({}) }),
        'max_score?': 'number',
        'num_reduce_phases?': 'number',
        'profile?': GlobalSearchTypesProfileSchema,
        'pit_id?': TypesIdSchema,
        '_scroll_id?': TypesScrollIdSchema,
        'suggest?': type({ '[string]': type(GlobalSearchTypesSuggestSchema).array() }),
        'terminated_early?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexGraphExplore: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'routing?': TypesRoutingSchema,
        'timeout?': TypesDurationSchema,
        'connections?': GraphTypesHopSchema.describe(
          'Specifies or more fields from which you want to extract terms that are associated with the specified vertices.',
        ),
        'controls?': GraphTypesExploreControlsSchema.describe(
          'Direct the Graph API how to build the graph.',
        ),
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'A seed query that identifies the documents of interest. Can be any valid Elasticsearch query.',
        ),
        'vertices?': type(GraphTypesVertexDefinitionSchema)
          .array()
          .describe(
            'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
          ),
      }),
    )
    .output(
      type({
        connections: type(GraphTypesConnectionSchema).array(),
        failures: type(TypesShardFailureSchema).array(),
        timed_out: 'boolean',
        took: 'number',
        vertices: type(GraphTypesVertexSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexGraphExplore: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'routing?': TypesRoutingSchema,
        'timeout?': TypesDurationSchema,
        'connections?': GraphTypesHopSchema.describe(
          'Specifies or more fields from which you want to extract terms that are associated with the specified vertices.',
        ),
        'controls?': GraphTypesExploreControlsSchema.describe(
          'Direct the Graph API how to build the graph.',
        ),
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'A seed query that identifies the documents of interest. Can be any valid Elasticsearch query.',
        ),
        'vertices?': type(GraphTypesVertexDefinitionSchema)
          .array()
          .describe(
            'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
          ),
      }),
    )
    .output(
      type({
        connections: type(GraphTypesConnectionSchema).array(),
        failures: type(TypesShardFailureSchema).array(),
        timed_out: 'boolean',
        took: 'number',
        vertices: type(GraphTypesVertexSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexIlmExplain: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'only_errors?': 'boolean',
        'only_managed?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'master_timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ indices: type({ '[string]': IlmExplainLifecycleLifecycleExplainSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexIlmRemove: t.procedure
    .input(type({ index: TypesIndexNameSchema }))
    .output(type({ failed_indexes: type(TypesIndexNameSchema).array(), has_failures: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexIlmRetry: t.procedure
    .input(type({ index: TypesIndexNameSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDoc: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'if_primary_term?': 'number',
        'if_seq_no?': TypesSequenceNumberSchema,
        'include_source_on_error?': 'boolean',
        'op_type?': TypesOpTypeSchema,
        'pipeline?': 'string',
        'refresh?': TypesRefreshSchema,
        'routing?': TypesRoutingSchema,
        'timeout?': TypesDurationSchema,
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'require_alias?': 'boolean',
        'require_data_stream?': 'boolean',
        body: type({}),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexBlockBlock: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        block: IndicesTypesIndicesBlockOptionsSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        shards_acknowledged: 'boolean',
        indices: type(IndicesAddBlockAddIndicesBlockStatusSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexBlockBlock: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        block: IndicesTypesIndicesBlockOptionsSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        indices: type(IndicesRemoveBlockRemoveIndicesBlockStatusSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAnalyze: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'analyzer?': type('string').describe(
          'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
        ),
        'attributes?': type('string[]').describe(
          'Array of token attributes used to filter the output of the `explain` parameter.',
        ),
        'char_filter?': type(TypesAnalysisCharFilterSchema)
          .array()
          .describe(
            'Array of character filters used to preprocess characters before the tokenizer.',
          ),
        'explain?': type('boolean').describe(
          'If `true`, the response includes token attributes and additional details.',
        ),
        'field?': TypesFieldSchema.describe(
          'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
        ),
        'filter?': type(TypesAnalysisTokenFilterSchema)
          .array()
          .describe('Array of token filters used to apply after the tokenizer.'),
        'normalizer?': type('string').describe(
          'Normalizer to use to convert text into a single token.',
        ),
        'text?': IndicesAnalyzeTextToAnalyzeSchema.describe(
          'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
        ),
        'tokenizer?': TypesAnalysisTokenizerSchema.describe(
          'Tokenizer to use to convert text into tokens.',
        ),
      }),
    )
    .output(
      type({
        'detail?': IndicesAnalyzeAnalyzeDetailSchema,
        'tokens?': type(IndicesAnalyzeAnalyzeTokenSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAnalyze: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'analyzer?': type('string').describe(
          'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
        ),
        'attributes?': type('string[]').describe(
          'Array of token attributes used to filter the output of the `explain` parameter.',
        ),
        'char_filter?': type(TypesAnalysisCharFilterSchema)
          .array()
          .describe(
            'Array of character filters used to preprocess characters before the tokenizer.',
          ),
        'explain?': type('boolean').describe(
          'If `true`, the response includes token attributes and additional details.',
        ),
        'field?': TypesFieldSchema.describe(
          'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
        ),
        'filter?': type(TypesAnalysisTokenFilterSchema)
          .array()
          .describe('Array of token filters used to apply after the tokenizer.'),
        'normalizer?': type('string').describe(
          'Normalizer to use to convert text into a single token.',
        ),
        'text?': IndicesAnalyzeTextToAnalyzeSchema.describe(
          'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
        ),
        'tokenizer?': TypesAnalysisTokenizerSchema.describe(
          'Tokenizer to use to convert text into tokens.',
        ),
      }),
    )
    .output(
      type({
        'detail?': IndicesAnalyzeAnalyzeDetailSchema,
        'tokens?': type(IndicesAnalyzeAnalyzeTokenSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCacheClear: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'fielddata?': 'boolean',
        'fields?': TypesFieldsSchema,
        'ignore_unavailable?': 'boolean',
        'query?': 'boolean',
        'request?': 'boolean',
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCloneTarget: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        target: TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'aliases?': type({ '[string]': IndicesTypesAliasSchema }).describe(
          'Aliases for the resulting index.',
        ),
        'settings?': type({ '[string]': type({}) }).describe(
          'Configuration options for the target index.',
        ),
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        index: TypesIndexNameSchema,
        shards_acknowledged: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCloneTarget: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        target: TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'aliases?': type({ '[string]': IndicesTypesAliasSchema }).describe(
          'Aliases for the resulting index.',
        ),
        'settings?': type({ '[string]': type({}) }).describe(
          'Configuration options for the target index.',
        ),
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        index: TypesIndexNameSchema,
        shards_acknowledged: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexClose: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        indices: type({ '[string]': IndicesCloseCloseIndexResultSchema }),
        shards_acknowledged: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndex: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'flat_settings?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'include_defaults?': 'boolean',
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'features?': IndicesGetFeaturesSchema,
      }),
    )
    .output(type({ '[string]': IndicesTypesIndexStateSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndex: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'aliases?': type({ '[string]': IndicesTypesAliasSchema }).describe(
          'Aliases for the index.',
        ),
        'mappings?': TypesMappingTypeMappingSchema.describe(
          'Mapping for fields in the index. If specified, this mapping can include:\n- Field names\n- Field data types\n- Mapping parameters',
        ),
        'settings?': IndicesTypesIndexSettingsSchema.describe(
          'Configuration options for the index.',
        ),
      }),
    )
    .output(
      type({
        index: TypesIndexNameSchema,
        shards_acknowledged: 'boolean',
        acknowledged: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndex: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesIndicesResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndex: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'flat_settings?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'include_defaults?': 'boolean',
        'local?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAliasName: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        name: TypesNamesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'master_timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ '[string]': IndicesGetAliasTypesIndexAliasesSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliasName: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        name: TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'filter?': TypesQueryDslQueryContainerSchema.describe(
          'Query used to limit documents the alias can access.',
        ),
        'index_routing?': type('string').describe(
          'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
        ),
        'is_write_index?': type('boolean').describe(
          'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
        ),
        'routing?': type('string').describe(
          'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
        ),
        'search_routing?': type('string').describe(
          'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
        ),
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAliasName: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        name: TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'filter?': TypesQueryDslQueryContainerSchema.describe(
          'Query used to limit documents the alias can access.',
        ),
        'index_routing?': type('string').describe(
          'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
        ),
        'is_write_index?': type('boolean').describe(
          'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
        ),
        'routing?': type('string').describe(
          'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
        ),
        'search_routing?': type('string').describe(
          'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
        ),
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexAliasName: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        name: TypesNamesSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexAliasName: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        name: TypesNamesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'master_timeout?': TypesDurationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliasesName: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        name: TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'filter?': TypesQueryDslQueryContainerSchema.describe(
          'Query used to limit documents the alias can access.',
        ),
        'index_routing?': type('string').describe(
          'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
        ),
        'is_write_index?': type('boolean').describe(
          'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
        ),
        'routing?': type('string').describe(
          'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
        ),
        'search_routing?': type('string').describe(
          'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
        ),
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAliasesName: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        name: TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'filter?': TypesQueryDslQueryContainerSchema.describe(
          'Query used to limit documents the alias can access.',
        ),
        'index_routing?': type('string').describe(
          'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
        ),
        'is_write_index?': type('boolean').describe(
          'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
        ),
        'routing?': type('string').describe(
          'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
        ),
        'search_routing?': type('string').describe(
          'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
        ),
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexAliasesName: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        name: TypesNamesSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDiskUsage: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'flush?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'run_expensive_tasks?': 'boolean',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDownsampleTargetIndex: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        target_index: TypesIndexNameSchema,
        fixed_interval: TypesDurationLargeSchema.describe(
          'The interval at which to aggregate the original time series index.',
        ),
        'sampling_method?': IndicesTypesSamplingMethodSchema.describe(
          'The sampling method used to reduce the documents; it can be either `aggregate` or `last_value`. Defaults to `aggregate`.',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexLifecycleExplain: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'include_defaults?': 'boolean',
        'master_timeout?': TypesDurationSchema,
      }),
    )
    .output(
      type({
        indices: type({ '[string]': IndicesExplainDataLifecycleDataStreamLifecycleExplainSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFieldUsageStats: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'fields?': TypesFieldsSchema,
      }),
    )
    .output(IndicesFieldUsageStatsFieldsUsageBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFlush: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'force?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'wait_if_ongoing?': 'boolean',
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFlush: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'force?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'wait_if_ongoing?': 'boolean',
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexForcemerge: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'flush?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'max_num_segments?': 'number',
        'only_expunge_deletes?': 'boolean',
        'wait_for_completion?': 'boolean',
      }),
    )
    .output(IndicesForcemergeTypesForceMergeResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAlias: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'master_timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ '[string]': IndicesGetAliasTypesIndexAliasesSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMappingFieldFields: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        fields: TypesFieldsSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'include_defaults?': 'boolean',
      }),
    )
    .output(type({ '[string]': IndicesGetFieldMappingTypeFieldMappingsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMapping: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ '[string]': IndicesGetMappingIndexMappingRecordSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexMapping: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'write_index_only?': 'boolean',
        'date_detection?': type('boolean').describe(
          'Controls whether dynamic date detection is enabled.',
        ),
        'dynamic?': TypesMappingDynamicMappingSchema.describe(
          'Controls whether new fields are added dynamically.',
        ),
        'dynamic_date_formats?': type('string[]').describe(
          "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
        ),
        'dynamic_templates?': type(type({ '[string]': TypesMappingDynamicTemplateSchema }))
          .array()
          .describe('Specify dynamic templates for the mapping.'),
        '_field_names?': TypesMappingFieldNamesFieldSchema.describe(
          'Control whether field names are enabled for the index.',
        ),
        '_meta?': TypesMetadataSchema.describe(
          'A mapping type can have custom meta data associated with it. These are\nnot used at all by Elasticsearch, but can be used to store\napplication-specific metadata.',
        ),
        'numeric_detection?': type('boolean').describe(
          'Automatically map strings into numeric data types for all fields.',
        ),
        'properties?': type({ '[string]': TypesMappingPropertySchema }).describe(
          'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
        ),
        '_routing?': TypesMappingRoutingFieldSchema.describe(
          'Enable making a routing value required on indexed documents.',
        ),
        '_source?': TypesMappingSourceFieldSchema.describe(
          'Control whether the _source field is enabled on the index.',
        ),
        'runtime?': TypesMappingRuntimeFieldsSchema.describe(
          'Mapping of runtime fields for the index.',
        ),
      }),
    )
    .output(TypesIndicesResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMapping: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'write_index_only?': 'boolean',
        'date_detection?': type('boolean').describe(
          'Controls whether dynamic date detection is enabled.',
        ),
        'dynamic?': TypesMappingDynamicMappingSchema.describe(
          'Controls whether new fields are added dynamically.',
        ),
        'dynamic_date_formats?': type('string[]').describe(
          "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
        ),
        'dynamic_templates?': type(type({ '[string]': TypesMappingDynamicTemplateSchema }))
          .array()
          .describe('Specify dynamic templates for the mapping.'),
        '_field_names?': TypesMappingFieldNamesFieldSchema.describe(
          'Control whether field names are enabled for the index.',
        ),
        '_meta?': TypesMetadataSchema.describe(
          'A mapping type can have custom meta data associated with it. These are\nnot used at all by Elasticsearch, but can be used to store\napplication-specific metadata.',
        ),
        'numeric_detection?': type('boolean').describe(
          'Automatically map strings into numeric data types for all fields.',
        ),
        'properties?': type({ '[string]': TypesMappingPropertySchema }).describe(
          'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
        ),
        '_routing?': TypesMappingRoutingFieldSchema.describe(
          'Enable making a routing value required on indexed documents.',
        ),
        '_source?': TypesMappingSourceFieldSchema.describe(
          'Control whether the _source field is enabled on the index.',
        ),
        'runtime?': TypesMappingRuntimeFieldsSchema.describe(
          'Mapping of runtime fields for the index.',
        ),
      }),
    )
    .output(TypesIndicesResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSettings: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'flat_settings?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'include_defaults?': 'boolean',
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ '[string]': IndicesTypesIndexStateSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexSettings: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'flat_settings?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'preserve_existing?': 'boolean',
        'reopen?': 'boolean',
        'timeout?': TypesDurationSchema,
        'mode?': 'string',
        'routing_path?': 'string | string[]',
        'soft_deletes?': IndicesTypesSoftDeletesSchema,
        'sort?': IndicesTypesIndexSegmentSortSchema,
        'number_of_shards?': 'number | string',
        'number_of_replicas?': 'number | string',
        'number_of_routing_shards?': 'number',
        'check_on_startup?': IndicesTypesIndexCheckOnStartupSchema,
        'codec?': 'string',
        'routing_partition_size?': SpecUtilsStringifiedintegerSchema,
        'load_fixed_bitset_filters_eagerly?': 'boolean',
        'hidden?': 'boolean | string',
        'auto_expand_replicas?': type('string').or(SpecUtilsNullValueSchema),
        'merge?': IndicesTypesMergeSchema,
        'search?': IndicesTypesSettingsSearchSchema,
        'refresh_interval?': TypesDurationSchema,
        'max_result_window?': SpecUtilsStringifiedintegerSchema,
        'max_inner_result_window?': 'number',
        'max_rescore_window?': 'number',
        'max_docvalue_fields_search?': 'number',
        'max_script_fields?': 'number',
        'max_ngram_diff?': 'number',
        'max_shingle_diff?': 'number',
        'blocks?': IndicesTypesIndexSettingBlocksSchema,
        'max_refresh_listeners?': 'number',
        'analyze?': IndicesTypesSettingsAnalyzeSchema.describe(
          'Settings to define analyzers, tokenizers, token filters and character filters.\nRefer to the linked documentation for step-by-step examples of updating analyzers on existing indices.',
        ),
        'highlight?': IndicesTypesSettingsHighlightSchema,
        'max_terms_count?': 'number',
        'max_regex_length?': 'number',
        'routing?': IndicesTypesIndexRoutingSchema,
        'unassigned?': IndicesTypesIndexSettingsUnassignedSchema,
        'gc_deletes?': TypesDurationSchema,
        'default_pipeline?': TypesPipelineNameSchema,
        'final_pipeline?': TypesPipelineNameSchema,
        'lifecycle?': IndicesTypesIndexSettingsLifecycleSchema,
        'provided_name?': TypesNameSchema,
        'creation_date?': SpecUtilsStringifiedEpochTimeUnitMillisSchema,
        'creation_date_string?': TypesDateTimeSchema,
        'uuid?': TypesUuidSchema,
        'version?': IndicesTypesIndexVersioningSchema,
        'verified_before_close?': 'boolean | string',
        'format?': 'string | number',
        'max_slices_per_scroll?': 'number',
        'translog?': IndicesTypesTranslogSchema,
        'query_string?': IndicesTypesSettingsQueryStringSchema,
        'priority?': 'number | string',
        'top_metrics_max_size?': 'number',
        'analysis?': IndicesTypesIndexSettingsAnalysisSchema,
        'settings?': IndicesTypesIndexSettingsSchema,
        'time_series?': IndicesTypesIndexSettingsTimeSeriesSchema,
        'queries?': IndicesTypesQueriesSchema,
        'requests?': IndicesTypesRequestsSchema,
        'similarity?': type({ '[string]': IndicesTypesSettingsSimilaritySchema }).describe(
          'Configure custom similarity settings to customize how search results are scored.',
        ),
        'mapping?': IndicesTypesMappingLimitSettingsSchema.describe(
          'Enable or disable dynamic mapping for an index.',
        ),
        'indexing.slowlog?': IndicesTypesIndexingSlowlogSettingsSchema,
        'indexing_pressure?': IndicesTypesIndexingPressureSchema.describe(
          'Configure indexing back pressure limits.',
        ),
        'store?': IndicesTypesStorageSchema.describe(
          'The store module allows you to control how index data is stored and accessed on disk.',
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSettingsName: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        name: TypesNamesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'flat_settings?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'include_defaults?': 'boolean',
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ '[string]': IndicesTypesIndexStateSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexOpen: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
      }),
    )
    .output(type({ acknowledged: 'boolean', shards_acknowledged: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRecovery: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'active_only?': 'boolean',
        'detailed?': 'boolean',
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
      }),
    )
    .output(type({ '[string]': IndicesRecoveryRecoveryStatusSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRefresh: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexRefresh: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexReloadSearchAnalyzers: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'resource?': 'string',
      }),
    )
    .output(IndicesReloadSearchAnalyzersReloadResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexReloadSearchAnalyzers: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'resource?': 'string',
      }),
    )
    .output(IndicesReloadSearchAnalyzersReloadResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliasRollover: t.procedure
    .input(
      type({
        alias: TypesIndexAliasSchema,
        'dry_run?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'lazy?': 'boolean',
        'aliases?': type({ '[string]': IndicesTypesAliasSchema }).describe(
          'Aliases for the target index.\nData streams do not support this parameter.',
        ),
        'conditions?': IndicesRolloverRolloverConditionsSchema.describe(
          'Conditions for the rollover.\nIf specified, Elasticsearch only performs the rollover if the current index satisfies these conditions.\nIf this parameter is not specified, Elasticsearch performs the rollover unconditionally.\nIf conditions are specified, at least one of them must be a `max_*` condition.\nThe index will rollover if any `max_*` condition is satisfied and all `min_*` conditions are satisfied.',
        ),
        'mappings?': TypesMappingTypeMappingSchema.describe(
          'Mapping for fields in the index.\nIf specified, this mapping can include field names, field data types, and mapping paramaters.',
        ),
        'settings?': type({ '[string]': type({}) }).describe(
          'Configuration options for the index.\nData streams do not support this parameter.',
        ),
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        conditions: type({ '[string]': 'boolean' }),
        dry_run: 'boolean',
        new_index: 'string',
        old_index: 'string',
        rolled_over: 'boolean',
        shards_acknowledged: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliasRolloverNewIndex: t.procedure
    .input(
      type({
        alias: TypesIndexAliasSchema,
        new_index: TypesIndexNameSchema,
        'dry_run?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'lazy?': 'boolean',
        'aliases?': type({ '[string]': IndicesTypesAliasSchema }).describe(
          'Aliases for the target index.\nData streams do not support this parameter.',
        ),
        'conditions?': IndicesRolloverRolloverConditionsSchema.describe(
          'Conditions for the rollover.\nIf specified, Elasticsearch only performs the rollover if the current index satisfies these conditions.\nIf this parameter is not specified, Elasticsearch performs the rollover unconditionally.\nIf conditions are specified, at least one of them must be a `max_*` condition.\nThe index will rollover if any `max_*` condition is satisfied and all `min_*` conditions are satisfied.',
        ),
        'mappings?': TypesMappingTypeMappingSchema.describe(
          'Mapping for fields in the index.\nIf specified, this mapping can include field names, field data types, and mapping paramaters.',
        ),
        'settings?': type({ '[string]': type({}) }).describe(
          'Configuration options for the index.\nData streams do not support this parameter.',
        ),
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        conditions: type({ '[string]': 'boolean' }),
        dry_run: 'boolean',
        new_index: 'string',
        old_index: 'string',
        rolled_over: 'boolean',
        shards_acknowledged: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSegments: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'include_auto_calibration?': 'boolean',
        'vector_formats?': 'boolean',
      }),
    )
    .output(
      type({
        indices: type({ '[string]': IndicesSegmentsIndexSegmentSchema }),
        _shards: TypesShardStatisticsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexShardStores: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'status?': type(IndicesShardStoresShardStoreStatusSchema).or(
          type(IndicesShardStoresShardStoreStatusSchema).array(),
        ),
      }),
    )
    .output(type({ indices: type({ '[string]': IndicesShardStoresIndicesShardStoresSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexShrinkTarget: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        target: TypesIndexNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'aliases?': type({ '[string]': IndicesTypesAliasSchema }).describe(
          'The key is the alias name.\nIndex alias names support date math.',
        ),
        'settings?': type({ '[string]': type({}) }).describe(
          'Configuration options for the target index.',
        ),
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        shards_acknowledged: 'boolean',
        index: TypesIndexNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexShrinkTarget: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        target: TypesIndexNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'aliases?': type({ '[string]': IndicesTypesAliasSchema }).describe(
          'The key is the alias name.\nIndex alias names support date math.',
        ),
        'settings?': type({ '[string]': type({}) }).describe(
          'Configuration options for the target index.',
        ),
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        shards_acknowledged: 'boolean',
        index: TypesIndexNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexSplitTarget: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        target: TypesIndexNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'aliases?': type({ '[string]': IndicesTypesAliasSchema }).describe(
          'Aliases for the resulting index.',
        ),
        'settings?': type({ '[string]': type({}) }).describe(
          'Configuration options for the target index.',
        ),
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        shards_acknowledged: 'boolean',
        index: TypesIndexNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSplitTarget: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        target: TypesIndexNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'aliases?': type({ '[string]': IndicesTypesAliasSchema }).describe(
          'Aliases for the resulting index.',
        ),
        'settings?': type({ '[string]': type({}) }).describe(
          'Configuration options for the target index.',
        ),
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        shards_acknowledged: 'boolean',
        index: TypesIndexNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexStats: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'completion_fields?': TypesFieldsSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'fielddata_fields?': TypesFieldsSchema,
        'fields?': TypesFieldsSchema,
        'forbid_closed_indices?': 'boolean',
        'groups?': 'string | string[]',
        'include_auto_calibration?': 'boolean',
        'include_segment_file_sizes?': 'boolean',
        'include_unloaded_segments?': 'boolean',
        'level?': TypesLevelSchema,
      }),
    )
    .output(
      type({
        'indices?': type({ '[string]': IndicesStatsIndicesStatsSchema }),
        _shards: TypesShardStatisticsSchema,
        _all: IndicesStatsIndicesStatsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexStatsMetric: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        metric: TypesCommonStatsFlagsSchema,
        'completion_fields?': TypesFieldsSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'fielddata_fields?': TypesFieldsSchema,
        'fields?': TypesFieldsSchema,
        'forbid_closed_indices?': 'boolean',
        'groups?': 'string | string[]',
        'include_auto_calibration?': 'boolean',
        'include_segment_file_sizes?': 'boolean',
        'include_unloaded_segments?': 'boolean',
        'level?': TypesLevelSchema,
      }),
    )
    .output(
      type({
        'indices?': type({ '[string]': IndicesStatsIndicesStatsSchema }),
        _shards: TypesShardStatisticsSchema,
        _all: IndicesStatsIndicesStatsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexValidateQuery: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'all_shards?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'explain?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'lenient?': 'boolean',
        'rewrite?': 'boolean',
        'q?': 'string',
        'routing?': TypesRoutingSchema,
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'Query in the Lucene query string syntax.',
        ),
      }),
    )
    .output(
      type({
        'explanations?': type(IndicesValidateQueryIndicesValidationExplanationSchema).array(),
        '_shards?': TypesShardStatisticsSchema,
        valid: 'boolean',
        'error?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexValidateQuery: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'all_shards?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'explain?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'lenient?': 'boolean',
        'rewrite?': 'boolean',
        'q?': 'string',
        'routing?': TypesRoutingSchema,
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'Query in the Lucene query string syntax.',
        ),
      }),
    )
    .output(
      type({
        'explanations?': type(IndicesValidateQueryIndicesValidationExplanationSchema).array(),
        '_shards?': TypesShardStatisticsSchema,
        valid: 'boolean',
        'error?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get: t.procedure
    .output(
      type({
        cluster_name: TypesNameSchema.describe("The responding cluster's name."),
        cluster_uuid: TypesUuidSchema,
        name: TypesNameSchema.describe("The responding node's name."),
        tagline: 'string',
        version: TypesElasticsearchVersionInfoSchema.describe(
          'Version information for the Elasticsearch cluster. In Serverless, `version.number` always reports the next target Elasticsearch release version at the time of the request, not an actual deployed version. The version number is provided to maintain client compatibility but is not meaningful for assessing feature availability. Use `build_flavor: serverless` to detect a Serverless environment.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  head: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexKnnEval: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'ignore_unavailable?': 'boolean',
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'wait_for_completion?': 'boolean',
        field: TypesFieldSchema.describe('The `dense_vector` field to evaluate.'),
        k: type('number').describe(
          'The number of nearest neighbors to compute the recall for, from 1 to 1000.',
        ),
        query_source: GlobalKnnEvalKnnEvalQuerySourceSchema.describe(
          'The source of the query vectors.',
        ),
        'baseline?': GlobalKnnEvalKnnEvalSettingsSchema.describe(
          'The settings of the search that the `knn_settings` entries are compared with.\nIf not specified, it uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.',
        ),
        knn_settings: type(GlobalKnnEvalKnnEvalSettingsSchema)
          .array()
          .describe('The kNN search settings to evaluate, from 1 to 32 unique entries.'),
        'allow_exact_baseline?': type('boolean').describe(
          'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
        ),
      }),
    )
    .output(
      type({
        'query_source?': GlobalKnnEvalKnnEvalQuerySourceSummarySchema.describe(
          'The source of the query vectors.\nNot returned when `wait_for_completion` is `false`.',
        ),
        'baseline?': GlobalKnnEvalKnnEvalReportedSettingsSchema.describe(
          'The settings of the baseline search.\nNot returned when `wait_for_completion` is `false`.',
        ),
        'baseline_took_ms?': TypesDurationValueUnitMillisSchema.describe(
          'The time the baseline searches took, in milliseconds.\nNot returned when `wait_for_completion` is `false`.',
        ),
        'baseline_vector_ops?': type('number').describe(
          'The number of vector operations of the baseline searches.\nNot returned when `wait_for_completion` is `false`.',
        ),
        'baseline_vector_ops_kind?': GlobalKnnEvalKnnEvalVectorOpsKindSchema.describe(
          'What `baseline_vector_ops` counts.\nNot returned when `wait_for_completion` is `false`.',
        ),
        'results?': type(GlobalKnnEvalKnnEvalResultSchema)
          .array()
          .describe(
            'The results of each `knn_settings` entry, in the order of the request.\nNot returned when `wait_for_completion` is `false`.',
          ),
        'failures?': type({ '[string]': GlobalKnnEvalKnnEvalFailureSchema }).describe(
          'The queries that failed, by query identifier.\nNot returned when `wait_for_completion` is `false`.',
        ),
        'task?': TypesTaskIdSchema.describe(
          'The identifier of the task that runs the evaluation.\nOnly returned when `wait_for_completion` is `false`.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexKnnEval: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'ignore_unavailable?': 'boolean',
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'wait_for_completion?': 'boolean',
        field: TypesFieldSchema.describe('The `dense_vector` field to evaluate.'),
        k: type('number').describe(
          'The number of nearest neighbors to compute the recall for, from 1 to 1000.',
        ),
        query_source: GlobalKnnEvalKnnEvalQuerySourceSchema.describe(
          'The source of the query vectors.',
        ),
        'baseline?': GlobalKnnEvalKnnEvalSettingsSchema.describe(
          'The settings of the search that the `knn_settings` entries are compared with.\nIf not specified, it uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.',
        ),
        knn_settings: type(GlobalKnnEvalKnnEvalSettingsSchema)
          .array()
          .describe('The kNN search settings to evaluate, from 1 to 32 unique entries.'),
        'allow_exact_baseline?': type('boolean').describe(
          'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
        ),
      }),
    )
    .output(
      type({
        'query_source?': GlobalKnnEvalKnnEvalQuerySourceSummarySchema.describe(
          'The source of the query vectors.\nNot returned when `wait_for_completion` is `false`.',
        ),
        'baseline?': GlobalKnnEvalKnnEvalReportedSettingsSchema.describe(
          'The settings of the baseline search.\nNot returned when `wait_for_completion` is `false`.',
        ),
        'baseline_took_ms?': TypesDurationValueUnitMillisSchema.describe(
          'The time the baseline searches took, in milliseconds.\nNot returned when `wait_for_completion` is `false`.',
        ),
        'baseline_vector_ops?': type('number').describe(
          'The number of vector operations of the baseline searches.\nNot returned when `wait_for_completion` is `false`.',
        ),
        'baseline_vector_ops_kind?': GlobalKnnEvalKnnEvalVectorOpsKindSchema.describe(
          'What `baseline_vector_ops` counts.\nNot returned when `wait_for_completion` is `false`.',
        ),
        'results?': type(GlobalKnnEvalKnnEvalResultSchema)
          .array()
          .describe(
            'The results of each `knn_settings` entry, in the order of the request.\nNot returned when `wait_for_completion` is `false`.',
          ),
        'failures?': type({ '[string]': GlobalKnnEvalKnnEvalFailureSchema }).describe(
          'The queries that failed, by query identifier.\nNot returned when `wait_for_completion` is `false`.',
        ),
        'task?': TypesTaskIdSchema.describe(
          'The identifier of the task that runs the evaluation.\nOnly returned when `wait_for_completion` is `false`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMget: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'preference?': 'string',
        'realtime?': 'boolean',
        'refresh?': 'boolean',
        'routing?': TypesRoutingSchema,
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'stored_fields?': TypesFieldsSchema,
        'docs?': type(GlobalMgetOperationSchema)
          .array()
          .describe(
            'The documents you want to retrieve. Required if no index is specified in the request URI.',
          ),
        'ids?': TypesIdsSchema.describe(
          'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
        ),
      }),
    )
    .output(
      type({
        docs: type(GlobalMgetResponseItemSchema)
          .array()
          .describe(
            'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMget: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'preference?': 'string',
        'realtime?': 'boolean',
        'refresh?': 'boolean',
        'routing?': TypesRoutingSchema,
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'stored_fields?': TypesFieldsSchema,
        'docs?': type(GlobalMgetOperationSchema)
          .array()
          .describe(
            'The documents you want to retrieve. Required if no index is specified in the request URI.',
          ),
        'ids?': TypesIdsSchema.describe(
          'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
        ),
      }),
    )
    .output(
      type({
        docs: type(GlobalMgetResponseItemSchema)
          .array()
          .describe(
            'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMigrationDeprecations: t.procedure
    .input(type({ index: TypesIndexNameSchema }))
    .output(
      type({
        cluster_settings: type(MigrationDeprecationsDeprecationSchema)
          .array()
          .describe('Cluster-level deprecation warnings.'),
        index_settings: type({
          '[string]': type(MigrationDeprecationsDeprecationSchema).array(),
        }).describe(
          'Index warnings are sectioned off per index and can be filtered using an index-pattern in the query.\nThis section includes warnings for the backing indices of data streams specified in the request path.',
        ),
        data_streams: type({ '[string]': type(MigrationDeprecationsDeprecationSchema).array() }),
        node_settings: type(MigrationDeprecationsDeprecationSchema)
          .array()
          .describe(
            'Node-level deprecation warnings.\nSince only a subset of your nodes might incorporate these settings, it is important to read the details section for more information about which nodes are affected.',
          ),
        ml_settings: type(MigrationDeprecationsDeprecationSchema)
          .array()
          .describe('Machine learning-related deprecation warnings.'),
        templates: type({
          '[string]': type(MigrationDeprecationsDeprecationSchema).array(),
        }).describe(
          'Template warnings are sectioned off per template and include deprecations for both component templates and\nindex templates.',
        ),
        ilm_policies: type({
          '[string]': type(MigrationDeprecationsDeprecationSchema).array(),
        }).describe('ILM policy warnings are sectioned off per policy.'),
        repositories: type({
          '[string]': type(MigrationDeprecationsDeprecationSchema).array(),
        }).describe('Snapshot repository warnings are sectioned off per repository.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMsearch: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'ccs_minimize_roundtrips?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'include_named_queries_score?': 'boolean',
        'max_concurrent_searches?': 'number',
        'max_concurrent_shard_requests?': 'number',
        'pre_filter_shard_size?': 'number',
        'rest_total_hits_as_int?': 'boolean',
        'routing?': TypesRoutingSchema,
        'search_type?': TypesSearchTypeSchema,
        'typed_keys?': 'boolean',
        body: type(GlobalMsearchRequestItemSchema).array(),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMsearch: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'ccs_minimize_roundtrips?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'include_named_queries_score?': 'boolean',
        'max_concurrent_searches?': 'number',
        'max_concurrent_shard_requests?': 'number',
        'pre_filter_shard_size?': 'number',
        'rest_total_hits_as_int?': 'boolean',
        'routing?': TypesRoutingSchema,
        'search_type?': TypesSearchTypeSchema,
        'typed_keys?': 'boolean',
        body: type(GlobalMsearchRequestItemSchema).array(),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMsearchTemplate: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'ccs_minimize_roundtrips?': 'boolean',
        'max_concurrent_searches?': 'number',
        'search_type?': TypesSearchTypeSchema,
        'rest_total_hits_as_int?': 'boolean',
        'typed_keys?': 'boolean',
        body: type(GlobalMsearchTemplateRequestItemSchema).array(),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMsearchTemplate: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'ccs_minimize_roundtrips?': 'boolean',
        'max_concurrent_searches?': 'number',
        'search_type?': TypesSearchTypeSchema,
        'rest_total_hits_as_int?': 'boolean',
        'typed_keys?': 'boolean',
        body: type(GlobalMsearchTemplateRequestItemSchema).array(),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMtermvectors: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'ids?': type(TypesIdSchema).array(),
        'fields?': TypesFieldsSchema,
        'field_statistics?': 'boolean',
        'offsets?': 'boolean',
        'payloads?': 'boolean',
        'positions?': 'boolean',
        'preference?': 'string',
        'realtime?': 'boolean',
        'routing?': TypesRoutingSchema,
        'term_statistics?': 'boolean',
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
        'docs?': type(GlobalMtermvectorsOperationSchema)
          .array()
          .describe('An array of existing or artificial documents.'),
      }),
    )
    .output(type({ docs: type(GlobalMtermvectorsTermVectorsResultSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMtermvectors: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'ids?': type(TypesIdSchema).array(),
        'fields?': TypesFieldsSchema,
        'field_statistics?': 'boolean',
        'offsets?': 'boolean',
        'payloads?': 'boolean',
        'positions?': 'boolean',
        'preference?': 'string',
        'realtime?': 'boolean',
        'routing?': TypesRoutingSchema,
        'term_statistics?': 'boolean',
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
        'docs?': type(GlobalMtermvectorsOperationSchema)
          .array()
          .describe('An array of existing or artificial documents.'),
      }),
    )
    .output(type({ docs: type(GlobalMtermvectorsTermVectorsResultSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPit: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        keep_alive: TypesDurationSchema,
        'ignore_unavailable?': 'boolean',
        'preference?': 'string',
        'routing?': TypesRoutingSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'allow_partial_search_results?': 'boolean',
        'max_concurrent_shard_requests?': 'number',
        'index_filter?': TypesQueryDslQueryContainerSchema.describe(
          'Filter indices if the provided query rewrites to `match_none` on every shard.',
        ),
      }),
    )
    .output(
      type({
        _shards: TypesShardStatisticsSchema.describe('Shards used to create the PIT'),
        id: TypesIdSchema,
        '_clusters?': TypesClusterStatisticsSchema.describe(
          'Metadata about the clusters involved in the request, returned when the request targets\none or more remote clusters.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRankEval: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'search_type?': TypesSearchTypeSchema,
        requests: type(GlobalRankEvalRankEvalRequestItemSchema)
          .array()
          .describe('A set of typical search requests, together with their provided ratings.'),
        'metric?': GlobalRankEvalRankEvalMetricSchema.describe(
          'Definition of the evaluation metric to calculate.',
        ),
        'templates?': type(GlobalRankEvalRankEvalTemplateSchema)
          .array()
          .describe(
            "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
          ),
      }),
    )
    .output(
      type({
        metric_score: type('number').describe(
          'The overall evaluation quality calculated by the defined metric',
        ),
        details: type({ '[string]': GlobalRankEvalRankEvalMetricDetailSchema }).describe(
          'The details section contains one entry for every query in the original requests section, keyed by the search request id',
        ),
        failures: type({ '[string]': type({}) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexRankEval: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'search_type?': TypesSearchTypeSchema,
        requests: type(GlobalRankEvalRankEvalRequestItemSchema)
          .array()
          .describe('A set of typical search requests, together with their provided ratings.'),
        'metric?': GlobalRankEvalRankEvalMetricSchema.describe(
          'Definition of the evaluation metric to calculate.',
        ),
        'templates?': type(GlobalRankEvalRankEvalTemplateSchema)
          .array()
          .describe(
            "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
          ),
      }),
    )
    .output(
      type({
        metric_score: type('number').describe(
          'The overall evaluation quality calculated by the defined metric',
        ),
        details: type({ '[string]': GlobalRankEvalRankEvalMetricDetailSchema }).describe(
          'The details section contains one entry for every query in the original requests section, keyed by the search request id',
        ),
        failures: type({ '[string]': type({}) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRollupData: t.procedure
    .input(type({ index: TypesIdsSchema }))
    .output(type({ '[string]': RollupGetRollupIndexCapsIndexCapabilitiesSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRollupSearch: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'rest_total_hits_as_int?': 'boolean',
        'typed_keys?': 'boolean',
        'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }).describe(
          'Specifies aggregations.',
        ),
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'Specifies a DSL query that is subject to some limitations.',
        ),
        'size?': type('number').describe(
          'Must be zero if set, as rollups work on pre-aggregated data.',
        ),
      }),
    )
    .output(
      type({
        took: 'number',
        timed_out: 'boolean',
        'terminated_early?': 'boolean',
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        'aggregations?': type({ '[string]': TypesAggregationsAggregateSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexRollupSearch: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'rest_total_hits_as_int?': 'boolean',
        'typed_keys?': 'boolean',
        'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }).describe(
          'Specifies aggregations.',
        ),
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'Specifies a DSL query that is subject to some limitations.',
        ),
        'size?': type('number').describe(
          'Must be zero if set, as rollups work on pre-aggregated data.',
        ),
      }),
    )
    .output(
      type({
        took: 'number',
        timed_out: 'boolean',
        'terminated_early?': 'boolean',
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        'aggregations?': type({ '[string]': TypesAggregationsAggregateSchema }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearch: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'allow_partial_search_results?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'batched_reduce_size?': 'number',
        'ccs_minimize_roundtrips?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'docvalue_fields?': TypesFieldsSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'explain?': 'boolean',
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'include_named_queries_score?': 'boolean',
        'lenient?': 'boolean',
        'max_concurrent_shard_requests?': 'number',
        'preference?': 'string',
        'pre_filter_shard_size?': 'number',
        'request_cache?': 'boolean',
        'routing?': TypesRoutingSchema,
        'scroll?': TypesDurationSchema,
        'search_type?': TypesSearchTypeSchema,
        'stats?': 'string[] | string',
        'stored_fields?': TypesFieldsSchema,
        'suggest_field?': TypesFieldSchema,
        'suggest_mode?': TypesSuggestModeSchema,
        'suggest_size?': 'number',
        'suggest_text?': 'string',
        'terminate_after?': 'number',
        'timeout?': TypesDurationSchema,
        'track_total_hits?': GlobalSearchTypesTrackHitsSchema,
        'track_scores?': 'boolean',
        'typed_keys?': 'boolean',
        'rest_total_hits_as_int?': 'boolean',
        'version?': 'boolean',
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_exclude_vectors?': 'boolean',
        '_source_includes?': TypesFieldsSchema,
        'seq_no_primary_term?': 'boolean',
        'q?': 'string',
        'size?': 'number',
        'from?': 'number',
        'sort?': 'string | string[]',
        'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }).describe(
          'Defines the aggregations that are run as part of the search request.',
        ),
        'collapse?': GlobalSearchTypesFieldCollapseSchema.describe(
          'Collapses search results the values of the specified field.',
        ),
        'ext?': type({ '[string]': type({}) }).describe(
          'Configuration of search extensions defined by Elasticsearch plugins.',
        ),
        'highlight?': GlobalSearchTypesHighlightSchema.describe(
          'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
        ),
        'indices_boost?': type(type({ '[string]': 'number' }))
          .array()
          .describe(
            'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
          ),
        'knn?': type(TypesKnnSearchSchema)
          .or(type(TypesKnnSearchSchema).array())
          .describe('The approximate kNN search to run.'),
        'rank?': TypesRankContainerSchema.describe('The Reciprocal Rank Fusion (RRF) to use.'),
        'min_score?': type('number').describe(
          'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
        ),
        'post_filter?': TypesQueryDslQueryContainerSchema.describe(
          'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
        ),
        'profile?': type('boolean').describe(
          'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
        ),
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'The search definition using the Query DSL.',
        ),
        'rescore?': type(GlobalSearchTypesRescoreSchema)
          .or(type(GlobalSearchTypesRescoreSchema).array())
          .describe(
            'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
          ),
        'retriever?': TypesRetrieverContainerSchema.describe(
          'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
        ),
        'script_fields?': type({ '[string]': TypesScriptFieldSchema }).describe(
          'Retrieve a script evaluation (based on different fields) for each hit.',
        ),
        'search_after?': TypesSortResultsSchema.describe(
          'Used to retrieve the next page of hits using a set of sort values from the previous page.',
        ),
        'slice?': TypesSlicedScrollSchema.describe(
          'Split a scrolled search into multiple slices that can be consumed independently.',
        ),
        'fields?': type(TypesQueryDslFieldAndFormatSchema)
          .array()
          .describe(
            'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          ),
        'suggest?': GlobalSearchTypesSuggesterSchema.describe(
          'Defines a suggester that provides similar looking terms based on a provided text.',
        ),
        'pit?': GlobalSearchTypesPointInTimeReferenceSchema.describe(
          'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
        ),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearch: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'allow_partial_search_results?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'batched_reduce_size?': 'number',
        'ccs_minimize_roundtrips?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'docvalue_fields?': TypesFieldsSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'explain?': 'boolean',
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'include_named_queries_score?': 'boolean',
        'lenient?': 'boolean',
        'max_concurrent_shard_requests?': 'number',
        'preference?': 'string',
        'pre_filter_shard_size?': 'number',
        'request_cache?': 'boolean',
        'routing?': TypesRoutingSchema,
        'scroll?': TypesDurationSchema,
        'search_type?': TypesSearchTypeSchema,
        'stats?': 'string[] | string',
        'stored_fields?': TypesFieldsSchema,
        'suggest_field?': TypesFieldSchema,
        'suggest_mode?': TypesSuggestModeSchema,
        'suggest_size?': 'number',
        'suggest_text?': 'string',
        'terminate_after?': 'number',
        'timeout?': TypesDurationSchema,
        'track_total_hits?': GlobalSearchTypesTrackHitsSchema,
        'track_scores?': 'boolean',
        'typed_keys?': 'boolean',
        'rest_total_hits_as_int?': 'boolean',
        'version?': 'boolean',
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_exclude_vectors?': 'boolean',
        '_source_includes?': TypesFieldsSchema,
        'seq_no_primary_term?': 'boolean',
        'q?': 'string',
        'size?': 'number',
        'from?': 'number',
        'sort?': 'string | string[]',
        'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }).describe(
          'Defines the aggregations that are run as part of the search request.',
        ),
        'collapse?': GlobalSearchTypesFieldCollapseSchema.describe(
          'Collapses search results the values of the specified field.',
        ),
        'ext?': type({ '[string]': type({}) }).describe(
          'Configuration of search extensions defined by Elasticsearch plugins.',
        ),
        'highlight?': GlobalSearchTypesHighlightSchema.describe(
          'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
        ),
        'indices_boost?': type(type({ '[string]': 'number' }))
          .array()
          .describe(
            'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
          ),
        'knn?': type(TypesKnnSearchSchema)
          .or(type(TypesKnnSearchSchema).array())
          .describe('The approximate kNN search to run.'),
        'rank?': TypesRankContainerSchema.describe('The Reciprocal Rank Fusion (RRF) to use.'),
        'min_score?': type('number').describe(
          'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
        ),
        'post_filter?': TypesQueryDslQueryContainerSchema.describe(
          'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
        ),
        'profile?': type('boolean').describe(
          'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
        ),
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'The search definition using the Query DSL.',
        ),
        'rescore?': type(GlobalSearchTypesRescoreSchema)
          .or(type(GlobalSearchTypesRescoreSchema).array())
          .describe(
            'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
          ),
        'retriever?': TypesRetrieverContainerSchema.describe(
          'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
        ),
        'script_fields?': type({ '[string]': TypesScriptFieldSchema }).describe(
          'Retrieve a script evaluation (based on different fields) for each hit.',
        ),
        'search_after?': TypesSortResultsSchema.describe(
          'Used to retrieve the next page of hits using a set of sort values from the previous page.',
        ),
        'slice?': TypesSlicedScrollSchema.describe(
          'Split a scrolled search into multiple slices that can be consumed independently.',
        ),
        'fields?': type(TypesQueryDslFieldAndFormatSchema)
          .array()
          .describe(
            'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          ),
        'suggest?': GlobalSearchTypesSuggesterSchema.describe(
          'Defines a suggester that provides similar looking terms based on a provided text.',
        ),
        'pit?': GlobalSearchTypesPointInTimeReferenceSchema.describe(
          'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
        ),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMvtFieldZoomXY: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        field: TypesFieldSchema,
        zoom: GlobalSearchMvtTypesZoomLevelSchema,
        x: GlobalSearchMvtTypesCoordinateSchema,
        y: GlobalSearchMvtTypesCoordinateSchema,
        'exact_bounds?': 'boolean',
        'extent?': 'number',
        'grid_agg?': GlobalSearchMvtTypesGridAggregationTypeSchema,
        'grid_precision?': 'number',
        'grid_type?': GlobalSearchMvtTypesGridTypeSchema,
        'size?': 'number',
        'track_total_hits?': GlobalSearchTypesTrackHitsSchema,
        'with_labels?': 'boolean',
        'aggs?': type({ '[string]': TypesAggregationsAggregationContainerSchema }).describe(
          "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
        ),
        'buffer?': type('number').describe(
          'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
        ),
        'fields?': TypesFieldsSchema.describe(
          'The fields to return in the `hits` layer.\nIt supports wildcards (`*`).\nThis parameter does not support fields with array values. Fields with array\nvalues may return inconsistent results.',
        ),
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'The query DSL used to filter documents for the search.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        ),
        'sort?': TypesSortSchema.describe(
          "Sort the features in the hits layer. By default, the API calculates a bounding\nbox for each feature. It sorts features based on this box's diagonal length,\nfrom longest to shortest.",
        ),
      }),
    )
    .output(TypesMapboxVectorTilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMvtFieldZoomXY: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        field: TypesFieldSchema,
        zoom: GlobalSearchMvtTypesZoomLevelSchema,
        x: GlobalSearchMvtTypesCoordinateSchema,
        y: GlobalSearchMvtTypesCoordinateSchema,
        'exact_bounds?': 'boolean',
        'extent?': 'number',
        'grid_agg?': GlobalSearchMvtTypesGridAggregationTypeSchema,
        'grid_precision?': 'number',
        'grid_type?': GlobalSearchMvtTypesGridTypeSchema,
        'size?': 'number',
        'track_total_hits?': GlobalSearchTypesTrackHitsSchema,
        'with_labels?': 'boolean',
        'aggs?': type({ '[string]': TypesAggregationsAggregationContainerSchema }).describe(
          "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
        ),
        'buffer?': type('number').describe(
          'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
        ),
        'fields?': TypesFieldsSchema.describe(
          'The fields to return in the `hits` layer.\nIt supports wildcards (`*`).\nThis parameter does not support fields with array values. Fields with array\nvalues may return inconsistent results.',
        ),
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'The query DSL used to filter documents for the search.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        ),
        'sort?': TypesSortSchema.describe(
          "Sort the features in the hits layer. By default, the API calculates a bounding\nbox for each feature. It sorts features based on this box's diagonal length,\nfrom longest to shortest.",
        ),
      }),
    )
    .output(TypesMapboxVectorTilesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearchShards: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'preference?': 'string',
        'routing?': TypesRoutingSchema,
      }),
    )
    .output(
      type({
        nodes: type({ '[string]': GlobalSearchShardsSearchShardsNodeAttributesSchema }),
        shards: type(type(TypesNodeShardSchema).array()).array(),
        indices: type({ '[string]': GlobalSearchShardsShardStoreIndexSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchShards: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'preference?': 'string',
        'routing?': TypesRoutingSchema,
      }),
    )
    .output(
      type({
        nodes: type({ '[string]': GlobalSearchShardsSearchShardsNodeAttributesSchema }),
        shards: type(type(TypesNodeShardSchema).array()).array(),
        indices: type({ '[string]': GlobalSearchShardsShardStoreIndexSchema }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearchTemplate: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'ccs_minimize_roundtrips?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'explain?': 'boolean',
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'preference?': 'string',
        'profile?': 'boolean',
        'routing?': TypesRoutingSchema,
        'scroll?': TypesDurationSchema,
        'search_type?': TypesSearchTypeSchema,
        'rest_total_hits_as_int?': 'boolean',
        'typed_keys?': 'boolean',
        'id?': TypesIdSchema.describe(
          'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
        ),
        'params?': type({ '[string]': type({}) }).describe(
          'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
        ),
        'source?': TypesScriptSourceSchema.describe(
          "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
        ),
      }),
    )
    .output(
      type({
        took: 'number',
        timed_out: 'boolean',
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        'aggregations?': type({ '[string]': TypesAggregationsAggregateSchema }),
        '_clusters?': TypesClusterStatisticsSchema,
        'fields?': type({ '[string]': type({}) }),
        'max_score?': 'number',
        'num_reduce_phases?': 'number',
        'profile?': GlobalSearchTypesProfileSchema,
        'pit_id?': TypesIdSchema,
        '_scroll_id?': TypesScrollIdSchema,
        'suggest?': type({ '[string]': type(GlobalSearchTypesSuggestSchema).array() }),
        'terminated_early?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchTemplate: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'ccs_minimize_roundtrips?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'explain?': 'boolean',
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'preference?': 'string',
        'profile?': 'boolean',
        'routing?': TypesRoutingSchema,
        'scroll?': TypesDurationSchema,
        'search_type?': TypesSearchTypeSchema,
        'rest_total_hits_as_int?': 'boolean',
        'typed_keys?': 'boolean',
        'id?': TypesIdSchema.describe(
          'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
        ),
        'params?': type({ '[string]': type({}) }).describe(
          'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
        ),
        'source?': TypesScriptSourceSchema.describe(
          "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
        ),
      }),
    )
    .output(
      type({
        took: 'number',
        timed_out: 'boolean',
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        'aggregations?': type({ '[string]': TypesAggregationsAggregateSchema }),
        '_clusters?': TypesClusterStatisticsSchema,
        'fields?': type({ '[string]': type({}) }),
        'max_score?': 'number',
        'num_reduce_phases?': 'number',
        'profile?': GlobalSearchTypesProfileSchema,
        'pit_id?': TypesIdSchema,
        '_scroll_id?': TypesScrollIdSchema,
        'suggest?': type({ '[string]': type(GlobalSearchTypesSuggestSchema).array() }),
        'terminated_early?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchableSnapshotsCacheClear: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'allow_no_indices?': 'boolean',
        'ignore_unavailable?': 'boolean',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearchableSnapshotsStats: t.procedure
    .input(type({ index: TypesIndicesSchema, 'level?': SearchableSnapshotsTypesStatsLevelSchema }))
    .output(type({ stats: type({}), total: type({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermsEnum: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        field: TypesFieldSchema.describe(
          'The string to match at the start of indexed terms. If not provided, all terms in the field are considered.',
        ),
        'size?': type('number').describe('The number of matching terms to return.'),
        'timeout?': TypesDurationSchema.describe(
          'The maximum length of time to spend collecting results.\nIf the timeout is exceeded the `complete` flag set to `false` in the response and the results may be partial or empty.',
        ),
        'case_insensitive?': type('boolean').describe(
          'When `true`, the provided search string is matched against index terms without case sensitivity.',
        ),
        'index_filter?': TypesQueryDslQueryContainerSchema.describe(
          'Filter an index shard if the provided query rewrites to `match_none`.',
        ),
        'string?': type('string').describe(
          "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
        ),
        'search_after?': type('string').describe(
          'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
        ),
      }),
    )
    .output(
      type({
        _shards: TypesShardStatisticsSchema,
        terms: 'string[]',
        complete: type('boolean').describe(
          'If `false`, the returned terms set may be incomplete and should be treated as approximate.\nThis can occur due to a few reasons, such as a request timeout or a node error.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexTermsEnum: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        field: TypesFieldSchema.describe(
          'The string to match at the start of indexed terms. If not provided, all terms in the field are considered.',
        ),
        'size?': type('number').describe('The number of matching terms to return.'),
        'timeout?': TypesDurationSchema.describe(
          'The maximum length of time to spend collecting results.\nIf the timeout is exceeded the `complete` flag set to `false` in the response and the results may be partial or empty.',
        ),
        'case_insensitive?': type('boolean').describe(
          'When `true`, the provided search string is matched against index terms without case sensitivity.',
        ),
        'index_filter?': TypesQueryDslQueryContainerSchema.describe(
          'Filter an index shard if the provided query rewrites to `match_none`.',
        ),
        'string?': type('string').describe(
          "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
        ),
        'search_after?': type('string').describe(
          'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
        ),
      }),
    )
    .output(
      type({
        _shards: TypesShardStatisticsSchema,
        terms: 'string[]',
        complete: type('boolean').describe(
          'If `false`, the returned terms set may be incomplete and should be treated as approximate.\nThis can occur due to a few reasons, such as a request timeout or a node error.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermvectorsId: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        'fields?': TypesFieldsSchema,
        'field_statistics?': 'boolean',
        'offsets?': 'boolean',
        'payloads?': 'boolean',
        'positions?': 'boolean',
        'preference?': 'string',
        'realtime?': 'boolean',
        'routing?': TypesRoutingSchema,
        'term_statistics?': 'boolean',
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
        'doc?': type({}).describe(
          'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
        ),
        'filter?': GlobalTermvectorsFilterSchema.describe(
          'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
        ),
        'per_field_analyzer?': type({ '[string]': 'string' }).describe(
          'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
        ),
      }),
    )
    .output(
      type({
        found: 'boolean',
        '_id?': TypesIdSchema,
        _index: TypesIndexNameSchema,
        'term_vectors?': type({ '[string]': GlobalTermvectorsTermVectorSchema }),
        took: 'number',
        _version: TypesVersionNumberSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexTermvectorsId: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        'fields?': TypesFieldsSchema,
        'field_statistics?': 'boolean',
        'offsets?': 'boolean',
        'payloads?': 'boolean',
        'positions?': 'boolean',
        'preference?': 'string',
        'realtime?': 'boolean',
        'routing?': TypesRoutingSchema,
        'term_statistics?': 'boolean',
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
        'doc?': type({}).describe(
          'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
        ),
        'filter?': GlobalTermvectorsFilterSchema.describe(
          'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
        ),
        'per_field_analyzer?': type({ '[string]': 'string' }).describe(
          'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
        ),
      }),
    )
    .output(
      type({
        found: 'boolean',
        '_id?': TypesIdSchema,
        _index: TypesIndexNameSchema,
        'term_vectors?': type({ '[string]': GlobalTermvectorsTermVectorSchema }),
        took: 'number',
        _version: TypesVersionNumberSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermvectors: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'fields?': TypesFieldsSchema,
        'field_statistics?': 'boolean',
        'offsets?': 'boolean',
        'payloads?': 'boolean',
        'positions?': 'boolean',
        'preference?': 'string',
        'realtime?': 'boolean',
        'routing?': TypesRoutingSchema,
        'term_statistics?': 'boolean',
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
        'doc?': type({}).describe(
          'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
        ),
        'filter?': GlobalTermvectorsFilterSchema.describe(
          'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
        ),
        'per_field_analyzer?': type({ '[string]': 'string' }).describe(
          'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
        ),
      }),
    )
    .output(
      type({
        found: 'boolean',
        '_id?': TypesIdSchema,
        _index: TypesIndexNameSchema,
        'term_vectors?': type({ '[string]': GlobalTermvectorsTermVectorSchema }),
        took: 'number',
        _version: TypesVersionNumberSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexTermvectors: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        'fields?': TypesFieldsSchema,
        'field_statistics?': 'boolean',
        'offsets?': 'boolean',
        'payloads?': 'boolean',
        'positions?': 'boolean',
        'preference?': 'string',
        'realtime?': 'boolean',
        'routing?': TypesRoutingSchema,
        'term_statistics?': 'boolean',
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
        'doc?': type({}).describe(
          'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
        ),
        'filter?': GlobalTermvectorsFilterSchema.describe(
          'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
        ),
        'per_field_analyzer?': type({ '[string]': 'string' }).describe(
          'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
        ),
      }),
    )
    .output(
      type({
        found: 'boolean',
        '_id?': TypesIdSchema,
        _index: TypesIndexNameSchema,
        'term_vectors?': type({ '[string]': GlobalTermvectorsTermVectorSchema }),
        took: 'number',
        _version: TypesVersionNumberSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpdateId: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        'if_primary_term?': 'number',
        'if_seq_no?': TypesSequenceNumberSchema,
        'include_source_on_error?': 'boolean',
        'lang?': 'string',
        'refresh?': TypesRefreshSchema,
        'require_alias?': 'boolean',
        'retry_on_conflict?': 'number',
        'routing?': TypesRoutingSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'detect_noop?': type('boolean').describe(
          'If `true`, the `result` in the response is set to `noop` (no operation) when there are no changes to the document.',
        ),
        'doc?': type({}).describe(
          'A partial update to an existing document.\nIf both `doc` and `script` are specified, `doc` is ignored.',
        ),
        'doc_as_upsert?': type('boolean').describe(
          "If `true`, use the contents of 'doc' as the value of 'upsert'.\nNOTE: Using ingest pipelines with `doc_as_upsert` is not supported.",
        ),
        'script?': TypesScriptSchema.describe('The script to run to update the document.'),
        'scripted_upsert?': type('boolean').describe(
          'If `true`, run the script whether or not the document exists.',
        ),
        'upsert?': type({}).describe(
          "If the document does not already exist, the contents of 'upsert' are inserted as a new document.\nIf the document exists, the 'script' is run.",
        ),
      }),
    )
    .output(GlobalUpdateUpdateWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpdateByQuery: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'conflicts?': TypesConflictsSchema,
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'from?': 'number',
        'ignore_unavailable?': 'boolean',
        'lenient?': 'boolean',
        'max_docs?': 'number',
        'pipeline?': 'string',
        'preference?': 'string',
        'q?': 'string',
        'refresh?': 'boolean',
        'request_cache?': 'boolean',
        'requests_per_second?': 'number',
        'routing?': TypesRoutingSchema,
        'scroll?': TypesDurationSchema,
        'scroll_size?': 'number',
        'search_timeout?': TypesDurationSchema,
        'search_type?': TypesSearchTypeSchema,
        'slices?': TypesSlicesSchema,
        'sort?': 'string[]',
        'stats?': 'string[]',
        'terminate_after?': 'number',
        'timeout?': TypesDurationSchema,
        'version?': 'boolean',
        'version_type?': 'boolean',
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'wait_for_completion?': 'boolean',
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'The documents to update using the Query DSL.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
        ),
        'script?': TypesScriptSchema.describe(
          'The script to run to update the document source or metadata when updating.',
        ),
        'slice?': TypesSlicedScrollSchema.describe(
          'Slice the request manually using the provided slice ID and total number of slices.',
        ),
      }),
    )
    .output(
      type({
        'batches?': type('number').describe(
          'The number of scroll responses pulled back by the update by query.',
        ),
        'failures?': type(TypesBulkByPaginatedSearchFailureSchema)
          .array()
          .describe(
            'Array of failures if there were any unrecoverable errors during the process.\nIf this is non-empty then the request ended because of those failures.\nUpdate by query is implemented using batches.\nAny failure causes the entire process to end, but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent reindex from ending when version conflicts occur.',
          ),
        'noops?': type('number').describe(
          'The number of documents that were ignored because the script used for the update by query returned a noop value for `ctx.op`.',
        ),
        'deleted?': type('number').describe(
          'The number of documents that were successfully deleted.',
        ),
        'requests_per_second?': type('number').describe(
          'The number of requests per second effectively run during the update by query.',
        ),
        'retries?': TypesRetriesSchema.describe(
          'The number of retries attempted by update by query.\n`bulk` is the number of bulk actions retried.\n`search` is the number of search actions retried.',
        ),
        'slices?': type(TypesReindexStatusSchema)
          .array()
          .describe('Status of each slice if the update by query was sliced'),
        'task?': TypesTaskIdSchema,
        'timed_out?': type('boolean').describe(
          'If true, some requests timed out during the update by query.',
        ),
        'took?': TypesDurationValueUnitMillisSchema.describe(
          'The number of milliseconds from start to end of the whole operation.',
        ),
        'total?': type('number').describe(
          'The number of documents that were successfully processed.',
        ),
        'updated?': type('number').describe(
          'The number of documents that were successfully updated.',
        ),
        'version_conflicts?': type('number').describe(
          'The number of version conflicts that the update by query hit.',
        ),
        'throttled?': TypesDurationSchema,
        'throttled_millis?': TypesDurationValueUnitMillisSchema.describe(
          'The number of milliseconds the request slept to conform to `requests_per_second`.',
        ),
        'throttled_until?': TypesDurationSchema,
        'throttled_until_millis?': TypesDurationValueUnitMillisSchema.describe(
          'This field should always be equal to zero in an _update_by_query response.\nIt only has meaning when using the task API, where it indicates the next time (in milliseconds since epoch) a throttled request will be run again in order to conform to `requests_per_second`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
