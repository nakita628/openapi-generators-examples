import { t } from 'elysia'
import {
  CatTypesCatAliasesColumnsSchema,
  CatTypesCatAllocationColumnsSchema,
  CatTypesCatAnomalyDetectorColumnsSchema,
  CatTypesCatCircuitBreakerColumnsSchema,
  CatTypesCatComponentColumnsSchema,
  CatTypesCatCountColumnsSchema,
  CatTypesCatDatafeedColumnsSchema,
  CatTypesCatDfaColumnsSchema,
  CatTypesCatFieldDataColumnsSchema,
  CatTypesCatIndicesColumnsSchema,
  CatTypesCatRecoveryColumnsSchema,
  CatTypesCatSegmentsColumnsSchema,
  CatTypesCatShardColumnsSchema,
  CatTypesCatSnapshotsColumnsSchema,
  CatTypesCatTemplatesColumnsSchema,
  CatTypesCatThreadPoolColumnsSchema,
  CatTypesCatTrainedModelsColumnsSchema,
  CatTypesCatTransformColumnsSchema,
  ClusterHealthWaitForNodesSchema,
  ClusterStateClusterStateMetricsSchema,
  FleetTypesCheckpointSchema,
  GlobalSearchMvtTypesCoordinateSchema,
  GlobalSearchMvtTypesGridAggregationTypeSchema,
  GlobalSearchMvtTypesGridTypeSchema,
  GlobalSearchMvtTypesZoomLevelSchema,
  GlobalSearchTypesSourceConfigParamSchema,
  GlobalSearchTypesTrackHitsSchema,
  IndicesShardStoresShardStoreStatusSchema,
  IndicesTypesIndexModeSchema,
  InferenceTypesTaskTypeSchema,
  MlTypesIncludeSchema,
  NodesInfoNodesInfoMetricsSchema,
  NodesStatsNodeStatsMetricsSchema,
  NodesUsageNodesUsageMetricsSchema,
  SearchableSnapshotsTypesStatsLevelSchema,
  SecurityGetServiceAccountsServiceAccountTypeSchema,
  SecurityTypesUserProfileIdSchema,
  SimulateIngestMergeTypeSchema,
  SqlQuerySqlFormatSchema,
  TextStructureTypesEcsCompatibilityTypeSchema,
  TextStructureTypesFormatTypeSchema,
  TypesBytesSchema,
  TypesCategoryIdSchema,
  TypesCommonStatsFlagsSchema,
  TypesDataStreamNamesSchema,
  TypesDateTimeSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesFieldSchema,
  TypesFieldsSchema,
  TypesGrokPatternSchema,
  TypesHealthStatusSchema,
  TypesIdSchema,
  TypesIdsSchema,
  TypesIndexAliasSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesLevelSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesNamespaceSchema,
  TypesNodeIdSchema,
  TypesNodeIdsSchema,
  TypesNodeStatsLevelSchema,
  TypesOpTypeSchema,
  TypesPipelineNameSchema,
  TypesQueryDslOperatorSchema,
  TypesRefreshSchema,
  TypesRoutingSchema,
  TypesScrollIdSchema,
  TypesScrollIdsSchema,
  TypesSearchTypeSchema,
  TypesSequenceNumberSchema,
  TypesServiceSchema,
  TypesSuggestModeSchema,
  TypesTaskIdSchema,
  TypesThreadSortOrderSchema,
  TypesThreadTypeSchema,
  TypesTimeUnitSchema,
  TypesUsernameSchema,
  TypesVersionNumberSchema,
  TypesVersionTypeSchema,
  TypesWaitForActiveShardsSchema,
  TypesWaitForEventsSchema,
  WatcherStatsWatcherMetricSchema,
} from './schemas'

export const AsyncSearchSubmitIndexParamsSchema = TypesIndicesSchema

export const AsyncSearchSubmitWaitForCompletionTimeoutParamsSchema = TypesDurationSchema

export const AsyncSearchSubmitKeepAliveParamsSchema = TypesDurationSchema

export const AsyncSearchSubmitKeepOnCompletionParamsSchema = t.Boolean({ default: false })

export const AsyncSearchSubmitAllowNoIndicesParamsSchema = t.Boolean()

export const AsyncSearchSubmitAllowPartialSearchResultsParamsSchema = t.Boolean({ default: true })

export const AsyncSearchSubmitAnalyzerParamsSchema = t.String()

export const AsyncSearchSubmitAnalyzeWildcardParamsSchema = t.Boolean({ default: false })

export const AsyncSearchSubmitBatchedReduceSizeParamsSchema = t.Number({ default: 5 })

export const AsyncSearchSubmitCcsMinimizeRoundtripsParamsSchema = t.Boolean({ default: false })

export const AsyncSearchSubmitDefaultOperatorParamsSchema = TypesQueryDslOperatorSchema

export const AsyncSearchSubmitDfParamsSchema = t.String()

export const AsyncSearchSubmitDocvalueFieldsParamsSchema = TypesFieldsSchema

export const AsyncSearchSubmitExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const AsyncSearchSubmitExplainParamsSchema = t.Boolean()

export const AsyncSearchSubmitIgnoreThrottledParamsSchema = t.Boolean()

export const AsyncSearchSubmitIgnoreUnavailableParamsSchema = t.Boolean()

export const AsyncSearchSubmitLenientParamsSchema = t.Boolean()

export const AsyncSearchSubmitMaxConcurrentShardRequestsParamsSchema = t.Number({ default: 5 })

export const AsyncSearchSubmitPreferenceParamsSchema = t.String({ default: 'random' })

export const AsyncSearchSubmitRequestCacheParamsSchema = t.Boolean({ default: true })

export const AsyncSearchSubmitRoutingParamsSchema = TypesRoutingSchema

export const AsyncSearchSubmitSearchTypeParamsSchema = TypesSearchTypeSchema

export const AsyncSearchSubmitStatsParamsSchema = t.Array(t.String())

export const AsyncSearchSubmitStoredFieldsParamsSchema = TypesFieldsSchema

export const AsyncSearchSubmitSuggestFieldParamsSchema = TypesFieldSchema

export const AsyncSearchSubmitSuggestModeParamsSchema = TypesSuggestModeSchema

export const AsyncSearchSubmitSuggestSizeParamsSchema = t.Number()

export const AsyncSearchSubmitSuggestTextParamsSchema = t.String()

export const AsyncSearchSubmitTerminateAfterParamsSchema = t.Number()

export const AsyncSearchSubmitTimeoutParamsSchema = TypesDurationSchema

export const AsyncSearchSubmitTrackTotalHitsParamsSchema = GlobalSearchTypesTrackHitsSchema

export const AsyncSearchSubmitTrackScoresParamsSchema = t.Boolean()

export const AsyncSearchSubmitTypedKeysParamsSchema = t.Boolean()

export const AsyncSearchSubmitRestTotalHitsAsIntParamsSchema = t.Boolean({ default: false })

export const AsyncSearchSubmitVersionParamsSchema = t.Boolean()

export const AsyncSearchSubmitSourceParamsSchema = GlobalSearchTypesSourceConfigParamSchema

export const AsyncSearchSubmitSourceExcludesParamsSchema = TypesFieldsSchema

export const AsyncSearchSubmitSourceIncludesParamsSchema = TypesFieldsSchema

export const AsyncSearchSubmitSeqNoPrimaryTermParamsSchema = t.Boolean()

export const AsyncSearchSubmitQParamsSchema = t.String()

export const AsyncSearchSubmitSizeParamsSchema = t.Number({ default: 10 })

export const AsyncSearchSubmitFromParamsSchema = t.Number({ default: 0 })

export const AsyncSearchSubmitSortParamsSchema = t.Union([t.String(), t.Array(t.String())])

export const BulkIndexParamsSchema = TypesIndexNameSchema

export const BulkIncludeSourceOnErrorParamsSchema = t.Boolean({ default: true })

export const BulkListExecutedPipelinesParamsSchema = t.Boolean({ default: false })

export const BulkPipelineParamsSchema = t.String()

export const BulkRefreshParamsSchema = TypesRefreshSchema

export const BulkRoutingParamsSchema = TypesRoutingSchema

export const BulkSourceParamsSchema = GlobalSearchTypesSourceConfigParamSchema

export const BulkSourceExcludesParamsSchema = TypesFieldsSchema

export const BulkSourceIncludesParamsSchema = TypesFieldsSchema

export const BulkTimeoutParamsSchema = TypesDurationSchema

export const BulkWaitForActiveShardsParamsSchema = TypesWaitForActiveShardsSchema

export const BulkRequireAliasParamsSchema = t.Boolean({ default: false })

export const BulkRequireDataStreamParamsSchema = t.Boolean({ default: false })

export const CatAliasesNameParamsSchema = TypesNamesSchema

export const CatAliasesHParamsSchema = CatTypesCatAliasesColumnsSchema

export const CatAliasesSParamsSchema = TypesNamesSchema

export const CatAliasesExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const CatAliasesMasterTimeoutParamsSchema = TypesDurationSchema

export const SpecUtilsCommonCatQueryParametersFormatParamsSchema = t.String({ default: 'text' })

export const SpecUtilsCommonCatQueryParametersHelpParamsSchema = t.Boolean({ default: false })

export const SpecUtilsCommonCatQueryParametersVParamsSchema = t.Boolean({ default: false })

export const SpecUtilsCommonCatQueryParametersBytesParamsSchema = TypesBytesSchema

export const SpecUtilsCommonCatQueryParametersTimeParamsSchema = TypesTimeUnitSchema

export const CatAllocationNodeIdParamsSchema = TypesNodeIdsSchema

export const CatAllocationHParamsSchema = CatTypesCatAllocationColumnsSchema

export const CatAllocationSParamsSchema = TypesNamesSchema

export const CatAllocationLocalParamsSchema = t.Boolean({ default: false })

export const CatAllocationMasterTimeoutParamsSchema = TypesDurationSchema

export const CatCircuitBreakerCircuitBreakerPatternsParamsSchema = t.Union([
  t.String(),
  t.Array(t.String()),
])

export const CatCircuitBreakerHParamsSchema = CatTypesCatCircuitBreakerColumnsSchema

export const CatCircuitBreakerSParamsSchema = TypesNamesSchema

export const CatCircuitBreakerLocalParamsSchema = t.Boolean({ default: false })

export const CatCircuitBreakerMasterTimeoutParamsSchema = TypesDurationSchema

export const CatComponentTemplatesNameParamsSchema = t.String()

export const CatComponentTemplatesHParamsSchema = CatTypesCatComponentColumnsSchema

