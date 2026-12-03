import { t } from 'elysia'
import {
  AsynchronousSearchCommonResponseBodySchema,
  AsynchronousSearchCommonStatsResponseSchema,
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
  ClusterAllocationExplainAllocationDecisionSchema,
  ClusterAllocationExplainClusterInfoSchema,
  ClusterAllocationExplainCurrentNodeSchema,
  ClusterAllocationExplainDecisionSchema,
  ClusterAllocationExplainNodeAllocationExplanationSchema,
  ClusterAllocationExplainUnassignedInformationSchema,
  ClusterCommonComponentTemplateSchema,
  ClusterDecommissionAwarenessDecommissionStatusSchema,
  ClusterHealthHealthResponseBodySchema,
  ClusterPendingTasksPendingTaskSchema,
  ClusterRemoteInfoClusterRemoteInfoSchema,
  ClusterRerouteRerouteExplanationSchema,
  ClusterStatsClusterIndicesSchema,
  ClusterStatsClusterNodesSchema,
  ClusterWeightedRoutingWeightsBaseSchema,
  CommonAcknowledgedResponseBaseSchema,
  CommonBulkByScrollResponseBaseSchema,
  CommonByteCountSchema,
  CommonDurationSchema,
  CommonErrorCauseSchema,
  CommonErrorResponseBaseSchema,
  CommonHealthStatusSchema,
  CommonHumanReadableByteCountSchema,
  CommonIdSchema,
  CommonIndexNameSchema,
  CommonIndicesResponseBaseSchema,
  CommonIndicesSchema,
  CommonInlineGetSchema,
  CommonNameSchema,
  CommonNodeAttributesSchema,
  CommonNodeShardSchema,
  CommonOpenSearchVersionInfoSchema,
  CommonShardStatisticsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonStoredScriptSchema,
  CommonTDocumentSchema,
  CommonTResultSchema,
  CommonTaskIdSchema,
  CommonTypeSchema,
  CommonUnitMillisSchema,
  CommonUuidSchema,
  CommonVersionNumberSchema,
  CommonWriteResponseBaseSchema,
  CoreBulkBulkResponseSchema,
  CoreExplainExplanationSchema,
  CoreFieldCapsFieldCapabilitySchema,
  CoreGetGetResultBaseSchema,
  CoreGetGetResultSchema,
  CoreGetScriptContextContextSchema,
  CoreGetScriptLanguagesLanguageContextSchema,
  CoreMgetResponseItemSchema,
  CoreMsearchMultiSearchResultSchema,
  CoreMtermvectorsTermVectorsResultSchema,
  CorePitDeletedPitSchema,
  CorePitPitDetailSchema,
  CoreRankEvalRankEvalMetricDetailSchema,
  CoreReindexRethrottleReindexNodeSchema,
  CoreSearchSearchResponseSchema,
  CoreSearchSearchResultJsonValueSchema,
  CoreSearchSearchResultSchema,
  CoreSearchShardsShardStoreIndexSchema,
  CoreTermvectorsTermVectorSchema,
  CoreUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
  CoreUpdateUpdateWriteResponseBaseSchema,
  DanglingIndicesListDanglingIndicesDanglingIndexSchema,
  FlowFrameworkCommonFlowFrameworkGetResponseSchema,
  FlowFrameworkCommonWorkFlowStatusDefaultResponseSchema,
  FlowFrameworkCommonWorkFlowStatusFullResponseSchema,
  FlowFrameworkCommonWorkflowIDResponseSchema,
  FlowFrameworkCommonWorkflowSearchResponseSchema,
  FlowFrameworkCommonWorkflowSearchStateResponseSchema,
  FlowFrameworkCommonWorkflowStepsSchema,
  FlowFrameworkErrorsBadRequestErrorSchema,
  FlowFrameworkErrorsConflictErrorSchema,
  FlowFrameworkErrorsDeprovisioningErrorSchema,
  FlowFrameworkErrorsDeprovisioningForbiddenErrorSchema,
  FlowFrameworkErrorsDuplicateKeyErrorSchema,
  FlowFrameworkErrorsFlowFrameworkAPIDisabledErrorSchema,
  FlowFrameworkErrorsInvalidParameterErrorSchema,
  FlowFrameworkErrorsInvalidRequestBodyFieldErrorSchema,
  FlowFrameworkErrorsInvalidTemplateVersionErrorSchema,
  FlowFrameworkErrorsMaxWorkflowsLimitErrorSchema,
  FlowFrameworkErrorsMissingParameterErrorSchema,
  FlowFrameworkErrorsParameterConflictErrorSchema,
  FlowFrameworkErrorsRequestBodyParsingFailedErrorSchema,
  FlowFrameworkErrorsRequestTimeoutErrorSchema,
  FlowFrameworkErrorsTemplateNameRequiredErrorSchema,
  FlowFrameworkErrorsTemplateNotFoundErrorSchema,
  FlowFrameworkErrorsUnsupportedFieldUpdateErrorSchema,
  FlowFrameworkErrorsWorkFlowIdNullErrorSchema,
  FlowFrameworkErrorsWorkflowParsingErrorSchema,
  FlowFrameworkErrorsWorkflowSaveErrorSchema,
  FlowFrameworkErrorsWorkflowStepsRetrieveErrorSchema,
  GeospatialCommonGeoSpatialGeojsonUploadResponseSchema,
  GeospatialCommonGeoSpatialUploadStatsSchema,
  GeospatialCommonGetDataSourceResponseSchema,
  IndicesAddBlockIndicesBlockStatusSchema,
  IndicesAnalyzeAnalyzeDetailSchema,
  IndicesAnalyzeAnalyzeTokenSchema,
  IndicesCloseCloseIndexResultSchema,
  IndicesCommonDataStreamSchema,
  IndicesCommonDataStreamStatsSchema,
  IndicesCommonIndexGetUpgradeStatusSchema,
  IndicesCommonIndexStateSchema,
  IndicesCommonTemplateMappingSchema,
  IndicesCommonUpgradeVersionStatusSchema,
  IndicesGetAliasIndexAliasesSchema,
  IndicesGetFieldMappingTypeFieldMappingsSchema,
  IndicesGetIndexTemplateIndexTemplateItemSchema,
  IndicesGetMappingIndexMappingRecordSchema,
  IndicesRecoveryRecoveryStatusSchema,
  IndicesResolveIndexResolveIndexAliasItemSchema,
  IndicesResolveIndexResolveIndexDataStreamsItemSchema,
  IndicesResolveIndexResolveIndexItemSchema,
  IndicesSegmentsIndexSegmentSchema,
  IndicesShardStoresIndicesShardStoresSchema,
  IndicesSimulateTemplateOverlappingSchema,
  IndicesSimulateTemplateTemplateSchema,
  IndicesStatsAllIndicesStatsSchema,
  IndicesStatsIndicesStatsSchema,
  IndicesValidateQueryIndicesValidationExplanationSchema,
  IngestCommonPipelineSchema,
  IngestSimulatePipelineSimulationSchema,
  IngestionCommonGetIngestionStateResponseSchema,
  IngestionCommonPauseIngestionResponseSchema,
  IngestionCommonResumeIngestionResponseSchema,
  InsightsCommonTopQueriesResponseSchema,
  IsmCommonChangeResponseSchema,
  IsmCommonExplainIndexResponseSchema,
  IsmCommonGetPoliciesResponseSchema,
  IsmCommonPolicyWithMetadataSchema,
  IsmCommonPutPolicyResponseSchema,
  IsmCommonRefreshSearchAnalyzersResponseSchema,
  KnnCommonDeletedModelSchema,
  KnnCommonStatsSchema,
  LtrCommonAcknowledgedResponseSchema,
  LtrCommonCacheStatsResponseSchema,
  LtrCommonListStoresResponseSchema,
  LtrCommonNotFoundResponseSchema,
  LtrCommonStatsSchema,
  LtrCommonStoreExistsResponseSchema,
  MlCommonDeleteAgenticMemoryResponseSchema,
  MlCommonExecuteAlgorithmResponseSchema,
  MlCommonExecuteToolResponseSchema,
  MlCommonGetAgentResponseSchema,
  MlCommonGetAgenticMemoryResponseSchema,
  MlCommonGetConnectorResponseSchema,
  MlCommonGetMemoryContainerResponseSchema,
  MlCommonGetProfileResponseSchema,
  MlCommonGetStatsResponseSchema,
  MlCommonMemorySchema,
  MlCommonMessageSchema,
  MlCommonMlTaskTypeSchema,
  MlCommonModelGroupRegistrationSchema,
  MlCommonModelGroupSchema,
  MlCommonModelSchema,
  MlCommonPredictModelResponseSchema,
  MlCommonPredictResponseSchema,
  MlCommonRateLimiterSchema,
  MlCommonSearchResponseSchema,
  MlCommonStatusSchema,
  MlCommonTaskSchema,
  MlCommonToolSchema,
  MlCommonTrainPredictResponseSchema,
  MlCommonTrainResponseSchema,
  MlCommonUndeployModelResponseSchema,
  MlCommonUnloadModelResponseSchema,
  MlCommonUpdateModelGroupResponseSchema,
  NeuralCommonNeuralStatsSchema,
  NodesCommonNodesResponseBaseSchema,
  NodesInfoNodeInfoSchema,
  NodesReloadSecureSettingsNodeReloadResultSchema,
  NodesStatsStatsSchema,
  NodesUsageNodeUsageSchema,
  NotificationsCommonDeleteConfigsResponseSchema,
  NotificationsCommonEventSourceSchema,
  NotificationsCommonEventStatusSchema,
  NotificationsCommonGetConfigsResponseSchema,
  NotificationsCommonNotificationChannelSchema,
  NotificationsCommonNotificationConfigTypeSchema,
  NotificationsCommonNotificationsPluginFeaturesMapSchema,
  NotificationsCommonTotalHitRelationSchema,
  ObservabilityCommonObservabilityObjectListSchema,
  QueryCommonDataSourceListSchema,
  QueryCommonDataSourceRetrieveSchema,
  RemoteStoreCommonRemoteStoreRestoreInfoSchema,
  ReplicationCommonAutoFollowStatusSchema,
  ReplicationCommonFollowerStatusSchema,
  ReplicationCommonLeaderStatusSchema,
  ReplicationCommonStatusSchema,
  RollupsCommonExplainEntitiesSchema,
  RollupsCommonRollupEntitySchema,
  SearchPipelineCommonSearchPipelineMapSchema,
  SearchRelevanceCommonPostQuerySetsResponseSchema,
  SearchRelevanceCommonPostScheduledExperimentsResponseSchema,
  SearchRelevanceCommonPutExperimentResponseSchema,
  SearchRelevanceCommonPutJudgmentsResponseSchema,
  SearchRelevanceCommonPutQuerySetsResponseSchema,
  SearchRelevanceCommonPutSearchConfigurationResponseSchema,
  SecurityAnalyticsAlertsGetAlertsResponseSchema,
  SecurityAnalyticsFindingsGetFindingsResponseSchema,
  SecurityAnalyticsFindingsSearchFindingCorrelationsResponseSchema,
  SecurityCommonAccountDetailsSchema,
  SecurityCommonActionGroupsMapSchema,
  SecurityCommonAllowListConfigSchema,
  SecurityCommonAuditConfigWithReadOnlySchema,
  SecurityCommonAuthInfoSchema,
  SecurityCommonClientErrorSchema,
  SecurityCommonCreatedSchema,
  SecurityCommonDashboardsInfoSchema,
  SecurityCommonDistinguishedNamesMapSchema,
  SecurityCommonErrorSchema,
  SecurityCommonGenerateOBOTokenSchema,
  SecurityCommonGetCertificatesNewSchema,
  SecurityCommonGetCertificatesSchema,
  SecurityCommonHealthInfoSchema,
  SecurityCommonInternalServerErrorSchema,
  SecurityCommonMultiTenancyConfigSchema,
  SecurityCommonOkSchema,
  SecurityCommonPermissionsInfoSchema,
  SecurityCommonRoleMappingsSchema,
  SecurityCommonRolesMapSchema,
  SecurityCommonSSLInfoSchema,
  SecurityCommonSecurityConfigSchema,
  SecurityCommonTenantInfoSchema,
  SecurityCommonTenantsMapSchema,
  SecurityCommonUpgradeCheckSchema,
  SecurityCommonUpgradePerformSchema,
  SecurityCommonUsersMapSchema,
  SecurityCommonWhoAmISchema,
  SmCommonGetPoliciesResponseSchema,
  SmCommonPolicyExplanationSchema,
  SmCommonPolicyResponseSchema,
  SnapshotCleanupRepositoryCleanupRepositoryResultsSchema,
  SnapshotCommonRepositorySchema,
  SnapshotCommonSnapshotInfoSchema,
  SnapshotCommonSnapshotStatusSchema,
  SnapshotRestoreSnapshotRestoreSchema,
  SnapshotVerifyRepositoryCompactNodeInfoSchema,
  SqlCommonExplainResponseSchema,
  SqlCommonQueryResponseSchema,
  SqlCommonSqlCloseResponseSchema,
  SqlCommonSqlSettingsResponseSchema,
  TasksCommonTaskInfoSchema,
  TasksCommonTaskListResponseBaseSchema,
  TasksCommonTaskResponseSchema,
  TransformsCommonExplainResponseSchema,
  TransformsCommonPreviewSchema,
  TransformsCommonTransformResponseSchema,
  TransformsCommonTransformsResponseSchema,
  WlmCommonQueryGroupResponseSchema,
} from './schemas'

