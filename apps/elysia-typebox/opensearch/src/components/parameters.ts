import { t } from 'elysia'
import {
  ClusterCommonWaitForNodesSchema,
  ClusterHealthLevelSchema,
  ClusterRerouteMetricSchema,
  ClusterStateMetricSchema,
  ClusterStatsIndexMetricSchema,
  ClusterStatsMetricSchema,
  CommonBatchSizeSchema,
  CommonByteUnitSchema,
  CommonConflictsSchema,
  CommonDataStreamNameSchema,
  CommonDataStreamNamesSchema,
  CommonDurationSchema,
  CommonExpandWildcardsSchema,
  CommonFieldSchema,
  CommonFieldsSchema,
  CommonHealthStatusSchema,
  CommonIdSchema,
  CommonIdsSchema,
  CommonIndexAliasSchema,
  CommonIndexNameSchema,
  CommonIndicesSchema,
  CommonLevelSchema,
  CommonNameSchema,
  CommonNamesSchema,
  CommonNodeIdsSchema,
  CommonOpTypeSchema,
  CommonQueryDslOperatorSchema,
  CommonRefreshSchema,
  CommonRoutingSchema,
  CommonScrollIdSchema,
  CommonScrollIdsSchema,
  CommonSearchTypeSchema,
  CommonSequenceNumberSchema,
  CommonSlicesSchema,
  CommonSortOrderSchema,
  CommonStringOrStringArraySchema,
  CommonStringifiedBooleanSchema,
  CommonSuggestModeSchema,
  CommonTaskIdSchema,
  CommonTimeUnitSchema,
  CommonUuidSchema,
  CommonVersionNumberSchema,
  CommonVersionTypeSchema,
  CommonWaitForActiveShardsSchema,
  CommonWaitForEventsSchema,
  CoreSearchSourceConfigParamSchema,
  CoreSearchTrackHitsSchema,
  FlowFrameworkCommonAllSchema,
  FlowFrameworkCommonAllowDeleteSchema,
  FlowFrameworkCommonProvisionSchema,
  FlowFrameworkCommonReprovisionSchema,
  FlowFrameworkCommonUpdateFieldsSchema,
  FlowFrameworkCommonUseCaseSchema,
  FlowFrameworkCommonValidationSchema,
  FlowFrameworkCommonWorkflowIDSchema,
  FlowFrameworkCommonWorkflowStepNameSchema,
  IndicesAddBlockIndicesBlockOptionsSchema,
  IndicesShardStoresShardStoreStatusSchema,
  IndicesStatsMetricSchema,
  InsightsCommonMetricTypeSchema,
  KnnCommonKnnStatNameSchema,
  LtrCommonLtrStatNameSchema,
  MlCommonFunctionNameSchema,
  MlCommonMemoryTypeSchema,
  MlCommonMlStatNameSchema,
  MlCommonToolNameSchema,
  NeuralCommonNeuralStatNameSchema,
  NodesCommonSampleTypeSchema,
  NodesInfoMetricSchema,
  NodesStatsIndexMetricSchema,
  NodesStatsMetricSchema,
  NodesUsageMetricSchema,
  NotificationsCommonNotificationConfigTypeSchema,
  SecurityAnalyticsAlertsAlertSeverityLevelSchema,
  SecurityAnalyticsAlertsAlertStateSchema,
  SecurityAnalyticsFindingsDetectionTypeSchema,
  SecurityAnalyticsFindingsRuleSeveritySchema,
  TasksCommonGroupBySchema,
} from './schemas'

export const GlobalQueryPrettyParamsSchema = t.Boolean({ default: false })

export const GlobalQueryHumanParamsSchema = t.Boolean({ default: false })

export const GlobalQueryErrorTraceParamsSchema = t.Boolean({ default: false })

export const GlobalQuerySourceParamsSchema = t.String()

export const GlobalQueryFilterPathParamsSchema = CommonStringOrStringArraySchema

export const AsynchronousSearchDeletePathIdParamsSchema = t.String()

export const AsynchronousSearchGetPathIdParamsSchema = t.String()

export const AsynchronousSearchSearchQueryIndexParamsSchema = t.String()

export const AsynchronousSearchSearchQueryKeepAliveParamsSchema = t.String()

export const AsynchronousSearchSearchQueryKeepOnCompletionParamsSchema = t.Boolean()

export const AsynchronousSearchSearchQueryWaitForCompletionTimeoutParamsSchema = t.String()

export const BulkStreamPathIndexParamsSchema = CommonIndexNameSchema

export const BulkStreamQuerySourceParamsSchema = CoreSearchSourceConfigParamSchema

export const BulkStreamQuerySourceExcludesParamsSchema = CommonFieldsSchema

export const BulkStreamQuerySourceIncludesParamsSchema = CommonFieldsSchema

export const BulkStreamQueryBatchIntervalParamsSchema = CommonDurationSchema

export const BulkStreamQueryBatchSizeParamsSchema = CommonBatchSizeSchema

export const BulkStreamQueryPipelineParamsSchema = t.String()

export const BulkStreamQueryRefreshParamsSchema = CommonRefreshSchema

export const BulkStreamQueryRequireAliasParamsSchema = t.Boolean({ default: false })

export const BulkStreamQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const BulkStreamQueryTimeoutParamsSchema = CommonDurationSchema

export const BulkStreamQueryTypeParamsSchema = t.String({
  description: "Default document type for items which don't provide one.",
})

export const BulkStreamQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const BulkPathIndexParamsSchema = CommonIndexNameSchema

export const BulkQuerySourceParamsSchema = CoreSearchSourceConfigParamSchema

export const BulkQuerySourceExcludesParamsSchema = CommonFieldsSchema

export const BulkQuerySourceIncludesParamsSchema = CommonFieldsSchema

export const BulkQueryIndexParamsSchema = CommonIndexNameSchema

export const BulkQueryPipelineParamsSchema = t.String()

export const BulkQueryRefreshParamsSchema = CommonRefreshSchema

export const BulkQueryRequireAliasParamsSchema = t.Boolean({ default: false })

export const BulkQueryRoutingParamsSchema = CommonRoutingSchema

export const BulkQueryTimeoutParamsSchema = CommonDurationSchema

export const BulkQueryTypeParamsSchema = t.String({
  description: "Default document type for items which don't provide one.",
})

export const BulkQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const CatAliasesPathNameParamsSchema = CommonNamesSchema

export const CatAliasesQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const CatAliasesQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatAliasesQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatAliasesQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatAliasesQueryLocalParamsSchema = t.Boolean({
  description:
    'Whether to return information from the local node only instead of from the cluster manager node.',
  default: false,
})

export const CatAliasesQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatAliasesQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatAllPitSegmentsQueryBytesParamsSchema = CommonByteUnitSchema

export const CatAllPitSegmentsQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatAllPitSegmentsQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatAllPitSegmentsQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatAllPitSegmentsQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatAllPitSegmentsQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatAllocationPathNodeIdParamsSchema = CommonNodeIdsSchema

export const CatAllocationQueryBytesParamsSchema = CommonByteUnitSchema

export const CatAllocationQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const CatAllocationQueryFormatParamsSchema = t.String({
  description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
})

export const CatAllocationQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatAllocationQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatAllocationQueryLocalParamsSchema = t.Boolean({
  description:
    'Returns local information but does not retrieve the state from cluster-manager node.',
  default: false,
})

export const CatAllocationQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const CatAllocationQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatAllocationQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatClusterManagerQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const CatClusterManagerQueryFormatParamsSchema = t.String({
  description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
})

export const CatClusterManagerQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatClusterManagerQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatClusterManagerQueryLocalParamsSchema = t.Boolean({
  description:
    'Returns local information but does not retrieve the state from the cluster manager node.',
  default: false,
})

export const CatClusterManagerQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const CatClusterManagerQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatClusterManagerQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatCountPathIndexParamsSchema = CommonIndicesSchema

export const CatCountQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatCountQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatCountQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatCountQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatCountQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatFielddataPathFieldsParamsSchema = CommonFieldsSchema

export const CatFielddataQueryBytesParamsSchema = CommonByteUnitSchema

export const CatFielddataQueryFieldsParamsSchema = CommonFieldsSchema

export const CatFielddataQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatFielddataQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatFielddataQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatFielddataQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatFielddataQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatHealthQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatHealthQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatHealthQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatHealthQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatHealthQueryTimeParamsSchema = CommonTimeUnitSchema

export const CatHealthQueryTsParamsSchema = t.Boolean({ default: true })

export const CatHealthQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatIndicesPathIndexParamsSchema = CommonIndicesSchema

export const CatIndicesQueryBytesParamsSchema = CommonByteUnitSchema

export const CatIndicesQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const CatIndicesQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const CatIndicesQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatIndicesQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatIndicesQueryHealthParamsSchema = CommonHealthStatusSchema

export const CatIndicesQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatIndicesQueryIncludeUnloadedSegmentsParamsSchema = t.Boolean({ default: false })

export const CatIndicesQueryLocalParamsSchema = t.Boolean({
  description:
    'Returns local information but does not retrieve the state from the cluster manager node.',
  default: false,
})

export const CatIndicesQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const CatIndicesQueryPriParamsSchema = t.Boolean({ default: false })

export const CatIndicesQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatIndicesQueryTimeParamsSchema = CommonTimeUnitSchema

export const CatIndicesQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatMasterQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const CatMasterQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatMasterQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatMasterQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatMasterQueryLocalParamsSchema = t.Boolean({
  description:
    'Returns local information but does not retrieve the state from the cluster manager node.',
  default: false,
})

export const CatMasterQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const CatMasterQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatMasterQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatNodeattrsQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const CatNodeattrsQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatNodeattrsQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatNodeattrsQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatNodeattrsQueryLocalParamsSchema = t.Boolean({
  description:
    'Returns local information but does not retrieve the state from the cluster manager node.',
  default: false,
})

export const CatNodeattrsQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const CatNodeattrsQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatNodeattrsQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatNodesQueryBytesParamsSchema = CommonByteUnitSchema

export const CatNodesQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const CatNodesQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatNodesQueryFullIdParamsSchema = CommonStringifiedBooleanSchema

export const CatNodesQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatNodesQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatNodesQueryLocalParamsSchema = t.Boolean({
  description:
    'Returns local information but does not retrieve the state from the cluster manager node.',
  default: false,
})

export const CatNodesQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const CatNodesQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatNodesQueryTimeParamsSchema = CommonTimeUnitSchema

export const CatNodesQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatPendingTasksQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const CatPendingTasksQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatPendingTasksQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatPendingTasksQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatPendingTasksQueryLocalParamsSchema = t.Boolean({
  description:
    'Returns local information but does not retrieve the state from the cluster manager node.',
  default: false,
})

export const CatPendingTasksQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const CatPendingTasksQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatPendingTasksQueryTimeParamsSchema = CommonTimeUnitSchema

export const CatPendingTasksQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatPitSegmentsQueryBytesParamsSchema = CommonByteUnitSchema

export const CatPitSegmentsQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatPitSegmentsQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatPitSegmentsQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatPitSegmentsQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatPitSegmentsQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatPluginsQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const CatPluginsQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatPluginsQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatPluginsQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatPluginsQueryLocalParamsSchema = t.Boolean({
  description:
    'Returns local information but does not retrieve the state from the cluster manager node.',
  default: false,
})

export const CatPluginsQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const CatPluginsQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatPluginsQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatRecoveryPathIndexParamsSchema = CommonIndicesSchema

export const CatRecoveryQueryActiveOnlyParamsSchema = t.Boolean({ default: false })

export const CatRecoveryQueryBytesParamsSchema = CommonByteUnitSchema

export const CatRecoveryQueryDetailedParamsSchema = t.Boolean({ default: false })

export const CatRecoveryQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatRecoveryQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatRecoveryQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatRecoveryQueryIndexParamsSchema = t.Array(t.String(), {
  description:
    'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
})

export const CatRecoveryQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatRecoveryQueryTimeParamsSchema = CommonTimeUnitSchema

export const CatRecoveryQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatRepositoriesQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const CatRepositoriesQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatRepositoriesQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatRepositoriesQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatRepositoriesQueryLocalParamsSchema = t.Boolean({
  description:
    'Returns local information but does not retrieve the state from the cluster manager node.',
  default: false,
})

export const CatRepositoriesQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const CatRepositoriesQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatRepositoriesQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatSegmentReplicationPathIndexParamsSchema = t.Array(t.String(), {
  description:
    'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
})

export const CatSegmentReplicationQueryActiveOnlyParamsSchema = t.Boolean({
  description: 'When `true`, the response only includes ongoing segment replication events.',
  default: false,
})

export const CatSegmentReplicationQueryAllowNoIndicesParamsSchema = t.Boolean({
  description:
    'Whether to ignore the index if a wildcard index expression resolves to no concrete indexes. This includes the `_all` string or when no indexes have been specified.',
})

export const CatSegmentReplicationQueryBytesParamsSchema = CommonByteUnitSchema

export const CatSegmentReplicationQueryCompletedOnlyParamsSchema = t.Boolean({
  description:
    'When `true`, the response only includes the last-completed segment replication events.',
  default: false,
})

export const CatSegmentReplicationQueryDetailedParamsSchema = t.Boolean({
  description:
    'When `true`, the response includes additional metrics for each stage of a segment replication event.',
  default: false,
})

export const CatSegmentReplicationQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const CatSegmentReplicationQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatSegmentReplicationQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatSegmentReplicationQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatSegmentReplicationQueryIgnoreThrottledParamsSchema = t.Boolean({
  description:
    'Whether specified concrete, expanded, or aliased indexes should be ignored when throttled.',
})

export const CatSegmentReplicationQueryIgnoreUnavailableParamsSchema = t.Boolean({
  description: 'Whether the specified concrete indexes should be ignored when missing or closed.',
})

export const CatSegmentReplicationQueryIndexParamsSchema = t.Array(t.String(), {
  description:
    'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
})

export const CatSegmentReplicationQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatSegmentReplicationQueryShardsParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of shards to display.',
})

export const CatSegmentReplicationQueryTimeParamsSchema = CommonTimeUnitSchema

export const CatSegmentReplicationQueryTimeoutParamsSchema = CommonDurationSchema

export const CatSegmentReplicationQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatSegmentsPathIndexParamsSchema = CommonIndicesSchema

export const CatSegmentsQueryBytesParamsSchema = CommonByteUnitSchema

export const CatSegmentsQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const CatSegmentsQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatSegmentsQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatSegmentsQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatSegmentsQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const CatSegmentsQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatSegmentsQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatShardsPathIndexParamsSchema = CommonIndicesSchema

export const CatShardsQueryBytesParamsSchema = CommonByteUnitSchema

export const CatShardsQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const CatShardsQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatShardsQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatShardsQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatShardsQueryLocalParamsSchema = t.Boolean({
  description:
    'Returns local information but does not retrieve the state from the cluster manager node.',
  default: false,
})

export const CatShardsQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const CatShardsQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatShardsQueryTimeParamsSchema = CommonTimeUnitSchema

export const CatShardsQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatSnapshotsPathRepositoryParamsSchema = CommonNamesSchema

export const CatSnapshotsQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const CatSnapshotsQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatSnapshotsQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatSnapshotsQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatSnapshotsQueryIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const CatSnapshotsQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const CatSnapshotsQueryRepositoryParamsSchema = CommonNamesSchema

export const CatSnapshotsQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatSnapshotsQueryTimeParamsSchema = CommonTimeUnitSchema

export const CatSnapshotsQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatTasksQueryActionsParamsSchema = t.Array(t.String())