export const CatComponentTemplatesSParamsSchema = TypesNamesSchema

export const CatComponentTemplatesLocalParamsSchema = t.Boolean({ default: false })

export const CatComponentTemplatesMasterTimeoutParamsSchema = TypesDurationSchema

export const CatCountIndexParamsSchema = TypesIndicesSchema

export const CatCountHParamsSchema = CatTypesCatCountColumnsSchema

export const CatCountSParamsSchema = TypesNamesSchema

export const CatFielddataFieldsParamsSchema = TypesFieldsSchema

export const CatFielddataFieldsParamsSchema = TypesFieldsSchema

export const CatFielddataHParamsSchema = CatTypesCatFieldDataColumnsSchema

export const CatFielddataSParamsSchema = TypesNamesSchema

export const CatIndicesIndexParamsSchema = TypesIndicesSchema

export const CatIndicesExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const CatIndicesHealthParamsSchema = TypesHealthStatusSchema

export const CatIndicesIncludeUnloadedSegmentsParamsSchema = t.Boolean({ default: false })

export const CatIndicesPriParamsSchema = t.Boolean({ default: false })

export const CatIndicesMasterTimeoutParamsSchema = TypesDurationSchema

export const CatIndicesHParamsSchema = CatTypesCatIndicesColumnsSchema

export const CatIndicesSParamsSchema = TypesNamesSchema

export const CatMlDataFrameAnalyticsIdParamsSchema = TypesIdSchema

export const CatMlDataFrameAnalyticsAllowNoMatchParamsSchema = t.Boolean({ default: false })

export const CatMlDataFrameAnalyticsHParamsSchema = CatTypesCatDfaColumnsSchema

export const CatMlDataFrameAnalyticsSParamsSchema = CatTypesCatDfaColumnsSchema

export const CatMlDatafeedsDatafeedIdParamsSchema = TypesIdSchema

export const CatMlDatafeedsAllowNoMatchParamsSchema = t.Boolean({ default: true })

export const CatMlDatafeedsHParamsSchema = CatTypesCatDatafeedColumnsSchema

export const CatMlDatafeedsSParamsSchema = CatTypesCatDatafeedColumnsSchema

export const CatMlJobsJobIdParamsSchema = TypesIdSchema

export const CatMlJobsAllowNoMatchParamsSchema = t.Boolean({ default: true })

export const CatMlJobsHParamsSchema = CatTypesCatAnomalyDetectorColumnsSchema

export const CatMlJobsSParamsSchema = CatTypesCatAnomalyDetectorColumnsSchema

export const CatMlTrainedModelsModelIdParamsSchema = TypesIdSchema

export const CatMlTrainedModelsAllowNoMatchParamsSchema = t.Boolean({ default: true })

export const CatMlTrainedModelsHParamsSchema = CatTypesCatTrainedModelsColumnsSchema

export const CatMlTrainedModelsSParamsSchema = CatTypesCatTrainedModelsColumnsSchema

export const CatMlTrainedModelsFromParamsSchema = t.Number({ default: 0 })

export const CatMlTrainedModelsSizeParamsSchema = t.Number({ default: 100 })

export const CatRecoveryIndexParamsSchema = TypesIndicesSchema

export const CatRecoveryActiveOnlyParamsSchema = t.Boolean({ default: false })

export const CatRecoveryDetailedParamsSchema = t.Boolean({ default: false })

export const CatRecoveryIndexParamsSchema = TypesIndicesSchema

export const CatRecoveryHParamsSchema = CatTypesCatRecoveryColumnsSchema

export const CatRecoverySParamsSchema = TypesNamesSchema

export const CatSegmentsIndexParamsSchema = TypesIndicesSchema

export const CatSegmentsHParamsSchema = CatTypesCatSegmentsColumnsSchema

export const CatSegmentsSParamsSchema = TypesNamesSchema

export const CatSegmentsLocalParamsSchema = t.Boolean({ default: false })

export const CatSegmentsMasterTimeoutParamsSchema = TypesDurationSchema

export const CatSegmentsExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const CatSegmentsAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const CatSegmentsIgnoreThrottledParamsSchema = t.Boolean({ default: false })

export const CatSegmentsIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const CatSegmentsAllowClosedParamsSchema = t.Boolean({ default: false })

export const CatShardsIndexParamsSchema = TypesIndicesSchema

export const CatShardsHParamsSchema = CatTypesCatShardColumnsSchema

export const CatShardsSParamsSchema = TypesNamesSchema

export const CatShardsMasterTimeoutParamsSchema = TypesDurationSchema

export const CatSnapshotsRepositoryParamsSchema = TypesNamesSchema

export const CatSnapshotsIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const CatSnapshotsHParamsSchema = CatTypesCatSnapshotsColumnsSchema

export const CatSnapshotsSParamsSchema = TypesNamesSchema

export const CatSnapshotsMasterTimeoutParamsSchema = TypesDurationSchema

export const CatTemplatesNameParamsSchema = TypesNameSchema

export const CatTemplatesHParamsSchema = CatTypesCatTemplatesColumnsSchema

export const CatTemplatesSParamsSchema = TypesNamesSchema

export const CatTemplatesLocalParamsSchema = t.Boolean({ default: false })

export const CatTemplatesMasterTimeoutParamsSchema = TypesDurationSchema

export const CatThreadPoolThreadPoolPatternsParamsSchema = TypesNamesSchema

export const CatThreadPoolHParamsSchema = CatTypesCatThreadPoolColumnsSchema

export const CatThreadPoolSParamsSchema = TypesNamesSchema

export const CatThreadPoolLocalParamsSchema = t.Boolean({ default: false })

export const CatThreadPoolMasterTimeoutParamsSchema = TypesDurationSchema

export const CatTransformsTransformIdParamsSchema = TypesIdSchema

export const CatTransformsAllowNoMatchParamsSchema = t.Boolean({ default: true })

export const CatTransformsFromParamsSchema = t.Number({ default: 0 })

export const CatTransformsHParamsSchema = CatTypesCatTransformColumnsSchema

export const CatTransformsSParamsSchema = CatTypesCatTransformColumnsSchema

export const CatTransformsSizeParamsSchema = t.Number({ default: 100 })

export const CcrGetAutoFollowPatternNameParamsSchema = TypesNameSchema

export const CcrGetAutoFollowPatternMasterTimeoutParamsSchema = TypesDurationSchema

export const ClearScrollScrollIdParamsSchema = TypesScrollIdsSchema

export const ClusterAllocationExplainIndexParamsSchema = TypesIndexNameSchema

export const ClusterAllocationExplainShardParamsSchema = t.Number()

export const ClusterAllocationExplainPrimaryParamsSchema = t.Boolean()

export const ClusterAllocationExplainCurrentNodeParamsSchema = TypesNodeIdSchema

export const ClusterAllocationExplainIncludeDiskInfoParamsSchema = t.Boolean({ default: false })

export const ClusterAllocationExplainIncludeYesDecisionsParamsSchema = t.Boolean({ default: false })

export const ClusterAllocationExplainMasterTimeoutParamsSchema = TypesDurationSchema

export const ClusterGetComponentTemplateNameParamsSchema = TypesNameSchema

export const ClusterGetComponentTemplateFlatSettingsParamsSchema = t.Boolean({ default: false })

export const ClusterGetComponentTemplateSettingsFilterParamsSchema = t.Union([
  t.String(),
  t.Array(t.String()),
])

export const ClusterGetComponentTemplateIncludeDefaultsParamsSchema = t.Boolean({ default: false })

export const ClusterGetComponentTemplateLocalParamsSchema = t.Boolean({ default: false })

export const ClusterGetComponentTemplateMasterTimeoutParamsSchema = TypesDurationSchema

export const ClusterHealthIndexParamsSchema = TypesIndicesSchema

export const ClusterHealthExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const ClusterHealthLevelParamsSchema = TypesLevelSchema

export const ClusterHealthLocalParamsSchema = t.Boolean({ default: false })

export const ClusterHealthMasterTimeoutParamsSchema = TypesDurationSchema

export const ClusterHealthTimeoutParamsSchema = TypesDurationSchema

export const ClusterHealthWaitForActiveShardsParamsSchema = TypesWaitForActiveShardsSchema

export const ClusterHealthWaitForEventsParamsSchema = TypesWaitForEventsSchema

export const ClusterHealthWaitForNodesParamsSchema = ClusterHealthWaitForNodesSchema

export const ClusterHealthWaitForNoInitializingShardsParamsSchema = t.Boolean({ default: false })

export const ClusterHealthWaitForNoRelocatingShardsParamsSchema = t.Boolean({ default: false })

export const ClusterHealthWaitForStatusParamsSchema = TypesHealthStatusSchema

export const ClusterPutComponentTemplateNameParamsSchema = TypesNameSchema

export const ClusterPutComponentTemplateCreateParamsSchema = t.Boolean({ default: false })

export const ClusterPutComponentTemplateCauseParamsSchema = t.String({ default: 'api' })

export const ClusterPutComponentTemplateMasterTimeoutParamsSchema = TypesDurationSchema

export const ClusterStateMetricParamsSchema = ClusterStateClusterStateMetricsSchema

export const ClusterStateIndexParamsSchema = TypesIndicesSchema

export const ClusterStateAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const ClusterStateExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const ClusterStateFlatSettingsParamsSchema = t.Boolean({ default: false })

export const ClusterStateIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const ClusterStateLocalParamsSchema = t.Boolean({ default: false })

export const ClusterStateMasterTimeoutParamsSchema = TypesDurationSchema

export const ClusterStateWaitForMetadataVersionParamsSchema = TypesVersionNumberSchema

export const ClusterStateWaitForTimeoutParamsSchema = TypesDurationSchema

export const ClusterStatsNodeIdParamsSchema = TypesNodeIdsSchema

export const ClusterStatsIncludeRemotesParamsSchema = t.Boolean({ default: false })

export const ClusterStatsTimeoutParamsSchema = TypesDurationSchema

export const ConnectorPutConnectorIdParamsSchema = TypesIdSchema

export const CountIndexParamsSchema = TypesIndicesSchema

export const CountAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const CountAnalyzerParamsSchema = t.String()

export const CountAnalyzeWildcardParamsSchema = t.Boolean({ default: false })

export const CountDefaultOperatorParamsSchema = TypesQueryDslOperatorSchema

export const CountDfParamsSchema = t.String()

export const CountExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const CountIgnoreThrottledParamsSchema = t.Boolean({ default: true })

export const CountIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const CountLenientParamsSchema = t.Boolean({ default: false })