export const AsynchronousSearchDelete200ResponseSchema = t.Object({
  acknowledged: t.Optional(t.Boolean()),
})

export const AsynchronousSearchGet200ResponseSchema = AsynchronousSearchCommonResponseBodySchema

export const AsynchronousSearchSearch200ResponseSchema = AsynchronousSearchCommonResponseBodySchema

export const AsynchronousSearchStats200ResponseSchema = AsynchronousSearchCommonStatsResponseSchema

export const BulkStream200ResponseSchema = CoreBulkBulkResponseSchema

export const Bulk200ResponseSchema = CoreBulkBulkResponseSchema

export const CatAliases200ResponseSchema = t.Array(CatAliasesAliasesRecordSchema)

export const CatAllPitSegments200ResponseSchema = t.Array(CatSegmentsSegmentsRecordSchema)

export const CatAllocation200ResponseSchema = t.Array(CatAllocationAllocationRecordSchema)

export const CatClusterManager200ResponseSchema = t.Array(
  CatClusterManagerClusterManagerRecordSchema,
)

export const CatCount200ResponseSchema = t.Array(CatCountCountRecordSchema)

export const CatFielddata200ResponseSchema = t.Array(CatFielddataFielddataRecordSchema)

export const CatHealth200ResponseSchema = t.Array(CatHealthHealthRecordSchema)

export const CatHelp200ResponseSchema = t.Void()

export const CatIndices200ResponseSchema = t.Array(CatIndicesIndicesRecordSchema)

export const CatMaster200ResponseSchema = t.Array(CatMasterMasterRecordSchema)

export const CatNodeattrs200ResponseSchema = t.Array(CatNodeattrsNodeAttributesRecordSchema)

export const CatNodes200ResponseSchema = t.Array(CatNodesNodesRecordSchema)

export const CatPendingTasks200ResponseSchema = t.Array(CatPendingTasksPendingTasksRecordSchema)

export const CatPitSegments200ResponseSchema = t.Array(CatSegmentsSegmentsRecordSchema)

export const CatPlugins200ResponseSchema = t.Array(CatPluginsPluginsRecordSchema)

export const CatRecovery200ResponseSchema = t.Array(CatRecoveryRecoveryRecordSchema)

export const CatRepositories200ResponseSchema = t.Array(CatRepositoriesRepositoriesRecordSchema)

export const CatSegmentReplication200ResponseSchema = t.Array(
  CatSegmentReplicationSegmentReplicationRecordSchema,
)

export const CatSegments200ResponseSchema = t.Array(CatSegmentsSegmentsRecordSchema)

export const CatShards200ResponseSchema = t.Array(CatShardsShardsRecordSchema)

export const CatSnapshots200ResponseSchema = t.Array(CatSnapshotsSnapshotsRecordSchema)

export const CatTasks200ResponseSchema = t.Array(CatTasksTasksRecordSchema)

export const CatTemplates200ResponseSchema = t.Array(CatTemplatesTemplatesRecordSchema)

export const CatThreadPool200ResponseSchema = t.Array(CatThreadPoolThreadPoolRecordSchema)