export const CatTasksQueryDetailedParamsSchema = t.Boolean({ default: false })

export const CatTasksQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatTasksQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatTasksQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatTasksQueryNodesParamsSchema = t.Array(t.String(), {
  description:
    "A comma-separated list of node IDs or names used to limit the returned information. \nUse `_local` to return information from the node to which you're connecting, specify a specific node from which to get information, or keep the parameter empty to get information from all nodes.",
})

export const CatTasksQueryParentTaskIdParamsSchema = t.String()

export const CatTasksQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatTasksQueryTimeParamsSchema = CommonTimeUnitSchema

export const CatTasksQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatTemplatesPathNameParamsSchema = CommonNameSchema

export const CatTemplatesQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const CatTemplatesQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatTemplatesQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatTemplatesQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatTemplatesQueryLocalParamsSchema = t.Boolean({
  description:
    'Returns local information but does not retrieve the state from the cluster manager node.',
  default: false,
})

export const CatTemplatesQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const CatTemplatesQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatTemplatesQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const CatThreadPoolPathThreadPoolPatternsParamsSchema = CommonNamesSchema

export const CatThreadPoolQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const CatThreadPoolQueryFormatParamsSchema = t.String({
  description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
})

export const CatThreadPoolQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const CatThreadPoolQueryHelpParamsSchema = t.Boolean({
  description: 'Returns help information.',
  default: false,
})

export const CatThreadPoolQueryLocalParamsSchema = t.Boolean({
  description:
    'Returns local information but does not retrieve the state from the cluster manager node.',
  default: false,
})

export const CatThreadPoolQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const CatThreadPoolQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const CatThreadPoolQuerySizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  description: 'The multiplier in which to display values.',
})

export const CatThreadPoolQueryVParamsSchema = t.Boolean({
  description: 'Enables verbose mode, which displays column headers.',
  default: false,
})

export const ClearScrollPathScrollIdParamsSchema = CommonScrollIdsSchema

export const ClusterAllocationExplainQueryIncludeDiskInfoParamsSchema = t.Boolean({
  default: false,
})

export const ClusterAllocationExplainQueryIncludeYesDecisionsParamsSchema = t.Boolean({
  default: false,
})

export const ClusterDeleteComponentTemplatePathNameParamsSchema = CommonNameSchema

export const ClusterDeleteComponentTemplateQueryClusterManagerTimeoutParamsSchema =
  CommonDurationSchema

export const ClusterDeleteComponentTemplateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const ClusterDeleteComponentTemplateQueryTimeoutParamsSchema = CommonDurationSchema

export const ClusterDeleteVotingConfigExclusionsQueryWaitForRemovalParamsSchema = t.Boolean({
  default: true,
})

export const ClusterExistsComponentTemplatePathNameParamsSchema = CommonNameSchema

export const ClusterExistsComponentTemplateQueryClusterManagerTimeoutParamsSchema =
  CommonDurationSchema

export const ClusterExistsComponentTemplateQueryLocalParamsSchema = t.Boolean({ default: false })

export const ClusterExistsComponentTemplateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const ClusterGetComponentTemplatePathNameParamsSchema = CommonNameSchema

export const ClusterGetComponentTemplateQueryClusterManagerTimeoutParamsSchema =
  CommonDurationSchema

export const ClusterGetComponentTemplateQueryFlatSettingsParamsSchema = t.Boolean({
  default: false,
})

export const ClusterGetComponentTemplateQueryLocalParamsSchema = t.Boolean({ default: false })

export const ClusterGetComponentTemplateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const ClusterGetDecommissionAwarenessPathAwarenessAttributeNameParamsSchema = t.String({
  description: 'The name of the awareness attribute.',
})

export const ClusterGetSettingsQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const ClusterGetSettingsQueryFlatSettingsParamsSchema = t.Boolean({ default: false })

export const ClusterGetSettingsQueryIncludeDefaultsParamsSchema = t.Boolean({ default: false })

export const ClusterGetSettingsQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const ClusterGetSettingsQueryTimeoutParamsSchema = CommonDurationSchema

export const ClusterGetWeightedRoutingPathAttributeParamsSchema = t.String({
  description: 'The name of the awareness attribute.',
})

export const ClusterHealthPathIndexParamsSchema = CommonIndicesSchema

export const ClusterHealthQueryAwarenessAttributeParamsSchema = t.String({
  description:
    'The name of the awareness attribute for which to return the cluster health status (for example, `zone`). Applicable only if `level` is set to `awareness_attributes`.',
})

export const ClusterHealthQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const ClusterHealthQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const ClusterHealthQueryLevelParamsSchema = ClusterHealthLevelSchema

export const ClusterHealthQueryLocalParamsSchema = t.Boolean({ default: false })

export const ClusterHealthQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const ClusterHealthQueryTimeoutParamsSchema = CommonDurationSchema

export const ClusterHealthQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const ClusterHealthQueryWaitForEventsParamsSchema = CommonWaitForEventsSchema

export const ClusterHealthQueryWaitForNoInitializingShardsParamsSchema = t.Boolean({
  default: false,
})

export const ClusterHealthQueryWaitForNoRelocatingShardsParamsSchema = t.Boolean({ default: false })

export const ClusterHealthQueryWaitForNodesParamsSchema = ClusterCommonWaitForNodesSchema

export const ClusterHealthQueryWaitForStatusParamsSchema = CommonHealthStatusSchema

export const ClusterPendingTasksQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const ClusterPendingTasksQueryLocalParamsSchema = t.Boolean({ default: false })

export const ClusterPendingTasksQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const ClusterPostVotingConfigExclusionsQueryNodeIdsParamsSchema = CommonIdsSchema

export const ClusterPostVotingConfigExclusionsQueryNodeNamesParamsSchema = CommonNamesSchema

export const ClusterPostVotingConfigExclusionsQueryTimeoutParamsSchema = CommonDurationSchema

export const ClusterPutComponentTemplatePathNameParamsSchema = CommonNameSchema

export const ClusterPutComponentTemplateQueryClusterManagerTimeoutParamsSchema =
  CommonDurationSchema

export const ClusterPutComponentTemplateQueryCreateParamsSchema = t.Boolean({ default: false })

export const ClusterPutComponentTemplateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const ClusterPutComponentTemplateQueryTimeoutParamsSchema = CommonDurationSchema

export const ClusterPutDecommissionAwarenessPathAwarenessAttributeNameParamsSchema = t.String({
  description: 'The name of the awareness attribute.',
})

export const ClusterPutDecommissionAwarenessPathAwarenessAttributeValueParamsSchema = t.String({
  description:
    'The value of the awareness attribute. For example, if you have shards allocated in two different zones, you can give each zone a value of `zone-a` or `zoneb`. The cluster decommission operation decommissions the zone listed in the method.',
})

export const ClusterPutSettingsQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const ClusterPutSettingsQueryFlatSettingsParamsSchema = t.Boolean({ default: false })

export const ClusterPutSettingsQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const ClusterPutSettingsQueryTimeoutParamsSchema = CommonDurationSchema

export const ClusterPutWeightedRoutingPathAttributeParamsSchema = t.String({
  description: 'The name of awareness attribute, usually `zone`.',
})

export const ClusterRerouteQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const ClusterRerouteQueryDryRunParamsSchema = t.Boolean()

export const ClusterRerouteQueryExplainParamsSchema = t.Boolean()

export const ClusterRerouteQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const ClusterRerouteQueryMetricParamsSchema = t.Union([
  ClusterRerouteMetricSchema,
  t.Array(ClusterRerouteMetricSchema),
])

export const ClusterRerouteQueryRetryFailedParamsSchema = t.Boolean()

export const ClusterRerouteQueryTimeoutParamsSchema = CommonDurationSchema

export const ClusterStatePathIndexParamsSchema = CommonIndicesSchema

export const ClusterStatePathMetricParamsSchema = t.Array(ClusterStateMetricSchema)

export const ClusterStateQueryAllowNoIndicesParamsSchema = t.Boolean()

export const ClusterStateQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const ClusterStateQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const ClusterStateQueryFlatSettingsParamsSchema = t.Boolean({ default: false })

export const ClusterStateQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const ClusterStateQueryLocalParamsSchema = t.Boolean({ default: false })

export const ClusterStateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const ClusterStateQueryWaitForMetadataVersionParamsSchema = CommonVersionNumberSchema

export const ClusterStateQueryWaitForTimeoutParamsSchema = CommonDurationSchema

export const ClusterStatsPathIndexMetricParamsSchema = t.Array(ClusterStatsIndexMetricSchema)

export const ClusterStatsPathMetricParamsSchema = t.Array(ClusterStatsMetricSchema)

export const ClusterStatsPathNodeIdParamsSchema = CommonNodeIdsSchema

export const ClusterStatsQueryFlatSettingsParamsSchema = t.Boolean({ default: false })

export const ClusterStatsQueryTimeoutParamsSchema = CommonDurationSchema

export const CountPathIndexParamsSchema = CommonIndicesSchema

export const CountQueryAllowNoIndicesParamsSchema = t.Boolean()

export const CountQueryAnalyzeWildcardParamsSchema = t.Boolean({ default: false })

export const CountQueryAnalyzerParamsSchema = t.String()

export const CountQueryDefaultOperatorParamsSchema = CommonQueryDslOperatorSchema

export const CountQueryDfParamsSchema = t.String()

export const CountQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const CountQueryIgnoreThrottledParamsSchema = t.Boolean()

export const CountQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const CountQueryLenientParamsSchema = t.Boolean()

export const CountQueryMinScoreParamsSchema = t.Number({ format: 'float' })

export const CountQueryPreferenceParamsSchema = t.String({ default: 'random' })

export const CountQueryQParamsSchema = t.String()

export const CountQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const CountQueryTerminateAfterParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const CreatePitPathIndexParamsSchema = t.Array(t.String(), {
  description:
    'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
})

export const CreatePitQueryAllowPartialPitCreationParamsSchema = t.Boolean({
  description: 'Allow if point in time can be created with partial failures.',
})

export const CreatePitQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const CreatePitQueryKeepAliveParamsSchema = CommonDurationSchema

export const CreatePitQueryPreferenceParamsSchema = t.String({
  description: 'Specify the node or shard the operation should be performed on.',
  default: 'random',
})

export const CreatePitQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const CreatePathIdParamsSchema = CommonIdSchema

export const CreatePathIndexParamsSchema = CommonIndexNameSchema

export const CreateQueryPipelineParamsSchema = t.String()

export const CreateQueryRefreshParamsSchema = CommonRefreshSchema

export const CreateQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const CreateQueryTimeoutParamsSchema = CommonDurationSchema

export const CreateQueryVersionParamsSchema = CommonVersionNumberSchema

export const CreateQueryVersionTypeParamsSchema = CommonVersionTypeSchema

export const CreateQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const DanglingIndicesDeleteDanglingIndexPathIndexUuidParamsSchema = CommonUuidSchema

export const DanglingIndicesDeleteDanglingIndexQueryAcceptDataLossParamsSchema = t.Boolean()

export const DanglingIndicesDeleteDanglingIndexQueryClusterManagerTimeoutParamsSchema =
  CommonDurationSchema

export const DanglingIndicesDeleteDanglingIndexQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const DanglingIndicesDeleteDanglingIndexQueryTimeoutParamsSchema = CommonDurationSchema

export const DanglingIndicesImportDanglingIndexPathIndexUuidParamsSchema = CommonUuidSchema

export const DanglingIndicesImportDanglingIndexQueryAcceptDataLossParamsSchema = t.Boolean()

export const DanglingIndicesImportDanglingIndexQueryClusterManagerTimeoutParamsSchema =
  CommonDurationSchema

export const DanglingIndicesImportDanglingIndexQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const DanglingIndicesImportDanglingIndexQueryTimeoutParamsSchema = CommonDurationSchema

export const DeleteByQueryRethrottlePathTaskIdParamsSchema = CommonTaskIdSchema

export const DeleteByQueryRethrottleQueryRequestsPerSecondParamsSchema = t.Number({
  format: 'float',
})

export const DeleteByQueryPathIndexParamsSchema = CommonIndicesSchema

export const DeleteByQueryQuerySourceParamsSchema = CoreSearchSourceConfigParamSchema

export const DeleteByQueryQuerySourceExcludesParamsSchema = t.Array(t.String(), {
  description: 'List of fields to exclude from the returned `_source` field.',
})

export const DeleteByQueryQuerySourceIncludesParamsSchema = t.Array(t.String(), {
  description: 'List of fields to extract and return from the `_source` field.',
})

export const DeleteByQueryQueryAllowNoIndicesParamsSchema = t.Boolean()

export const DeleteByQueryQueryAnalyzeWildcardParamsSchema = t.Boolean({ default: false })

export const DeleteByQueryQueryAnalyzerParamsSchema = t.String()

export const DeleteByQueryQueryConflictsParamsSchema = CommonConflictsSchema

export const DeleteByQueryQueryDefaultOperatorParamsSchema = CommonQueryDslOperatorSchema

export const DeleteByQueryQueryDfParamsSchema = t.String()

export const DeleteByQueryQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const DeleteByQueryQueryFromParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 0,
})

export const DeleteByQueryQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const DeleteByQueryQueryLenientParamsSchema = t.Boolean()

export const DeleteByQueryQueryMaxDocsParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const DeleteByQueryQueryPreferenceParamsSchema = t.String({ default: 'random' })

export const DeleteByQueryQueryQParamsSchema = t.String()

export const DeleteByQueryQueryRefreshParamsSchema = CommonRefreshSchema

export const DeleteByQueryQueryRequestCacheParamsSchema = t.Boolean()

export const DeleteByQueryQueryRequestsPerSecondParamsSchema = t.Number({
  format: 'float',
  default: 0,
})

export const DeleteByQueryQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const DeleteByQueryQueryScrollParamsSchema = CommonDurationSchema

export const DeleteByQueryQueryScrollSizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 100,
})

export const DeleteByQueryQuerySearchTimeoutParamsSchema = CommonDurationSchema

export const DeleteByQueryQuerySearchTypeParamsSchema = CommonSearchTypeSchema

export const DeleteByQueryQuerySizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  description: 'Deprecated, use `max_docs` instead.',
})

export const DeleteByQueryQuerySlicesParamsSchema = CommonSlicesSchema

export const DeleteByQueryQuerySortParamsSchema = t.Array(t.String())

export const DeleteByQueryQueryStatsParamsSchema = t.Array(t.String())

export const DeleteByQueryQueryTerminateAfterParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const DeleteByQueryQueryTimeoutParamsSchema = CommonDurationSchema

export const DeleteByQueryQueryVersionParamsSchema = t.Boolean()

export const DeleteByQueryQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const DeleteByQueryQueryWaitForCompletionParamsSchema = t.Boolean({ default: true })

export const DeleteScriptPathIdParamsSchema = CommonIdSchema

export const DeleteScriptQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const DeleteScriptQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const DeleteScriptQueryTimeoutParamsSchema = CommonDurationSchema

export const DeletePathIdParamsSchema = CommonIdSchema

export const DeletePathIndexParamsSchema = CommonIndexNameSchema

export const DeleteQueryIfPrimaryTermParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const DeleteQueryIfSeqNoParamsSchema = CommonSequenceNumberSchema

export const DeleteQueryRefreshParamsSchema = CommonRefreshSchema

export const DeleteQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const DeleteQueryTimeoutParamsSchema = CommonDurationSchema

export const DeleteQueryVersionParamsSchema = CommonVersionNumberSchema

export const DeleteQueryVersionTypeParamsSchema = CommonVersionTypeSchema

export const DeleteQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const ExistsSourcePathIdParamsSchema = CommonIdSchema

export const ExistsSourcePathIndexParamsSchema = CommonIndexNameSchema