export const CountMinScoreParamsSchema = t.Number()

export const CountPreferenceParamsSchema = t.String()

export const CountRoutingParamsSchema = TypesRoutingSchema

export const CountStatsParamsSchema = t.Union([t.Array(t.String()), t.String()])

export const CountTerminateAfterParamsSchema = t.Number()

export const CountQParamsSchema = t.String()

export const CreateIdParamsSchema = TypesIdSchema

export const CreateIndexParamsSchema = TypesIndexNameSchema

export const CreateIncludeSourceOnErrorParamsSchema = t.Boolean({ default: true })

export const CreatePipelineParamsSchema = t.String()

export const CreateRefreshParamsSchema = TypesRefreshSchema

export const CreateRequireAliasParamsSchema = t.Boolean({ default: false })

export const CreateRequireDataStreamParamsSchema = t.Boolean({ default: false })

export const CreateRoutingParamsSchema = TypesRoutingSchema

export const CreateTimeoutParamsSchema = TypesDurationSchema

export const CreateVersionParamsSchema = TypesVersionNumberSchema

export const CreateVersionTypeParamsSchema = TypesVersionTypeSchema

export const CreateWaitForActiveShardsParamsSchema = TypesWaitForActiveShardsSchema

export const EnrichGetPolicyNameParamsSchema = TypesNamesSchema

export const EnrichGetPolicyMasterTimeoutParamsSchema = TypesDurationSchema

export const EqlSearchIndexParamsSchema = TypesIndicesSchema

export const EqlSearchAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const EqlSearchAllowPartialSearchResultsParamsSchema = t.Boolean({ default: true })

export const EqlSearchAllowPartialSequenceResultsParamsSchema = t.Boolean({ default: false })

export const EqlSearchExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const EqlSearchCcsMinimizeRoundtripsParamsSchema = t.Boolean({ default: true })

export const EqlSearchIgnoreUnavailableParamsSchema = t.Boolean({ default: true })

export const EqlSearchKeepAliveParamsSchema = TypesDurationSchema

export const EqlSearchKeepOnCompletionParamsSchema = t.Boolean({ default: false })

export const EqlSearchWaitForCompletionTimeoutParamsSchema = TypesDurationSchema

export const EsqlGetDataSourceNameParamsSchema = TypesNamesSchema

export const EsqlGetDataSourceMasterTimeoutParamsSchema = TypesDurationSchema

export const EsqlGetDatasetNameParamsSchema = TypesNamesSchema

export const EsqlGetDatasetMasterTimeoutParamsSchema = TypesDurationSchema

export const EsqlGetViewNameParamsSchema = TypesIdsSchema

export const ExplainIdParamsSchema = TypesIdSchema

export const ExplainIndexParamsSchema = TypesIndexNameSchema

export const ExplainAnalyzerParamsSchema = t.String()

export const ExplainAnalyzeWildcardParamsSchema = t.Boolean({ default: false })

export const ExplainDefaultOperatorParamsSchema = TypesQueryDslOperatorSchema

export const ExplainDfParamsSchema = t.String()

export const ExplainLenientParamsSchema = t.Boolean({ default: false })

export const ExplainPreferenceParamsSchema = t.String()

export const ExplainRoutingParamsSchema = TypesRoutingSchema

export const ExplainSourceParamsSchema = GlobalSearchTypesSourceConfigParamSchema

export const ExplainSourceExcludesParamsSchema = TypesFieldsSchema

export const ExplainSourceIncludesParamsSchema = TypesFieldsSchema

export const ExplainStoredFieldsParamsSchema = TypesFieldsSchema

export const ExplainQParamsSchema = t.String()

export const FieldCapsIndexParamsSchema = TypesIndicesSchema

export const FieldCapsAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const FieldCapsExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const FieldCapsFieldsParamsSchema = TypesFieldsSchema

export const FieldCapsIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const FieldCapsIncludeUnmappedParamsSchema = t.Boolean({ default: false })

export const FieldCapsFiltersParamsSchema = t.Union([t.String(), t.Array(t.String())])

export const FieldCapsTypesParamsSchema = t.Array(t.String())

export const FieldCapsIncludeEmptyFieldsParamsSchema = t.Boolean({ default: true })

export const FleetMsearchIndexParamsSchema = t.Union([TypesIndexNameSchema, TypesIndexAliasSchema])

export const FleetMsearchAllowNoIndicesParamsSchema = t.Boolean()

export const FleetMsearchCcsMinimizeRoundtripsParamsSchema = t.Boolean({ default: true })

export const FleetMsearchExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const FleetMsearchIgnoreThrottledParamsSchema = t.Boolean({ default: false })

export const FleetMsearchIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const FleetMsearchMaxConcurrentSearchesParamsSchema = t.Number()

export const FleetMsearchMaxConcurrentShardRequestsParamsSchema = t.Number({ default: 5 })

export const FleetMsearchPreFilterShardSizeParamsSchema = t.Number()

export const FleetMsearchSearchTypeParamsSchema = TypesSearchTypeSchema

export const FleetMsearchRestTotalHitsAsIntParamsSchema = t.Boolean({ default: false })

export const FleetMsearchTypedKeysParamsSchema = t.Boolean()

export const FleetMsearchWaitForCheckpointsParamsSchema = t.Array(FleetTypesCheckpointSchema, {
  default: [],
})

export const FleetMsearchAllowPartialSearchResultsParamsSchema = t.Boolean()

export const FleetSearchIndexParamsSchema = t.Union([TypesIndexNameSchema, TypesIndexAliasSchema])

export const FleetSearchAllowNoIndicesParamsSchema = t.Boolean()

export const FleetSearchAnalyzerParamsSchema = t.String()

export const FleetSearchAnalyzeWildcardParamsSchema = t.Boolean()

export const FleetSearchBatchedReduceSizeParamsSchema = t.Number()

export const FleetSearchCcsMinimizeRoundtripsParamsSchema = t.Boolean()

export const FleetSearchDefaultOperatorParamsSchema = TypesQueryDslOperatorSchema

export const FleetSearchDfParamsSchema = t.String()

export const FleetSearchDocvalueFieldsParamsSchema = TypesFieldsSchema

export const FleetSearchExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const FleetSearchExplainParamsSchema = t.Boolean()

export const FleetSearchIgnoreThrottledParamsSchema = t.Boolean()

export const FleetSearchIgnoreUnavailableParamsSchema = t.Boolean()

export const FleetSearchLenientParamsSchema = t.Boolean()

export const FleetSearchMaxConcurrentShardRequestsParamsSchema = t.Number()

export const FleetSearchPreferenceParamsSchema = t.String()

export const FleetSearchPreFilterShardSizeParamsSchema = t.Number()

export const FleetSearchRequestCacheParamsSchema = t.Boolean()

export const FleetSearchRoutingParamsSchema = TypesRoutingSchema

export const FleetSearchScrollParamsSchema = TypesDurationSchema

export const FleetSearchSearchTypeParamsSchema = TypesSearchTypeSchema

export const FleetSearchStatsParamsSchema = t.Array(t.String())

export const FleetSearchStoredFieldsParamsSchema = TypesFieldsSchema

export const FleetSearchSuggestFieldParamsSchema = TypesFieldSchema

export const FleetSearchSuggestModeParamsSchema = TypesSuggestModeSchema

export const FleetSearchSuggestSizeParamsSchema = t.Number()

export const FleetSearchSuggestTextParamsSchema = t.String()

export const FleetSearchTerminateAfterParamsSchema = t.Number()

export const FleetSearchTimeoutParamsSchema = TypesDurationSchema

export const FleetSearchTrackTotalHitsParamsSchema = GlobalSearchTypesTrackHitsSchema

export const FleetSearchTrackScoresParamsSchema = t.Boolean()

export const FleetSearchTypedKeysParamsSchema = t.Boolean()

export const FleetSearchRestTotalHitsAsIntParamsSchema = t.Boolean()

export const FleetSearchVersionParamsSchema = t.Boolean()

export const FleetSearchSourceParamsSchema = GlobalSearchTypesSourceConfigParamSchema

export const FleetSearchSourceExcludesParamsSchema = TypesFieldsSchema

export const FleetSearchSourceIncludesParamsSchema = TypesFieldsSchema

export const FleetSearchSeqNoPrimaryTermParamsSchema = t.Boolean()

export const FleetSearchQParamsSchema = t.String()

export const FleetSearchSizeParamsSchema = t.Number()

export const FleetSearchFromParamsSchema = t.Number()

export const FleetSearchSortParamsSchema = t.Union([t.String(), t.Array(t.String())])

export const FleetSearchWaitForCheckpointsParamsSchema = t.Array(FleetTypesCheckpointSchema, {
  default: [],
})

export const FleetSearchWaitForCheckpointsTimeoutParamsSchema = TypesDurationSchema

export const FleetSearchAllowPartialSearchResultsParamsSchema = t.Boolean()

export const GraphExploreIndexParamsSchema = TypesIndicesSchema

export const GraphExploreRoutingParamsSchema = TypesRoutingSchema

export const GraphExploreTimeoutParamsSchema = TypesDurationSchema

export const HealthReportFeatureParamsSchema = t.Union([t.String(), t.Array(t.String())])

export const HealthReportTimeoutParamsSchema = TypesDurationSchema

export const HealthReportVerboseParamsSchema = t.Boolean({ default: true })

export const HealthReportSizeParamsSchema = t.Number({ default: 1000 })

export const IlmGetLifecyclePolicyParamsSchema = TypesNameSchema

export const IlmGetLifecycleMasterTimeoutParamsSchema = TypesDurationSchema

export const IlmGetLifecycleTimeoutParamsSchema = TypesDurationSchema

export const IndexIdParamsSchema = TypesIdSchema

export const IndexIndexParamsSchema = TypesIndexNameSchema

export const IndexIfPrimaryTermParamsSchema = t.Number()

export const IndexIfSeqNoParamsSchema = TypesSequenceNumberSchema

export const IndexIncludeSourceOnErrorParamsSchema = t.Boolean({ default: true })

export const IndexOpTypeParamsSchema = TypesOpTypeSchema

export const IndexPipelineParamsSchema = t.String()

export const IndexRefreshParamsSchema = TypesRefreshSchema

export const IndexRoutingParamsSchema = TypesRoutingSchema

export const IndexTimeoutParamsSchema = TypesDurationSchema

export const IndexVersionParamsSchema = TypesVersionNumberSchema

export const IndexVersionTypeParamsSchema = TypesVersionTypeSchema