export const ClearScroll200ResponseSchema = t.Object({
  succeeded: t.Boolean(),
  num_freed: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const ClearScroll404ResponseSchema = t.Object({
  succeeded: t.Boolean(),
  num_freed: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const ClusterAllocationExplain200ResponseSchema = t.Object({
  allocate_explanation: t.Optional(t.String()),
  allocation_delay: t.Optional(CommonDurationSchema),
  allocation_delay_in_millis: t.Optional(CommonUnitMillisSchema),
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
  configured_delay: t.Optional(CommonDurationSchema),
  configured_delay_in_millis: t.Optional(CommonUnitMillisSchema),
  current_node: t.Optional(ClusterAllocationExplainCurrentNodeSchema),
  current_state: t.String(),
  index: CommonIndexNameSchema,
  move_explanation: t.Optional(t.String()),
  node_allocation_decisions: t.Optional(
    t.Array(ClusterAllocationExplainNodeAllocationExplanationSchema),
  ),
  primary: t.Boolean(),
  rebalance_explanation: t.Optional(t.String()),
  remaining_delay: t.Optional(CommonDurationSchema),
  remaining_delay_in_millis: t.Optional(CommonUnitMillisSchema),
  shard: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  unassigned_info: t.Optional(ClusterAllocationExplainUnassignedInformationSchema),
  note: t.Optional(t.String()),
})

export const ClusterDeleteComponentTemplate200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const ClusterDeleteDecommissionAwareness200ResponseSchema =
  CommonAcknowledgedResponseBaseSchema

export const ClusterDeleteVotingConfigExclusions200ResponseSchema = t.Void()

export const ClusterDeleteWeightedRouting200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const ClusterExistsComponentTemplate200ResponseSchema = t.Void()

export const ClusterGetComponentTemplate200ResponseSchema = t.Object({
  component_templates: t.Array(ClusterCommonComponentTemplateSchema),
})

export const ClusterGetDecommissionAwareness200ResponseSchema = t.Record(
  t.String(),
  ClusterDecommissionAwarenessDecommissionStatusSchema,
)

export const ClusterGetSettings200ResponseSchema = t.Object({
  persistent: t.Object({}),
  transient: t.Object({}),
  defaults: t.Optional(t.Object({})),
})

export const ClusterGetWeightedRouting200ResponseSchema = t.Intersect([
  ClusterWeightedRoutingWeightsBaseSchema,
  t.Object({ discovered_cluster_manager: t.Optional(t.Boolean()) }),
])

export const ClusterHealth200ResponseSchema = ClusterHealthHealthResponseBodySchema

export const ClusterPendingTasks200ResponseSchema = t.Object({
  tasks: t.Array(ClusterPendingTasksPendingTaskSchema),
})

export const ClusterPostVotingConfigExclusions200ResponseSchema = t.Void()

export const ClusterPutComponentTemplate200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const ClusterPutDecommissionAwareness200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const ClusterPutSettings200ResponseSchema = t.Object({
  acknowledged: t.Boolean(),
  persistent: t.Record(t.String(), t.Unknown()),
  transient: t.Record(t.String(), t.Unknown()),
})

export const ClusterPutWeightedRouting200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const ClusterRemoteInfo200ResponseSchema = t.Record(
  t.String(),
  ClusterRemoteInfoClusterRemoteInfoSchema,
)

export const ClusterReroute200ResponseSchema = t.Intersect([
  CommonAcknowledgedResponseBaseSchema,
  t.Object({
    explanations: t.Optional(t.Array(ClusterRerouteRerouteExplanationSchema)),
    state: t.Optional(t.Unknown()),
  }),
])

export const ClusterState200ResponseSchema = t.Unknown()

export const ClusterStats200ResponseSchema = t.Intersect([
  NodesCommonNodesResponseBaseSchema,
  t.Object({
    cluster_name: CommonNameSchema,
    cluster_uuid: CommonUuidSchema,
    indices: t.Optional(ClusterStatsClusterIndicesSchema),
    nodes: t.Optional(ClusterStatsClusterNodesSchema),
    status: CommonHealthStatusSchema,
    timestamp: CommonUnitMillisSchema,
  }),
])

export const Count200ResponseSchema = t.Object({
  terminated_early: t.Optional(t.Boolean()),
  count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  _shards: CommonShardStatisticsSchema,
})

export const CreatePit200ResponseSchema = t.Object({
  pit_id: t.Optional(t.String()),
  _shards: t.Optional(CommonShardStatisticsSchema),
  creation_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const Create201ResponseSchema = CommonWriteResponseBaseSchema

export const DanglingIndicesDeleteDanglingIndex202ResponseSchema =
  CommonAcknowledgedResponseBaseSchema

export const DanglingIndicesImportDanglingIndex202ResponseSchema =
  CommonAcknowledgedResponseBaseSchema

export const DanglingIndicesListDanglingIndices200ResponseSchema = t.Intersect([
  NodesCommonNodesResponseBaseSchema,
  t.Object({
    cluster_name: t.Optional(CommonNameSchema),
    dangling_indices: t.Array(DanglingIndicesListDanglingIndicesDanglingIndexSchema),
  }),
])

export const DeleteAllPits200ResponseSchema = t.Object({
  pits: t.Optional(t.Array(CorePitDeletedPitSchema)),
})

export const DeleteByQueryRethrottle200ResponseSchema = TasksCommonTaskListResponseBaseSchema

export const DeleteByQuery200ResponseSchema = t.Union([
  CommonBulkByScrollResponseBaseSchema,
  t.Object({ task: t.Optional(CommonTaskIdSchema) }),
])

export const DeletePit200ResponseSchema = t.Object({
  pits: t.Optional(t.Array(CorePitDeletedPitSchema)),
})

export const DeleteScript200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const Delete200ResponseSchema = CommonWriteResponseBaseSchema

export const Delete404ResponseSchema = CommonWriteResponseBaseSchema

export const ExistsSource200ResponseSchema = t.Void()

export const ExistsSource404ResponseSchema = t.Void()

export const Exists200ResponseSchema = t.Void()

export const Exists404ResponseSchema = t.Void()

export const Explain200ResponseSchema = t.Object({
  _type: t.Optional(CommonTypeSchema),
  _index: CommonIndexNameSchema,
  _id: CommonIdSchema,
  matched: t.Boolean(),
  explanation: t.Optional(CoreExplainExplanationSchema),
  get: t.Optional(
    t.Intersect([CommonInlineGetSchema, t.Object({ _source: t.Optional(CommonTDocumentSchema) })]),
  ),
})

export const FieldCaps200ResponseSchema = t.Object({
  indices: CommonIndicesSchema,
  fields: t.Record(t.String(), t.Record(t.String(), CoreFieldCapsFieldCapabilitySchema)),
})

export const FlowFrameworkCreate201ResponseSchema = t.Object({
  workflow_id: t.String({ description: 'The ID of the workflow.' }),
})

export const FlowFrameworkCreate202ResponseSchema = t.Object({
  workflow_id: t.String({
    description: 'The ID of the workflow to be updated. Required for the PUT method.',
  }),
})

export const FlowFrameworkCreate400ResponseSchema = t.Union([
  FlowFrameworkErrorsInvalidParameterErrorSchema,
  FlowFrameworkErrorsConflictErrorSchema,
  FlowFrameworkErrorsMissingParameterErrorSchema,
  FlowFrameworkErrorsParameterConflictErrorSchema,
  FlowFrameworkErrorsMaxWorkflowsLimitErrorSchema,
  FlowFrameworkErrorsWorkflowSaveErrorSchema,
  FlowFrameworkErrorsWorkflowParsingErrorSchema,
  FlowFrameworkErrorsUnsupportedFieldUpdateErrorSchema,
  FlowFrameworkErrorsInvalidTemplateVersionErrorSchema,
  FlowFrameworkErrorsTemplateNameRequiredErrorSchema,
])

export const FlowFrameworkCreate403ResponseSchema =
  FlowFrameworkErrorsFlowFrameworkAPIDisabledErrorSchema

export const FlowFrameworkDelete200ResponseSchema = CommonWriteResponseBaseSchema

export const FlowFrameworkDelete400ResponseSchema = FlowFrameworkErrorsWorkFlowIdNullErrorSchema

export const FlowFrameworkDelete403ResponseSchema =
  FlowFrameworkErrorsFlowFrameworkAPIDisabledErrorSchema

export const FlowFrameworkDeprovision200ResponseSchema = FlowFrameworkCommonWorkflowIDResponseSchema

export const FlowFrameworkDeprovision202ResponseSchema =
  FlowFrameworkErrorsDeprovisioningErrorSchema

export const FlowFrameworkDeprovision403ResponseSchema = t.Union([
  FlowFrameworkErrorsFlowFrameworkAPIDisabledErrorSchema,
  FlowFrameworkErrorsDeprovisioningForbiddenErrorSchema,
])

export const FlowFrameworkDeprovision404ResponseSchema =
  FlowFrameworkErrorsTemplateNotFoundErrorSchema

export const FlowFrameworkGetStatus200ResponseSchema = t.Union([
  FlowFrameworkCommonWorkFlowStatusFullResponseSchema,
  FlowFrameworkCommonWorkFlowStatusDefaultResponseSchema,
])

export const FlowFrameworkGetStatus403ResponseSchema =
  FlowFrameworkErrorsFlowFrameworkAPIDisabledErrorSchema

export const FlowFrameworkGetStatus404ResponseSchema =
  FlowFrameworkErrorsTemplateNotFoundErrorSchema

export const FlowFrameworkGetSteps200ResponseSchema = FlowFrameworkCommonWorkflowStepsSchema

export const FlowFrameworkGetSteps400ResponseSchema =
  FlowFrameworkErrorsWorkflowStepsRetrieveErrorSchema

export const FlowFrameworkGetSteps403ResponseSchema =
  FlowFrameworkErrorsFlowFrameworkAPIDisabledErrorSchema

export const FlowFrameworkGet200ResponseSchema = FlowFrameworkCommonFlowFrameworkGetResponseSchema

export const FlowFrameworkGet404ResponseSchema = FlowFrameworkErrorsTemplateNotFoundErrorSchema

export const FlowFrameworkProvision200ResponseSchema = FlowFrameworkCommonWorkflowIDResponseSchema

export const FlowFrameworkProvision202ResponseSchema = FlowFrameworkCommonWorkflowIDResponseSchema

export const FlowFrameworkProvision400ResponseSchema = t.Union([
  FlowFrameworkErrorsWorkFlowIdNullErrorSchema,
  FlowFrameworkErrorsRequestBodyParsingFailedErrorSchema,
  FlowFrameworkErrorsInvalidRequestBodyFieldErrorSchema,
  FlowFrameworkErrorsDuplicateKeyErrorSchema,
])

export const FlowFrameworkProvision403ResponseSchema =
  FlowFrameworkErrorsFlowFrameworkAPIDisabledErrorSchema

export const FlowFrameworkSearchState200ResponseSchema =
  FlowFrameworkCommonWorkflowSearchStateResponseSchema

export const FlowFrameworkSearchState400ResponseSchema = FlowFrameworkErrorsBadRequestErrorSchema

export const FlowFrameworkSearchState403ResponseSchema =
  FlowFrameworkErrorsFlowFrameworkAPIDisabledErrorSchema

export const FlowFrameworkSearchState408ResponseSchema =
  FlowFrameworkErrorsRequestTimeoutErrorSchema

export const FlowFrameworkSearch200ResponseSchema = FlowFrameworkCommonWorkflowSearchResponseSchema

export const FlowFrameworkSearch400ResponseSchema = FlowFrameworkErrorsBadRequestErrorSchema

export const FlowFrameworkSearch403ResponseSchema =
  FlowFrameworkErrorsFlowFrameworkAPIDisabledErrorSchema

export const FlowFrameworkSearch408ResponseSchema = FlowFrameworkErrorsRequestTimeoutErrorSchema

export const FlowFrameworkUpdate201ResponseSchema = t.Object({
  workflow_id: t.String({
    description: 'The ID of the workflow to be updated. Required for the PUT method.',
  }),
})

export const FlowFrameworkUpdate400ResponseSchema = t.Union([
  FlowFrameworkErrorsInvalidParameterErrorSchema,
  FlowFrameworkErrorsConflictErrorSchema,
  FlowFrameworkErrorsMissingParameterErrorSchema,
  FlowFrameworkErrorsParameterConflictErrorSchema,
  FlowFrameworkErrorsMaxWorkflowsLimitErrorSchema,
  FlowFrameworkErrorsWorkflowSaveErrorSchema,
  FlowFrameworkErrorsInvalidTemplateVersionErrorSchema,
  FlowFrameworkErrorsUnsupportedFieldUpdateErrorSchema,
  FlowFrameworkErrorsWorkflowParsingErrorSchema,
])

export const FlowFrameworkUpdate404ResponseSchema = FlowFrameworkErrorsTemplateNotFoundErrorSchema

export const GeospatialDeleteIp2geoDatasource200ResponseSchema =
  CommonAcknowledgedResponseBaseSchema

export const GeospatialDeleteIp2geoDatasource404ResponseSchema = CommonErrorResponseBaseSchema

export const GeospatialGeojsonUploadPost200ResponseSchema =
  GeospatialCommonGeoSpatialGeojsonUploadResponseSchema

export const GeospatialGeojsonUploadPost400ResponseSchema = CommonErrorResponseBaseSchema

export const GeospatialGeojsonUploadPut200ResponseSchema =
  GeospatialCommonGeoSpatialGeojsonUploadResponseSchema

export const GeospatialGetIp2geoDatasource200ResponseSchema =
  GeospatialCommonGetDataSourceResponseSchema

export const GeospatialGetUploadStats200ResponseSchema = GeospatialCommonGeoSpatialUploadStatsSchema

export const GeospatialPutIp2geoDatasourceSettings200ResponseSchema =
  CommonAcknowledgedResponseBaseSchema

export const GeospatialPutIp2geoDatasourceSettings404ResponseSchema = CommonErrorResponseBaseSchema

export const GeospatialPutIp2geoDatasource200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const GeospatialPutIp2geoDatasource400ResponseSchema = CommonErrorResponseBaseSchema

export const GetAllPits200ResponseSchema = t.Object({
  pits: t.Optional(t.Array(CorePitPitDetailSchema)),
})

export const GetScriptContext200ResponseSchema = t.Object({
  contexts: t.Array(CoreGetScriptContextContextSchema),
})

export const GetScriptLanguages200ResponseSchema = t.Object({
  language_contexts: t.Array(CoreGetScriptLanguagesLanguageContextSchema),
  types_allowed: t.Array(t.String()),
})

export const GetScript200ResponseSchema = t.Object({
  _id: CommonIdSchema,
  found: t.Boolean(),
  script: t.Optional(CommonStoredScriptSchema),
})

export const GetSource200ResponseSchema = CommonTDocumentSchema

export const GetSource404ResponseSchema = CommonErrorResponseBaseSchema

export const Get200ResponseSchema = t.Intersect([
  CoreGetGetResultBaseSchema,
  t.Object({ _source: t.Optional(CommonTDocumentSchema) }),
])

export const Get404ResponseSchema = CoreGetGetResultSchema

export const Index200ResponseSchema = CommonWriteResponseBaseSchema

export const Index201ResponseSchema = CommonWriteResponseBaseSchema

export const IndicesAddBlock200ResponseSchema = t.Intersect([
  CommonAcknowledgedResponseBaseSchema,
  t.Object({
    shards_acknowledged: t.Boolean(),
    indices: t.Array(IndicesAddBlockIndicesBlockStatusSchema),
  }),
])

export const IndicesAnalyze200ResponseSchema = t.Object({
  detail: t.Optional(IndicesAnalyzeAnalyzeDetailSchema),
  tokens: t.Optional(t.Array(IndicesAnalyzeAnalyzeTokenSchema)),
})

export const IndicesClearCache200ResponseSchema = CommonShardsOperationResponseBaseSchema

export const IndicesClone200ResponseSchema = t.Intersect([
  CommonAcknowledgedResponseBaseSchema,
  t.Object({ shards_acknowledged: t.Boolean(), index: CommonIndexNameSchema }),
])

export const IndicesClose200ResponseSchema = t.Intersect([
  CommonAcknowledgedResponseBaseSchema,
  t.Object({
    indices: t.Record(t.String(), IndicesCloseCloseIndexResultSchema),
    shards_acknowledged: t.Boolean(),
  }),
])

export const IndicesCreateDataStream200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const IndicesCreate200ResponseSchema = t.Object({
  index: CommonIndexNameSchema,
  shards_acknowledged: t.Boolean(),
  acknowledged: t.Boolean(),
})

export const IndicesCreate400ResponseSchema = CommonErrorResponseBaseSchema

export const IndicesCreate500ResponseSchema = CommonErrorResponseBaseSchema

export const IndicesDataStreamsStats200ResponseSchema = t.Object({
  _shards: CommonShardStatisticsSchema,
  backing_indices: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Total number of backing indexes for the selected data streams.',
  }),
  data_stream_count: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Total number of selected data streams.',
  }),
  data_streams: t.Array(IndicesCommonDataStreamStatsSchema, {
    description: 'Contains statistics for the selected data streams.',
  }),
  total_store_size: t.Optional(CommonHumanReadableByteCountSchema),
  total_store_size_bytes: CommonByteCountSchema,
})

export const IndicesDeleteAlias200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const IndicesDeleteDataStream200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const IndicesDeleteIndexTemplate200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const IndicesDeleteTemplate200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const IndicesDelete200ResponseSchema = CommonIndicesResponseBaseSchema

export const IndicesDelete404ResponseSchema = CommonErrorResponseBaseSchema

export const IndicesExistsAlias200ResponseSchema = t.Void()

export const IndicesExistsAlias404ResponseSchema = t.Void()

export const IndicesExistsIndexTemplate200ResponseSchema = t.Void()

export const IndicesExistsTemplate200ResponseSchema = t.Void()

export const IndicesExists200ResponseSchema = t.Void()

export const IndicesExists404ResponseSchema = t.Void()

export const IndicesFlush200ResponseSchema = CommonShardsOperationResponseBaseSchema

export const IndicesForcemerge200ResponseSchema = t.Intersect([
  CommonShardsOperationResponseBaseSchema,
  t.Object({
    task: t.Optional(
      t.String({
        description:
          'Task contains a task id returned when `wait_for_completion=false`,\nyou can use the `task_id` to get the status of the task at _tasks/<task_id>.',
      }),
    ),
  }),
])

export const IndicesGetAlias200ResponseSchema = t.Record(
  t.String(),
  IndicesGetAliasIndexAliasesSchema,
)

export const IndicesGetAlias404ResponseSchema = t.Void()

export const IndicesGetDataStream200ResponseSchema = t.Object({
  data_streams: t.Array(IndicesCommonDataStreamSchema),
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
  IndicesCommonIndexStateSchema,
)

export const IndicesGetTemplate200ResponseSchema = t.Record(
  t.String(),
  IndicesCommonTemplateMappingSchema,
)

export const IndicesGetUpgrade200ResponseSchema = IndicesCommonIndexGetUpgradeStatusSchema

export const IndicesGet200ResponseSchema = t.Record(t.String(), IndicesCommonIndexStateSchema)

export const IndicesOpen200ResponseSchema = t.Union([
  t.Object({ task: t.Optional(CommonTaskIdSchema) }, { additionalProperties: false }),
  t.Object(
    { acknowledged: t.Boolean(), shards_acknowledged: t.Boolean() },
    { additionalProperties: false },
  ),
])

export const IndicesPutAlias200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const IndicesPutIndexTemplate200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const IndicesPutMapping200ResponseSchema = CommonIndicesResponseBaseSchema

export const IndicesPutSettings200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const IndicesPutTemplate200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const IndicesRecovery200ResponseSchema = t.Record(
  t.String(),
  IndicesRecoveryRecoveryStatusSchema,
)

export const IndicesRefresh200ResponseSchema = CommonShardsOperationResponseBaseSchema

export const IndicesResolveIndex200ResponseSchema = t.Object({
  indices: t.Array(IndicesResolveIndexResolveIndexItemSchema),
  aliases: t.Array(IndicesResolveIndexResolveIndexAliasItemSchema),
  data_streams: t.Array(IndicesResolveIndexResolveIndexDataStreamsItemSchema),
})

export const IndicesRollover200ResponseSchema = t.Intersect([
  CommonAcknowledgedResponseBaseSchema,
  t.Object({
    conditions: t.Record(t.String(), t.Boolean()),
    dry_run: t.Boolean(),
    new_index: t.String(),
    old_index: t.String(),
    rolled_over: t.Boolean(),
    shards_acknowledged: t.Boolean(),
  }),
])

export const IndicesSegments200ResponseSchema = t.Object({
  indices: t.Record(t.String(), IndicesSegmentsIndexSegmentSchema),
  _shards: CommonShardStatisticsSchema,
})

export const IndicesShardStores200ResponseSchema = t.Object({
  indices: t.Record(t.String(), IndicesShardStoresIndicesShardStoresSchema),
})

export const IndicesShrink200ResponseSchema = t.Intersect([
  CommonAcknowledgedResponseBaseSchema,
  t.Object({ shards_acknowledged: t.Boolean(), index: CommonIndexNameSchema }),
])

export const IndicesSimulateIndexTemplate200ResponseSchema = t.Object({
  overlapping: t.Optional(t.Array(IndicesSimulateTemplateOverlappingSchema)),
  template: t.Optional(IndicesSimulateTemplateTemplateSchema),
})

export const IndicesSimulateTemplate200ResponseSchema = t.Object({
  overlapping: t.Optional(t.Array(IndicesSimulateTemplateOverlappingSchema)),
  template: IndicesSimulateTemplateTemplateSchema,
})

export const IndicesSplit200ResponseSchema = t.Intersect([
  CommonAcknowledgedResponseBaseSchema,
  t.Object({ shards_acknowledged: t.Boolean(), index: CommonIndexNameSchema }),
])

export const IndicesStats200ResponseSchema = t.Object({
  _shards: CommonShardStatisticsSchema,
  _all: IndicesStatsAllIndicesStatsSchema,
  indices: t.Optional(t.Record(t.String(), IndicesStatsIndicesStatsSchema)),
})

export const IndicesUpdateAliases200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const IndicesUpgrade200ResponseSchema = t.Intersect([
  CommonShardsOperationResponseBaseSchema,
  t.Object({
    upgraded_indices: t.Optional(t.Record(t.String(), IndicesCommonUpgradeVersionStatusSchema)),
  }),
])

export const IndicesValidateQuery200ResponseSchema = t.Object({
  explanations: t.Optional(t.Array(IndicesValidateQueryIndicesValidationExplanationSchema)),
  _shards: t.Optional(CommonShardStatisticsSchema),
  valid: t.Boolean(),
  error: t.Optional(t.String()),
})

export const Info200ResponseSchema = t.Object({
  cluster_name: CommonNameSchema,
  cluster_uuid: CommonUuidSchema,
  name: CommonNameSchema,
  tagline: t.String(),
  version: CommonOpenSearchVersionInfoSchema,
})

export const IngestDeletePipeline200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const IngestGetPipeline200ResponseSchema = t.Record(t.String(), IngestCommonPipelineSchema)

export const IngestProcessorGrok200ResponseSchema = t.Object({
  patterns: t.Record(t.String(), t.String()),
})

export const IngestPutPipeline200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const IngestSimulate200ResponseSchema = t.Object({
  docs: t.Array(IngestSimulatePipelineSimulationSchema),
})

export const IngestionGetState200ResponseSchema = IngestionCommonGetIngestionStateResponseSchema

export const IngestionPause200ResponseSchema = IngestionCommonPauseIngestionResponseSchema

export const IngestionResume200ResponseSchema = IngestionCommonResumeIngestionResponseSchema

export const InsightsTopQueries200ResponseSchema = InsightsCommonTopQueriesResponseSchema

export const IsmAddPolicy200ResponseSchema = IsmCommonChangeResponseSchema

export const IsmChangePolicy200ResponseSchema = IsmCommonChangeResponseSchema

export const IsmDeletePolicy200ResponseSchema = CommonWriteResponseBaseSchema

export const IsmExistsPolicy200ResponseSchema = t.Unknown()

export const IsmExistsPolicy404ResponseSchema = t.Unknown()

export const IsmExplainPolicy200ResponseSchema = IsmCommonExplainIndexResponseSchema

export const IsmGetPolicies200ResponseSchema = IsmCommonGetPoliciesResponseSchema

export const IsmGetPolicy200ResponseSchema = IsmCommonPolicyWithMetadataSchema

export const IsmPutPolicies200ResponseSchema = IsmCommonPutPolicyResponseSchema

export const IsmPutPolicy200ResponseSchema = IsmCommonPutPolicyResponseSchema

export const IsmPutPolicy201ResponseSchema = IsmCommonPutPolicyResponseSchema

export const IsmRefreshSearchAnalyzers200ResponseSchema =
  IsmCommonRefreshSearchAnalyzersResponseSchema

export const IsmRemovePolicy200ResponseSchema = IsmCommonChangeResponseSchema

export const IsmRetryIndex200ResponseSchema = IsmCommonChangeResponseSchema

export const KnnDeleteModel200ResponseSchema = KnnCommonDeletedModelSchema

export const KnnGetModel200ResponseSchema = t.Object({})

export const KnnSearchModels200ResponseSchema = t.Intersect([
  CoreSearchSearchResultJsonValueSchema,
  t.Object({}),
])

export const KnnStats200ResponseSchema = KnnCommonStatsSchema

export const KnnTrainModel200ResponseSchema = t.Object({ model_id: t.String() })

export const KnnWarmup200ResponseSchema = CommonShardsOperationResponseBaseSchema

export const ListHelp200ResponseSchema = t.Void()

export const ListIndices200ResponseSchema = t.Object({
  next_token: t.Optional(t.Union([t.String(), t.Null()])),
  indices: t.Optional(t.Array(CatIndicesIndicesRecordSchema)),
})

export const ListShards200ResponseSchema = t.Object({
  next_token: t.Optional(t.Union([t.String(), t.Null()])),
  shards: t.Optional(t.Array(CatShardsShardsRecordSchema)),
})

export const LtrAddFeaturesToSetByQuery200ResponseSchema = CommonWriteResponseBaseSchema

export const LtrAddFeaturesToSetByQuery201ResponseSchema = CommonWriteResponseBaseSchema

export const LtrAddFeaturesToSetByQuery400ResponseSchema = CommonErrorResponseBaseSchema

export const LtrAddFeaturesToSetByQuery404ResponseSchema = LtrCommonNotFoundResponseSchema

export const LtrAddFeaturesToSetByQuery409ResponseSchema = CommonErrorResponseBaseSchema

export const LtrAddFeaturesToSet200ResponseSchema = CommonWriteResponseBaseSchema

export const LtrAddFeaturesToSet201ResponseSchema = CommonWriteResponseBaseSchema

export const LtrAddFeaturesToSet400ResponseSchema = CommonErrorResponseBaseSchema

export const LtrAddFeaturesToSet404ResponseSchema = LtrCommonNotFoundResponseSchema

export const LtrAddFeaturesToSet409ResponseSchema = CommonErrorResponseBaseSchema

export const LtrCacheStats200ResponseSchema = LtrCommonCacheStatsResponseSchema

export const LtrClearCache200ResponseSchema = LtrCommonAcknowledgedResponseSchema

export const LtrCreateDefaultStore200ResponseSchema = LtrCommonAcknowledgedResponseSchema

export const LtrCreateFeature200ResponseSchema = CommonWriteResponseBaseSchema

export const LtrCreateFeature201ResponseSchema = CommonWriteResponseBaseSchema

export const LtrCreateFeature409ResponseSchema = CommonErrorResponseBaseSchema

export const LtrCreateFeatureset200ResponseSchema = CommonWriteResponseBaseSchema

export const LtrCreateFeatureset201ResponseSchema = CommonWriteResponseBaseSchema

export const LtrCreateFeatureset409ResponseSchema = CommonErrorResponseBaseSchema

export const LtrCreateModelFromSet200ResponseSchema = CommonWriteResponseBaseSchema

export const LtrCreateModelFromSet201ResponseSchema = CommonWriteResponseBaseSchema

export const LtrCreateModelFromSet405ResponseSchema = CommonErrorResponseBaseSchema

export const LtrCreateModel200ResponseSchema = CommonWriteResponseBaseSchema

export const LtrCreateModel201ResponseSchema = CommonWriteResponseBaseSchema

export const LtrCreateModel409ResponseSchema = CommonErrorResponseBaseSchema

export const LtrCreateStore200ResponseSchema = LtrCommonAcknowledgedResponseSchema

export const LtrDeleteDefaultStore200ResponseSchema = LtrCommonAcknowledgedResponseSchema

export const LtrDeleteFeature200ResponseSchema = CommonWriteResponseBaseSchema

export const LtrDeleteFeature404ResponseSchema = CommonErrorResponseBaseSchema

export const LtrDeleteFeatureset200ResponseSchema = CommonWriteResponseBaseSchema

export const LtrDeleteFeatureset404ResponseSchema = LtrCommonNotFoundResponseSchema

export const LtrDeleteModel200ResponseSchema = CommonWriteResponseBaseSchema

export const LtrDeleteModel404ResponseSchema = LtrCommonNotFoundResponseSchema

export const LtrDeleteStore200ResponseSchema = LtrCommonAcknowledgedResponseSchema

export const LtrGetFeature200ResponseSchema = t.Object({})

export const LtrGetFeature404ResponseSchema = LtrCommonNotFoundResponseSchema

export const LtrGetFeatureset200ResponseSchema = t.Object({})

export const LtrGetFeatureset404ResponseSchema = LtrCommonNotFoundResponseSchema

export const LtrGetModel200ResponseSchema = t.Object({})

export const LtrGetModel404ResponseSchema = LtrCommonNotFoundResponseSchema

export const LtrGetStore200ResponseSchema = LtrCommonStoreExistsResponseSchema

export const LtrGetStore404ResponseSchema = LtrCommonStoreExistsResponseSchema

export const LtrListStores200ResponseSchema = LtrCommonListStoresResponseSchema

export const LtrSearchFeatures200ResponseSchema = t.Intersect([
  CoreSearchSearchResultJsonValueSchema,
  t.Object({}),
])

export const LtrSearchFeaturesets200ResponseSchema = t.Intersect([
  CoreSearchSearchResultJsonValueSchema,
  t.Object({}),
])

export const LtrSearchModels200ResponseSchema = t.Intersect([
  CoreSearchSearchResultJsonValueSchema,
  t.Object({}),
])

export const LtrStats200ResponseSchema = LtrCommonStatsSchema

export const LtrUpdateFeature200ResponseSchema = CommonWriteResponseBaseSchema

export const LtrUpdateFeature404ResponseSchema = LtrCommonNotFoundResponseSchema

export const LtrUpdateFeature409ResponseSchema = CommonErrorResponseBaseSchema

export const LtrUpdateFeatureset200ResponseSchema = CommonWriteResponseBaseSchema

export const LtrUpdateFeatureset404ResponseSchema = LtrCommonNotFoundResponseSchema

export const LtrUpdateFeatureset409ResponseSchema = CommonErrorResponseBaseSchema

export const Mget200ResponseSchema = t.Object({ docs: t.Array(CoreMgetResponseItemSchema) })

export const MlAddAgenticMemory200ResponseSchema = t.Object({
  session_id: t.Optional(t.String({ description: 'Session ID associated with the memory.' })),
  working_memory_id: t.Optional(
    t.String({ description: 'The ID for the creating working memory entry.' }),
  ),
})

export const MlChunkModel200ResponseSchema = t.Object({
  status: t.String({ description: 'The status of the chunk upload operation.' }),
})

export const MlCreateConnector200ResponseSchema = t.Object({ connector_id: t.Optional(t.String()) })

export const MlCreateController200ResponseSchema = t.Object({
  model_id: t.Optional(CommonNameSchema),
  status: t.Optional(MlCommonStatusSchema),
})

export const MlCreateMemoryContainerSession200ResponseSchema = t.Object({
  session_id: t.Optional(t.String({ description: 'The ID of the created session.' })),
  status: t.Optional(t.String({ description: 'Satus of the creation operation.' })),
})

export const MlCreateMemoryContainer200ResponseSchema = t.Object({
  status: t.Optional(t.String()),
  memory_container_id: t.Optional(t.String()),
})

export const MlCreateMemory200ResponseSchema = t.Object({ memory_id: CommonNameSchema })

export const MlCreateMessage200ResponseSchema = t.Object({ message_id: CommonNameSchema })

export const MlCreateModelMeta200ResponseSchema = t.Object({
  status: t.String(),
  model_id: t.String(),
})

export const MlDeleteAgent200ResponseSchema = CommonWriteResponseBaseSchema

export const MlDeleteAgenticMemoryQuery200ResponseSchema = MlCommonDeleteAgenticMemoryResponseSchema

export const MlDeleteAgenticMemory200ResponseSchema = CommonWriteResponseBaseSchema

export const MlDeleteConnector200ResponseSchema = CommonWriteResponseBaseSchema

export const MlDeleteController200ResponseSchema = CommonWriteResponseBaseSchema

export const MlDeleteMemoryContainer200ResponseSchema = CommonWriteResponseBaseSchema

export const MlDeleteMemory200ResponseSchema = t.Object({
  success: t.Boolean({ description: 'Whether the memory was deleted successfully.' }),
})

export const MlDeleteModelGroup200ResponseSchema = CommonWriteResponseBaseSchema

export const MlDeleteModel200ResponseSchema = CommonWriteResponseBaseSchema

export const MlDeleteTask200ResponseSchema = CommonWriteResponseBaseSchema

export const MlDeployModel200ResponseSchema = t.Object({
  status: t.String(),
  task_id: t.String(),
  task_type: t.Optional(t.String()),
})

export const MlExecuteAgentStream200ResponseSchema = t.Void()

export const MlExecuteAgent200ResponseSchema = MlCommonPredictResponseSchema

export const MlExecuteAlgorithm200ResponseSchema = MlCommonExecuteAlgorithmResponseSchema

export const MlExecuteTool200ResponseSchema = MlCommonExecuteToolResponseSchema

export const MlGetAgent200ResponseSchema = MlCommonGetAgentResponseSchema

export const MlGetAgenticMemory200ResponseSchema = MlCommonGetAgenticMemoryResponseSchema

export const MlGetAllMemories200ResponseSchema = t.Object({
  memories: t.Array(MlCommonMemorySchema),
  next_token: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the next memory after the last memory in the returned list.',
    }),
  ),
})