export const ExistsSourceQuerySourceParamsSchema = CoreSearchSourceConfigParamSchema

export const ExistsSourceQuerySourceExcludesParamsSchema = CommonFieldsSchema

export const ExistsSourceQuerySourceIncludesParamsSchema = CommonFieldsSchema

export const ExistsSourceQueryPreferenceParamsSchema = t.String({ default: 'random' })

export const ExistsSourceQueryRealtimeParamsSchema = t.Boolean()

export const ExistsSourceQueryRefreshParamsSchema = CommonRefreshSchema

export const ExistsSourceQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const ExistsSourceQueryVersionParamsSchema = CommonVersionNumberSchema

export const ExistsSourceQueryVersionTypeParamsSchema = CommonVersionTypeSchema

export const ExistsPathIdParamsSchema = CommonIdSchema

export const ExistsPathIndexParamsSchema = CommonIndexNameSchema

export const ExistsQuerySourceParamsSchema = CoreSearchSourceConfigParamSchema

export const ExistsQuerySourceExcludesParamsSchema = CommonFieldsSchema

export const ExistsQuerySourceIncludesParamsSchema = CommonFieldsSchema

export const ExistsQueryPreferenceParamsSchema = t.String({ default: 'random' })

export const ExistsQueryRealtimeParamsSchema = t.Boolean()

export const ExistsQueryRefreshParamsSchema = CommonRefreshSchema

export const ExistsQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const ExistsQueryStoredFieldsParamsSchema = CommonFieldsSchema

export const ExistsQueryVersionParamsSchema = CommonVersionNumberSchema

export const ExistsQueryVersionTypeParamsSchema = CommonVersionTypeSchema

export const ExplainPathIdParamsSchema = CommonIdSchema

export const ExplainPathIndexParamsSchema = CommonIndexNameSchema

export const ExplainQuerySourceParamsSchema = CoreSearchSourceConfigParamSchema

export const ExplainQuerySourceExcludesParamsSchema = CommonFieldsSchema

export const ExplainQuerySourceIncludesParamsSchema = CommonFieldsSchema

export const ExplainQueryAnalyzeWildcardParamsSchema = t.Boolean({ default: false })

export const ExplainQueryAnalyzerParamsSchema = t.String()

export const ExplainQueryDefaultOperatorParamsSchema = CommonQueryDslOperatorSchema

export const ExplainQueryDfParamsSchema = t.String({ default: '_all' })

export const ExplainQueryLenientParamsSchema = t.Boolean()

export const ExplainQueryPreferenceParamsSchema = t.String({ default: 'random' })

export const ExplainQueryQParamsSchema = t.String()

export const ExplainQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const ExplainQueryStoredFieldsParamsSchema = CommonFieldsSchema

export const FieldCapsPathIndexParamsSchema = CommonIndicesSchema

export const FieldCapsQueryAllowNoIndicesParamsSchema = t.Boolean()

export const FieldCapsQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const FieldCapsQueryFieldsParamsSchema = CommonFieldsSchema

export const FieldCapsQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const FieldCapsQueryIncludeUnmappedParamsSchema = t.Boolean({ default: false })

export const FlowFrameworkCreateQueryProvisionParamsSchema = FlowFrameworkCommonProvisionSchema

export const FlowFrameworkCreateQueryReprovisionParamsSchema = FlowFrameworkCommonReprovisionSchema

export const FlowFrameworkCreateQueryUpdateFieldsParamsSchema =
  FlowFrameworkCommonUpdateFieldsSchema

export const FlowFrameworkCreateQueryUseCaseParamsSchema = FlowFrameworkCommonUseCaseSchema

export const FlowFrameworkCreateQueryValidationParamsSchema = FlowFrameworkCommonValidationSchema

export const FlowFrameworkDeletePathWorkflowIdParamsSchema = FlowFrameworkCommonWorkflowIDSchema

export const FlowFrameworkDeleteQueryClearStatusParamsSchema = t.Boolean({
  description:
    'Whether to delete the workflow state without deprovisioning resources. OpenSearch deletes the workflow state only if the provisioning status is not `IN_PROGRESS`. .',
  default: false,
})

export const FlowFrameworkDeprovisionPathWorkflowIdParamsSchema =
  FlowFrameworkCommonWorkflowIDSchema

export const FlowFrameworkDeprovisionQueryAllowDeleteParamsSchema =
  FlowFrameworkCommonAllowDeleteSchema

export const FlowFrameworkGetStatusPathWorkflowIdParamsSchema = FlowFrameworkCommonWorkflowIDSchema

export const FlowFrameworkGetStatusQueryAllParamsSchema = FlowFrameworkCommonAllSchema

export const FlowFrameworkGetStepsQueryWorkflowStepParamsSchema =
  FlowFrameworkCommonWorkflowStepNameSchema

export const FlowFrameworkGetPathWorkflowIdParamsSchema = FlowFrameworkCommonWorkflowIDSchema

export const FlowFrameworkProvisionPathWorkflowIdParamsSchema = FlowFrameworkCommonWorkflowIDSchema

export const FlowFrameworkUpdatePathWorkflowIdParamsSchema = FlowFrameworkCommonWorkflowIDSchema

export const FlowFrameworkUpdateQueryProvisionParamsSchema = FlowFrameworkCommonProvisionSchema

export const FlowFrameworkUpdateQueryReprovisionParamsSchema = FlowFrameworkCommonReprovisionSchema

export const FlowFrameworkUpdateQueryUpdateFieldsParamsSchema =
  FlowFrameworkCommonUpdateFieldsSchema

export const FlowFrameworkUpdateQueryUseCaseParamsSchema = FlowFrameworkCommonUseCaseSchema

export const FlowFrameworkUpdateQueryValidationParamsSchema = FlowFrameworkCommonValidationSchema

export const GeospatialDeleteIp2geoDatasourcePathNameParamsSchema = t.String()

export const GeospatialGetIp2geoDatasourcePathNameParamsSchema = CommonStringOrStringArraySchema

export const GeospatialPutIp2geoDatasourceSettingsPathNameParamsSchema = t.String()

export const GeospatialPutIp2geoDatasourcePathNameParamsSchema = t.String()

export const GetScriptPathIdParamsSchema = CommonIdSchema

export const GetScriptQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const GetScriptQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const GetSourcePathIdParamsSchema = CommonIdSchema

export const GetSourcePathIndexParamsSchema = CommonIndexNameSchema

export const GetSourceQuerySourceParamsSchema = CoreSearchSourceConfigParamSchema

export const GetSourceQuerySourceExcludesParamsSchema = CommonFieldsSchema

export const GetSourceQuerySourceIncludesParamsSchema = CommonFieldsSchema

export const GetSourceQueryPreferenceParamsSchema = t.String({ default: 'random' })

export const GetSourceQueryRealtimeParamsSchema = t.Boolean()

export const GetSourceQueryRefreshParamsSchema = CommonRefreshSchema

export const GetSourceQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const GetSourceQueryVersionParamsSchema = CommonVersionNumberSchema

export const GetSourceQueryVersionTypeParamsSchema = CommonVersionTypeSchema

export const GetPathIdParamsSchema = CommonIdSchema

export const GetPathIndexParamsSchema = CommonIndexNameSchema

export const GetQuerySourceParamsSchema = CoreSearchSourceConfigParamSchema

export const GetQuerySourceExcludesParamsSchema = CommonFieldsSchema

export const GetQuerySourceIncludesParamsSchema = CommonFieldsSchema

export const GetQueryPreferenceParamsSchema = t.String({ default: 'random' })

export const GetQueryRealtimeParamsSchema = t.Boolean()

export const GetQueryRefreshParamsSchema = CommonRefreshSchema

export const GetQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const GetQueryStoredFieldsParamsSchema = CommonFieldsSchema

export const GetQueryVersionParamsSchema = CommonVersionNumberSchema

export const GetQueryVersionTypeParamsSchema = CommonVersionTypeSchema

export const IndexPathIdParamsSchema = CommonIdSchema

export const IndexPathIndexParamsSchema = CommonIndexNameSchema

export const IndexQueryIfPrimaryTermParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const IndexQueryIfSeqNoParamsSchema = CommonSequenceNumberSchema

export const IndexQueryOpTypeParamsSchema = CommonOpTypeSchema

export const IndexQueryPipelineParamsSchema = t.String()

export const IndexQueryRefreshParamsSchema = CommonRefreshSchema

export const IndexQueryRequireAliasParamsSchema = t.Boolean({ default: false })

export const IndexQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const IndexQueryTimeoutParamsSchema = CommonDurationSchema

export const IndexQueryVersionParamsSchema = CommonVersionNumberSchema

export const IndexQueryVersionTypeParamsSchema = CommonVersionTypeSchema

export const IndexQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const IndicesAddBlockPathBlockParamsSchema = IndicesAddBlockIndicesBlockOptionsSchema

export const IndicesAddBlockPathIndexParamsSchema = CommonIndicesSchema

export const IndicesAddBlockQueryAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesAddBlockQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesAddBlockQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesAddBlockQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesAddBlockQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesAddBlockQueryTimeoutParamsSchema = CommonDurationSchema

export const IndicesAnalyzePathIndexParamsSchema = CommonIndexNameSchema

export const IndicesAnalyzeQueryIndexParamsSchema = t.String({
  description: 'The name of the index to scope the operation.',
})

export const IndicesClearCachePathIndexParamsSchema = CommonIndicesSchema

export const IndicesClearCacheQueryAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesClearCacheQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesClearCacheQueryFielddataParamsSchema = t.Boolean()

export const IndicesClearCacheQueryFieldsParamsSchema = CommonFieldsSchema

export const IndicesClearCacheQueryFileParamsSchema = t.Boolean({ default: false })

export const IndicesClearCacheQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesClearCacheQueryIndexParamsSchema = t.Array(t.String(), {
  description:
    'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
})

export const IndicesClearCacheQueryQueryParamsSchema = t.Boolean()

export const IndicesClearCacheQueryRequestParamsSchema = t.Boolean()

export const IndicesClonePathIndexParamsSchema = CommonIndexNameSchema

export const IndicesClonePathTargetParamsSchema = CommonNameSchema

export const IndicesCloneQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesCloneQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesCloneQueryTaskExecutionTimeoutParamsSchema = CommonDurationSchema

export const IndicesCloneQueryTimeoutParamsSchema = CommonDurationSchema

export const IndicesCloneQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const IndicesCloneQueryWaitForCompletionParamsSchema = t.Boolean({
  description: 'Should this request wait until the operation has completed before returning.',
  default: true,
})

export const IndicesClosePathIndexParamsSchema = CommonIndicesSchema

export const IndicesCloseQueryAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesCloseQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesCloseQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesCloseQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesCloseQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesCloseQueryTimeoutParamsSchema = CommonDurationSchema

export const IndicesCloseQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const IndicesCreateDataStreamPathNameParamsSchema = CommonDataStreamNameSchema

export const IndicesCreatePathIndexParamsSchema = CommonIndexNameSchema

export const IndicesCreateQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesCreateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesCreateQueryTimeoutParamsSchema = CommonDurationSchema

export const IndicesCreateQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const IndicesDataStreamsStatsPathNameParamsSchema = CommonIndicesSchema

export const IndicesDeleteAliasPathIndexParamsSchema = CommonIndicesSchema

export const IndicesDeleteAliasPathNameParamsSchema = CommonNamesSchema

export const IndicesDeleteAliasQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesDeleteAliasQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesDeleteAliasQueryTimeoutParamsSchema = CommonDurationSchema

export const IndicesDeleteDataStreamPathNameParamsSchema = CommonDataStreamNamesSchema

export const IndicesDeleteIndexTemplatePathNameParamsSchema = CommonNameSchema

export const IndicesDeleteIndexTemplateQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesDeleteIndexTemplateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesDeleteIndexTemplateQueryTimeoutParamsSchema = CommonDurationSchema

export const IndicesDeleteTemplatePathNameParamsSchema = CommonNameSchema

export const IndicesDeleteTemplateQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesDeleteTemplateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesDeleteTemplateQueryTimeoutParamsSchema = CommonDurationSchema

export const IndicesDeletePathIndexParamsSchema = CommonIndicesSchema

export const IndicesDeleteQueryAllowNoIndicesParamsSchema = t.Boolean({ default: false })

export const IndicesDeleteQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesDeleteQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesDeleteQueryIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesDeleteQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesDeleteQueryTimeoutParamsSchema = CommonDurationSchema

export const IndicesExistsAliasPathIndexParamsSchema = CommonIndicesSchema

export const IndicesExistsAliasPathNameParamsSchema = CommonNamesSchema

export const IndicesExistsAliasQueryAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesExistsAliasQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesExistsAliasQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesExistsAliasQueryLocalParamsSchema = t.Boolean({ default: false })

export const IndicesExistsIndexTemplatePathNameParamsSchema = CommonNameSchema

export const IndicesExistsIndexTemplateQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesExistsIndexTemplateQueryFlatSettingsParamsSchema = t.Boolean({
  description: 'Return settings in flat format.',
  default: false,
})

export const IndicesExistsIndexTemplateQueryLocalParamsSchema = t.Boolean({
  description: 'Return local information, do not retrieve the state from cluster-manager node.',
  default: false,
})

export const IndicesExistsIndexTemplateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesExistsTemplatePathNameParamsSchema = CommonNamesSchema

export const IndicesExistsTemplateQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesExistsTemplateQueryFlatSettingsParamsSchema = t.Boolean({ default: false })

export const IndicesExistsTemplateQueryLocalParamsSchema = t.Boolean({ default: false })

export const IndicesExistsTemplateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesExistsPathIndexParamsSchema = CommonIndicesSchema

export const IndicesExistsQueryAllowNoIndicesParamsSchema = t.Boolean({ default: false })

export const IndicesExistsQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesExistsQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesExistsQueryFlatSettingsParamsSchema = t.Boolean({ default: false })

export const IndicesExistsQueryIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesExistsQueryIncludeDefaultsParamsSchema = t.Boolean({ default: false })

export const IndicesExistsQueryLocalParamsSchema = t.Boolean({ default: false })

export const IndicesFlushPathIndexParamsSchema = CommonIndicesSchema

export const IndicesFlushQueryAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesFlushQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesFlushQueryForceParamsSchema = t.Boolean()

export const IndicesFlushQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesFlushQueryWaitIfOngoingParamsSchema = t.Boolean({ default: true })

export const IndicesForcemergePathIndexParamsSchema = CommonIndicesSchema

export const IndicesForcemergeQueryAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesForcemergeQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesForcemergeQueryFlushParamsSchema = t.Boolean({ default: true })

export const IndicesForcemergeQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesForcemergeQueryMaxNumSegmentsParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const IndicesForcemergeQueryOnlyExpungeDeletesParamsSchema = t.Boolean()

export const IndicesForcemergeQueryPrimaryOnlyParamsSchema = t.Boolean({
  description:
    'Specify whether the operation should only perform on primary shards. Defaults to false.',
  default: false,
})

export const IndicesForcemergeQueryWaitForCompletionParamsSchema = t.Boolean({ default: true })

export const IndicesGetAliasPathIndexParamsSchema = CommonIndicesSchema

export const IndicesGetAliasPathNameParamsSchema = CommonNamesSchema

export const IndicesGetAliasQueryAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesGetAliasQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesGetAliasQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesGetAliasQueryLocalParamsSchema = t.Boolean({ default: false })

export const IndicesGetDataStreamPathNameParamsSchema = CommonDataStreamNamesSchema

export const IndicesGetFieldMappingPathFieldsParamsSchema = CommonFieldsSchema

export const IndicesGetFieldMappingPathIndexParamsSchema = CommonIndicesSchema

export const IndicesGetFieldMappingQueryAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesGetFieldMappingQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesGetFieldMappingQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesGetFieldMappingQueryIncludeDefaultsParamsSchema = t.Boolean()