export const IndexWaitForActiveShardsParamsSchema = TypesWaitForActiveShardsSchema

export const IndexRequireAliasParamsSchema = t.Boolean({ default: false })

export const IndexRequireDataStreamParamsSchema = t.Boolean({ default: false })

export const IndicesAnalyzeIndexParamsSchema = TypesIndexNameSchema

export const IndicesAnalyzeIndexParamsSchema = TypesIndexNameSchema

export const IndicesClearCacheIndexParamsSchema = TypesIndicesSchema

export const IndicesClearCacheIndexParamsSchema = TypesIndicesSchema

export const IndicesClearCacheAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const IndicesClearCacheExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesClearCacheFielddataParamsSchema = t.Boolean()

export const IndicesClearCacheFieldsParamsSchema = TypesFieldsSchema

export const IndicesClearCacheIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesClearCacheQueryParamsSchema = t.Boolean()

export const IndicesClearCacheRequestParamsSchema = t.Boolean()

export const IndicesCloneIndexParamsSchema = TypesIndexNameSchema

export const IndicesCloneTargetParamsSchema = TypesNameSchema

export const IndicesCloneMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesCloneTimeoutParamsSchema = TypesDurationSchema

export const IndicesCloneWaitForActiveShardsParamsSchema = TypesWaitForActiveShardsSchema

export const IndicesCreateFromSourceParamsSchema = TypesIndexNameSchema

export const IndicesCreateFromDestParamsSchema = TypesIndexNameSchema

export const IndicesDataStreamsStatsNameParamsSchema = TypesIndicesSchema

export const IndicesDataStreamsStatsExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesDeleteAliasIndexParamsSchema = TypesIndicesSchema

export const IndicesDeleteAliasNameParamsSchema = TypesNamesSchema

export const IndicesDeleteAliasMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesDeleteAliasTimeoutParamsSchema = TypesDurationSchema

export const IndicesExistsAliasNameParamsSchema = TypesNamesSchema

export const IndicesExistsAliasIndexParamsSchema = TypesIndicesSchema

export const IndicesExistsAliasAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const IndicesExistsAliasExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesExistsAliasIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesExistsAliasMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesFlushIndexParamsSchema = TypesIndicesSchema

export const IndicesFlushAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const IndicesFlushExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesFlushForceParamsSchema = t.Boolean({ default: true })

export const IndicesFlushIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesFlushWaitIfOngoingParamsSchema = t.Boolean({ default: true })

export const IndicesForcemergeIndexParamsSchema = TypesIndicesSchema

export const IndicesForcemergeAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesForcemergeExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesForcemergeFlushParamsSchema = t.Boolean({ default: true })

export const IndicesForcemergeIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesForcemergeMaxNumSegmentsParamsSchema = t.Number()

export const IndicesForcemergeOnlyExpungeDeletesParamsSchema = t.Boolean({ default: false })

export const IndicesForcemergeWaitForCompletionParamsSchema = t.Boolean({ default: true })

export const IndicesGetAliasNameParamsSchema = TypesNamesSchema

export const IndicesGetAliasIndexParamsSchema = TypesIndicesSchema

export const IndicesGetAliasAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const IndicesGetAliasExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesGetAliasIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesGetAliasMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesGetDataStreamNameParamsSchema = TypesDataStreamNamesSchema

export const IndicesGetDataStreamExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesGetDataStreamIncludeDefaultsParamsSchema = t.Boolean({ default: false })

export const IndicesGetDataStreamMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesGetDataStreamVerboseParamsSchema = t.Boolean({ default: false })

export const IndicesGetFieldMappingFieldsParamsSchema = TypesFieldsSchema

export const IndicesGetFieldMappingIndexParamsSchema = TypesIndicesSchema

export const IndicesGetFieldMappingAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const IndicesGetFieldMappingExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesGetFieldMappingIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesGetFieldMappingIncludeDefaultsParamsSchema = t.Boolean({ default: false })

export const IndicesGetIndexTemplateNameParamsSchema = TypesNameSchema

export const IndicesGetIndexTemplateLocalParamsSchema = t.Boolean({ default: false })

export const IndicesGetIndexTemplateFlatSettingsParamsSchema = t.Boolean({ default: false })

export const IndicesGetIndexTemplateMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesGetIndexTemplateIncludeDefaultsParamsSchema = t.Boolean({ default: false })

export const IndicesGetIndexTemplateIncludeManagedFieldsParamsSchema = t.Boolean({ default: false })

export const IndicesGetMappingIndexParamsSchema = TypesIndicesSchema

export const IndicesGetMappingAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const IndicesGetMappingExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesGetMappingIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesGetMappingLocalParamsSchema = t.Boolean({ default: false })

export const IndicesGetMappingMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesGetSettingsIndexParamsSchema = TypesIndicesSchema

export const IndicesGetSettingsNameParamsSchema = TypesNamesSchema

export const IndicesGetSettingsAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const IndicesGetSettingsExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesGetSettingsFlatSettingsParamsSchema = t.Boolean({ default: false })

export const IndicesGetSettingsIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesGetSettingsIncludeDefaultsParamsSchema = t.Boolean({ default: false })

export const IndicesGetSettingsLocalParamsSchema = t.Boolean({ default: false })

export const IndicesGetSettingsMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesGetTemplateNameParamsSchema = TypesNamesSchema

export const IndicesGetTemplateFlatSettingsParamsSchema = t.Boolean({ default: false })

export const IndicesGetTemplateLocalParamsSchema = t.Boolean({ default: false })

export const IndicesGetTemplateMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesPutAliasIndexParamsSchema = TypesIndicesSchema

export const IndicesPutAliasNameParamsSchema = TypesNameSchema

export const IndicesPutAliasMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesPutAliasTimeoutParamsSchema = TypesDurationSchema

export const IndicesPutIndexTemplateNameParamsSchema = TypesNameSchema

export const IndicesPutIndexTemplateCreateParamsSchema = t.Boolean({ default: false })

export const IndicesPutIndexTemplateMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesPutIndexTemplateCauseParamsSchema = t.String({ default: 'api' })

export const IndicesPutMappingIndexParamsSchema = TypesIndicesSchema

export const IndicesPutMappingAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const IndicesPutMappingExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesPutMappingIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesPutMappingMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesPutMappingTimeoutParamsSchema = TypesDurationSchema

export const IndicesPutMappingWriteIndexOnlyParamsSchema = t.Boolean({ default: false })

export const IndicesPutSettingsIndexParamsSchema = TypesIndicesSchema

export const IndicesPutSettingsAllowNoIndicesParamsSchema = t.Boolean({ default: false })

export const IndicesPutSettingsExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesPutSettingsFlatSettingsParamsSchema = t.Boolean({ default: false })

export const IndicesPutSettingsIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesPutSettingsMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesPutSettingsPreserveExistingParamsSchema = t.Boolean({ default: false })

export const IndicesPutSettingsReopenParamsSchema = t.Boolean({ default: false })

export const IndicesPutSettingsTimeoutParamsSchema = TypesDurationSchema

export const IndicesPutTemplateNameParamsSchema = TypesNameSchema

export const IndicesPutTemplateCreateParamsSchema = t.Boolean({ default: false })

export const IndicesPutTemplateMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesPutTemplateOrderParamsSchema = t.Number()

export const IndicesPutTemplateCauseParamsSchema = t.String()

export const IndicesRecoveryIndexParamsSchema = TypesIndicesSchema

export const IndicesRecoveryActiveOnlyParamsSchema = t.Boolean({ default: false })

export const IndicesRecoveryDetailedParamsSchema = t.Boolean({ default: false })

export const IndicesRecoveryAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const IndicesRecoveryExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesRecoveryIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesRefreshIndexParamsSchema = TypesIndicesSchema

export const IndicesRefreshAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const IndicesRefreshExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesRefreshIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesReloadSearchAnalyzersIndexParamsSchema = TypesIndicesSchema

export const IndicesReloadSearchAnalyzersAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesReloadSearchAnalyzersExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesReloadSearchAnalyzersIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesReloadSearchAnalyzersResourceParamsSchema = t.String()

export const IndicesResolveClusterNameParamsSchema = TypesNamesSchema

export const IndicesResolveClusterAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const IndicesResolveClusterExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesResolveClusterIgnoreThrottledParamsSchema = t.Boolean({ default: false })

export const IndicesResolveClusterIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesResolveClusterTimeoutParamsSchema = TypesDurationSchema

export const IndicesResolveIndexNameParamsSchema = TypesNamesSchema

export const IndicesResolveIndexExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesResolveIndexIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesResolveIndexAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const IndicesResolveIndexModeParamsSchema = t.Union([
  IndicesTypesIndexModeSchema,
  t.Array(IndicesTypesIndexModeSchema),
])

export const IndicesRolloverAliasParamsSchema = TypesIndexAliasSchema

export const IndicesRolloverNewIndexParamsSchema = TypesIndexNameSchema

export const IndicesRolloverDryRunParamsSchema = t.Boolean({ default: false })

export const IndicesRolloverMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesRolloverTimeoutParamsSchema = TypesDurationSchema

export const IndicesRolloverWaitForActiveShardsParamsSchema = TypesWaitForActiveShardsSchema

export const IndicesRolloverLazyParamsSchema = t.Boolean({ default: false })

export const IndicesSegmentsIndexParamsSchema = TypesIndicesSchema

export const IndicesSegmentsAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const IndicesSegmentsExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesSegmentsIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesSegmentsIncludeAutoCalibrationParamsSchema = t.Boolean({ default: false })

export const IndicesSegmentsVectorFormatsParamsSchema = t.Boolean({ default: false })

export const IndicesShardStoresIndexParamsSchema = TypesIndicesSchema

export const IndicesShardStoresAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesShardStoresExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesShardStoresIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesShardStoresStatusParamsSchema = t.Union([
  IndicesShardStoresShardStoreStatusSchema,
  t.Array(IndicesShardStoresShardStoreStatusSchema),
])

export const IndicesShrinkIndexParamsSchema = TypesIndexNameSchema

export const IndicesShrinkTargetParamsSchema = TypesIndexNameSchema

export const IndicesShrinkMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesShrinkTimeoutParamsSchema = TypesDurationSchema

export const IndicesShrinkWaitForActiveShardsParamsSchema = TypesWaitForActiveShardsSchema

export const IndicesSimulateTemplateNameParamsSchema = TypesNameSchema

export const IndicesSimulateTemplateCreateParamsSchema = t.Boolean({ default: false })

export const IndicesSimulateTemplateCauseParamsSchema = t.String({ default: 'false' })

export const IndicesSimulateTemplateMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesSimulateTemplateIncludeDefaultsParamsSchema = t.Boolean({ default: false })

export const IndicesSplitIndexParamsSchema = TypesIndexNameSchema

export const IndicesSplitTargetParamsSchema = TypesIndexNameSchema

export const IndicesSplitMasterTimeoutParamsSchema = TypesDurationSchema

export const IndicesSplitTimeoutParamsSchema = TypesDurationSchema

export const IndicesSplitWaitForActiveShardsParamsSchema = TypesWaitForActiveShardsSchema

export const IndicesStatsMetricParamsSchema = TypesCommonStatsFlagsSchema

export const IndicesStatsIndexParamsSchema = TypesIndicesSchema

export const IndicesStatsCompletionFieldsParamsSchema = TypesFieldsSchema

export const IndicesStatsExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesStatsFielddataFieldsParamsSchema = TypesFieldsSchema

export const IndicesStatsFieldsParamsSchema = TypesFieldsSchema

export const IndicesStatsForbidClosedIndicesParamsSchema = t.Boolean({ default: true })

export const IndicesStatsGroupsParamsSchema = t.Union([t.String(), t.Array(t.String())])

export const IndicesStatsIncludeAutoCalibrationParamsSchema = t.Boolean({ default: false })

export const IndicesStatsIncludeSegmentFileSizesParamsSchema = t.Boolean({ default: false })

export const IndicesStatsIncludeUnloadedSegmentsParamsSchema = t.Boolean({ default: false })

export const IndicesStatsLevelParamsSchema = TypesLevelSchema

export const IndicesValidateQueryIndexParamsSchema = TypesIndicesSchema

export const IndicesValidateQueryAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const IndicesValidateQueryAllShardsParamsSchema = t.Boolean({ default: false })

export const IndicesValidateQueryAnalyzerParamsSchema = t.String()

export const IndicesValidateQueryAnalyzeWildcardParamsSchema = t.Boolean({ default: false })

export const IndicesValidateQueryDefaultOperatorParamsSchema = TypesQueryDslOperatorSchema

export const IndicesValidateQueryDfParamsSchema = t.String()

export const IndicesValidateQueryExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const IndicesValidateQueryExplainParamsSchema = t.Boolean({ default: false })

export const IndicesValidateQueryIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesValidateQueryLenientParamsSchema = t.Boolean({ default: false })

export const IndicesValidateQueryRewriteParamsSchema = t.Boolean({ default: false })

export const IndicesValidateQueryQParamsSchema = t.String()

export const IndicesValidateQueryRoutingParamsSchema = TypesRoutingSchema

export const InferenceDeleteTaskTypeParamsSchema = InferenceTypesTaskTypeSchema

export const InferenceDeleteInferenceIdParamsSchema = TypesIdSchema

export const InferenceDeleteDryRunParamsSchema = t.Boolean({ default: false })

export const InferenceDeleteForceParamsSchema = t.Boolean({ default: false })

export const InferenceGetTaskTypeParamsSchema = InferenceTypesTaskTypeSchema

export const InferenceGetInferenceIdParamsSchema = TypesIdSchema

export const InferenceInferenceTaskTypeParamsSchema = InferenceTypesTaskTypeSchema

export const InferenceInferenceInferenceIdParamsSchema = TypesIdSchema

export const InferenceInferenceTimeoutParamsSchema = TypesDurationSchema

export const InferencePutTaskTypeParamsSchema = InferenceTypesTaskTypeSchema

export const InferencePutInferenceIdParamsSchema = TypesIdSchema

export const InferencePutTimeoutParamsSchema = TypesDurationSchema

export const InferenceUpdateInferenceIdParamsSchema = TypesIdSchema

export const InferenceUpdateTaskTypeParamsSchema = InferenceTypesTaskTypeSchema

export const InferenceUpdateTimeoutParamsSchema = TypesDurationSchema

export const IngestGetGeoipDatabaseIdParamsSchema = TypesIdsSchema

export const IngestGetIpLocationDatabaseIdParamsSchema = TypesIdsSchema

export const IngestGetPipelineIdParamsSchema = TypesIdSchema

export const IngestGetPipelineMasterTimeoutParamsSchema = TypesDurationSchema

export const IngestGetPipelineSummaryParamsSchema = t.Boolean({ default: false })

export const IngestSimulateIdParamsSchema = TypesIdSchema

export const IngestSimulateVerboseParamsSchema = t.Boolean({ default: false })

export const KnnEvalIndexParamsSchema = TypesIndicesSchema

export const KnnEvalIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const KnnEvalAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const KnnEvalExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const KnnEvalWaitForCompletionParamsSchema = t.Boolean({ default: true })

export const LicensePostAcknowledgeParamsSchema = t.Boolean({ default: false })

export const LicensePostMasterTimeoutParamsSchema = TypesDurationSchema

export const LicensePostTimeoutParamsSchema = TypesDurationSchema

export const LogstashGetPipelineIdParamsSchema = TypesIdsSchema

export const MgetIndexParamsSchema = TypesIndexNameSchema

export const MgetPreferenceParamsSchema = t.String()

export const MgetRealtimeParamsSchema = t.Boolean({ default: true })

export const MgetRefreshParamsSchema = t.Boolean({ default: false })

export const MgetRoutingParamsSchema = TypesRoutingSchema

export const MgetSourceParamsSchema = GlobalSearchTypesSourceConfigParamSchema

export const MgetSourceExcludesParamsSchema = TypesFieldsSchema

export const MgetSourceIncludesParamsSchema = TypesFieldsSchema

export const MgetStoredFieldsParamsSchema = TypesFieldsSchema

export const MigrationDeprecationsIndexParamsSchema = TypesIndexNameSchema

export const MlDeleteExpiredDataJobIdParamsSchema = TypesIdSchema

export const MlDeleteExpiredDataRequestsPerSecondParamsSchema = t.Number()

export const MlDeleteExpiredDataTimeoutParamsSchema = TypesDurationSchema

export const MlDeleteForecastJobIdParamsSchema = TypesIdSchema

export const MlDeleteForecastForecastIdParamsSchema = TypesIdSchema

export const MlDeleteForecastAllowNoForecastsParamsSchema = t.Boolean({ default: true })

export const MlDeleteForecastTimeoutParamsSchema = TypesDurationSchema

export const MlExplainDataFrameAnalyticsIdParamsSchema = TypesIdSchema

export const MlGetBucketsJobIdParamsSchema = TypesIdSchema

export const MlGetBucketsTimestampParamsSchema = TypesDateTimeSchema

export const MlGetBucketsAnomalyScoreParamsSchema = t.Number({ default: 0 })

export const MlGetBucketsDescParamsSchema = t.Boolean({ default: false })

export const MlGetBucketsEndParamsSchema = TypesDateTimeSchema

export const MlGetBucketsExcludeInterimParamsSchema = t.Boolean({ default: false })

export const MlGetBucketsExpandParamsSchema = t.Boolean({ default: false })

export const MlGetBucketsFromParamsSchema = t.Number({ default: 0 })

export const MlGetBucketsSizeParamsSchema = t.Number({ default: 100 })

export const MlGetBucketsSortParamsSchema = TypesFieldSchema

export const MlGetBucketsStartParamsSchema = TypesDateTimeSchema

export const MlGetCalendarsCalendarIdParamsSchema = TypesIdSchema

export const MlGetCalendarsFromParamsSchema = t.Number({ default: 0 })

export const MlGetCalendarsSizeParamsSchema = t.Number({ default: 10000 })

export const MlGetCategoriesJobIdParamsSchema = TypesIdSchema

export const MlGetCategoriesCategoryIdParamsSchema = TypesCategoryIdSchema

export const MlGetCategoriesFromParamsSchema = t.Number({ default: 0 })

export const MlGetCategoriesPartitionFieldValueParamsSchema = t.String()

export const MlGetCategoriesSizeParamsSchema = t.Number({ default: 100 })

export const MlGetDataFrameAnalyticsIdParamsSchema = TypesIdSchema

export const MlGetDataFrameAnalyticsAllowNoMatchParamsSchema = t.Boolean({ default: true })

export const MlGetDataFrameAnalyticsFromParamsSchema = t.Number({ default: 0 })

export const MlGetDataFrameAnalyticsSizeParamsSchema = t.Number({ default: 100 })

export const MlGetDataFrameAnalyticsExcludeGeneratedParamsSchema = t.Boolean({ default: false })

export const MlGetDataFrameAnalyticsStatsIdParamsSchema = TypesIdSchema

export const MlGetDataFrameAnalyticsStatsAllowNoMatchParamsSchema = t.Boolean({ default: true })

export const MlGetDataFrameAnalyticsStatsFromParamsSchema = t.Number({ default: 0 })

export const MlGetDataFrameAnalyticsStatsSizeParamsSchema = t.Number({ default: 100 })

export const MlGetDataFrameAnalyticsStatsVerboseParamsSchema = t.Boolean({ default: false })

export const MlGetDatafeedStatsDatafeedIdParamsSchema = TypesIdsSchema

export const MlGetDatafeedStatsAllowNoMatchParamsSchema = t.Boolean()

export const MlGetDatafeedsDatafeedIdParamsSchema = TypesIdsSchema

export const MlGetDatafeedsAllowNoMatchParamsSchema = t.Boolean()

export const MlGetDatafeedsExcludeGeneratedParamsSchema = t.Boolean({ default: false })

export const MlGetFiltersFilterIdParamsSchema = TypesIdsSchema

export const MlGetFiltersFromParamsSchema = t.Number({ default: 0 })

export const MlGetFiltersSizeParamsSchema = t.Number({ default: 100 })

export const MlGetInfluencersJobIdParamsSchema = TypesIdSchema

export const MlGetInfluencersDescParamsSchema = t.Boolean({ default: false })

export const MlGetInfluencersEndParamsSchema = TypesDateTimeSchema

export const MlGetInfluencersExcludeInterimParamsSchema = t.Boolean({ default: false })

export const MlGetInfluencersInfluencerScoreParamsSchema = t.Number({ default: 0 })

export const MlGetInfluencersFromParamsSchema = t.Number({ default: 0 })

export const MlGetInfluencersSizeParamsSchema = t.Number({ default: 100 })

export const MlGetInfluencersSortParamsSchema = TypesFieldSchema

export const MlGetInfluencersStartParamsSchema = TypesDateTimeSchema

export const MlGetJobStatsJobIdParamsSchema = TypesIdSchema