export const MlGetAllMessages200ResponseSchema = t.Object({
  messages: t.Array(MlCommonMessageSchema),
  next_token: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the next message after the last message in the returned list.',
    }),
  ),
})

export const MlGetAllTools200ResponseSchema = t.Array(MlCommonToolSchema)

export const MlGetConnector200ResponseSchema = MlCommonGetConnectorResponseSchema

export const MlGetController200ResponseSchema = t.Object({
  user_rate_limiter: t.Optional(t.Record(t.String(), MlCommonRateLimiterSchema)),
  model_id: t.Optional(CommonNameSchema),
})

export const MlGetMemoryContainer200ResponseSchema = MlCommonGetMemoryContainerResponseSchema

export const MlGetMemory200ResponseSchema = MlCommonMemorySchema

export const MlGetMessageTraces200ResponseSchema = t.Object({
  traces: t.Array(MlCommonMessageSchema),
  next_token: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const MlGetMessage200ResponseSchema = MlCommonMessageSchema

export const MlGetModelGroup200ResponseSchema = MlCommonModelGroupSchema

export const MlGetModel200ResponseSchema = MlCommonModelSchema

export const MlGetProfileModels200ResponseSchema = MlCommonGetProfileResponseSchema

export const MlGetProfileTasks200ResponseSchema = MlCommonGetProfileResponseSchema

export const MlGetProfile200ResponseSchema = MlCommonGetProfileResponseSchema

export const MlGetStats200ResponseSchema = MlCommonGetStatsResponseSchema

export const MlGetTask200ResponseSchema = MlCommonTaskSchema

export const MlGetTool200ResponseSchema = MlCommonToolSchema

export const MlLoadModel200ResponseSchema = t.Object({
  status: t.String(),
  task_id: t.String(),
  task_type: MlCommonMlTaskTypeSchema,
})

export const MlPredictModelStream200ResponseSchema = t.Void()

export const MlPredictModel200ResponseSchema = MlCommonPredictModelResponseSchema

export const MlPredict200ResponseSchema = MlCommonPredictResponseSchema

export const MlRegisterAgents200ResponseSchema = t.Object({ agent_id: t.Optional(t.String()) })

export const MlRegisterModelGroup200ResponseSchema = MlCommonModelGroupRegistrationSchema

export const MlRegisterModelMeta200ResponseSchema = t.Object({
  status: t.String(),
  model_id: t.String(),
})

export const MlRegisterModel200ResponseSchema = t.Object({
  status: t.String(),
  task_id: t.String(),
  model_id: t.Optional(t.String()),
})

export const MlSearchAgenticMemory200ResponseSchema = MlCommonSearchResponseSchema

export const MlSearchAgents200ResponseSchema = MlCommonSearchResponseSchema

export const MlSearchConnectors200ResponseSchema = MlCommonSearchResponseSchema

export const MlSearchMemoryContainer200ResponseSchema = MlCommonSearchResponseSchema

export const MlSearchMemory200ResponseSchema = MlCommonSearchResponseSchema

export const MlSearchMessage200ResponseSchema = MlCommonSearchResponseSchema

export const MlSearchModelGroup200ResponseSchema = MlCommonSearchResponseSchema

export const MlSearchModels200ResponseSchema = MlCommonSearchResponseSchema

export const MlSearchTasks200ResponseSchema = MlCommonSearchResponseSchema

export const MlTrainPredict200ResponseSchema = MlCommonTrainPredictResponseSchema

export const MlTrain200ResponseSchema = MlCommonTrainResponseSchema

export const MlUndeployModel200ResponseSchema = MlCommonUndeployModelResponseSchema

export const MlUnloadModel200ResponseSchema = MlCommonUnloadModelResponseSchema

export const MlUpdateAgenticMemory200ResponseSchema = CommonWriteResponseBaseSchema

export const MlUpdateConnector200ResponseSchema = CommonWriteResponseBaseSchema

export const MlUpdateController200ResponseSchema = CommonWriteResponseBaseSchema

export const MlUpdateMemoryContainer200ResponseSchema = CommonWriteResponseBaseSchema

export const MlUpdateMemory200ResponseSchema = CommonWriteResponseBaseSchema

export const MlUpdateMessage200ResponseSchema = CommonWriteResponseBaseSchema

export const MlUpdateModelGroup200ResponseSchema = MlCommonUpdateModelGroupResponseSchema

export const MlUpdateModel200ResponseSchema = CommonWriteResponseBaseSchema

export const MlUploadChunk200ResponseSchema = t.Object({
  status: t.String({ description: 'The status of the chunk upload operation.' }),
})

export const MlUploadModel200ResponseSchema = t.Object({ status: t.String(), task_id: t.String() })

export const MsearchTemplate200ResponseSchema = CoreMsearchMultiSearchResultSchema

export const Msearch200ResponseSchema = CoreMsearchMultiSearchResultSchema

export const Mtermvectors200ResponseSchema = t.Object({
  docs: t.Array(CoreMtermvectorsTermVectorsResultSchema),
})

export const NeuralStats200ResponseSchema = NeuralCommonNeuralStatsSchema

export const NodesHotThreads200ResponseSchema = t.Void()

export const NodesInfo200ResponseSchema = t.Intersect(
  [
    NodesCommonNodesResponseBaseSchema,
    t.Object({
      cluster_name: CommonNameSchema,
      nodes: t.Record(t.String(), NodesInfoNodeInfoSchema),
    }),
  ],
  { description: 'The response containing node information.' },
)

export const NodesReloadSecureSettings200ResponseSchema = t.Intersect(
  [
    NodesCommonNodesResponseBaseSchema,
    t.Object({
      cluster_name: CommonNameSchema,
      nodes: t.Record(t.String(), NodesReloadSecureSettingsNodeReloadResultSchema),
    }),
  ],
  { description: 'The response containing secure settings reload results.' },
)

export const NodesStats200ResponseSchema = t.Intersect(
  [
    NodesCommonNodesResponseBaseSchema,
    t.Object({
      cluster_name: t.Optional(CommonNameSchema),
      nodes: t.Record(t.String(), NodesStatsStatsSchema),
    }),
  ],
  { description: 'The response containing node statistics.' },
)

export const NodesUsage200ResponseSchema = t.Intersect(
  [
    NodesCommonNodesResponseBaseSchema,
    t.Object({
      cluster_name: CommonNameSchema,
      nodes: t.Record(t.String(), NodesUsageNodeUsageSchema),
    }),
  ],
  { description: 'The response containing node usage information.' },
)

export const NotificationsCreateConfig200ResponseSchema = t.Object({
  config_id: t.Optional(t.String()),
})

export const NotificationsDeleteConfig200ResponseSchema =
  NotificationsCommonDeleteConfigsResponseSchema

export const NotificationsDeleteConfigs200ResponseSchema =
  NotificationsCommonDeleteConfigsResponseSchema

export const NotificationsGetConfig200ResponseSchema = NotificationsCommonGetConfigsResponseSchema

export const NotificationsGetConfigs200ResponseSchema = NotificationsCommonGetConfigsResponseSchema

export const NotificationsListChannels200ResponseSchema = t.Object({
  start_index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_hits: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_hit_relation: t.Optional(NotificationsCommonTotalHitRelationSchema),
  channel_list: t.Optional(t.Array(NotificationsCommonNotificationChannelSchema)),
})

export const NotificationsListFeatures200ResponseSchema = t.Object({
  allowed_config_type_list: t.Optional(t.Array(NotificationsCommonNotificationConfigTypeSchema)),
  plugin_features: t.Optional(NotificationsCommonNotificationsPluginFeaturesMapSchema),
})

export const NotificationsSendTest200ResponseSchema = t.Object({
  event_source: t.Optional(NotificationsCommonEventSourceSchema),
  status_list: t.Optional(t.Array(NotificationsCommonEventStatusSchema)),
})

export const NotificationsUpdateConfig200ResponseSchema = t.Object({
  config_id: t.Optional(t.String()),
})

export const ObservabilityCreateObject200ResponseSchema = t.Object({
  objectId: t.Optional(t.String()),
})

export const ObservabilityDeleteObject200ResponseSchema = t.Object({
  deleteResponseList: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'The list of deletion response for each object.',
    }),
  ),
})