export const IndicesGetFieldMappingQueryLocalParamsSchema = t.Boolean({ default: false })

export const IndicesGetIndexTemplatePathNameParamsSchema = CommonNameSchema

export const IndicesGetIndexTemplateQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesGetIndexTemplateQueryFlatSettingsParamsSchema = t.Boolean({ default: false })

export const IndicesGetIndexTemplateQueryLocalParamsSchema = t.Boolean({ default: false })

export const IndicesGetIndexTemplateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesGetMappingPathIndexParamsSchema = CommonIndicesSchema

export const IndicesGetMappingQueryAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesGetMappingQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesGetMappingQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesGetMappingQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesGetMappingQueryIndexParamsSchema = CommonIndicesSchema

export const IndicesGetMappingQueryLocalParamsSchema = t.Boolean({ default: false })

export const IndicesGetMappingQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesGetSettingsPathIndexParamsSchema = CommonIndicesSchema

export const IndicesGetSettingsPathNameParamsSchema = CommonNamesSchema

export const IndicesGetSettingsQueryAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesGetSettingsQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesGetSettingsQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesGetSettingsQueryFlatSettingsParamsSchema = t.Boolean({ default: false })

export const IndicesGetSettingsQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesGetSettingsQueryIncludeDefaultsParamsSchema = t.Boolean({ default: false })

export const IndicesGetSettingsQueryLocalParamsSchema = t.Boolean({ default: false })

export const IndicesGetSettingsQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesGetTemplatePathNameParamsSchema = CommonNamesSchema

export const IndicesGetTemplateQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesGetTemplateQueryFlatSettingsParamsSchema = t.Boolean({ default: false })

export const IndicesGetTemplateQueryLocalParamsSchema = t.Boolean({ default: false })

export const IndicesGetTemplateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesGetUpgradePathIndexParamsSchema = t.Array(t.String(), {
  description:
    'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
})

export const IndicesGetUpgradeQueryAllowNoIndicesParamsSchema = t.Boolean({
  description:
    'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
})

export const IndicesGetUpgradeQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesGetUpgradeQueryIgnoreUnavailableParamsSchema = t.Boolean({
  description:
    'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
})

export const IndicesGetPathIndexParamsSchema = CommonIndicesSchema

export const IndicesGetQueryAllowNoIndicesParamsSchema = t.Boolean({ default: false })

export const IndicesGetQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesGetQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesGetQueryFlatSettingsParamsSchema = t.Boolean({ default: false })

export const IndicesGetQueryIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesGetQueryIncludeDefaultsParamsSchema = t.Boolean({ default: false })

export const IndicesGetQueryLocalParamsSchema = t.Boolean({ default: false })

export const IndicesGetQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesOpenPathIndexParamsSchema = CommonIndicesSchema

export const IndicesOpenQueryAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesOpenQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesOpenQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesOpenQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesOpenQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesOpenQueryTaskExecutionTimeoutParamsSchema = CommonDurationSchema

export const IndicesOpenQueryTimeoutParamsSchema = CommonDurationSchema

export const IndicesOpenQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const IndicesOpenQueryWaitForCompletionParamsSchema = t.Boolean({
  description: 'Should this request wait until the operation has completed before returning.',
  default: true,
})

export const IndicesPutAliasPathIndexParamsSchema = CommonIndicesSchema

export const IndicesPutAliasPathNameParamsSchema = CommonNameSchema

export const IndicesPutAliasQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesPutAliasQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesPutAliasQueryTimeoutParamsSchema = CommonDurationSchema

export const IndicesPutIndexTemplatePathNameParamsSchema = CommonNameSchema

export const IndicesPutIndexTemplateQueryCauseParamsSchema = t.String({
  description: 'User defined reason for creating/updating the index template.',
  default: 'false',
})

export const IndicesPutIndexTemplateQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesPutIndexTemplateQueryCreateParamsSchema = t.Boolean({ default: false })

export const IndicesPutIndexTemplateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesPutMappingPathIndexParamsSchema = CommonIndicesSchema

export const IndicesPutMappingQueryAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesPutMappingQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesPutMappingQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesPutMappingQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesPutMappingQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesPutMappingQueryTimeoutParamsSchema = CommonDurationSchema

export const IndicesPutMappingQueryWriteIndexOnlyParamsSchema = t.Boolean({ default: false })

export const IndicesPutSettingsPathIndexParamsSchema = CommonIndicesSchema

export const IndicesPutSettingsQueryAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesPutSettingsQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesPutSettingsQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesPutSettingsQueryFlatSettingsParamsSchema = t.Boolean({ default: false })

export const IndicesPutSettingsQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesPutSettingsQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesPutSettingsQueryPreserveExistingParamsSchema = t.Boolean({ default: false })

export const IndicesPutSettingsQueryTimeoutParamsSchema = CommonDurationSchema

export const IndicesPutTemplatePathNameParamsSchema = CommonNameSchema

export const IndicesPutTemplateQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesPutTemplateQueryCreateParamsSchema = t.Boolean({ default: false })

export const IndicesPutTemplateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesPutTemplateQueryOrderParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const IndicesRecoveryPathIndexParamsSchema = CommonIndicesSchema

export const IndicesRecoveryQueryActiveOnlyParamsSchema = t.Boolean({ default: false })

export const IndicesRecoveryQueryDetailedParamsSchema = t.Boolean({ default: false })

export const IndicesRefreshPathIndexParamsSchema = CommonIndicesSchema

export const IndicesRefreshQueryAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesRefreshQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesRefreshQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesResolveIndexPathNameParamsSchema = CommonNamesSchema

export const IndicesResolveIndexQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesRolloverPathAliasParamsSchema = CommonIndexAliasSchema

export const IndicesRolloverPathNewIndexParamsSchema = CommonIndexNameSchema

export const IndicesRolloverQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesRolloverQueryDryRunParamsSchema = t.Boolean({ default: false })

export const IndicesRolloverQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesRolloverQueryTimeoutParamsSchema = CommonDurationSchema

export const IndicesRolloverQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const IndicesSegmentsPathIndexParamsSchema = CommonIndicesSchema

export const IndicesSegmentsQueryAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesSegmentsQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesSegmentsQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesSegmentsQueryVerboseParamsSchema = t.Boolean({ default: false })

export const IndicesShardStoresPathIndexParamsSchema = CommonIndicesSchema

export const IndicesShardStoresQueryAllowNoIndicesParamsSchema = t.Boolean({ default: false })

export const IndicesShardStoresQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesShardStoresQueryIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const IndicesShardStoresQueryStatusParamsSchema = t.Union(
  [IndicesShardStoresShardStoreStatusSchema, t.Array(IndicesShardStoresShardStoreStatusSchema)],
  { default: ['yellow', 'red'] },
)

export const IndicesShrinkPathIndexParamsSchema = CommonIndexNameSchema

export const IndicesShrinkPathTargetParamsSchema = CommonIndexNameSchema

export const IndicesShrinkQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesShrinkQueryCopySettingsParamsSchema = t.Boolean({
  description: 'whether or not to copy settings from the source index.',
  default: false,
})

export const IndicesShrinkQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesShrinkQueryTaskExecutionTimeoutParamsSchema = CommonDurationSchema

export const IndicesShrinkQueryTimeoutParamsSchema = CommonDurationSchema

export const IndicesShrinkQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const IndicesShrinkQueryWaitForCompletionParamsSchema = t.Boolean({
  description: 'Should this request wait until the operation has completed before returning.',
  default: true,
})

export const IndicesSimulateIndexTemplatePathNameParamsSchema = CommonNameSchema

export const IndicesSimulateIndexTemplateQueryClusterManagerTimeoutParamsSchema =
  CommonDurationSchema

export const IndicesSimulateIndexTemplateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesSimulateTemplatePathNameParamsSchema = CommonNameSchema

export const IndicesSimulateTemplateQueryCauseParamsSchema = t.String({
  description: 'User defined reason for dry-run creating the new template for simulation purposes.',
  default: 'false',
})

export const IndicesSimulateTemplateQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesSimulateTemplateQueryCreateParamsSchema = t.Boolean({ default: false })

export const IndicesSimulateTemplateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesSplitPathIndexParamsSchema = CommonIndexNameSchema

export const IndicesSplitPathTargetParamsSchema = CommonIndexNameSchema

export const IndicesSplitQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesSplitQueryCopySettingsParamsSchema = t.Boolean({
  description: 'whether or not to copy settings from the source index.',
  default: false,
})

export const IndicesSplitQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesSplitQueryTaskExecutionTimeoutParamsSchema = CommonDurationSchema

export const IndicesSplitQueryTimeoutParamsSchema = CommonDurationSchema

export const IndicesSplitQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const IndicesSplitQueryWaitForCompletionParamsSchema = t.Boolean({
  description: 'Should this request wait until the operation has completed before returning.',
  default: true,
})

export const IndicesStatsPathIndexParamsSchema = CommonIndicesSchema

export const IndicesStatsPathMetricParamsSchema = t.Union([
  IndicesStatsMetricSchema,
  t.Array(IndicesStatsMetricSchema),
])

export const IndicesStatsQueryCompletionFieldsParamsSchema = CommonFieldsSchema

export const IndicesStatsQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesStatsQueryFielddataFieldsParamsSchema = CommonFieldsSchema

export const IndicesStatsQueryFieldsParamsSchema = CommonFieldsSchema

export const IndicesStatsQueryForbidClosedIndicesParamsSchema = t.Boolean({ default: true })

export const IndicesStatsQueryGroupsParamsSchema = CommonStringOrStringArraySchema

export const IndicesStatsQueryIncludeSegmentFileSizesParamsSchema = t.Boolean({ default: false })

export const IndicesStatsQueryIncludeUnloadedSegmentsParamsSchema = t.Boolean({ default: false })

export const IndicesStatsQueryLevelParamsSchema = CommonLevelSchema

export const IndicesUpdateAliasesQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IndicesUpdateAliasesQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IndicesUpdateAliasesQueryTimeoutParamsSchema = CommonDurationSchema

export const IndicesUpgradePathIndexParamsSchema = t.Array(t.String(), {
  description:
    'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
})

export const IndicesUpgradeQueryAllowNoIndicesParamsSchema = t.Boolean({
  description:
    'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
})

export const IndicesUpgradeQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesUpgradeQueryIgnoreUnavailableParamsSchema = t.Boolean({
  description:
    'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
})

export const IndicesUpgradeQueryOnlyAncientSegmentsParamsSchema = t.Boolean({
  description: 'If `true`, only ancient (an older Lucene major release) segments will be upgraded.',
})

export const IndicesUpgradeQueryWaitForCompletionParamsSchema = t.Boolean({
  description: 'Should this request wait until the operation has completed before returning.',
  default: false,
})

export const IndicesValidateQueryPathIndexParamsSchema = CommonIndicesSchema

export const IndicesValidateQueryQueryAllShardsParamsSchema = t.Boolean()

export const IndicesValidateQueryQueryAllowNoIndicesParamsSchema = t.Boolean()

export const IndicesValidateQueryQueryAnalyzeWildcardParamsSchema = t.Boolean({ default: false })

export const IndicesValidateQueryQueryAnalyzerParamsSchema = t.String()

export const IndicesValidateQueryQueryDefaultOperatorParamsSchema = CommonQueryDslOperatorSchema

export const IndicesValidateQueryQueryDfParamsSchema = t.String()

export const IndicesValidateQueryQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const IndicesValidateQueryQueryExplainParamsSchema = t.Boolean()

export const IndicesValidateQueryQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const IndicesValidateQueryQueryLenientParamsSchema = t.Boolean()

export const IndicesValidateQueryQueryQParamsSchema = t.String()

export const IndicesValidateQueryQueryRewriteParamsSchema = t.Boolean()

export const IngestDeletePipelinePathIdParamsSchema = CommonIdSchema

export const IngestDeletePipelineQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IngestDeletePipelineQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IngestDeletePipelineQueryTimeoutParamsSchema = CommonDurationSchema

export const IngestGetPipelinePathIdParamsSchema = CommonIdSchema

export const IngestGetPipelineQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IngestGetPipelineQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IngestProcessorGrokQuerySParamsSchema = t.Boolean({ default: false })

export const IngestPutPipelinePathIdParamsSchema = CommonIdSchema

export const IngestPutPipelineQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IngestPutPipelineQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const IngestPutPipelineQueryTimeoutParamsSchema = CommonDurationSchema

export const IngestSimulatePathIdParamsSchema = CommonIdSchema

export const IngestSimulateQueryVerboseParamsSchema = t.Boolean({ default: false })

export const IngestionGetStatePathIndexParamsSchema = t.String()

export const IngestionGetStateQueryNextTokenParamsSchema = t.String()

export const IngestionGetStateQuerySizeParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const IngestionGetStateQueryTimeoutParamsSchema = CommonDurationSchema

export const IngestionPausePathIndexParamsSchema = t.String()

export const IngestionPauseQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IngestionPauseQueryTimeoutParamsSchema = CommonDurationSchema

export const IngestionResumePathIndexParamsSchema = t.String()

export const IngestionResumeQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const IngestionResumeQueryTimeoutParamsSchema = CommonDurationSchema

export const InsightsTopQueriesQueryTypeParamsSchema = InsightsCommonMetricTypeSchema

export const IsmAddPolicyPathIndexParamsSchema = CommonIndexNameSchema

export const IsmAddPolicyQueryIndexParamsSchema = CommonIndexNameSchema

export const IsmChangePolicyPathIndexParamsSchema = CommonIndexNameSchema

export const IsmChangePolicyQueryIndexParamsSchema = CommonIndexNameSchema

export const IsmDeletePolicyPathPolicyIdParamsSchema = t.String()

export const IsmExistsPolicyPathPolicyIdParamsSchema = t.String()

export const IsmExplainPolicyPathIndexParamsSchema = CommonIndexNameSchema

export const IsmGetPolicyPathPolicyIdParamsSchema = t.String()

export const IsmPutPoliciesQueryIfPrimaryTermParamsSchema = t.Number()

export const IsmPutPoliciesQueryIfSeqNoParamsSchema = CommonSequenceNumberSchema

export const IsmPutPoliciesQueryPolicyIDParamsSchema = t.String()

export const IsmPutPolicyPathPolicyIdParamsSchema = t.String()

export const IsmPutPolicyQueryIfPrimaryTermParamsSchema = t.Number()

export const IsmPutPolicyQueryIfSeqNoParamsSchema = CommonSequenceNumberSchema

export const IsmRefreshSearchAnalyzersPathIndexParamsSchema = CommonIndexNameSchema

export const IsmRemovePolicyPathIndexParamsSchema = CommonIndexNameSchema

export const IsmRemovePolicyQueryIndexParamsSchema = CommonIndexNameSchema

export const IsmRetryIndexPathIndexParamsSchema = CommonIndexNameSchema

export const IsmRetryIndexQueryIndexParamsSchema = CommonIndexNameSchema

export const KnnDeleteModelPathModelIdParamsSchema = t.String({
  description: 'The id of the model.',
})

export const KnnGetModelPathModelIdParamsSchema = t.String({ description: 'The id of the model.' })

export const KnnSearchModelsQuerySourceParamsSchema = t.Array(t.String(), {
  description:
    'Set to `true` or `false` to return the `_source` field or not, or a list of fields to return.',
})

export const KnnSearchModelsQuerySourceExcludesParamsSchema = t.Array(t.String(), {
  description: 'List of fields to exclude from the returned `_source` field.',
})

export const KnnSearchModelsQuerySourceIncludesParamsSchema = t.Array(t.String(), {
  description: 'List of fields to extract and return from the `_source` field.',
})