export const MlGetJobStatsAllowNoMatchParamsSchema = t.Boolean({ default: true })

export const MlGetJobsJobIdParamsSchema = TypesIdsSchema

export const MlGetJobsAllowNoMatchParamsSchema = t.Boolean({ default: true })

export const MlGetJobsExcludeGeneratedParamsSchema = t.Boolean({ default: false })

export const MlGetMemoryStatsNodeIdParamsSchema = TypesIdSchema

export const MlGetMemoryStatsMasterTimeoutParamsSchema = TypesDurationSchema

export const MlGetMemoryStatsTimeoutParamsSchema = TypesDurationSchema

export const MlGetModelSnapshotsJobIdParamsSchema = TypesIdSchema

export const MlGetModelSnapshotsSnapshotIdParamsSchema = TypesIdSchema

export const MlGetModelSnapshotsDescParamsSchema = t.Boolean({ default: false })

export const MlGetModelSnapshotsEndParamsSchema = TypesDateTimeSchema

export const MlGetModelSnapshotsFromParamsSchema = t.Number({ default: 0 })

export const MlGetModelSnapshotsSizeParamsSchema = t.Number({ default: 100 })

export const MlGetModelSnapshotsSortParamsSchema = TypesFieldSchema

export const MlGetModelSnapshotsStartParamsSchema = TypesDateTimeSchema

export const MlGetOverallBucketsJobIdParamsSchema = TypesIdSchema

export const MlGetOverallBucketsAllowNoMatchParamsSchema = t.Boolean({ default: true })

export const MlGetOverallBucketsBucketSpanParamsSchema = TypesDurationSchema

export const MlGetOverallBucketsEndParamsSchema = TypesDateTimeSchema

export const MlGetOverallBucketsExcludeInterimParamsSchema = t.Boolean({ default: false })

export const MlGetOverallBucketsOverallScoreParamsSchema = t.Number()

export const MlGetOverallBucketsStartParamsSchema = TypesDateTimeSchema

export const MlGetOverallBucketsTopNParamsSchema = t.Number({ default: 1 })

export const MlGetRecordsJobIdParamsSchema = TypesIdSchema

export const MlGetRecordsDescParamsSchema = t.Boolean({ default: false })

export const MlGetRecordsEndParamsSchema = TypesDateTimeSchema

export const MlGetRecordsExcludeInterimParamsSchema = t.Boolean({ default: false })

export const MlGetRecordsFromParamsSchema = t.Number({ default: 0 })

export const MlGetRecordsRecordScoreParamsSchema = t.Number({ default: 0 })

export const MlGetRecordsSizeParamsSchema = t.Number({ default: 100 })

export const MlGetRecordsSortParamsSchema = TypesFieldSchema

export const MlGetRecordsStartParamsSchema = TypesDateTimeSchema

export const MlGetTrainedModelsModelIdParamsSchema = TypesIdsSchema

export const MlGetTrainedModelsAllowNoMatchParamsSchema = t.Boolean({ default: true })

export const MlGetTrainedModelsDecompressDefinitionParamsSchema = t.Boolean({ default: true })

export const MlGetTrainedModelsExcludeGeneratedParamsSchema = t.Boolean({ default: false })

export const MlGetTrainedModelsFromParamsSchema = t.Number({ default: 0 })

export const MlGetTrainedModelsIncludeParamsSchema = MlTypesIncludeSchema

export const MlGetTrainedModelsSizeParamsSchema = t.Number({ default: 100 })

export const MlGetTrainedModelsTagsParamsSchema = t.Union([t.String(), t.Array(t.String())])

export const MlGetTrainedModelsStatsModelIdParamsSchema = TypesIdsSchema

export const MlGetTrainedModelsStatsAllowNoMatchParamsSchema = t.Boolean({ default: true })

export const MlGetTrainedModelsStatsFromParamsSchema = t.Number({ default: 0 })

export const MlGetTrainedModelsStatsSizeParamsSchema = t.Number({ default: 100 })

export const MlPreviewDataFrameAnalyticsIdParamsSchema = TypesIdSchema

export const MlPreviewDatafeedDatafeedIdParamsSchema = TypesIdSchema

export const MlPreviewDatafeedStartParamsSchema = TypesDateTimeSchema

export const MlPreviewDatafeedEndParamsSchema = TypesDateTimeSchema

export const MsearchIndexParamsSchema = TypesIndicesSchema

export const MsearchAllowNoIndicesParamsSchema = t.Boolean()

export const MsearchCcsMinimizeRoundtripsParamsSchema = t.Boolean({ default: true })

export const MsearchExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const MsearchIgnoreThrottledParamsSchema = t.Boolean({ default: false })

export const MsearchIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const MsearchIncludeNamedQueriesScoreParamsSchema = t.Boolean({ default: false })

export const MsearchIndexParamsSchema = TypesIndicesSchema

export const MsearchMaxConcurrentSearchesParamsSchema = t.Number()

export const MsearchMaxConcurrentShardRequestsParamsSchema = t.Number({ default: 5 })

export const MsearchPreFilterShardSizeParamsSchema = t.Number()

export const MsearchRestTotalHitsAsIntParamsSchema = t.Boolean({ default: false })

export const MsearchRoutingParamsSchema = TypesRoutingSchema

export const MsearchSearchTypeParamsSchema = TypesSearchTypeSchema

export const MsearchTypedKeysParamsSchema = t.Boolean()

export const MsearchTemplateIndexParamsSchema = TypesIndicesSchema

export const MsearchTemplateCcsMinimizeRoundtripsParamsSchema = t.Boolean({ default: true })

export const MsearchTemplateMaxConcurrentSearchesParamsSchema = t.Number()

export const MsearchTemplateSearchTypeParamsSchema = TypesSearchTypeSchema

export const MsearchTemplateRestTotalHitsAsIntParamsSchema = t.Boolean({ default: false })

export const MsearchTemplateTypedKeysParamsSchema = t.Boolean({ default: false })

export const MtermvectorsIndexParamsSchema = TypesIndexNameSchema

export const MtermvectorsIdsParamsSchema = t.Array(TypesIdSchema)

export const MtermvectorsFieldsParamsSchema = TypesFieldsSchema

export const MtermvectorsFieldStatisticsParamsSchema = t.Boolean({ default: true })

export const MtermvectorsOffsetsParamsSchema = t.Boolean({ default: true })

export const MtermvectorsPayloadsParamsSchema = t.Boolean({ default: true })

export const MtermvectorsPositionsParamsSchema = t.Boolean({ default: true })

export const MtermvectorsPreferenceParamsSchema = t.String()

export const MtermvectorsRealtimeParamsSchema = t.Boolean({ default: true })

export const MtermvectorsRoutingParamsSchema = TypesRoutingSchema

export const MtermvectorsTermStatisticsParamsSchema = t.Boolean({ default: false })

export const MtermvectorsVersionParamsSchema = TypesVersionNumberSchema

export const MtermvectorsVersionTypeParamsSchema = TypesVersionTypeSchema

export const NodesHotThreadsNodeIdParamsSchema = TypesNodeIdsSchema

export const NodesHotThreadsIgnoreIdleThreadsParamsSchema = t.Boolean({ default: true })

export const NodesHotThreadsIntervalParamsSchema = TypesDurationSchema

export const NodesHotThreadsSnapshotsParamsSchema = t.Number({ default: 10 })

export const NodesHotThreadsThreadsParamsSchema = t.Number({ default: 3 })

export const NodesHotThreadsTimeoutParamsSchema = TypesDurationSchema

export const NodesHotThreadsTypeParamsSchema = TypesThreadTypeSchema

export const NodesHotThreadsSortParamsSchema = TypesThreadSortOrderSchema

export const NodesInfoNodeIdParamsSchema = TypesNodeIdsSchema

export const NodesInfoMetricParamsSchema = NodesInfoNodesInfoMetricsSchema

export const NodesInfoFlatSettingsParamsSchema = t.Boolean({ default: false })

export const NodesInfoTimeoutParamsSchema = TypesDurationSchema

export const NodesReloadSecureSettingsNodeIdParamsSchema = TypesNodeIdsSchema

export const NodesReloadSecureSettingsTimeoutParamsSchema = TypesDurationSchema

export const NodesStatsNodeIdParamsSchema = TypesNodeIdsSchema

export const NodesStatsMetricParamsSchema = NodesStatsNodeStatsMetricsSchema

export const NodesStatsIndexMetricParamsSchema = TypesCommonStatsFlagsSchema

export const NodesStatsCompletionFieldsParamsSchema = TypesFieldsSchema

export const NodesStatsFielddataFieldsParamsSchema = TypesFieldsSchema

export const NodesStatsFieldsParamsSchema = TypesFieldsSchema

export const NodesStatsGroupsParamsSchema = t.Boolean()

export const NodesStatsIncludeSegmentFileSizesParamsSchema = t.Boolean({ default: false })

export const NodesStatsLevelParamsSchema = TypesNodeStatsLevelSchema

export const NodesStatsTimeoutParamsSchema = TypesDurationSchema

export const NodesStatsTypesParamsSchema = t.Array(t.String())

export const NodesStatsIncludeUnloadedSegmentsParamsSchema = t.Boolean({ default: false })

export const NodesUsageNodeIdParamsSchema = TypesNodeIdsSchema

export const NodesUsageMetricParamsSchema = NodesUsageNodesUsageMetricsSchema

export const NodesUsageTimeoutParamsSchema = TypesDurationSchema

export const PrometheusLabelValuesNameParamsSchema = t.String()

export const PrometheusLabelValuesIndexParamsSchema = TypesIndexNameSchema

export const PrometheusLabelValuesMatchParamsSchema = t.Array(t.String())

export const PrometheusLabelValuesStartParamsSchema = t.String()

export const PrometheusLabelValuesEndParamsSchema = t.String()

export const PrometheusLabelValuesLimitParamsSchema = t.Number({ default: 0 })

export const PrometheusLabelsIndexParamsSchema = TypesIndexNameSchema

export const PrometheusLabelsMatchParamsSchema = t.Array(t.String())

export const PrometheusLabelsStartParamsSchema = t.String()

export const PrometheusLabelsEndParamsSchema = t.String()

export const PrometheusLabelsLimitParamsSchema = t.Number({ default: 0 })

export const PrometheusMetadataIndexParamsSchema = TypesIndexNameSchema

export const PrometheusMetadataMetricParamsSchema = t.String()

export const PrometheusMetadataLimitParamsSchema = t.Number({ default: 0 })

export const PrometheusMetadataLimitPerMetricParamsSchema = t.Number({ default: 0 })