export const ObservabilityDeleteObject404ResponseSchema = CommonErrorResponseBaseSchema

export const ObservabilityDeleteObjects200ResponseSchema = t.Object({
  deleteResponseList: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'The list of deletion responses for each object.',
    }),
  ),
})

export const ObservabilityDeleteObjects404ResponseSchema = CommonErrorResponseBaseSchema

export const ObservabilityGetLocalstats200ResponseSchema = t.Void()

export const ObservabilityGetObject200ResponseSchema =
  ObservabilityCommonObservabilityObjectListSchema

export const ObservabilityGetObject404ResponseSchema = CommonErrorResponseBaseSchema

export const ObservabilityListObjects200ResponseSchema =
  ObservabilityCommonObservabilityObjectListSchema

export const ObservabilityUpdateObject200ResponseSchema = t.Object({
  objectId: t.Optional(
    t.String({ description: 'The unique identifier of the updated observability object.' }),
  ),
})

export const ObservabilityUpdateObject404ResponseSchema = CommonErrorResponseBaseSchema

export const Ping200ResponseSchema = t.Void()

export const PplExplain200ResponseSchema = SqlCommonExplainResponseSchema

export const PplGetStats200ResponseSchema = t.Void()

export const PplPostStats200ResponseSchema = t.Void()