export const KnnSearchModelsQueryAllowNoIndicesParamsSchema = t.Boolean({
  description:
    'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
})

export const KnnSearchModelsQueryAllowPartialSearchResultsParamsSchema = t.Boolean({
  description:
    'Indicate if an error should be returned if there is a partial search failure or timeout.',
  default: true,
})

export const KnnSearchModelsQueryAnalyzeWildcardParamsSchema = t.Boolean({
  description: 'Specify whether wildcard and prefix queries should be analyzed.',
  default: false,
})

export const KnnSearchModelsQueryAnalyzerParamsSchema = t.String({
  description: 'The analyzer to use for the query string.',
})

export const KnnSearchModelsQueryBatchedReduceSizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  description:
    'The number of shard results that should be reduced at once on the coordinating node. This value should be used as a protection mechanism to reduce the memory overhead per search request if the potential number of shards in the request can be large.',
  default: 512,
})

export const KnnSearchModelsQueryCcsMinimizeRoundtripsParamsSchema = t.Boolean({
  description:
    'Indicates whether network round-trips should be minimized as part of cross-cluster search requests execution.',
  default: true,
})

export const KnnSearchModelsQueryDefaultOperatorParamsSchema = CommonQueryDslOperatorSchema

export const KnnSearchModelsQueryDfParamsSchema = t.String({
  description: 'The field to use as default where no field prefix is given in the query string.',
})

export const KnnSearchModelsQueryDocvalueFieldsParamsSchema = t.Array(t.String(), {
  description:
    'A comma-separated list of fields to return as the docvalue representation of a field for each hit.',
})

export const KnnSearchModelsQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const KnnSearchModelsQueryExplainParamsSchema = t.Boolean({
  description:
    'Specify whether to return detailed information about score computation as part of a hit.',
})

export const KnnSearchModelsQueryFromParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  description: 'Starting offset.',
  default: 0,
})

export const KnnSearchModelsQueryIgnoreThrottledParamsSchema = t.Boolean({
  description:
    'Whether specified concrete, expanded or aliased indexes should be ignored when throttled.',
})

export const KnnSearchModelsQueryIgnoreUnavailableParamsSchema = t.Boolean({
  description:
    'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
})

export const KnnSearchModelsQueryLenientParamsSchema = t.Boolean({
  description:
    'Specify whether format-based query failures (such as providing text to a numeric field) should be ignored.',
})

export const KnnSearchModelsQueryMaxConcurrentShardRequestsParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  description:
    'The number of concurrent shard requests per node this search executes concurrently. This value should be used to limit the impact of the search on the cluster in order to limit the number of concurrent shard requests.',
  default: 5,
})

export const KnnSearchModelsQueryPreFilterShardSizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  description:
    'Threshold that enforces a pre-filter round-trip to prefilter search shards based on query rewriting if the number of shards the search request expands to exceeds the threshold. This filter round-trip can limit the number of shards significantly if for instance a shard can not match any documents based on its rewrite method, that is if date filters are mandatory to match but the shard bounds and the query are disjoint.',
})

export const KnnSearchModelsQueryPreferenceParamsSchema = t.String({
  description: 'Specify the node or shard the operation should be performed on.',
  default: 'random',
})

export const KnnSearchModelsQueryQParamsSchema = t.String({
  description: 'Query in the Lucene query string syntax.',
})

export const KnnSearchModelsQueryRequestCacheParamsSchema = t.Boolean({
  description:
    'Specify if request cache should be used for this request or not, defaults to index level setting.',
})

export const KnnSearchModelsQueryRestTotalHitsAsIntParamsSchema = t.Boolean({
  description:
    'Indicates whether `hits.total` should be rendered as an integer or an object in the rest search response.',
  default: false,
})

export const KnnSearchModelsQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const KnnSearchModelsQueryScrollParamsSchema = CommonDurationSchema

export const KnnSearchModelsQuerySearchTypeParamsSchema = CommonSearchTypeSchema

export const KnnSearchModelsQuerySeqNoPrimaryTermParamsSchema = t.Boolean({
  description:
    'Specify whether to return sequence number and primary term of the last modification of each hit.',
})

export const KnnSearchModelsQuerySizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  description: 'Number of hits to return.',
  default: 10,
})

export const KnnSearchModelsQuerySortParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of <field>:<direction> pairs.',
})

export const KnnSearchModelsQueryStatsParamsSchema = t.Array(t.String(), {
  description: "Specific 'tag' of the request for logging and statistical purposes.",
})

export const KnnSearchModelsQueryStoredFieldsParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of stored fields to return.',
})

export const KnnSearchModelsQuerySuggestFieldParamsSchema = t.String({
  description: 'Specify which field to use for suggestions.',
})

export const KnnSearchModelsQuerySuggestModeParamsSchema = CommonSuggestModeSchema

export const KnnSearchModelsQuerySuggestSizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  description: 'How many suggestions to return in response.',
})

export const KnnSearchModelsQuerySuggestTextParamsSchema = t.String({
  description: 'The source text for which the suggestions should be returned.',
})

export const KnnSearchModelsQueryTerminateAfterParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  description:
    'The maximum number of documents to collect for each shard, upon reaching which the query execution will terminate early.',
})

export const KnnSearchModelsQueryTimeoutParamsSchema = CommonDurationSchema

export const KnnSearchModelsQueryTrackScoresParamsSchema = t.Boolean({
  description: 'Whether to calculate and return scores even if they are not used for sorting.',
})

export const KnnSearchModelsQueryTrackTotalHitsParamsSchema = t.Boolean({
  description: 'Indicate if the number of documents that match the query should be tracked.',
})

export const KnnSearchModelsQueryTypedKeysParamsSchema = t.Boolean({
  description:
    'Specify whether aggregation and suggester names should be prefixed by their respective types in the response.',
})

export const KnnSearchModelsQueryVersionParamsSchema = t.Boolean({
  description: 'Whether to return document version as part of a hit.',
})

export const KnnStatsPathNodeIdParamsSchema = t.Array(t.String(), {
  description:
    "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
})

export const KnnStatsPathStatParamsSchema = t.Union([
  KnnCommonKnnStatNameSchema,
  t.Array(KnnCommonKnnStatNameSchema, {
    description:
      'A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.',
  }),
])

export const KnnStatsQueryTimeoutParamsSchema = CommonDurationSchema

export const KnnTrainModelPathModelIdParamsSchema = t.String({
  description: 'The id of the model.',
})

export const KnnTrainModelQueryPreferenceParamsSchema = t.String({
  description: 'Preferred node to execute training.',
})

export const KnnWarmupPathIndexParamsSchema = t.Array(t.String(), {
  description:
    'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
})

export const ListIndicesPathIndexParamsSchema = CommonIndicesSchema

export const ListIndicesQueryBytesParamsSchema = CommonByteUnitSchema

export const ListIndicesQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const ListIndicesQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const ListIndicesQueryFormatParamsSchema = t.String({
  description: 'A short version of the Accept header, such as `JSON`, `YAML`.',
})

export const ListIndicesQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const ListIndicesQueryHealthParamsSchema = CommonHealthStatusSchema

export const ListIndicesQueryHelpParamsSchema = t.Boolean({
  description: 'Return help information.',
  default: false,
})

export const ListIndicesQueryIncludeUnloadedSegmentsParamsSchema = t.Boolean({ default: false })

export const ListIndicesQueryLocalParamsSchema = t.Boolean({
  description: 'Return local information, do not retrieve the state from cluster-manager node.',
  default: false,
})

export const ListIndicesQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const ListIndicesQueryNextTokenParamsSchema = t.Union([
  t.String({ description: 'Token to retrieve next page of indexes.' }),
  t.Null(),
])

export const ListIndicesQueryPriParamsSchema = t.Boolean({ default: false })

export const ListIndicesQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const ListIndicesQuerySizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const ListIndicesQuerySortParamsSchema = CommonSortOrderSchema

export const ListIndicesQueryTimeParamsSchema = CommonTimeUnitSchema

export const ListIndicesQueryVParamsSchema = t.Boolean({
  description: 'Verbose mode. Display column headers.',
  default: false,
})

export const ListShardsPathIndexParamsSchema = CommonIndicesSchema

export const ListShardsQueryBytesParamsSchema = CommonByteUnitSchema

export const ListShardsQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const ListShardsQueryFormatParamsSchema = t.String({
  description: 'A short version of the Accept header, such as `JSON`, `YAML`.',
})

export const ListShardsQueryHParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names to display.',
})

export const ListShardsQueryHelpParamsSchema = t.Boolean({
  description: 'Return help information.',
  default: false,
})

export const ListShardsQueryLocalParamsSchema = t.Boolean({
  description: 'Return local information, do not retrieve the state from cluster-manager node.',
  default: false,
})

export const ListShardsQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const ListShardsQueryNextTokenParamsSchema = t.Union([
  t.String({ description: 'Token to retrieve next page of shards.' }),
  t.Null(),
])

export const ListShardsQuerySParamsSchema = t.Array(t.String(), {
  description: 'A comma-separated list of column names or column aliases to sort by.',
})

export const ListShardsQuerySizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const ListShardsQuerySortParamsSchema = CommonSortOrderSchema

export const ListShardsQueryTimeParamsSchema = CommonTimeUnitSchema

export const ListShardsQueryVParamsSchema = t.Boolean({
  description: 'Verbose mode. Display column headers.',
  default: false,
})

export const LtrAddFeaturesToSetByQueryPathNameParamsSchema = t.String()

export const LtrAddFeaturesToSetByQueryPathQueryParamsSchema = t.String()

export const LtrAddFeaturesToSetByQueryPathStoreParamsSchema = t.String()

export const LtrAddFeaturesToSetByQueryQueryMergeParamsSchema = t.Boolean({ default: false })

export const LtrAddFeaturesToSetByQueryQueryRoutingParamsSchema = t.String()

export const LtrAddFeaturesToSetByQueryQueryVersionParamsSchema = t.Integer({
  maximum: 9007199254740991,
})

export const LtrAddFeaturesToSetPathNameParamsSchema = t.String()

export const LtrAddFeaturesToSetPathStoreParamsSchema = t.String()

export const LtrAddFeaturesToSetQueryMergeParamsSchema = t.Boolean({ default: false })

export const LtrAddFeaturesToSetQueryRoutingParamsSchema = t.String()

export const LtrAddFeaturesToSetQueryVersionParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const LtrClearCachePathStoreParamsSchema = t.String()

export const LtrCreateFeaturePathIdParamsSchema = t.String()

export const LtrCreateFeaturePathStoreParamsSchema = t.String()

export const LtrCreateFeatureQueryRoutingParamsSchema = t.String()

export const LtrCreateFeaturesetPathIdParamsSchema = t.String()

export const LtrCreateFeaturesetPathStoreParamsSchema = t.String()

export const LtrCreateFeaturesetQueryRoutingParamsSchema = t.String()

export const LtrCreateModelFromSetPathNameParamsSchema = t.String()

export const LtrCreateModelFromSetPathStoreParamsSchema = t.String()

export const LtrCreateModelFromSetQueryRoutingParamsSchema = t.String()

export const LtrCreateModelPathIdParamsSchema = t.String()

export const LtrCreateModelPathStoreParamsSchema = t.String()

export const LtrCreateModelQueryRoutingParamsSchema = t.String()

export const LtrCreateStorePathStoreParamsSchema = t.String()

export const LtrDeleteFeaturePathIdParamsSchema = t.String()

export const LtrDeleteFeaturePathStoreParamsSchema = t.String()

export const LtrDeleteFeaturesetPathIdParamsSchema = t.String()

export const LtrDeleteFeaturesetPathStoreParamsSchema = t.String()

export const LtrDeleteModelPathIdParamsSchema = t.String()

export const LtrDeleteModelPathStoreParamsSchema = t.String()

export const LtrDeleteStorePathStoreParamsSchema = t.String()

export const LtrGetFeaturePathIdParamsSchema = t.String()

export const LtrGetFeaturePathStoreParamsSchema = t.String()

export const LtrGetFeaturesetPathIdParamsSchema = t.String()

export const LtrGetFeaturesetPathStoreParamsSchema = t.String()

export const LtrGetModelPathIdParamsSchema = t.String()

export const LtrGetModelPathStoreParamsSchema = t.String()

export const LtrGetStorePathStoreParamsSchema = t.String()

export const LtrSearchFeaturesPathStoreParamsSchema = t.String()

export const LtrSearchFeaturesQueryFromParamsSchema = t.Integer({
  maximum: 9007199254740991,
  default: 0,
})

export const LtrSearchFeaturesQueryPrefixParamsSchema = t.String()

export const LtrSearchFeaturesQuerySizeParamsSchema = t.Integer({
  maximum: 9007199254740991,
  default: 20,
})

export const LtrSearchFeaturesetsPathStoreParamsSchema = t.String()

export const LtrSearchFeaturesetsQueryFromParamsSchema = t.Integer({
  maximum: 9007199254740991,
  default: 0,
})

export const LtrSearchFeaturesetsQueryPrefixParamsSchema = t.String()

export const LtrSearchFeaturesetsQuerySizeParamsSchema = t.Integer({
  maximum: 9007199254740991,
  default: 20,
})

export const LtrSearchModelsPathStoreParamsSchema = t.String()

export const LtrSearchModelsQueryFromParamsSchema = t.Integer({
  maximum: 9007199254740991,
  default: 0,
})

export const LtrSearchModelsQueryPrefixParamsSchema = t.String()

export const LtrSearchModelsQuerySizeParamsSchema = t.Integer({
  maximum: 9007199254740991,
  default: 20,
})

export const LtrStatsPathNodeIdParamsSchema = t.Array(t.String(), {
  description:
    "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
})

export const LtrStatsPathStatParamsSchema = t.Union([
  LtrCommonLtrStatNameSchema,
  t.Array(LtrCommonLtrStatNameSchema, {
    description:
      'A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.',
  }),
])

export const LtrStatsQueryTimeoutParamsSchema = CommonDurationSchema

export const LtrUpdateFeaturePathIdParamsSchema = t.String()

export const LtrUpdateFeaturePathStoreParamsSchema = t.String()

export const LtrUpdateFeatureQueryRoutingParamsSchema = t.String()

export const LtrUpdateFeaturesetPathIdParamsSchema = t.String()

export const LtrUpdateFeaturesetPathStoreParamsSchema = t.String()

export const LtrUpdateFeaturesetQueryRoutingParamsSchema = t.String()

export const MgetPathIndexParamsSchema = CommonIndexNameSchema

export const MgetQuerySourceParamsSchema = CoreSearchSourceConfigParamSchema

export const MgetQuerySourceExcludesParamsSchema = CommonFieldsSchema

export const MgetQuerySourceIncludesParamsSchema = CommonFieldsSchema

export const MgetQueryPreferenceParamsSchema = t.String({ default: 'random' })

export const MgetQueryRealtimeParamsSchema = t.Boolean()

export const MgetQueryRefreshParamsSchema = CommonRefreshSchema

export const MgetQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const MgetQueryStoredFieldsParamsSchema = CommonFieldsSchema

export const MlAddAgenticMemoryPathMemoryContainerIdParamsSchema = t.String()

export const MlChunkModelPathChunkNumberParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const MlChunkModelPathModelIdParamsSchema = t.String()

export const MlCreateControllerPathModelIdParamsSchema = t.String()

export const MlCreateMemoryContainerSessionPathMemoryContainerIdParamsSchema = t.String()

export const MlCreateMessagePathMemoryIdParamsSchema = t.String()

export const MlDeleteAgentPathAgentIdParamsSchema = t.String()

export const MlDeleteAgenticMemoryQueryPathMemoryContainerIdParamsSchema = t.String()

export const MlDeleteAgenticMemoryQueryPathTypeParamsSchema = MlCommonMemoryTypeSchema