export const PrometheusQueryIndexParamsSchema = TypesIndexNameSchema

export const PrometheusQueryQueryParamsSchema = t.String()

export const PrometheusQueryTimeParamsSchema = t.String()

export const PrometheusQueryLimitParamsSchema = t.Number({ default: 0 })

export const PrometheusQueryTimeoutParamsSchema = t.String({ default: '2m' })

export const PrometheusQueryExemplarsIndexParamsSchema = TypesIndexNameSchema

export const PrometheusQueryExemplarsQueryParamsSchema = t.String()

export const PrometheusQueryExemplarsStartParamsSchema = t.String()

export const PrometheusQueryExemplarsEndParamsSchema = t.String()

export const PrometheusQueryExemplarsTimeoutParamsSchema = t.String({ default: '2m' })

export const PrometheusQueryRangeIndexParamsSchema = TypesIndexNameSchema

export const PrometheusQueryRangeQueryParamsSchema = t.String()

export const PrometheusQueryRangeStartParamsSchema = t.String()

export const PrometheusQueryRangeEndParamsSchema = t.String()

export const PrometheusQueryRangeStepParamsSchema = t.String()

export const PrometheusQueryRangeLimitParamsSchema = t.Number({ default: 0 })

export const PrometheusQueryRangeTimeoutParamsSchema = t.String({ default: '2m' })

export const PrometheusRemoteWriteDatasetParamsSchema = t.String({ default: 'generic' })

export const PrometheusRemoteWriteNamespaceParamsSchema = t.String({ default: 'default' })

export const PrometheusSeriesIndexParamsSchema = TypesIndexNameSchema

export const PrometheusSeriesMatchParamsSchema = t.Array(t.String())

export const PrometheusSeriesStartParamsSchema = t.String()

export const PrometheusSeriesEndParamsSchema = t.String()

export const PrometheusSeriesLimitParamsSchema = t.Number({ default: 0 })

export const PrometheusStatusBuildinfoIndexParamsSchema = TypesIndexNameSchema

export const PutScriptIdParamsSchema = TypesIdSchema

export const PutScriptContextParamsSchema = TypesNameSchema

export const PutScriptContextParamsSchema = TypesNameSchema

export const PutScriptMasterTimeoutParamsSchema = TypesDurationSchema

export const PutScriptTimeoutParamsSchema = TypesDurationSchema

export const RankEvalIndexParamsSchema = TypesIndicesSchema

export const RankEvalAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const RankEvalExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const RankEvalIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const RankEvalSearchTypeParamsSchema = TypesSearchTypeSchema

export const RenderSearchTemplateIdParamsSchema = TypesIdSchema

export const RollupGetJobsIdParamsSchema = TypesIdSchema

export const RollupGetRollupCapsIdParamsSchema = TypesIdSchema

export const RollupRollupSearchIndexParamsSchema = TypesIndicesSchema

export const RollupRollupSearchRestTotalHitsAsIntParamsSchema = t.Boolean({ default: false })

export const RollupRollupSearchTypedKeysParamsSchema = t.Boolean({ default: false })

export const ScrollScrollIdParamsSchema = TypesScrollIdSchema

export const ScrollScrollParamsSchema = TypesDurationSchema

export const ScrollScrollIdParamsSchema = TypesScrollIdSchema

export const ScrollRestTotalHitsAsIntParamsSchema = t.Boolean({ default: false })

export const SearchIndexParamsSchema = TypesIndicesSchema

export const SearchAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const SearchAllowPartialSearchResultsParamsSchema = t.Boolean({ default: true })

export const SearchAnalyzerParamsSchema = t.String()

export const SearchAnalyzeWildcardParamsSchema = t.Boolean({ default: false })

export const SearchBatchedReduceSizeParamsSchema = t.Number({ default: 512 })

export const SearchCcsMinimizeRoundtripsParamsSchema = t.Boolean({ default: true })

export const SearchDefaultOperatorParamsSchema = TypesQueryDslOperatorSchema

export const SearchDfParamsSchema = t.String()

export const SearchDocvalueFieldsParamsSchema = TypesFieldsSchema

export const SearchExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const SearchExplainParamsSchema = t.Boolean({ default: false })

export const SearchIgnoreThrottledParamsSchema = t.Boolean({ default: true })

export const SearchIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const SearchIncludeNamedQueriesScoreParamsSchema = t.Boolean({ default: false })

export const SearchLenientParamsSchema = t.Boolean({ default: false })

export const SearchMaxConcurrentShardRequestsParamsSchema = t.Number({ default: 5 })

export const SearchPreferenceParamsSchema = t.String()

export const SearchPreFilterShardSizeParamsSchema = t.Number()

export const SearchRequestCacheParamsSchema = t.Boolean()

export const SearchRoutingParamsSchema = TypesRoutingSchema

export const SearchScrollParamsSchema = TypesDurationSchema

export const SearchSearchTypeParamsSchema = TypesSearchTypeSchema

export const SearchStatsParamsSchema = t.Union([t.Array(t.String()), t.String()])

export const SearchStoredFieldsParamsSchema = TypesFieldsSchema

export const SearchSuggestFieldParamsSchema = TypesFieldSchema

export const SearchSuggestModeParamsSchema = TypesSuggestModeSchema

export const SearchSuggestSizeParamsSchema = t.Number()

export const SearchSuggestTextParamsSchema = t.String()

export const SearchTerminateAfterParamsSchema = t.Number({ default: 0 })

export const SearchTimeoutParamsSchema = TypesDurationSchema

export const SearchTrackTotalHitsParamsSchema = GlobalSearchTypesTrackHitsSchema

export const SearchTrackScoresParamsSchema = t.Boolean({ default: false })

export const SearchTypedKeysParamsSchema = t.Boolean({ default: false })

export const SearchRestTotalHitsAsIntParamsSchema = t.Boolean({ default: false })

export const SearchVersionParamsSchema = t.Boolean({ default: false })

export const SearchSourceParamsSchema = GlobalSearchTypesSourceConfigParamSchema

export const SearchSourceExcludesParamsSchema = TypesFieldsSchema

export const SearchSourceExcludeVectorsParamsSchema = t.Boolean({ default: false })

export const SearchSourceIncludesParamsSchema = TypesFieldsSchema

export const SearchSeqNoPrimaryTermParamsSchema = t.Boolean()

export const SearchQParamsSchema = t.String()

export const SearchSizeParamsSchema = t.Number({ default: 10 })

export const SearchFromParamsSchema = t.Number({ default: 0 })

export const SearchSortParamsSchema = t.Union([t.String(), t.Array(t.String())])

export const SearchApplicationGetBehavioralAnalyticsNameParamsSchema = t.Array(TypesNameSchema)

export const SearchApplicationSearchNameParamsSchema = TypesNameSchema

export const SearchApplicationSearchTypedKeysParamsSchema = t.Boolean({ default: false })

export const SearchMvtIndexParamsSchema = TypesIndicesSchema

export const SearchMvtFieldParamsSchema = TypesFieldSchema

export const SearchMvtZoomParamsSchema = GlobalSearchMvtTypesZoomLevelSchema

export const SearchMvtXParamsSchema = GlobalSearchMvtTypesCoordinateSchema

export const SearchMvtYParamsSchema = GlobalSearchMvtTypesCoordinateSchema

export const SearchMvtExactBoundsParamsSchema = t.Boolean({ default: false })

export const SearchMvtExtentParamsSchema = t.Number({ default: 4096 })

export const SearchMvtGridAggParamsSchema = GlobalSearchMvtTypesGridAggregationTypeSchema

export const SearchMvtGridPrecisionParamsSchema = t.Number({ default: 8 })

export const SearchMvtGridTypeParamsSchema = GlobalSearchMvtTypesGridTypeSchema

export const SearchMvtSizeParamsSchema = t.Number({ default: 10000 })

export const SearchMvtTrackTotalHitsParamsSchema = GlobalSearchTypesTrackHitsSchema

export const SearchMvtWithLabelsParamsSchema = t.Boolean({ default: false })

export const SearchShardsIndexParamsSchema = TypesIndicesSchema

export const SearchShardsAllowNoIndicesParamsSchema = t.Boolean({ default: false })

export const SearchShardsExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const SearchShardsIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const SearchShardsLocalParamsSchema = t.Boolean({ default: false })

export const SearchShardsMasterTimeoutParamsSchema = TypesDurationSchema

export const SearchShardsPreferenceParamsSchema = t.String()

export const SearchShardsRoutingParamsSchema = TypesRoutingSchema

export const SearchTemplateIndexParamsSchema = TypesIndicesSchema

export const SearchTemplateAllowNoIndicesParamsSchema = t.Boolean({ default: true })

export const SearchTemplateCcsMinimizeRoundtripsParamsSchema = t.Boolean({ default: true })

export const SearchTemplateExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const SearchTemplateExplainParamsSchema = t.Boolean({ default: false })

export const SearchTemplateIgnoreThrottledParamsSchema = t.Boolean({ default: true })

export const SearchTemplateIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const SearchTemplatePreferenceParamsSchema = t.String()

export const SearchTemplateProfileParamsSchema = t.Boolean({ default: false })

export const SearchTemplateRoutingParamsSchema = TypesRoutingSchema

export const SearchTemplateScrollParamsSchema = TypesDurationSchema

export const SearchTemplateSearchTypeParamsSchema = TypesSearchTypeSchema

export const SearchTemplateRestTotalHitsAsIntParamsSchema = t.Boolean({ default: false })

export const SearchTemplateTypedKeysParamsSchema = t.Boolean({ default: false })

export const SearchableSnapshotsCacheStatsNodeIdParamsSchema = TypesNodeIdsSchema

export const SearchableSnapshotsClearCacheIndexParamsSchema = TypesIndicesSchema

export const SearchableSnapshotsClearCacheExpandWildcardsParamsSchema = TypesExpandWildcardsSchema

export const SearchableSnapshotsClearCacheAllowNoIndicesParamsSchema = t.Boolean()

export const SearchableSnapshotsClearCacheIgnoreUnavailableParamsSchema = t.Boolean()

export const SearchableSnapshotsStatsIndexParamsSchema = TypesIndicesSchema

export const SearchableSnapshotsStatsLevelParamsSchema = SearchableSnapshotsTypesStatsLevelSchema

export const SecurityChangePasswordUsernameParamsSchema = TypesUsernameSchema

export const SecurityChangePasswordRefreshParamsSchema = TypesRefreshSchema

export const SecurityCloneApiKeyRefreshParamsSchema = TypesRefreshSchema