export const PplQuery200ResponseSchema = SqlCommonQueryResponseSchema

export const PutScript200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const QueryDatasourceDelete204ResponseSchema = t.Object({})

export const QueryDatasourceDelete404ResponseSchema = CommonErrorResponseBaseSchema

export const QueryDatasourceRetrieve200ResponseSchema = QueryCommonDataSourceRetrieveSchema

export const QueryDatasourceRetrieve404ResponseSchema = CommonErrorResponseBaseSchema

export const QueryDatasourcesCreate201ResponseSchema = t.String()

export const QueryDatasourcesList200ResponseSchema = QueryCommonDataSourceListSchema

export const QueryDatasourcesUpdate200ResponseSchema = t.String()

export const QueryDatasourcesUpdate404ResponseSchema = CommonErrorResponseBaseSchema

export const RankEval200ResponseSchema = t.Object({
  metric_score: t.Number({
    format: 'double',
    description: 'The overall evaluation quality calculated by the defined metric',
  }),
  details: t.Record(t.String(), CoreRankEvalRankEvalMetricDetailSchema, {
    description:
      'The details section contains one entry for every query in the original requests section, keyed by the search request id',
  }),
  failures: t.Object({}),
})

export const ReindexRethrottle200ResponseSchema = t.Object({
  nodes: t.Record(t.String(), CoreReindexRethrottleReindexNodeSchema),
})

export const Reindex200ResponseSchema = t.Union([
  CommonBulkByScrollResponseBaseSchema,
  t.Object({ task: t.Optional(CommonTaskIdSchema) }),
])

export const RemoteStoreRestore200ResponseSchema = t.Object({
  accepted: t.Optional(t.Boolean()),
  remote_store: t.Optional(RemoteStoreCommonRemoteStoreRestoreInfoSchema),
})

export const RenderSearchTemplate200ResponseSchema = t.Object({ template_output: t.Object({}) })

export const ReplicationAutofollowStats200ResponseSchema = ReplicationCommonAutoFollowStatusSchema

export const ReplicationCreateReplicationRule200ResponseSchema =
  CommonAcknowledgedResponseBaseSchema

export const ReplicationDeleteReplicationRule200ResponseSchema =
  CommonAcknowledgedResponseBaseSchema

export const ReplicationFollowerStats200ResponseSchema = ReplicationCommonFollowerStatusSchema

export const ReplicationLeaderStats200ResponseSchema = ReplicationCommonLeaderStatusSchema

export const ReplicationPause200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const ReplicationResume200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const ReplicationStart200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const ReplicationStatus200ResponseSchema = ReplicationCommonStatusSchema

export const ReplicationStop200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const ReplicationUpdateSettings200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const RollupsDelete200ResponseSchema = CommonWriteResponseBaseSchema

export const RollupsExplain200ResponseSchema = RollupsCommonExplainEntitiesSchema

export const RollupsGet200ResponseSchema = RollupsCommonRollupEntitySchema

export const RollupsPut201ResponseSchema = RollupsCommonRollupEntitySchema

export const RollupsStart200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const RollupsStop200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const ScriptsPainlessExecute200ResponseSchema = t.Object({ result: CommonTResultSchema })

export const Scroll200ResponseSchema = CoreSearchSearchResponseSchema

export const SearchPipelineDelete200ResponseSchema = t.Object({
  acknowledged: t.Optional(t.Boolean()),
})

export const SearchPipelineGet200ResponseSchema = SearchPipelineCommonSearchPipelineMapSchema

export const SearchPipelinePut200ResponseSchema = t.Object({
  acknowledged: t.Optional(t.Boolean()),
})

export const SearchRelevanceDeleteExperiments200ResponseSchema = CommonWriteResponseBaseSchema

export const SearchRelevanceDeleteJudgments200ResponseSchema = CommonWriteResponseBaseSchema

export const SearchRelevanceDeleteQuerySets200ResponseSchema = CommonWriteResponseBaseSchema

export const SearchRelevanceDeleteScheduledExperiments200ResponseSchema =
  CommonWriteResponseBaseSchema

export const SearchRelevanceDeleteSearchConfigurations200ResponseSchema =
  CommonWriteResponseBaseSchema

export const SearchRelevanceGetExperiments200ResponseSchema = CoreSearchSearchResultSchema

export const SearchRelevanceGetJudgments200ResponseSchema = CoreSearchSearchResultSchema