export const MlDeleteAgenticMemoryPathIdParamsSchema = t.String()

export const MlDeleteAgenticMemoryPathMemoryContainerIdParamsSchema = t.String()

export const MlDeleteAgenticMemoryPathTypeParamsSchema = MlCommonMemoryTypeSchema

export const MlDeleteConnectorPathConnectorIdParamsSchema = t.String()

export const MlDeleteControllerPathModelIdParamsSchema = t.String()

export const MlDeleteMemoryContainerPathMemoryContainerIdParamsSchema = t.String()

export const MlDeleteMemoryContainerQueryDeleteAllMemoriesParamsSchema = t.Boolean({
  default: false,
})

export const MlDeleteMemoryContainerQueryDeleteMemoriesParamsSchema =
  t.Array(MlCommonMemoryTypeSchema)

export const MlDeleteMemoryPathMemoryIdParamsSchema = t.String()

export const MlDeleteModelGroupPathModelGroupIdParamsSchema = t.String()

export const MlDeleteModelPathModelIdParamsSchema = t.String()

export const MlDeleteTaskPathTaskIdParamsSchema = t.String()

export const MlDeployModelPathModelIdParamsSchema = t.String()

export const MlExecuteAgentStreamPathAgentIdParamsSchema = t.String()

export const MlExecuteAgentPathAgentIdParamsSchema = t.String()

export const MlExecuteAlgorithmPathAlgorithmNameParamsSchema = MlCommonFunctionNameSchema

export const MlExecuteToolPathToolNameParamsSchema = MlCommonToolNameSchema

export const MlGetAgentPathAgentIdParamsSchema = t.String()

export const MlGetAgenticMemoryPathIdParamsSchema = t.String()

export const MlGetAgenticMemoryPathMemoryContainerIdParamsSchema = t.String()

export const MlGetAgenticMemoryPathTypeParamsSchema = MlCommonMemoryTypeSchema

export const MlGetAllMemoriesQueryMaxResultsParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  description:
    'The maximum number of results to return. If there are fewer memories than the number set in `max_results`, the response returns only the number of memories that exist. Default is `10`.',
})

export const MlGetAllMemoriesQueryNextTokenParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  description:
    'The index of the first memory in the sorted list of memories to return. Memories are ordered by `create_time`. For example, if memories `A`, `B`, and `C` exist, `next_token=1` returns memories `B` and `C`. Default is `0` (return all memories).',
})

export const MlGetAllMessagesPathMemoryIdParamsSchema = t.String()

export const MlGetAllMessagesQueryMaxResultsParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const MlGetAllMessagesQueryNextTokenParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const MlGetConnectorPathConnectorIdParamsSchema = t.String()

export const MlGetControllerPathModelIdParamsSchema = t.String()

export const MlGetMemoryContainerPathMemoryContainerIdParamsSchema = t.String()

export const MlGetMemoryPathMemoryIdParamsSchema = t.String()

export const MlGetMessageTracesPathMessageIdParamsSchema = t.String()

export const MlGetMessageTracesQueryMaxResultsParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const MlGetMessageTracesQueryNextTokenParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const MlGetMessagePathMessageIdParamsSchema = t.String()

export const MlGetModelGroupPathModelGroupIdParamsSchema = t.String()

export const MlGetModelPathModelIdParamsSchema = t.String()

export const MlGetProfileModelsPathModelIdParamsSchema = t.String()

export const MlGetProfileTasksPathTaskIdParamsSchema = t.String()

export const MlGetStatsPathNodeIdParamsSchema = t.String()

export const MlGetStatsPathStatParamsSchema = t.Union([
  MlCommonMlStatNameSchema,
  t.Array(MlCommonMlStatNameSchema),
])

export const MlGetTaskPathTaskIdParamsSchema = t.String()

export const MlGetToolPathToolNameParamsSchema = MlCommonToolNameSchema

export const MlLoadModelPathModelIdParamsSchema = t.String()

export const MlPredictModelStreamPathModelIdParamsSchema = t.String()

export const MlPredictModelPathModelIdParamsSchema = t.String()

export const MlPredictPathAlgorithmNameParamsSchema = t.String()

export const MlPredictPathModelIdParamsSchema = t.String()

export const MlSearchAgenticMemoryPathMemoryContainerIdParamsSchema = t.String()

export const MlSearchAgenticMemoryPathTypeParamsSchema = t.String()

export const MlSearchMessagePathMemoryIdParamsSchema = t.String()

export const MlTrainPredictPathAlgorithmNameParamsSchema = t.String()

export const MlTrainPathAlgorithmNameParamsSchema = t.String()

export const MlUndeployModelPathModelIdParamsSchema = t.String()

export const MlUnloadModelPathModelIdParamsSchema = t.String()

export const MlUpdateAgenticMemoryPathIdParamsSchema = t.String()

export const MlUpdateAgenticMemoryPathMemoryContainerIdParamsSchema = t.String()

export const MlUpdateAgenticMemoryPathTypeParamsSchema = MlCommonMemoryTypeSchema

export const MlUpdateConnectorPathConnectorIdParamsSchema = t.String()

export const MlUpdateControllerPathModelIdParamsSchema = t.String()

export const MlUpdateMemoryContainerPathMemoryContainerIdParamsSchema = t.String()

export const MlUpdateMemoryPathMemoryIdParamsSchema = t.String()

export const MlUpdateMessagePathMessageIdParamsSchema = t.String()

export const MlUpdateModelGroupPathModelGroupIdParamsSchema = t.String()

export const MlUpdateModelPathModelIdParamsSchema = t.String()

export const MlUploadChunkPathChunkNumberParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const MlUploadChunkPathModelIdParamsSchema = t.String()

export const MsearchTemplatePathIndexParamsSchema = CommonIndicesSchema

export const MsearchTemplateQueryCcsMinimizeRoundtripsParamsSchema = t.Boolean({ default: true })

export const MsearchTemplateQueryMaxConcurrentSearchesParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const MsearchTemplateQueryRestTotalHitsAsIntParamsSchema = t.Boolean({ default: false })

export const MsearchTemplateQuerySearchTypeParamsSchema = CommonSearchTypeSchema

export const MsearchTemplateQueryTypedKeysParamsSchema = t.Boolean()

export const MsearchPathIndexParamsSchema = CommonIndicesSchema

export const MsearchQueryAllowPartialResultsParamsSchema = t.Boolean({ default: true })

export const MsearchQueryCcsMinimizeRoundtripsParamsSchema = t.Boolean({ default: true })

export const MsearchQueryMaxConcurrentSearchesParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const MsearchQueryMaxConcurrentShardRequestsParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 5,
})

export const MsearchQueryPreFilterShardSizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const MsearchQueryRestTotalHitsAsIntParamsSchema = t.Boolean({ default: false })

export const MsearchQuerySearchTypeParamsSchema = CommonSearchTypeSchema

export const MsearchQueryTypedKeysParamsSchema = t.Boolean()

export const MtermvectorsPathIndexParamsSchema = CommonIndexNameSchema

export const MtermvectorsQueryFieldStatisticsParamsSchema = t.Boolean({ default: true })

export const MtermvectorsQueryFieldsParamsSchema = CommonFieldsSchema

export const MtermvectorsQueryIdsParamsSchema = t.Array(CommonIdSchema)

export const MtermvectorsQueryOffsetsParamsSchema = t.Boolean({ default: true })

export const MtermvectorsQueryPayloadsParamsSchema = t.Boolean({ default: true })

export const MtermvectorsQueryPositionsParamsSchema = t.Boolean({ default: true })

export const MtermvectorsQueryPreferenceParamsSchema = t.String()

export const MtermvectorsQueryRealtimeParamsSchema = t.Boolean({ default: true })

export const MtermvectorsQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const MtermvectorsQueryTermStatisticsParamsSchema = t.Boolean({ default: false })

export const MtermvectorsQueryVersionParamsSchema = CommonVersionNumberSchema

export const MtermvectorsQueryVersionTypeParamsSchema = CommonVersionTypeSchema

export const NeuralStatsPathNodeIdParamsSchema = t.String()

export const NeuralStatsPathStatParamsSchema = t.Union([
  NeuralCommonNeuralStatNameSchema,
  t.Array(NeuralCommonNeuralStatNameSchema),
])

export const NeuralStatsQueryFlatStatPathsParamsSchema = t.Boolean({ default: false })

export const NeuralStatsQueryIncludeAllNodesParamsSchema = t.Boolean({ default: true })

export const NeuralStatsQueryIncludeIndividualNodesParamsSchema = t.Boolean({ default: true })

export const NeuralStatsQueryIncludeInfoParamsSchema = t.Boolean({ default: true })

export const NeuralStatsQueryIncludeMetadataParamsSchema = t.Boolean({ default: false })

export const NodesHotThreadsPathNodeIdParamsSchema = t.Array(t.String(), {
  description:
    "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
})

export const NodesHotThreadsQueryIgnoreIdleThreadsParamsSchema = t.Boolean({ default: true })

export const NodesHotThreadsQueryIntervalParamsSchema = CommonDurationSchema

export const NodesHotThreadsQuerySnapshotsParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 10,
})

export const NodesHotThreadsQueryThreadsParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 3,
})

export const NodesHotThreadsQueryTimeoutParamsSchema = CommonDurationSchema

export const NodesHotThreadsQueryTypeParamsSchema = NodesCommonSampleTypeSchema

export const NodesInfoPathMetricParamsSchema = t.Array(NodesInfoMetricSchema)

export const NodesInfoPathNodeIdParamsSchema = CommonNodeIdsSchema

export const NodesInfoPathNodeIdOrMetricParamsSchema = t.Union([
  CommonNodeIdsSchema,
  t.Array(NodesInfoMetricSchema, { title: 'metric' }),
])

export const NodesInfoQueryFlatSettingsParamsSchema = t.Boolean({ default: false })

export const NodesInfoQueryTimeoutParamsSchema = CommonDurationSchema

export const NodesReloadSecureSettingsPathNodeIdParamsSchema = CommonNodeIdsSchema

export const NodesReloadSecureSettingsQueryTimeoutParamsSchema = CommonDurationSchema

export const NodesStatsPathIndexMetricParamsSchema = t.Array(NodesStatsIndexMetricSchema)

export const NodesStatsPathMetricParamsSchema = t.Array(NodesStatsMetricSchema)

export const NodesStatsPathNodeIdParamsSchema = CommonNodeIdsSchema

export const NodesStatsQueryCompletionFieldsParamsSchema = CommonFieldsSchema

export const NodesStatsQueryFielddataFieldsParamsSchema = CommonFieldsSchema

export const NodesStatsQueryFieldsParamsSchema = CommonFieldsSchema

export const NodesStatsQueryGroupsParamsSchema = t.Array(t.String())

export const NodesStatsQueryIncludeSegmentFileSizesParamsSchema = t.Boolean({ default: false })

export const NodesStatsQueryLevelParamsSchema = CommonLevelSchema

export const NodesStatsQueryTimeoutParamsSchema = CommonDurationSchema

export const NodesStatsQueryTypesParamsSchema = t.Array(t.String())

export const NodesUsagePathMetricParamsSchema = t.Array(NodesUsageMetricSchema)

export const NodesUsagePathNodeIdParamsSchema = CommonNodeIdsSchema

export const NodesUsageQueryTimeoutParamsSchema = CommonDurationSchema

export const NotificationsDeleteConfigPathConfigIdParamsSchema = t.String()

export const NotificationsDeleteConfigsQueryConfigIdParamsSchema = t.String()

export const NotificationsDeleteConfigsQueryConfigIdListParamsSchema = t.String()

export const NotificationsGetConfigPathConfigIdParamsSchema = t.String()

export const NotificationsGetConfigsQueryChimeUrlParamsSchema = t.String()

export const NotificationsGetConfigsQueryChimeUrlKeywordParamsSchema = t.String()

export const NotificationsGetConfigsQueryConfigIdParamsSchema = t.String()

export const NotificationsGetConfigsQueryConfigIdListParamsSchema = t.Array(t.String())

export const NotificationsGetConfigsQueryConfigTypeParamsSchema =
  NotificationsCommonNotificationConfigTypeSchema

export const NotificationsGetConfigsQueryCreatedTimeMsParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const NotificationsGetConfigsQueryDescriptionParamsSchema = t.String()

export const NotificationsGetConfigsQueryDescriptionKeywordParamsSchema = t.String()

export const NotificationsGetConfigsQueryEmailGroupRecipientListRecipientParamsSchema = t.String()

export const NotificationsGetConfigsQueryEmailGroupRecipientListRecipientKeywordParamsSchema =
  t.String()

export const NotificationsGetConfigsQueryEmailEmailAccountIdParamsSchema = t.String()

export const NotificationsGetConfigsQueryEmailEmailGroupIdListParamsSchema = t.String()

export const NotificationsGetConfigsQueryEmailRecipientListRecipientParamsSchema = t.String()

export const NotificationsGetConfigsQueryEmailRecipientListRecipientKeywordParamsSchema = t.String()

export const NotificationsGetConfigsQueryIsEnabledParamsSchema = t.Boolean()

export const NotificationsGetConfigsQueryLastUpdatedTimeMsParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const NotificationsGetConfigsQueryMicrosoftTeamsUrlParamsSchema = t.String()

export const NotificationsGetConfigsQueryMicrosoftTeamsUrlKeywordParamsSchema = t.String()

export const NotificationsGetConfigsQueryNameParamsSchema = t.String()

export const NotificationsGetConfigsQueryNameKeywordParamsSchema = t.String()

export const NotificationsGetConfigsQueryQueryParamsSchema = t.String()

export const NotificationsGetConfigsQuerySesAccountFromAddressParamsSchema = t.String()

export const NotificationsGetConfigsQuerySesAccountFromAddressKeywordParamsSchema = t.String()

export const NotificationsGetConfigsQuerySesAccountRegionParamsSchema = t.String()

export const NotificationsGetConfigsQuerySesAccountRoleArnParamsSchema = t.String()

export const NotificationsGetConfigsQuerySesAccountRoleArnKeywordParamsSchema = t.String()

export const NotificationsGetConfigsQuerySlackUrlParamsSchema = t.String()

export const NotificationsGetConfigsQuerySlackUrlKeywordParamsSchema = t.String()

export const NotificationsGetConfigsQuerySmtpAccountFromAddressParamsSchema = t.String()

export const NotificationsGetConfigsQuerySmtpAccountFromAddressKeywordParamsSchema = t.String()

export const NotificationsGetConfigsQuerySmtpAccountHostParamsSchema = t.String()

export const NotificationsGetConfigsQuerySmtpAccountHostKeywordParamsSchema = t.String()

export const NotificationsGetConfigsQuerySmtpAccountMethodParamsSchema = t.String()

export const NotificationsGetConfigsQuerySnsRoleArnParamsSchema = t.String()

export const NotificationsGetConfigsQuerySnsRoleArnKeywordParamsSchema = t.String()

export const NotificationsGetConfigsQuerySnsTopicArnParamsSchema = t.String()

export const NotificationsGetConfigsQuerySnsTopicArnKeywordParamsSchema = t.String()

export const NotificationsGetConfigsQueryTextQueryParamsSchema = t.String()

export const NotificationsGetConfigsQueryWebhookUrlParamsSchema = t.String()

export const NotificationsGetConfigsQueryWebhookUrlKeywordParamsSchema = t.String()

export const NotificationsSendTestPathConfigIdParamsSchema = t.String()

export const NotificationsUpdateConfigPathConfigIdParamsSchema = t.String()

export const ObservabilityDeleteObjectPathObjectIdParamsSchema = t.String()

export const ObservabilityDeleteObjectsQueryObjectIdParamsSchema = t.String()

export const ObservabilityDeleteObjectsQueryObjectIdListParamsSchema = t.String()

export const ObservabilityGetObjectPathObjectIdParamsSchema = t.String()