export const SecurityCreateApiKeyRefreshParamsSchema = TypesRefreshSchema

export const SecurityCreateServiceTokenNamespaceParamsSchema = TypesNamespaceSchema

export const SecurityCreateServiceTokenServiceParamsSchema = TypesServiceSchema

export const SecurityCreateServiceTokenNameParamsSchema = TypesNameSchema

export const SecurityCreateServiceTokenRefreshParamsSchema = TypesRefreshSchema

export const SecurityDisableUserUsernameParamsSchema = TypesUsernameSchema

export const SecurityDisableUserRefreshParamsSchema = TypesRefreshSchema

export const SecurityDisableUserProfileUidParamsSchema = SecurityTypesUserProfileIdSchema

export const SecurityDisableUserProfileRefreshParamsSchema = TypesRefreshSchema

export const SecurityEnableUserUsernameParamsSchema = TypesUsernameSchema

export const SecurityEnableUserRefreshParamsSchema = TypesRefreshSchema

export const SecurityEnableUserProfileUidParamsSchema = SecurityTypesUserProfileIdSchema

export const SecurityEnableUserProfileRefreshParamsSchema = TypesRefreshSchema

export const SecurityGetPrivilegesApplicationParamsSchema = TypesNameSchema

export const SecurityGetPrivilegesNameParamsSchema = TypesNamesSchema

export const SecurityGetRoleNameParamsSchema = TypesNamesSchema

export const SecurityGetRoleIncludeImplicitParamsSchema = t.Boolean({ default: false })

export const SecurityGetRoleMappingNameParamsSchema = TypesNamesSchema

export const SecurityGetServiceAccountsNamespaceParamsSchema = TypesNamespaceSchema

export const SecurityGetServiceAccountsServiceParamsSchema = TypesServiceSchema

export const SecurityGetServiceAccountsTypeParamsSchema = t.Union([
  SecurityGetServiceAccountsServiceAccountTypeSchema,
  t.Array(SecurityGetServiceAccountsServiceAccountTypeSchema),
])

export const SecurityGetServiceAccountsWithProfileUidParamsSchema = t.Boolean({ default: false })

export const SecurityGetUserUsernameParamsSchema = t.Union([
  TypesUsernameSchema,
  t.Array(TypesUsernameSchema),
])

export const SecurityGetUserWithProfileUidParamsSchema = t.Boolean({ default: false })

export const SecurityHasPrivilegesUserParamsSchema = TypesNameSchema

export const SecurityPutPrivilegesRefreshParamsSchema = TypesRefreshSchema

export const SecurityPutRoleNameParamsSchema = TypesNameSchema

export const SecurityPutRoleRefreshParamsSchema = TypesRefreshSchema

export const SecurityPutRoleMappingNameParamsSchema = TypesNameSchema

export const SecurityPutRoleMappingRefreshParamsSchema = TypesRefreshSchema

export const SecurityPutUserUsernameParamsSchema = TypesUsernameSchema

export const SecurityPutUserRefreshParamsSchema = TypesRefreshSchema

export const SecurityQueryApiKeysWithLimitedByParamsSchema = t.Boolean({ default: false })

export const SecurityQueryApiKeysWithProfileUidParamsSchema = t.Boolean({ default: false })

export const SecurityQueryApiKeysTypedKeysParamsSchema = t.Boolean({ default: false })

export const SecurityQueryUserWithProfileUidParamsSchema = t.Boolean({ default: false })

export const SecuritySuggestUserProfilesDataParamsSchema = t.Union([
  t.String(),
  t.Array(t.String()),
])

export const SecurityUpdateUserProfileDataUidParamsSchema = SecurityTypesUserProfileIdSchema

export const SecurityUpdateUserProfileDataIfSeqNoParamsSchema = TypesSequenceNumberSchema

export const SecurityUpdateUserProfileDataIfPrimaryTermParamsSchema = t.Number()

export const SecurityUpdateUserProfileDataRefreshParamsSchema = TypesRefreshSchema

export const SimulateIngestIndexParamsSchema = TypesIndexNameSchema

export const SimulateIngestPipelineParamsSchema = TypesPipelineNameSchema

export const SimulateIngestMergeTypeParamsSchema = SimulateIngestMergeTypeSchema

export const SlmGetLifecyclePolicyIdParamsSchema = TypesNamesSchema

export const SlmGetLifecycleMasterTimeoutParamsSchema = TypesDurationSchema

export const SlmGetLifecycleTimeoutParamsSchema = TypesDurationSchema

export const SnapshotCreateRepositoryParamsSchema = TypesNameSchema

export const SnapshotCreateSnapshotParamsSchema = TypesNameSchema

export const SnapshotCreateMasterTimeoutParamsSchema = TypesDurationSchema

export const SnapshotCreateWaitForCompletionParamsSchema = t.Boolean({ default: false })

export const SnapshotCreateRepositoryRepositoryParamsSchema = TypesNameSchema

export const SnapshotCreateRepositoryMasterTimeoutParamsSchema = TypesDurationSchema

export const SnapshotCreateRepositoryTimeoutParamsSchema = TypesDurationSchema

export const SnapshotCreateRepositoryVerifyParamsSchema = t.Boolean({ default: true })

export const SnapshotGetRepositoryRepositoryParamsSchema = TypesNamesSchema

export const SnapshotGetRepositoryLocalParamsSchema = t.Boolean({ default: false })

export const SnapshotGetRepositoryMasterTimeoutParamsSchema = TypesDurationSchema

export const SnapshotStatusRepositoryParamsSchema = TypesNameSchema

export const SnapshotStatusSnapshotParamsSchema = TypesNamesSchema

export const SnapshotStatusIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const SnapshotStatusMasterTimeoutParamsSchema = TypesDurationSchema

export const SqlQueryFormatParamsSchema = SqlQuerySqlFormatSchema

export const TasksCancelTaskIdParamsSchema = TypesTaskIdSchema

export const TasksCancelActionsParamsSchema = t.Union([t.String(), t.Array(t.String())])

export const TasksCancelNodesParamsSchema = t.Array(t.String())

export const TasksCancelParentTaskIdParamsSchema = t.String()

export const TasksCancelWaitForCompletionParamsSchema = t.Boolean({ default: false })

export const TermsEnumIndexParamsSchema = TypesIndicesSchema

export const TermvectorsIndexParamsSchema = TypesIndexNameSchema

export const TermvectorsIdParamsSchema = TypesIdSchema

export const TermvectorsFieldsParamsSchema = TypesFieldsSchema

export const TermvectorsFieldStatisticsParamsSchema = t.Boolean({ default: true })

export const TermvectorsOffsetsParamsSchema = t.Boolean({ default: true })

export const TermvectorsPayloadsParamsSchema = t.Boolean({ default: true })

export const TermvectorsPositionsParamsSchema = t.Boolean({ default: true })

export const TermvectorsPreferenceParamsSchema = t.String()

export const TermvectorsRealtimeParamsSchema = t.Boolean({ default: true })

export const TermvectorsRoutingParamsSchema = TypesRoutingSchema

export const TermvectorsTermStatisticsParamsSchema = t.Boolean({ default: false })

export const TermvectorsVersionParamsSchema = TypesVersionNumberSchema

export const TermvectorsVersionTypeParamsSchema = TypesVersionTypeSchema

export const TextStructureFindMessageStructureColumnNamesParamsSchema = t.Union([
  t.String(),
  t.Array(t.String()),
])

export const TextStructureFindMessageStructureDelimiterParamsSchema = t.String()

export const TextStructureFindMessageStructureEcsCompatibilityParamsSchema =
  TextStructureTypesEcsCompatibilityTypeSchema

export const TextStructureFindMessageStructureExplainParamsSchema = t.Boolean({ default: false })

export const TextStructureFindMessageStructureFormatParamsSchema =
  TextStructureTypesFormatTypeSchema

export const TextStructureFindMessageStructureGrokPatternParamsSchema = TypesGrokPatternSchema

export const TextStructureFindMessageStructureQuoteParamsSchema = t.String()

export const TextStructureFindMessageStructureShouldTrimFieldsParamsSchema = t.Boolean()

export const TextStructureFindMessageStructureShouldParseRecursivelyParamsSchema = t.Boolean({
  default: false,
})

export const TextStructureFindMessageStructureTimeoutParamsSchema = TypesDurationSchema

export const TextStructureFindMessageStructureTimestampFieldParamsSchema = TypesFieldSchema

export const TextStructureFindMessageStructureTimestampFormatParamsSchema = t.String()

export const TextStructureTestGrokPatternEcsCompatibilityParamsSchema = t.String({
  default: 'disabled',
})

export const TransformGetTransformTransformIdParamsSchema = TypesNamesSchema

export const TransformGetTransformAllowNoMatchParamsSchema = t.Boolean({ default: true })

export const TransformGetTransformFromParamsSchema = t.Number({ default: 0 })

export const TransformGetTransformSizeParamsSchema = t.Number({ default: 100 })

export const TransformGetTransformExcludeGeneratedParamsSchema = t.Boolean({ default: false })

export const TransformPreviewTransformTransformIdParamsSchema = TypesIdSchema

export const TransformPreviewTransformTimeoutParamsSchema = TypesDurationSchema

export const WatcherAckWatchWatchIdParamsSchema = TypesNameSchema

export const WatcherAckWatchActionIdParamsSchema = TypesNamesSchema

export const WatcherActivateWatchWatchIdParamsSchema = TypesNameSchema

export const WatcherDeactivateWatchWatchIdParamsSchema = TypesNameSchema

export const WatcherExecuteWatchIdParamsSchema = TypesIdSchema

export const WatcherExecuteWatchDebugParamsSchema = t.Boolean({ default: false })

export const WatcherPutWatchIdParamsSchema = TypesIdSchema

export const WatcherPutWatchActiveParamsSchema = t.Boolean({ default: true })

export const WatcherPutWatchIfPrimaryTermParamsSchema = t.Number()

export const WatcherPutWatchIfSeqNoParamsSchema = TypesSequenceNumberSchema

export const WatcherPutWatchVersionParamsSchema = TypesVersionNumberSchema

export const WatcherStatsMetricParamsSchema = t.Union([
  WatcherStatsWatcherMetricSchema,
  t.Array(WatcherStatsWatcherMetricSchema),
])

export const WatcherStatsEmitStacktracesParamsSchema = t.Boolean({ default: false })

export const WatcherStatsMetricParamsSchema = t.Union([
  WatcherStatsWatcherMetricSchema,
  t.Array(WatcherStatsWatcherMetricSchema),
])