export const SearchRelevanceGetNodeStats200ResponseSchema = t.Intersect([
  NodesCommonNodesResponseBaseSchema,
  t.Object({
    cluster_name: t.Optional(CommonNameSchema),
    info: t.Optional(t.Object({})),
    all_nodes: t.Optional(t.Object({})),
    nodes: t.Object({}),
  }),
])

export const SearchRelevanceGetQuerySets200ResponseSchema = CoreSearchSearchResultSchema

export const SearchRelevanceGetScheduledExperiments200ResponseSchema = CoreSearchSearchResultSchema

export const SearchRelevanceGetSearchConfigurations200ResponseSchema = CoreSearchSearchResultSchema

export const SearchRelevanceGetStats200ResponseSchema = t.Intersect([
  NodesCommonNodesResponseBaseSchema,
  t.Object({
    cluster_name: t.Optional(CommonNameSchema),
    info: t.Optional(t.Object({})),
    all_nodes: t.Optional(t.Object({})),
    nodes: t.Object({}),
  }),
])

export const SearchRelevancePostQuerySets200ResponseSchema =
  SearchRelevanceCommonPostQuerySetsResponseSchema

export const SearchRelevancePostScheduledExperiments200ResponseSchema =
  SearchRelevanceCommonPostScheduledExperimentsResponseSchema

export const SearchRelevancePutExperiments200ResponseSchema =
  SearchRelevanceCommonPutExperimentResponseSchema

export const SearchRelevancePutJudgments200ResponseSchema =
  SearchRelevanceCommonPutJudgmentsResponseSchema

export const SearchRelevancePutQuerySets200ResponseSchema =
  SearchRelevanceCommonPutQuerySetsResponseSchema

export const SearchRelevancePutSearchConfigurations200ResponseSchema =
  SearchRelevanceCommonPutSearchConfigurationResponseSchema

export const SearchShards200ResponseSchema = t.Object({
  nodes: t.Record(t.String(), CommonNodeAttributesSchema),
  shards: t.Array(t.Array(CommonNodeShardSchema)),
  indices: t.Record(t.String(), CoreSearchShardsShardStoreIndexSchema),
})