export const ObservabilityUpdateObjectPathObjectIdParamsSchema = t.String()

export const PplExplainQueryFormatParamsSchema = t.String()

export const PplExplainQuerySanitizeParamsSchema = t.Boolean({ default: true })

export const PplGetStatsQueryFormatParamsSchema = t.String()

export const PplGetStatsQuerySanitizeParamsSchema = t.Boolean({ default: true })

export const PplPostStatsQueryFormatParamsSchema = t.String()

export const PplPostStatsQuerySanitizeParamsSchema = t.Boolean({ default: true })

export const PplQueryQueryFormatParamsSchema = t.String()

export const PplQueryQuerySanitizeParamsSchema = t.Boolean({ default: true })

export const PutScriptPathContextParamsSchema = CommonNameSchema

export const PutScriptPathIdParamsSchema = CommonIdSchema

export const PutScriptQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const PutScriptQueryContextParamsSchema = t.String()

export const PutScriptQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const PutScriptQueryTimeoutParamsSchema = CommonDurationSchema

export const QueryDatasourceDeletePathDatasourceNameParamsSchema = t.String()

export const QueryDatasourceRetrievePathDatasourceNameParamsSchema = t.String()

export const RankEvalPathIndexParamsSchema = CommonIndicesSchema

export const RankEvalQueryAllowNoIndicesParamsSchema = t.Boolean()

export const RankEvalQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const RankEvalQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const RankEvalQuerySearchTypeParamsSchema = CommonSearchTypeSchema

export const ReindexRethrottlePathTaskIdParamsSchema = CommonIdSchema

export const ReindexRethrottleQueryRequestsPerSecondParamsSchema = t.Number({ format: 'float' })

export const ReindexQueryMaxDocsParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  description: 'Maximum number of documents to process. By default, all documents.',
})

export const ReindexQueryRefreshParamsSchema = CommonRefreshSchema

export const ReindexQueryRequestsPerSecondParamsSchema = t.Number({ format: 'float', default: 0 })

export const ReindexQueryRequireAliasParamsSchema = t.Boolean()

export const ReindexQueryScrollParamsSchema = CommonDurationSchema

export const ReindexQuerySlicesParamsSchema = CommonSlicesSchema

export const ReindexQueryTimeoutParamsSchema = CommonDurationSchema

export const ReindexQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const ReindexQueryWaitForCompletionParamsSchema = t.Boolean({ default: true })

export const RemoteStoreRestoreQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const RemoteStoreRestoreQueryWaitForCompletionParamsSchema = t.Boolean({
  description: 'Should this request wait until the operation has completed before returning.',
  default: false,
})

export const RenderSearchTemplatePathIdParamsSchema = CommonIdSchema

export const ReplicationPausePathIndexParamsSchema = CommonIndexNameSchema

export const ReplicationResumePathIndexParamsSchema = CommonIndexNameSchema

export const ReplicationStartPathIndexParamsSchema = CommonIndexNameSchema

export const ReplicationStatusPathIndexParamsSchema = CommonIndexNameSchema

export const ReplicationStopPathIndexParamsSchema = CommonIndexNameSchema

export const ReplicationUpdateSettingsPathIndexParamsSchema = CommonIndexNameSchema

export const RollupsDeletePathIdParamsSchema = CommonIdSchema

export const RollupsExplainPathIdParamsSchema = CommonIdSchema

export const RollupsGetPathIdParamsSchema = CommonIdSchema

export const RollupsPutPathIdParamsSchema = CommonIdSchema

export const RollupsPutQueryIfPrimaryTermParamsSchema = t.Number()

export const RollupsPutQueryIfSeqNoParamsSchema = CommonSequenceNumberSchema

export const RollupsStartPathIdParamsSchema = CommonIdSchema

export const RollupsStopPathIdParamsSchema = CommonIdSchema

export const ScrollPathScrollIdParamsSchema = CommonScrollIdSchema

export const ScrollQueryRestTotalHitsAsIntParamsSchema = t.Boolean({ default: false })

export const ScrollQueryScrollParamsSchema = CommonDurationSchema

export const ScrollQueryScrollIdParamsSchema = CommonScrollIdSchema

export const SearchPipelineDeletePathIdParamsSchema = t.String()

export const SearchPipelineDeleteQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const SearchPipelineDeleteQueryTimeoutParamsSchema = CommonDurationSchema

export const SearchPipelineGetPathIdParamsSchema = t.String()

export const SearchPipelineGetQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const SearchPipelinePutPathIdParamsSchema = t.String()

export const SearchPipelinePutQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const SearchPipelinePutQueryTimeoutParamsSchema = CommonDurationSchema

export const SearchRelevanceDeleteExperimentsPathExperimentIdParamsSchema = t.String()

export const SearchRelevanceDeleteJudgmentsPathJudgmentIdParamsSchema = t.String()

export const SearchRelevanceDeleteQuerySetsPathQuerySetIdParamsSchema = t.String()

export const SearchRelevanceDeleteScheduledExperimentsPathExperimentIdParamsSchema = t.String()

export const SearchRelevanceDeleteSearchConfigurationsPathSearchConfigurationIdParamsSchema =
  t.String()

export const SearchRelevanceGetExperimentsPathExperimentIdParamsSchema = t.String()

export const SearchRelevanceGetJudgmentsPathJudgmentIdParamsSchema = t.String()

export const SearchRelevanceGetNodeStatsPathNodeIdParamsSchema = t.String()

export const SearchRelevanceGetNodeStatsPathStatParamsSchema = t.String()

export const SearchRelevanceGetNodeStatsQueryFlatStatPathsParamsSchema = t.String()

export const SearchRelevanceGetNodeStatsQueryIncludeAllNodesParamsSchema = t.String()

export const SearchRelevanceGetNodeStatsQueryIncludeIndividualNodesParamsSchema = t.String()

export const SearchRelevanceGetNodeStatsQueryIncludeInfoParamsSchema = t.String()

export const SearchRelevanceGetNodeStatsQueryIncludeMetadataParamsSchema = t.String()

export const SearchRelevanceGetQuerySetsPathQuerySetIdParamsSchema = t.String()

export const SearchRelevanceGetScheduledExperimentsPathExperimentIdParamsSchema = t.String()

export const SearchRelevanceGetSearchConfigurationsPathSearchConfigurationIdParamsSchema =
  t.String()

export const SearchRelevanceGetStatsPathStatParamsSchema = t.String()

export const SearchRelevanceGetStatsQueryFlatStatPathsParamsSchema = t.String()

export const SearchRelevanceGetStatsQueryIncludeAllNodesParamsSchema = t.String()

export const SearchRelevanceGetStatsQueryIncludeIndividualNodesParamsSchema = t.String()

export const SearchRelevanceGetStatsQueryIncludeInfoParamsSchema = t.String()

export const SearchRelevanceGetStatsQueryIncludeMetadataParamsSchema = t.String()

export const SearchShardsPathIndexParamsSchema = CommonIndicesSchema

export const SearchShardsQueryAllowNoIndicesParamsSchema = t.Boolean()

export const SearchShardsQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const SearchShardsQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const SearchShardsQueryLocalParamsSchema = t.Boolean({ default: false })

export const SearchShardsQueryPreferenceParamsSchema = t.String({ default: 'random' })

export const SearchShardsQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const SearchTemplatePathIndexParamsSchema = CommonIndicesSchema

export const SearchTemplateQueryAllowNoIndicesParamsSchema = t.Boolean()

export const SearchTemplateQueryCcsMinimizeRoundtripsParamsSchema = t.Boolean({ default: true })

export const SearchTemplateQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const SearchTemplateQueryExplainParamsSchema = t.Boolean()

export const SearchTemplateQueryIgnoreThrottledParamsSchema = t.Boolean()

export const SearchTemplateQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const SearchTemplateQueryPhaseTookParamsSchema = t.Boolean({ default: false })

export const SearchTemplateQueryPreferenceParamsSchema = t.String({ default: 'random' })

export const SearchTemplateQueryProfileParamsSchema = t.Boolean()

export const SearchTemplateQueryRestTotalHitsAsIntParamsSchema = t.Boolean({ default: false })

export const SearchTemplateQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const SearchTemplateQueryScrollParamsSchema = CommonDurationSchema

export const SearchTemplateQuerySearchPipelineParamsSchema = t.String({
  description: 'Customizable sequence of processing stages applied to search queries.',
})

export const SearchTemplateQuerySearchTypeParamsSchema = CommonSearchTypeSchema

export const SearchTemplateQueryTypedKeysParamsSchema = t.Boolean()

export const SearchPathIndexParamsSchema = CommonIndicesSchema

export const SearchQuerySourceParamsSchema = CoreSearchSourceConfigParamSchema

export const SearchQuerySourceExcludesParamsSchema = CommonFieldsSchema

export const SearchQuerySourceIncludesParamsSchema = CommonFieldsSchema

export const SearchQueryAllowNoIndicesParamsSchema = t.Boolean()

export const SearchQueryAllowPartialSearchResultsParamsSchema = t.Boolean({ default: true })

export const SearchQueryAnalyzeWildcardParamsSchema = t.Boolean({ default: false })

export const SearchQueryAnalyzerParamsSchema = t.String()

export const SearchQueryBatchedReduceSizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 512,
})

export const SearchQueryCancelAfterTimeIntervalParamsSchema = CommonDurationSchema

export const SearchQueryCcsMinimizeRoundtripsParamsSchema = t.Boolean({ default: true })

export const SearchQueryDefaultOperatorParamsSchema = CommonQueryDslOperatorSchema

export const SearchQueryDfParamsSchema = t.String()

export const SearchQueryDocvalueFieldsParamsSchema = CommonFieldsSchema

export const SearchQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const SearchQueryExplainParamsSchema = t.Boolean()

export const SearchQueryFromParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 0,
})

export const SearchQueryIgnoreThrottledParamsSchema = t.Boolean()

export const SearchQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const SearchQueryIncludeNamedQueriesScoreParamsSchema = t.Boolean({
  description:
    'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
  default: false,
})

export const SearchQueryIndexParamsSchema = CommonIndicesSchema

export const SearchQueryLenientParamsSchema = t.Boolean()

export const SearchQueryMaxConcurrentShardRequestsParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 5,
})

export const SearchQueryPhaseTookParamsSchema = t.Boolean({ default: false })

export const SearchQueryPreFilterShardSizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const SearchQueryPreferenceParamsSchema = t.String({ default: 'random' })

export const SearchQueryQParamsSchema = t.String()

export const SearchQueryRequestCacheParamsSchema = t.Boolean()

export const SearchQueryRestTotalHitsAsIntParamsSchema = t.Boolean({ default: false })

export const SearchQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const SearchQueryScrollParamsSchema = CommonDurationSchema

export const SearchQuerySearchPipelineParamsSchema = t.String({
  description: 'Customizable sequence of processing stages applied to search queries.',
})

export const SearchQuerySearchTypeParamsSchema = CommonSearchTypeSchema

export const SearchQuerySeqNoPrimaryTermParamsSchema = t.Boolean()

export const SearchQuerySizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 10,
})

export const SearchQuerySortParamsSchema = CommonStringOrStringArraySchema

export const SearchQueryStatsParamsSchema = t.Array(t.String())

export const SearchQueryStoredFieldsParamsSchema = CommonFieldsSchema

export const SearchQuerySuggestFieldParamsSchema = CommonFieldSchema

export const SearchQuerySuggestModeParamsSchema = CommonSuggestModeSchema

export const SearchQuerySuggestSizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const SearchQuerySuggestTextParamsSchema = t.String()

export const SearchQueryTerminateAfterParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const SearchQueryTimeoutParamsSchema = CommonDurationSchema

export const SearchQueryTrackScoresParamsSchema = t.Boolean()

export const SearchQueryTrackTotalHitsParamsSchema = CoreSearchTrackHitsSchema

export const SearchQueryTypedKeysParamsSchema = t.Boolean()

export const SearchQueryVerbosePipelineParamsSchema = t.Boolean()

export const SearchQueryVersionParamsSchema = t.Boolean()

export const SecurityAnalyticsGetAlertsQueryAlertStateParamsSchema =
  SecurityAnalyticsAlertsAlertStateSchema

export const SecurityAnalyticsGetAlertsQueryDetectorIdParamsSchema = t.String()

export const SecurityAnalyticsGetAlertsQueryDetectorTypeParamsSchema = t.String()

export const SecurityAnalyticsGetAlertsQueryEndTimeParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const SecurityAnalyticsGetAlertsQueryMissingParamsSchema = t.String()

export const SecurityAnalyticsGetAlertsQuerySearchStringParamsSchema = t.String()

export const SecurityAnalyticsGetAlertsQuerySeverityLevelParamsSchema =
  SecurityAnalyticsAlertsAlertSeverityLevelSchema

export const SecurityAnalyticsGetAlertsQuerySizeParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  default: 20,
})

export const SecurityAnalyticsGetAlertsQuerySortOrderParamsSchema = CommonSortOrderSchema

export const SecurityAnalyticsGetAlertsQuerySortStringParamsSchema = t.String({
  default: 'start_time',
})

export const SecurityAnalyticsGetAlertsQueryStartIndexParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  default: 0,
})

export const SecurityAnalyticsGetAlertsQueryStartTimeParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const SecurityAnalyticsGetFindingsQueryDetectionTypeParamsSchema =
  SecurityAnalyticsFindingsDetectionTypeSchema

export const SecurityAnalyticsGetFindingsQueryDetectorIdParamsSchema = t.String()

export const SecurityAnalyticsGetFindingsQueryDetectorTypeParamsSchema = t.String()

export const SecurityAnalyticsGetFindingsQueryEndTimeParamsSchema = t.String()

export const SecurityAnalyticsGetFindingsQueryFindingIdsParamsSchema = t.String()

export const SecurityAnalyticsGetFindingsQueryMissingParamsSchema = t.String()

export const SecurityAnalyticsGetFindingsQuerySearchStringParamsSchema = t.String()

export const SecurityAnalyticsGetFindingsQuerySeverityParamsSchema =
  SecurityAnalyticsFindingsRuleSeveritySchema

export const SecurityAnalyticsGetFindingsQuerySizeParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  default: 20,
})

export const SecurityAnalyticsGetFindingsQuerySortOrderParamsSchema = CommonSortOrderSchema

export const SecurityAnalyticsGetFindingsQuerySortStringParamsSchema = t.String({
  default: 'timestamp',
})

export const SecurityAnalyticsGetFindingsQueryStartIndexParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  default: 0,
})

export const SecurityAnalyticsGetFindingsQueryStartTimeParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const SecurityAnalyticsSearchFindingCorrelationsQueryDetectorTypeParamsSchema = t.String()

export const SecurityAnalyticsSearchFindingCorrelationsQueryFindingParamsSchema = t.String()

export const SecurityAnalyticsSearchFindingCorrelationsQueryNearbyFindingsParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  default: 10,
})

export const SecurityAnalyticsSearchFindingCorrelationsQueryTimeWindowParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  default: 300000,
})

export const SecurityAuthinfoQueryAuthTypeParamsSchema = t.String()

export const SecurityAuthinfoQueryVerboseParamsSchema = t.Boolean()

export const SecurityCreateActionGroupPathActionGroupParamsSchema = t.String()

export const SecurityCreateRoleMappingPathRoleParamsSchema = t.String()

export const SecurityCreateRolePathRoleParamsSchema = t.String()

export const SecurityCreateTenantPathTenantParamsSchema = t.String()

export const SecurityCreateUserLegacyPathUsernameParamsSchema = t.String()

export const SecurityCreateUserPathUsernameParamsSchema = t.String()

export const SecurityDeleteActionGroupPathActionGroupParamsSchema = t.String()

export const SecurityDeleteDistinguishedNamePathClusterNameParamsSchema = t.String()

export const SecurityDeleteRoleMappingPathRoleParamsSchema = t.String()