export const SearchTemplate200ResponseSchema = t.Intersect([
  CoreSearchSearchResultSchema,
  t.Object({
    status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
])

export const Search200ResponseSchema = CoreSearchSearchResponseSchema

export const Search400ResponseSchema = CommonErrorResponseBaseSchema

export const Search404ResponseSchema = CommonErrorResponseBaseSchema

export const SecurityAnalyticsGetAlerts200ResponseSchema =
  SecurityAnalyticsAlertsGetAlertsResponseSchema

export const SecurityAnalyticsGetFindings200ResponseSchema =
  SecurityAnalyticsFindingsGetFindingsResponseSchema

export const SecurityAnalyticsSearchFindingCorrelations200ResponseSchema =
  SecurityAnalyticsFindingsSearchFindingCorrelationsResponseSchema

export const SecurityAuthinfo200ResponseSchema = SecurityCommonAuthInfoSchema

export const SecurityAuthinfo500ResponseSchema = SecurityCommonInternalServerErrorSchema

export const SecurityAuthtoken200ResponseSchema = SecurityCommonOkSchema

export const SecurityCache405ResponseSchema = SecurityCommonClientErrorSchema

export const SecurityCache501ResponseSchema = SecurityCommonErrorSchema

export const SecurityChangePassword200ResponseSchema = SecurityCommonOkSchema

export const SecurityChangePassword403ResponseSchema = SecurityCommonErrorSchema

export const SecurityConfigUpgradeCheck200ResponseSchema = SecurityCommonUpgradeCheckSchema

export const SecurityConfigUpgradePerform200ResponseSchema = SecurityCommonUpgradePerformSchema

export const SecurityConfigUpgradePerform400ResponseSchema = SecurityCommonErrorSchema

export const SecurityCreateActionGroup200ResponseSchema = SecurityCommonOkSchema

export const SecurityCreateActionGroup201ResponseSchema = SecurityCommonCreatedSchema

export const SecurityCreateAllowlist200ResponseSchema = SecurityCommonAllowListConfigSchema

export const SecurityCreateAllowlist403ResponseSchema = SecurityCommonErrorSchema

export const SecurityCreateRoleMapping200ResponseSchema = SecurityCommonOkSchema

export const SecurityCreateRoleMapping201ResponseSchema = SecurityCommonCreatedSchema

export const SecurityCreateRole200ResponseSchema = SecurityCommonOkSchema

export const SecurityCreateRole201ResponseSchema = SecurityCommonCreatedSchema

export const SecurityCreateTenant200ResponseSchema = SecurityCommonOkSchema

export const SecurityCreateTenant201ResponseSchema = SecurityCommonCreatedSchema

export const SecurityCreateTenant400ResponseSchema = SecurityCommonErrorSchema

export const SecurityCreateUpdateTenancyConfig200ResponseSchema =
  SecurityCommonMultiTenancyConfigSchema

export const SecurityCreateUpdateTenancyConfig400ResponseSchema = SecurityCommonErrorSchema

export const SecurityCreateUserLegacy200ResponseSchema = SecurityCommonOkSchema

export const SecurityCreateUserLegacy201ResponseSchema = SecurityCommonCreatedSchema

export const SecurityCreateUser200ResponseSchema = SecurityCommonOkSchema

export const SecurityCreateUser201ResponseSchema = SecurityCommonCreatedSchema

export const SecurityDeleteActionGroup200ResponseSchema = SecurityCommonOkSchema

export const SecurityDeleteDistinguishedName200ResponseSchema = SecurityCommonOkSchema

export const SecurityDeleteDistinguishedName400ResponseSchema = SecurityCommonErrorSchema

export const SecurityDeleteDistinguishedName403ResponseSchema = SecurityCommonErrorSchema

export const SecurityDeleteRoleMapping200ResponseSchema = SecurityCommonOkSchema

export const SecurityDeleteRole200ResponseSchema = SecurityCommonOkSchema

export const SecurityDeleteTenant200ResponseSchema = SecurityCommonOkSchema

export const SecurityDeleteTenant400ResponseSchema = SecurityCommonErrorSchema

export const SecurityDeleteUserLegacy200ResponseSchema = SecurityCommonOkSchema

export const SecurityDeleteUser200ResponseSchema = SecurityCommonOkSchema

export const SecurityFlushCache200ResponseSchema = SecurityCommonOkSchema

export const SecurityGenerateOboToken200ResponseSchema = SecurityCommonGenerateOBOTokenSchema

export const SecurityGenerateOboToken400ResponseSchema = SecurityCommonErrorSchema

export const SecurityGenerateUserTokenLegacy501ResponseSchema = SecurityCommonErrorSchema

export const SecurityGenerateUserToken200ResponseSchema = SecurityCommonOkSchema

export const SecurityGenerateUserToken400ResponseSchema = SecurityCommonErrorSchema

export const SecurityGetAccountDetails200ResponseSchema = SecurityCommonAccountDetailsSchema

export const SecurityGetActionGroup200ResponseSchema = SecurityCommonActionGroupsMapSchema

export const SecurityGetActionGroups200ResponseSchema = SecurityCommonActionGroupsMapSchema

export const SecurityGetAllCertificates200ResponseSchema = SecurityCommonGetCertificatesNewSchema

export const SecurityGetAllCertificates403ResponseSchema = SecurityCommonErrorSchema

export const SecurityGetAllCertificates500ResponseSchema = SecurityCommonInternalServerErrorSchema

export const SecurityGetAllowlist200ResponseSchema = SecurityCommonAllowListConfigSchema

export const SecurityGetAllowlist403ResponseSchema = SecurityCommonErrorSchema

export const SecurityGetAuditConfiguration200ResponseSchema =
  SecurityCommonAuditConfigWithReadOnlySchema

export const SecurityGetCertificates200ResponseSchema = SecurityCommonGetCertificatesSchema

export const SecurityGetCertificates400ResponseSchema = SecurityCommonErrorSchema

export const SecurityGetCertificates403ResponseSchema = SecurityCommonErrorSchema

export const SecurityGetConfiguration200ResponseSchema = SecurityCommonSecurityConfigSchema

export const SecurityGetDashboardsInfo200ResponseSchema = SecurityCommonDashboardsInfoSchema

export const SecurityGetDashboardsInfo500ResponseSchema = SecurityCommonInternalServerErrorSchema

export const SecurityGetDistinguishedName200ResponseSchema =
  SecurityCommonDistinguishedNamesMapSchema

export const SecurityGetDistinguishedName400ResponseSchema = SecurityCommonErrorSchema

export const SecurityGetDistinguishedName403ResponseSchema = SecurityCommonErrorSchema

export const SecurityGetDistinguishedNames200ResponseSchema =
  SecurityCommonDistinguishedNamesMapSchema

export const SecurityGetDistinguishedNames400ResponseSchema = SecurityCommonErrorSchema

export const SecurityGetDistinguishedNames403ResponseSchema = SecurityCommonErrorSchema

export const SecurityGetNodeCertificates200ResponseSchema = SecurityCommonGetCertificatesNewSchema

export const SecurityGetNodeCertificates403ResponseSchema = SecurityCommonErrorSchema

export const SecurityGetNodeCertificates500ResponseSchema = SecurityCommonInternalServerErrorSchema

export const SecurityGetPermissionsInfo200ResponseSchema = SecurityCommonPermissionsInfoSchema

export const SecurityGetPermissionsInfo500ResponseSchema = SecurityCommonInternalServerErrorSchema

export const SecurityGetRoleMapping200ResponseSchema = SecurityCommonRoleMappingsSchema

export const SecurityGetRoleMappings200ResponseSchema = SecurityCommonRoleMappingsSchema

export const SecurityGetRole200ResponseSchema = SecurityCommonRolesMapSchema

export const SecurityGetRoles200ResponseSchema = SecurityCommonRolesMapSchema

export const SecurityGetSslinfo200ResponseSchema = SecurityCommonSSLInfoSchema

export const SecurityGetSslinfo500ResponseSchema = SecurityCommonInternalServerErrorSchema

export const SecurityGetTenancyConfig200ResponseSchema = SecurityCommonMultiTenancyConfigSchema

export const SecurityGetTenancyConfig400ResponseSchema = SecurityCommonErrorSchema

export const SecurityGetTenant200ResponseSchema = SecurityCommonTenantsMapSchema

export const SecurityGetTenants200ResponseSchema = SecurityCommonTenantsMapSchema

export const SecurityGetTenants400ResponseSchema = SecurityCommonErrorSchema

export const SecurityGetUserLegacy200ResponseSchema = SecurityCommonUsersMapSchema

export const SecurityGetUser200ResponseSchema = SecurityCommonUsersMapSchema

export const SecurityGetUsersLegacy200ResponseSchema = SecurityCommonUsersMapSchema

export const SecurityGetUsers200ResponseSchema = SecurityCommonUsersMapSchema

export const SecurityHealth200ResponseSchema = SecurityCommonHealthInfoSchema

export const SecurityMigrate200ResponseSchema = SecurityCommonOkSchema

export const SecurityMigrate400ResponseSchema = t.Union([
  SecurityCommonErrorSchema,
  SecurityCommonClientErrorSchema,
])

export const SecurityPatchActionGroup200ResponseSchema = SecurityCommonOkSchema

export const SecurityPatchActionGroups200ResponseSchema = SecurityCommonOkSchema

export const SecurityPatchAllowlist200ResponseSchema = SecurityCommonAllowListConfigSchema

export const SecurityPatchAllowlist403ResponseSchema = SecurityCommonErrorSchema

export const SecurityPatchAuditConfiguration200ResponseSchema = SecurityCommonOkSchema

export const SecurityPatchConfiguration200ResponseSchema = SecurityCommonOkSchema

export const SecurityPatchConfiguration403ResponseSchema = SecurityCommonErrorSchema

export const SecurityPatchDistinguishedName200ResponseSchema = SecurityCommonOkSchema

export const SecurityPatchDistinguishedName400ResponseSchema = SecurityCommonErrorSchema

export const SecurityPatchDistinguishedName403ResponseSchema = SecurityCommonErrorSchema

export const SecurityPatchDistinguishedNames200ResponseSchema = SecurityCommonOkSchema

export const SecurityPatchDistinguishedNames400ResponseSchema = SecurityCommonErrorSchema

export const SecurityPatchDistinguishedNames403ResponseSchema = SecurityCommonErrorSchema

export const SecurityPatchRoleMapping200ResponseSchema = SecurityCommonOkSchema

export const SecurityPatchRoleMapping400ResponseSchema = SecurityCommonErrorSchema

export const SecurityPatchRoleMappings200ResponseSchema = SecurityCommonOkSchema

export const SecurityPatchRoleMappings400ResponseSchema = SecurityCommonErrorSchema

export const SecurityPatchRole200ResponseSchema = SecurityCommonOkSchema

export const SecurityPatchRole400ResponseSchema = SecurityCommonErrorSchema

export const SecurityPatchRoles200ResponseSchema = SecurityCommonOkSchema

export const SecurityPatchRoles400ResponseSchema = SecurityCommonErrorSchema

export const SecurityPatchTenant200ResponseSchema = SecurityCommonOkSchema

export const SecurityPatchTenant400ResponseSchema = SecurityCommonErrorSchema

export const SecurityPatchTenants200ResponseSchema = SecurityCommonOkSchema

export const SecurityPatchTenants400ResponseSchema = SecurityCommonErrorSchema

export const SecurityPatchUser200ResponseSchema = SecurityCommonOkSchema

export const SecurityPatchUsers200ResponseSchema = SecurityCommonOkSchema

export const SecurityPostDashboardsInfo200ResponseSchema = SecurityCommonDashboardsInfoSchema

export const SecurityPostDashboardsInfo500ResponseSchema = SecurityCommonInternalServerErrorSchema

export const SecurityReloadHttpCertificates200ResponseSchema = SecurityCommonOkSchema

export const SecurityReloadHttpCertificates400ResponseSchema = SecurityCommonErrorSchema

export const SecurityReloadHttpCertificates403ResponseSchema = SecurityCommonErrorSchema

export const SecurityReloadTransportCertificates200ResponseSchema = SecurityCommonOkSchema

export const SecurityReloadTransportCertificates400ResponseSchema = SecurityCommonErrorSchema

export const SecurityReloadTransportCertificates403ResponseSchema = SecurityCommonErrorSchema

export const SecurityTenantInfo200ResponseSchema = SecurityCommonTenantInfoSchema

export const SecurityTenantInfo403ResponseSchema = SecurityCommonErrorSchema

export const SecurityTenantInfo500ResponseSchema = SecurityCommonInternalServerErrorSchema

export const SecurityUpdateAuditConfiguration200ResponseSchema = SecurityCommonOkSchema

export const SecurityUpdateConfiguration200ResponseSchema = SecurityCommonOkSchema

export const SecurityUpdateConfiguration403ResponseSchema = SecurityCommonErrorSchema

export const SecurityUpdateDistinguishedName200ResponseSchema = SecurityCommonOkSchema

export const SecurityUpdateDistinguishedName201ResponseSchema = SecurityCommonOkSchema

export const SecurityUpdateDistinguishedName400ResponseSchema = SecurityCommonErrorSchema

export const SecurityUpdateDistinguishedName403ResponseSchema = SecurityCommonErrorSchema

export const SecurityValidate200ResponseSchema = SecurityCommonOkSchema

export const SecurityValidate400ResponseSchema = t.Union([
  SecurityCommonErrorSchema,
  SecurityCommonClientErrorSchema,
])

export const SecurityWhoAmIProtected200ResponseSchema = SecurityCommonWhoAmISchema

export const SecurityWhoAmIProtected500ResponseSchema = SecurityCommonInternalServerErrorSchema

export const SecurityWhoAmI200ResponseSchema = SecurityCommonWhoAmISchema

export const SecurityWhoAmI500ResponseSchema = SecurityCommonInternalServerErrorSchema

export const SmCreatePolicy201ResponseSchema = SmCommonPolicyResponseSchema

export const SmCreatePolicy400ResponseSchema = CommonErrorResponseBaseSchema

export const SmDeletePolicy200ResponseSchema = CommonWriteResponseBaseSchema

export const SmDeletePolicy404ResponseSchema = CommonErrorResponseBaseSchema

export const SmExplainPolicy200ResponseSchema = SmCommonPolicyExplanationSchema

export const SmGetPolicies200ResponseSchema = SmCommonGetPoliciesResponseSchema

export const SmGetPolicy200ResponseSchema = SmCommonPolicyResponseSchema

export const SmGetPolicy404ResponseSchema = CommonErrorResponseBaseSchema

export const SmStartPolicy200ResponseSchema = t.Object({
  acknowledged: t.Optional(
    t.Boolean({ description: 'Whether the API acknowledged the start operation.' }),
  ),
})

export const SmStopPolicy200ResponseSchema = t.Object({
  acknowledged: t.Optional(
    t.Boolean({ description: 'Whether the API acknowledged the stop operation.' }),
  ),
})

export const SmUpdatePolicy200ResponseSchema = SmCommonPolicyResponseSchema

export const SmUpdatePolicy404ResponseSchema = CommonErrorResponseBaseSchema

export const SnapshotCleanupRepository200ResponseSchema = t.Object({
  results: SnapshotCleanupRepositoryCleanupRepositoryResultsSchema,
})

export const SnapshotClone200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const SnapshotCreateRepository200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const SnapshotCreate200ResponseSchema = t.Object({
  accepted: t.Optional(
    t.Boolean({
      description:
        'Returns `true` if the snapshot was accepted. Present when the request had `wait_for_completion` set to `false`.',
    }),
  ),
  snapshot: t.Optional(SnapshotCommonSnapshotInfoSchema),
})

export const SnapshotDeleteRepository200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const SnapshotDelete200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const SnapshotGetRepository200ResponseSchema = t.Record(
  t.String(),
  SnapshotCommonRepositorySchema,
)

export const SnapshotGet200ResponseSchema = t.Object({
  snapshots: t.Array(SnapshotCommonSnapshotInfoSchema),
})

export const SnapshotRestore200ResponseSchema = t.Object({
  accepted: t.Optional(
    t.Boolean({
      description:
        'Returns `true` if the restore was accepted. Present when the request had `wait_for_completion` set to `false`.',
    }),
  ),
  snapshot: t.Optional(SnapshotRestoreSnapshotRestoreSchema),
})

export const SnapshotStatus200ResponseSchema = t.Object({
  snapshots: t.Array(SnapshotCommonSnapshotStatusSchema),
})

export const SnapshotVerifyRepository200ResponseSchema = t.Object({
  nodes: t.Record(t.String(), SnapshotVerifyRepositoryCompactNodeInfoSchema),
})

export const SqlClose200ResponseSchema = SqlCommonSqlCloseResponseSchema

export const SqlExplain200ResponseSchema = SqlCommonExplainResponseSchema

export const SqlGetStats200ResponseSchema = t.Void()

export const SqlPostStats200ResponseSchema = t.Void()

export const SqlQuery200ResponseSchema = SqlCommonQueryResponseSchema

export const SqlSettings200ResponseSchema = SqlCommonSqlSettingsResponseSchema

export const TasksCancel200ResponseSchema = TasksCommonTaskListResponseBaseSchema

export const TasksGet200ResponseSchema = t.Object({
  completed: t.Boolean(),
  task: TasksCommonTaskInfoSchema,
  response: t.Optional(TasksCommonTaskResponseSchema),
  error: t.Optional(CommonErrorCauseSchema),
})

export const TasksList200ResponseSchema = TasksCommonTaskListResponseBaseSchema

export const Termvectors200ResponseSchema = t.Object({
  found: t.Boolean(),
  _id: t.Optional(CommonIdSchema),
  _index: CommonIndexNameSchema,
  term_vectors: t.Optional(t.Record(t.String(), CoreTermvectorsTermVectorSchema)),
  took: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  _version: CommonVersionNumberSchema,
  _type: t.Optional(CommonTypeSchema),
})

export const TransformsDelete200ResponseSchema = CoreBulkBulkResponseSchema

export const TransformsExplain200ResponseSchema = TransformsCommonExplainResponseSchema

export const TransformsGet200ResponseSchema = TransformsCommonTransformResponseSchema

export const TransformsPreview200ResponseSchema = TransformsCommonPreviewSchema

export const TransformsPut200ResponseSchema = TransformsCommonTransformResponseSchema

export const TransformsPut201ResponseSchema = TransformsCommonTransformResponseSchema

export const TransformsSearch200ResponseSchema = TransformsCommonTransformsResponseSchema

export const TransformsStart200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const TransformsStop200ResponseSchema = CommonAcknowledgedResponseBaseSchema

export const UbiInitialize200ResponseSchema = t.Void()

export const UpdateByQueryRethrottle200ResponseSchema = t.Object({
  nodes: t.Record(t.String(), CoreUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema),
  node_failures: t.Optional(t.Array(CommonErrorCauseSchema)),
})

export const UpdateByQuery200ResponseSchema = t.Union([
  CommonBulkByScrollResponseBaseSchema,
  t.Object({ task: t.Optional(CommonTaskIdSchema) }),
])

export const Update200ResponseSchema = CoreUpdateUpdateWriteResponseBaseSchema

export const WlmCreateQueryGroup200ResponseSchema = WlmCommonQueryGroupResponseSchema

export const WlmDeleteQueryGroup200ResponseSchema = t.Object({
  acknowledged: t.Optional(t.Boolean()),
})

export const WlmGetQueryGroup200ResponseSchema = t.Object({
  query_groups: t.Optional(t.Array(WlmCommonQueryGroupResponseSchema)),
})

export const WlmUpdateQueryGroup200ResponseSchema = WlmCommonQueryGroupResponseSchema