export const SecurityDeleteRolePathRoleParamsSchema = t.String()

export const SecurityDeleteTenantPathTenantParamsSchema = t.String()

export const SecurityDeleteUserLegacyPathUsernameParamsSchema = t.String()

export const SecurityDeleteUserPathUsernameParamsSchema = t.String()

export const SecurityGenerateUserTokenLegacyPathUsernameParamsSchema = t.String()

export const SecurityGenerateUserTokenPathUsernameParamsSchema = t.String()

export const SecurityGetActionGroupPathActionGroupParamsSchema = t.String()

export const SecurityGetAllCertificatesQueryCertTypeParamsSchema = t.String()

export const SecurityGetAllCertificatesQueryTimeoutParamsSchema = CommonDurationSchema

export const SecurityGetDistinguishedNamePathClusterNameParamsSchema = t.String()

export const SecurityGetDistinguishedNameQueryShowAllParamsSchema = t.Boolean()

export const SecurityGetDistinguishedNamesQueryShowAllParamsSchema = t.Boolean()

export const SecurityGetNodeCertificatesPathNodeIdParamsSchema = t.String()

export const SecurityGetNodeCertificatesQueryCertTypeParamsSchema = t.String()

export const SecurityGetNodeCertificatesQueryTimeoutParamsSchema = CommonDurationSchema

export const SecurityGetRoleMappingPathRoleParamsSchema = t.String()

export const SecurityGetRolePathRoleParamsSchema = t.String()

export const SecurityGetSslinfoQueryShowDnParamsSchema = CommonStringifiedBooleanSchema

export const SecurityGetTenantPathTenantParamsSchema = t.String()

export const SecurityGetUserLegacyPathUsernameParamsSchema = t.String()

export const SecurityGetUserPathUsernameParamsSchema = t.String()

export const SecurityHealthQueryModeParamsSchema = t.String()

export const SecurityPatchActionGroupPathActionGroupParamsSchema = t.String()

export const SecurityPatchDistinguishedNamePathClusterNameParamsSchema = t.String()

export const SecurityPatchRoleMappingPathRoleParamsSchema = t.String()

export const SecurityPatchRolePathRoleParamsSchema = t.String()

export const SecurityPatchTenantPathTenantParamsSchema = t.String()

export const SecurityPatchUserPathUsernameParamsSchema = t.String()

export const SecurityUpdateDistinguishedNamePathClusterNameParamsSchema = t.String()

export const SecurityValidateQueryAcceptInvalidParamsSchema = t.Boolean()

export const SmCreatePolicyPathPolicyNameParamsSchema = t.String()

export const SmDeletePolicyPathPolicyNameParamsSchema = t.String()

export const SmExplainPolicyPathPolicyNameParamsSchema = t.String()

export const SmGetPoliciesQueryFromParamsSchema = t.Integer({
  maximum: 9007199254740991,
  default: 0,
})

export const SmGetPoliciesQueryQueryStringParamsSchema = t.String()

export const SmGetPoliciesQuerySizeParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const SmGetPoliciesQuerySortFieldParamsSchema = t.String()

export const SmGetPoliciesQuerySortOrderParamsSchema = CommonSortOrderSchema

export const SmGetPolicyPathPolicyNameParamsSchema = t.String()

export const SmStartPolicyPathPolicyNameParamsSchema = t.String()

export const SmStopPolicyPathPolicyNameParamsSchema = t.String()

export const SmUpdatePolicyPathPolicyNameParamsSchema = t.String()

export const SmUpdatePolicyQueryIfPrimaryTermParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const SmUpdatePolicyQueryIfSeqNoParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const SnapshotCleanupRepositoryPathRepositoryParamsSchema = CommonNameSchema

export const SnapshotCleanupRepositoryQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const SnapshotCleanupRepositoryQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const SnapshotCleanupRepositoryQueryTimeoutParamsSchema = CommonDurationSchema

export const SnapshotClonePathRepositoryParamsSchema = CommonNameSchema

export const SnapshotClonePathSnapshotParamsSchema = CommonNameSchema

export const SnapshotClonePathTargetSnapshotParamsSchema = CommonNameSchema

export const SnapshotCloneQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const SnapshotCloneQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const SnapshotCreateRepositoryPathRepositoryParamsSchema = CommonNameSchema

export const SnapshotCreateRepositoryQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const SnapshotCreateRepositoryQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const SnapshotCreateRepositoryQueryTimeoutParamsSchema = CommonDurationSchema

export const SnapshotCreateRepositoryQueryVerifyParamsSchema = t.Boolean()

export const SnapshotCreatePathRepositoryParamsSchema = CommonNameSchema

export const SnapshotCreatePathSnapshotParamsSchema = CommonNameSchema

export const SnapshotCreateQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const SnapshotCreateQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const SnapshotCreateQueryWaitForCompletionParamsSchema = t.Boolean({ default: false })

export const SnapshotDeleteRepositoryPathRepositoryParamsSchema = CommonNamesSchema

export const SnapshotDeleteRepositoryQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const SnapshotDeleteRepositoryQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const SnapshotDeleteRepositoryQueryTimeoutParamsSchema = CommonDurationSchema

export const SnapshotDeletePathRepositoryParamsSchema = CommonNameSchema

export const SnapshotDeletePathSnapshotParamsSchema = CommonNameSchema

export const SnapshotDeleteQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const SnapshotDeleteQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const SnapshotGetRepositoryPathRepositoryParamsSchema = CommonNamesSchema

export const SnapshotGetRepositoryQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const SnapshotGetRepositoryQueryLocalParamsSchema = t.Boolean({ default: false })

export const SnapshotGetRepositoryQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const SnapshotGetPathRepositoryParamsSchema = CommonNameSchema

export const SnapshotGetPathSnapshotParamsSchema = CommonNamesSchema

export const SnapshotGetQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const SnapshotGetQueryIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const SnapshotGetQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const SnapshotGetQueryVerboseParamsSchema = t.Boolean()

export const SnapshotRestorePathRepositoryParamsSchema = CommonNameSchema

export const SnapshotRestorePathSnapshotParamsSchema = CommonNameSchema

export const SnapshotRestoreQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const SnapshotRestoreQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const SnapshotRestoreQueryWaitForCompletionParamsSchema = t.Boolean({ default: false })

export const SnapshotStatusPathRepositoryParamsSchema = CommonNameSchema

export const SnapshotStatusPathSnapshotParamsSchema = CommonNamesSchema

export const SnapshotStatusQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const SnapshotStatusQueryIgnoreUnavailableParamsSchema = t.Boolean({ default: false })

export const SnapshotStatusQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const SnapshotVerifyRepositoryPathRepositoryParamsSchema = CommonNameSchema

export const SnapshotVerifyRepositoryQueryClusterManagerTimeoutParamsSchema = CommonDurationSchema

export const SnapshotVerifyRepositoryQueryMasterTimeoutParamsSchema = CommonDurationSchema

export const SnapshotVerifyRepositoryQueryTimeoutParamsSchema = CommonDurationSchema

export const SqlCloseQueryFormatParamsSchema = t.String()

export const SqlCloseQuerySanitizeParamsSchema = t.Boolean({ default: true })

export const SqlExplainQueryFormatParamsSchema = t.String()

export const SqlExplainQuerySanitizeParamsSchema = t.Boolean({ default: true })

export const SqlGetStatsQueryFormatParamsSchema = t.String()

export const SqlGetStatsQuerySanitizeParamsSchema = t.Boolean({ default: true })

export const SqlPostStatsQueryFormatParamsSchema = t.String()

export const SqlPostStatsQuerySanitizeParamsSchema = t.Boolean({ default: true })

export const SqlQueryQueryFormatParamsSchema = t.String()

export const SqlQueryQuerySanitizeParamsSchema = t.Boolean({ default: true })

export const SqlSettingsQueryFormatParamsSchema = t.String()

export const TasksCancelPathTaskIdParamsSchema = CommonTaskIdSchema

export const TasksCancelQueryActionsParamsSchema = CommonStringOrStringArraySchema

export const TasksCancelQueryNodesParamsSchema = t.Array(t.String())

export const TasksCancelQueryParentTaskIdParamsSchema = t.String()

export const TasksCancelQueryWaitForCompletionParamsSchema = t.Boolean({ default: false })

export const TasksGetPathTaskIdParamsSchema = CommonIdSchema

export const TasksGetQueryTimeoutParamsSchema = CommonDurationSchema

export const TasksGetQueryWaitForCompletionParamsSchema = t.Boolean({ default: false })

export const TasksListQueryActionsParamsSchema = CommonStringOrStringArraySchema

export const TasksListQueryDetailedParamsSchema = t.Boolean({ default: false })

export const TasksListQueryGroupByParamsSchema = TasksCommonGroupBySchema

export const TasksListQueryNodesParamsSchema = t.Array(t.String(), {
  description:
    "A comma-separated list of node IDs or names used to limit the returned information. Use `_local` to return information from the node you're connecting to, specify the node name to get information from a specific node, or keep the parameter empty to get information from all nodes.",
})

export const TasksListQueryParentTaskIdParamsSchema = CommonIdSchema

export const TasksListQueryTimeoutParamsSchema = CommonDurationSchema

export const TasksListQueryWaitForCompletionParamsSchema = t.Boolean({ default: false })

export const TermvectorsPathIdParamsSchema = CommonIdSchema

export const TermvectorsPathIndexParamsSchema = CommonIndexNameSchema

export const TermvectorsQueryFieldStatisticsParamsSchema = t.Boolean({ default: true })

export const TermvectorsQueryFieldsParamsSchema = CommonFieldsSchema

export const TermvectorsQueryOffsetsParamsSchema = t.Boolean({ default: true })

export const TermvectorsQueryPayloadsParamsSchema = t.Boolean({ default: true })

export const TermvectorsQueryPositionsParamsSchema = t.Boolean({ default: true })

export const TermvectorsQueryPreferenceParamsSchema = t.String()

export const TermvectorsQueryRealtimeParamsSchema = t.Boolean({ default: true })

export const TermvectorsQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const TermvectorsQueryTermStatisticsParamsSchema = t.Boolean({ default: false })

export const TermvectorsQueryVersionParamsSchema = CommonVersionNumberSchema

export const TermvectorsQueryVersionTypeParamsSchema = CommonVersionTypeSchema

export const TransformsDeletePathIdParamsSchema = CommonIdSchema

export const TransformsExplainPathIdParamsSchema = CommonIdSchema

export const TransformsGetPathIdParamsSchema = CommonIdSchema

export const TransformsPutPathIdParamsSchema = CommonIdSchema

export const TransformsPutQueryIfPrimaryTermParamsSchema = t.Number()

export const TransformsPutQueryIfSeqNoParamsSchema = CommonSequenceNumberSchema

export const TransformsSearchQueryFromParamsSchema = t.Number()

export const TransformsSearchQuerySearchParamsSchema = t.String()

export const TransformsSearchQuerySizeParamsSchema = t.Number()

export const TransformsSearchQuerySortDirectionParamsSchema = t.String()

export const TransformsSearchQuerySortFieldParamsSchema = t.String()

export const TransformsStartPathIdParamsSchema = CommonIdSchema

export const TransformsStopPathIdParamsSchema = CommonIdSchema

export const UpdateByQueryRethrottlePathTaskIdParamsSchema = CommonIdSchema

export const UpdateByQueryRethrottleQueryRequestsPerSecondParamsSchema = t.Number({
  format: 'float',
})

export const UpdateByQueryPathIndexParamsSchema = CommonIndicesSchema

export const UpdateByQueryQuerySourceParamsSchema = CoreSearchSourceConfigParamSchema

export const UpdateByQueryQuerySourceExcludesParamsSchema = t.Array(t.String(), {
  description: 'List of fields to exclude from the returned `_source` field.',
})

export const UpdateByQueryQuerySourceIncludesParamsSchema = t.Array(t.String(), {
  description: 'List of fields to extract and return from the `_source` field.',
})

export const UpdateByQueryQueryAllowNoIndicesParamsSchema = t.Boolean()

export const UpdateByQueryQueryAnalyzeWildcardParamsSchema = t.Boolean({ default: false })

export const UpdateByQueryQueryAnalyzerParamsSchema = t.String()

export const UpdateByQueryQueryConflictsParamsSchema = CommonConflictsSchema

export const UpdateByQueryQueryDefaultOperatorParamsSchema = CommonQueryDslOperatorSchema

export const UpdateByQueryQueryDfParamsSchema = t.String()

export const UpdateByQueryQueryExpandWildcardsParamsSchema = CommonExpandWildcardsSchema

export const UpdateByQueryQueryFromParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 0,
})

export const UpdateByQueryQueryIgnoreUnavailableParamsSchema = t.Boolean()

export const UpdateByQueryQueryLenientParamsSchema = t.Boolean()

export const UpdateByQueryQueryMaxDocsParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const UpdateByQueryQueryPipelineParamsSchema = t.String()

export const UpdateByQueryQueryPreferenceParamsSchema = t.String({ default: 'random' })

export const UpdateByQueryQueryQParamsSchema = t.String({
  description: 'Query in the Lucene query string syntax.',
})

export const UpdateByQueryQueryRefreshParamsSchema = CommonRefreshSchema

export const UpdateByQueryQueryRequestCacheParamsSchema = t.Boolean()

export const UpdateByQueryQueryRequestsPerSecondParamsSchema = t.Number({
  format: 'float',
  default: 0,
})

export const UpdateByQueryQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const UpdateByQueryQueryScrollParamsSchema = CommonDurationSchema

export const UpdateByQueryQueryScrollSizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 100,
})

export const UpdateByQueryQuerySearchTimeoutParamsSchema = CommonDurationSchema

export const UpdateByQueryQuerySearchTypeParamsSchema = CommonSearchTypeSchema

export const UpdateByQueryQuerySizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  description: 'Deprecated, use `max_docs` instead.',
})

export const UpdateByQueryQuerySlicesParamsSchema = CommonSlicesSchema

export const UpdateByQueryQuerySortParamsSchema = t.Array(t.String())

export const UpdateByQueryQueryStatsParamsSchema = t.Array(t.String())

export const UpdateByQueryQueryTerminateAfterParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const UpdateByQueryQueryTimeoutParamsSchema = CommonDurationSchema

export const UpdateByQueryQueryVersionParamsSchema = t.Boolean()

export const UpdateByQueryQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const UpdateByQueryQueryWaitForCompletionParamsSchema = t.Boolean({ default: true })

export const UpdatePathIdParamsSchema = CommonIdSchema

export const UpdatePathIndexParamsSchema = CommonIndexNameSchema

export const UpdateQuerySourceParamsSchema = CoreSearchSourceConfigParamSchema

export const UpdateQuerySourceExcludesParamsSchema = CommonFieldsSchema

export const UpdateQuerySourceIncludesParamsSchema = CommonFieldsSchema

export const UpdateQueryIfPrimaryTermParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const UpdateQueryIfSeqNoParamsSchema = CommonSequenceNumberSchema

export const UpdateQueryLangParamsSchema = t.String({ default: 'painless' })

export const UpdateQueryRefreshParamsSchema = CommonRefreshSchema

export const UpdateQueryRequireAliasParamsSchema = t.Boolean({ default: false })

export const UpdateQueryRetryOnConflictParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 0,
})

export const UpdateQueryRoutingParamsSchema = CommonStringOrStringArraySchema

export const UpdateQueryTimeoutParamsSchema = CommonDurationSchema

export const UpdateQueryWaitForActiveShardsParamsSchema = CommonWaitForActiveShardsSchema

export const WlmDeleteQueryGroupPathNameParamsSchema = t.String()

export const WlmGetQueryGroupPathNameParamsSchema = t.String()

export const WlmUpdateQueryGroupPathNameParamsSchema = t.String()
