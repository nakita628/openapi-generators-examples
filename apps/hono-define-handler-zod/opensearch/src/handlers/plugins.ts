import { Hono } from 'hono'
import {
  postPluginsAsynchronousSearchHandler,
  getPluginsAsynchronousSearchIdHandler,
  deletePluginsAsynchronousSearchIdHandler,
  getPluginsAsynchronousSearchStatsHandler,
  postPluginsFlowFrameworkWorkflowHandler,
  getPluginsFlowFrameworkWorkflowSearchHandler,
  postPluginsFlowFrameworkWorkflowSearchHandler,
  getPluginsFlowFrameworkWorkflowStepsHandler,
  getPluginsFlowFrameworkWorkflowWorkflowIdHandler,
  putPluginsFlowFrameworkWorkflowWorkflowIdHandler,
  deletePluginsFlowFrameworkWorkflowWorkflowIdHandler,
  postPluginsFlowFrameworkWorkflowWorkflowIdDeprovisionHandler,
  postPluginsFlowFrameworkWorkflowWorkflowIdProvisionHandler,
  getPluginsFlowFrameworkWorkflowWorkflowIdStatusHandler,
  getPluginsFlowFrameworkWorkflowStateSearchHandler,
  postPluginsFlowFrameworkWorkflowStateSearchHandler,
  postPluginsIsmAddHandler,
  postPluginsIsmAddIndexHandler,
  postPluginsIsmChangePolicyHandler,
  postPluginsIsmChangePolicyIndexHandler,
  getPluginsIsmExplainHandler,
  postPluginsIsmExplainHandler,
  getPluginsIsmExplainIndexHandler,
  postPluginsIsmExplainIndexHandler,
  getPluginsIsmPoliciesHandler,
  putPluginsIsmPoliciesHandler,
  getPluginsIsmPoliciesPolicyIdHandler,
  putPluginsIsmPoliciesPolicyIdHandler,
  deletePluginsIsmPoliciesPolicyIdHandler,
  headPluginsIsmPoliciesPolicyIdHandler,
  postPluginsIsmRemoveHandler,
  postPluginsIsmRemoveIndexHandler,
  postPluginsIsmRetryHandler,
  postPluginsIsmRetryIndexHandler,
  getPluginsKnnNodeIdStatsHandler,
  getPluginsKnnNodeIdStatsStatHandler,
  getPluginsKnnModelsSearchHandler,
  postPluginsKnnModelsSearchHandler,
  postPluginsKnnModelsTrainHandler,
  getPluginsKnnModelsModelIdHandler,
  deletePluginsKnnModelsModelIdHandler,
  postPluginsKnnModelsModelIdTrainHandler,
  getPluginsKnnStatsHandler,
  getPluginsKnnStatsStatHandler,
  getPluginsKnnWarmupIndexHandler,
  getPluginsLtrNodeIdStatsHandler,
  getPluginsLtrNodeIdStatsStatHandler,
  getPluginsLtrStatsHandler,
  getPluginsLtrStatsStatHandler,
  postPluginsMlExecuteAlgorithmNameHandler,
  postPluginsMlPredictAlgorithmNameModelIdHandler,
  postPluginsMlTrainPredictAlgorithmNameHandler,
  postPluginsMlTrainAlgorithmNameHandler,
  getPluginsMlNodeIdStatsHandler,
  getPluginsMlNodeIdStatsStatHandler,
  postPluginsMlAgentsRegisterHandler,
  getPluginsMlAgentsSearchHandler,
  postPluginsMlAgentsSearchHandler,
  getPluginsMlAgentsAgentIdHandler,
  deletePluginsMlAgentsAgentIdHandler,
  postPluginsMlAgentsAgentIdExecuteHandler,
  postPluginsMlAgentsAgentIdExecuteStreamHandler,
  postPluginsMlConnectorsCreateHandler,
  getPluginsMlConnectorsSearchHandler,
  postPluginsMlConnectorsSearchHandler,
  getPluginsMlConnectorsConnectorIdHandler,
  putPluginsMlConnectorsConnectorIdHandler,
  deletePluginsMlConnectorsConnectorIdHandler,
  getPluginsMlControllersModelIdHandler,
  putPluginsMlControllersModelIdHandler,
  postPluginsMlControllersModelIdHandler,
  deletePluginsMlControllersModelIdHandler,
  getPluginsMlMemoryHandler,
  postPluginsMlMemoryHandler,
  postPluginsMlMemoryContainersCreateHandler,
  getPluginsMlMemoryContainersSearchHandler,
  postPluginsMlMemoryContainersSearchHandler,
  getPluginsMlMemoryContainersMemoryContainerIdHandler,
  putPluginsMlMemoryContainersMemoryContainerIdHandler,
  deletePluginsMlMemoryContainersMemoryContainerIdHandler,
  postPluginsMlMemoryContainersMemoryContainerIdMemoriesHandler,
  postPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeDeleteByQueryHandler,
  getPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeSearchHandler,
  getPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeIdHandler,
  putPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeIdHandler,
  deletePluginsMlMemoryContainersMemoryContainerIdMemoriesTypeIdHandler,
  postPluginsMlMemoryContainersMemoryContainerIdMemoriesSessionsHandler,
  getPluginsMlMemorySearchHandler,
  postPluginsMlMemorySearchHandler,
  getPluginsMlMemoryMemoryIdHandler,
  putPluginsMlMemoryMemoryIdHandler,
  deletePluginsMlMemoryMemoryIdHandler,
  getPluginsMlMemoryMemoryIdSearchHandler,
  postPluginsMlMemoryMemoryIdSearchHandler,
  getPluginsMlMemoryMemoryIdMessagesHandler,
  postPluginsMlMemoryMemoryIdMessagesHandler,
  getPluginsMlMemoryMessageMessageIdHandler,
  putPluginsMlMemoryMessageMessageIdHandler,
  getPluginsMlMemoryMessageMessageIdTracesHandler,
  postPluginsMlModelGroupsRegisterHandler,
  getPluginsMlModelGroupsSearchHandler,
  postPluginsMlModelGroupsSearchHandler,
  getPluginsMlModelGroupsModelGroupIdHandler,
  putPluginsMlModelGroupsModelGroupIdHandler,
  deletePluginsMlModelGroupsModelGroupIdHandler,
  postPluginsMlModelsRegisterHandler,
  postPluginsMlModelsRegisterMetaHandler,
  getPluginsMlModelsSearchHandler,
  postPluginsMlModelsSearchHandler,
  postPluginsMlModelsUndeployHandler,
  postPluginsMlModelsUnloadHandler,
  postPluginsMlModelsUploadHandler,
  getPluginsMlModelsModelIdHandler,
  putPluginsMlModelsModelIdHandler,
  deletePluginsMlModelsModelIdHandler,
  postPluginsMlModelsModelIdDeployHandler,
  postPluginsMlModelsModelIdLoadHandler,
  postPluginsMlModelsModelIdPredictHandler,
  postPluginsMlModelsModelIdPredictStreamHandler,
  postPluginsMlModelsModelIdUndeployHandler,
  postPluginsMlModelsModelIdUnloadHandler,
  postPluginsMlModelsModelIdChunkChunkNumberHandler,
  postPluginsMlModelsModelIdUploadChunkChunkNumberHandler,
  postPluginsMlModelsMetaHandler,
  getPluginsMlProfileHandler,
  getPluginsMlProfileModelsHandler,
  getPluginsMlProfileModelsModelIdHandler,
  getPluginsMlProfileTasksHandler,
  getPluginsMlProfileTasksTaskIdHandler,
  getPluginsMlStatsHandler,
  getPluginsMlStatsStatHandler,
  getPluginsMlTasksSearchHandler,
  postPluginsMlTasksSearchHandler,
  getPluginsMlTasksTaskIdHandler,
  deletePluginsMlTasksTaskIdHandler,
  getPluginsMlToolsHandler,
  postPluginsMlToolsExecuteToolNameHandler,
  getPluginsMlToolsToolNameHandler,
  getPluginsNeuralNodeIdStatsHandler,
  getPluginsNeuralNodeIdStatsStatHandler,
  getPluginsNeuralStatsHandler,
  getPluginsNeuralStatsStatHandler,
  getPluginsNotificationsChannelsHandler,
  getPluginsNotificationsConfigsHandler,
  postPluginsNotificationsConfigsHandler,
  deletePluginsNotificationsConfigsHandler,
  getPluginsNotificationsConfigsConfigIdHandler,
  putPluginsNotificationsConfigsConfigIdHandler,
  deletePluginsNotificationsConfigsConfigIdHandler,
  getPluginsNotificationsFeatureTestConfigIdHandler,
  postPluginsNotificationsFeatureTestConfigIdHandler,
  getPluginsNotificationsFeaturesHandler,
  getPluginsObservabilityLocalStatsHandler,
  getPluginsObservabilityObjectHandler,
  postPluginsObservabilityObjectHandler,
  deletePluginsObservabilityObjectHandler,
  getPluginsObservabilityObjectObjectIdHandler,
  putPluginsObservabilityObjectObjectIdHandler,
  deletePluginsObservabilityObjectObjectIdHandler,
  postPluginsPplHandler,
  postPluginsPplExplainHandler,
  getPluginsPplStatsHandler,
  postPluginsPplStatsHandler,
  getPluginsQueryDatasourcesHandler,
  putPluginsQueryDatasourcesHandler,
  postPluginsQueryDatasourcesHandler,
  getPluginsQueryDatasourcesDatasourceNameHandler,
  deletePluginsQueryDatasourcesDatasourceNameHandler,
  putPluginsQuerySettingsHandler,
  postPluginsRefreshSearchAnalyzersIndexHandler,
  postPluginsReplicationAutofollowHandler,
  deletePluginsReplicationAutofollowHandler,
  postPluginsReplicationIndexPauseHandler,
  postPluginsReplicationIndexResumeHandler,
  putPluginsReplicationIndexStartHandler,
  getPluginsReplicationIndexStatusHandler,
  postPluginsReplicationIndexStopHandler,
  putPluginsReplicationIndexUpdateHandler,
  getPluginsReplicationAutofollowStatsHandler,
  getPluginsReplicationFollowerStatsHandler,
  getPluginsReplicationLeaderStatsHandler,
  getPluginsRollupJobsIdHandler,
  putPluginsRollupJobsIdHandler,
  deletePluginsRollupJobsIdHandler,
  getPluginsRollupJobsIdExplainHandler,
  postPluginsRollupJobsIdStartHandler,
  postPluginsRollupJobsIdStopHandler,
  getPluginsSearchRelevanceNodeIdStatsHandler,
  getPluginsSearchRelevanceNodeIdStatsStatHandler,
  getPluginsSearchRelevanceExperimentsHandler,
  putPluginsSearchRelevanceExperimentsHandler,
  getPluginsSearchRelevanceExperimentsExperimentIdHandler,
  deletePluginsSearchRelevanceExperimentsExperimentIdHandler,
  getPluginsSearchRelevanceExperimentsScheduleHandler,
  postPluginsSearchRelevanceExperimentsScheduleHandler,
  getPluginsSearchRelevanceExperimentsScheduleExperimentIdHandler,
  deletePluginsSearchRelevanceExperimentsScheduleExperimentIdHandler,
  getPluginsSearchRelevanceJudgmentsHandler,
  putPluginsSearchRelevanceJudgmentsHandler,
  getPluginsSearchRelevanceJudgmentsJudgmentIdHandler,
  deletePluginsSearchRelevanceJudgmentsJudgmentIdHandler,
  getPluginsSearchRelevanceQuerySetsHandler,
  putPluginsSearchRelevanceQuerySetsHandler,
  postPluginsSearchRelevanceQuerySetsHandler,
  getPluginsSearchRelevanceQuerySetsQuerySetIdHandler,
  deletePluginsSearchRelevanceQuerySetsQuerySetIdHandler,
  getPluginsSearchRelevanceSearchConfigurationsHandler,
  putPluginsSearchRelevanceSearchConfigurationsHandler,
  getPluginsSearchRelevanceSearchConfigurationsSearchConfigurationIdHandler,
  deletePluginsSearchRelevanceSearchConfigurationsSearchConfigurationIdHandler,
  getPluginsSearchRelevanceStatsHandler,
  getPluginsSearchRelevanceStatsStatHandler,
  getPluginsSecurityAnalyticsAlertsHandler,
  getPluginsSecurityAnalyticsFindingsSearchHandler,
  getPluginsSecurityAnalyticsFindingsCorrelateHandler,
  getPluginsSecurityApiUpgradeCheckHandler,
  postPluginsSecurityApiUpgradePerformHandler,
  getPluginsSecurityApiAccountHandler,
  putPluginsSecurityApiAccountHandler,
  getPluginsSecurityApiActiongroupsHandler,
  patchPluginsSecurityApiActiongroupsHandler,
  getPluginsSecurityApiActiongroupsActionGroupHandler,
  putPluginsSecurityApiActiongroupsActionGroupHandler,
  deletePluginsSecurityApiActiongroupsActionGroupHandler,
  patchPluginsSecurityApiActiongroupsActionGroupHandler,
  getPluginsSecurityApiAllowlistHandler,
  putPluginsSecurityApiAllowlistHandler,
  patchPluginsSecurityApiAllowlistHandler,
  getPluginsSecurityApiAuditHandler,
  patchPluginsSecurityApiAuditHandler,
  putPluginsSecurityApiAuditConfigHandler,
  postPluginsSecurityApiAuthtokenHandler,
  getPluginsSecurityApiCacheHandler,
  putPluginsSecurityApiCacheHandler,
  postPluginsSecurityApiCacheHandler,
  deletePluginsSecurityApiCacheHandler,
  getPluginsSecurityApiCertificatesHandler,
  getPluginsSecurityApiCertificatesNodeIdHandler,
  postPluginsSecurityApiGenerateonbehalfoftokenHandler,
  getPluginsSecurityApiInternalusersHandler,
  patchPluginsSecurityApiInternalusersHandler,
  getPluginsSecurityApiInternalusersUsernameHandler,
  putPluginsSecurityApiInternalusersUsernameHandler,
  deletePluginsSecurityApiInternalusersUsernameHandler,
  patchPluginsSecurityApiInternalusersUsernameHandler,
  postPluginsSecurityApiInternalusersUsernameAuthtokenHandler,
  postPluginsSecurityApiMigrateHandler,
  getPluginsSecurityApiNodesdnHandler,
  patchPluginsSecurityApiNodesdnHandler,
  getPluginsSecurityApiNodesdnClusterNameHandler,
  putPluginsSecurityApiNodesdnClusterNameHandler,
  deletePluginsSecurityApiNodesdnClusterNameHandler,
  patchPluginsSecurityApiNodesdnClusterNameHandler,
  getPluginsSecurityApiPermissionsinfoHandler,
  getPluginsSecurityApiRolesHandler,
  patchPluginsSecurityApiRolesHandler,
  getPluginsSecurityApiRolesRoleHandler,
  putPluginsSecurityApiRolesRoleHandler,
  deletePluginsSecurityApiRolesRoleHandler,
  patchPluginsSecurityApiRolesRoleHandler,
  getPluginsSecurityApiRolesmappingHandler,
  patchPluginsSecurityApiRolesmappingHandler,
  getPluginsSecurityApiRolesmappingRoleHandler,
  putPluginsSecurityApiRolesmappingRoleHandler,
  deletePluginsSecurityApiRolesmappingRoleHandler,
  patchPluginsSecurityApiRolesmappingRoleHandler,
  getPluginsSecurityApiSecurityconfigHandler,
  patchPluginsSecurityApiSecurityconfigHandler,
  putPluginsSecurityApiSecurityconfigConfigHandler,
  getPluginsSecurityApiSslCertsHandler,
  putPluginsSecurityApiSslHttpReloadcertsHandler,
  putPluginsSecurityApiSslTransportReloadcertsHandler,
  getPluginsSecurityApiTenancyConfigHandler,
  putPluginsSecurityApiTenancyConfigHandler,
  getPluginsSecurityApiTenantsHandler,
  patchPluginsSecurityApiTenantsHandler,
  getPluginsSecurityApiTenantsTenantHandler,
  putPluginsSecurityApiTenantsTenantHandler,
  deletePluginsSecurityApiTenantsTenantHandler,
  patchPluginsSecurityApiTenantsTenantHandler,
  getPluginsSecurityApiUserHandler,
  getPluginsSecurityApiUserUsernameHandler,
  putPluginsSecurityApiUserUsernameHandler,
  deletePluginsSecurityApiUserUsernameHandler,
  postPluginsSecurityApiUserUsernameAuthtokenHandler,
  getPluginsSecurityApiValidateHandler,
  getPluginsSecurityAuthinfoHandler,
  postPluginsSecurityAuthinfoHandler,
  getPluginsSecurityDashboardsinfoHandler,
  postPluginsSecurityDashboardsinfoHandler,
  getPluginsSecurityHealthHandler,
  postPluginsSecurityHealthHandler,
  getPluginsSecurityTenantinfoHandler,
  postPluginsSecurityTenantinfoHandler,
  getPluginsSecurityWhoamiHandler,
  postPluginsSecurityWhoamiHandler,
  getPluginsSecurityWhoamiprotectedHandler,
  getPluginsSmPoliciesHandler,
  getPluginsSmPoliciesPolicyNameHandler,
  putPluginsSmPoliciesPolicyNameHandler,
  postPluginsSmPoliciesPolicyNameHandler,
  deletePluginsSmPoliciesPolicyNameHandler,
  getPluginsSmPoliciesPolicyNameExplainHandler,
  postPluginsSmPoliciesPolicyNameStartHandler,
  postPluginsSmPoliciesPolicyNameStopHandler,
  postPluginsSqlHandler,
  postPluginsSqlExplainHandler,
  postPluginsSqlCloseHandler,
  getPluginsSqlStatsHandler,
  postPluginsSqlStatsHandler,
  getPluginsTransformHandler,
  postPluginsTransformPreviewHandler,
  getPluginsTransformIdHandler,
  putPluginsTransformIdHandler,
  deletePluginsTransformIdHandler,
  getPluginsTransformIdExplainHandler,
  postPluginsTransformIdStartHandler,
  postPluginsTransformIdStopHandler,
  getPluginsGeospatialUploadStatsHandler,
  putPluginsGeospatialGeojsonUploadHandler,
  postPluginsGeospatialGeojsonUploadHandler,
  getPluginsGeospatialIp2geoDatasourceHandler,
  getPluginsGeospatialIp2geoDatasourceNameHandler,
  putPluginsGeospatialIp2geoDatasourceNameHandler,
  deletePluginsGeospatialIp2geoDatasourceNameHandler,
  putPluginsGeospatialIp2geoDatasourceNameSettingsHandler,
  postPluginsUbiInitializeHandler,
} from '../routes'

export const pluginsHandler = new Hono()
  .post(
    '/_plugins/_asynchronous_search',
    postPluginsAsynchronousSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_asynchronous_search/:id',
    getPluginsAsynchronousSearchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_asynchronous_search/:id',
    deletePluginsAsynchronousSearchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_asynchronous_search/stats',
    getPluginsAsynchronousSearchStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_flow_framework/workflow',
    postPluginsFlowFrameworkWorkflowHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_flow_framework/workflow/_search',
    getPluginsFlowFrameworkWorkflowSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_flow_framework/workflow/_search',
    postPluginsFlowFrameworkWorkflowSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_flow_framework/workflow/_steps',
    getPluginsFlowFrameworkWorkflowStepsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_flow_framework/workflow/:workflow_id',
    getPluginsFlowFrameworkWorkflowWorkflowIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_flow_framework/workflow/:workflow_id',
    putPluginsFlowFrameworkWorkflowWorkflowIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_flow_framework/workflow/:workflow_id',
    deletePluginsFlowFrameworkWorkflowWorkflowIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_flow_framework/workflow/:workflow_id/_deprovision',
    postPluginsFlowFrameworkWorkflowWorkflowIdDeprovisionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_flow_framework/workflow/:workflow_id/_provision',
    postPluginsFlowFrameworkWorkflowWorkflowIdProvisionHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/_plugins/_flow_framework/workflow/:workflow_id/_status',
    getPluginsFlowFrameworkWorkflowWorkflowIdStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_flow_framework/workflow/state/_search',
    getPluginsFlowFrameworkWorkflowStateSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_flow_framework/workflow/state/_search',
    postPluginsFlowFrameworkWorkflowStateSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ism/add',
    postPluginsIsmAddHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ism/add/:index',
    postPluginsIsmAddIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ism/change_policy',
    postPluginsIsmChangePolicyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ism/change_policy/:index',
    postPluginsIsmChangePolicyIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ism/explain',
    getPluginsIsmExplainHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ism/explain',
    postPluginsIsmExplainHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ism/explain/:index',
    getPluginsIsmExplainIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ism/explain/:index',
    postPluginsIsmExplainIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ism/policies',
    getPluginsIsmPoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_ism/policies',
    putPluginsIsmPoliciesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ism/policies/:policy_id',
    getPluginsIsmPoliciesPolicyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_ism/policies/:policy_id',
    putPluginsIsmPoliciesPolicyIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_ism/policies/:policy_id',
    deletePluginsIsmPoliciesPolicyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/_plugins/_ism/policies/:policy_id',
    headPluginsIsmPoliciesPolicyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ism/remove',
    postPluginsIsmRemoveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ism/remove/:index',
    postPluginsIsmRemoveIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ism/retry',
    postPluginsIsmRetryHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ism/retry/:index',
    postPluginsIsmRetryIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_knn/:node_id/stats',
    getPluginsKnnNodeIdStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_knn/:node_id/stats/:stat',
    getPluginsKnnNodeIdStatsStatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_knn/models/_search',
    getPluginsKnnModelsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_knn/models/_search',
    postPluginsKnnModelsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_knn/models/_train',
    postPluginsKnnModelsTrainHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_knn/models/:model_id',
    getPluginsKnnModelsModelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_knn/models/:model_id',
    deletePluginsKnnModelsModelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_knn/models/:model_id/_train',
    postPluginsKnnModelsModelIdTrainHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_knn/stats',
    getPluginsKnnStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_knn/stats/:stat',
    getPluginsKnnStatsStatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_knn/warmup/:index',
    getPluginsKnnWarmupIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ltr/:node_id/stats',
    getPluginsLtrNodeIdStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ltr/:node_id/stats/:stat',
    getPluginsLtrNodeIdStatsStatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ltr/stats',
    getPluginsLtrStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ltr/stats/:stat',
    getPluginsLtrStatsStatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/_execute/:algorithm_name',
    postPluginsMlExecuteAlgorithmNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/_predict/:algorithm_name/:model_id',
    postPluginsMlPredictAlgorithmNameModelIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/_train_predict/:algorithm_name',
    postPluginsMlTrainPredictAlgorithmNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/_train/:algorithm_name',
    postPluginsMlTrainAlgorithmNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/:node_id/stats',
    getPluginsMlNodeIdStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/:node_id/stats/:stat',
    getPluginsMlNodeIdStatsStatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/agents/_register',
    postPluginsMlAgentsRegisterHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/agents/_search',
    getPluginsMlAgentsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/agents/_search',
    postPluginsMlAgentsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/agents/:agent_id',
    getPluginsMlAgentsAgentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_ml/agents/:agent_id',
    deletePluginsMlAgentsAgentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/agents/:agent_id/_execute',
    postPluginsMlAgentsAgentIdExecuteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/agents/:agent_id/_execute/stream',
    postPluginsMlAgentsAgentIdExecuteStreamHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/connectors/_create',
    postPluginsMlConnectorsCreateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/connectors/_search',
    getPluginsMlConnectorsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/connectors/_search',
    postPluginsMlConnectorsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/connectors/:connector_id',
    getPluginsMlConnectorsConnectorIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_ml/connectors/:connector_id',
    putPluginsMlConnectorsConnectorIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_ml/connectors/:connector_id',
    deletePluginsMlConnectorsConnectorIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/controllers/:model_id',
    getPluginsMlControllersModelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_ml/controllers/:model_id',
    putPluginsMlControllersModelIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/controllers/:model_id',
    postPluginsMlControllersModelIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_ml/controllers/:model_id',
    deletePluginsMlControllersModelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/memory',
    getPluginsMlMemoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/memory',
    postPluginsMlMemoryHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/memory_containers/_create',
    postPluginsMlMemoryContainersCreateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/memory_containers/_search',
    getPluginsMlMemoryContainersSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/memory_containers/_search',
    postPluginsMlMemoryContainersSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/memory_containers/:memory_container_id',
    getPluginsMlMemoryContainersMemoryContainerIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_ml/memory_containers/:memory_container_id',
    putPluginsMlMemoryContainersMemoryContainerIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_ml/memory_containers/:memory_container_id',
    deletePluginsMlMemoryContainersMemoryContainerIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/memory_containers/:memory_container_id/memories',
    postPluginsMlMemoryContainersMemoryContainerIdMemoriesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/_plugins/_ml/memory_containers/:memory_container_id/memories/:type/_delete_by_query',
    postPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeDeleteByQueryHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/_plugins/_ml/memory_containers/:memory_container_id/memories/:type/_search',
    getPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeSearchHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/_plugins/_ml/memory_containers/:memory_container_id/memories/:type/:id',
    getPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/_plugins/_ml/memory_containers/:memory_container_id/memories/:type/:id',
    putPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/_plugins/_ml/memory_containers/:memory_container_id/memories/:type/:id',
    deletePluginsMlMemoryContainersMemoryContainerIdMemoriesTypeIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/_plugins/_ml/memory_containers/:memory_container_id/memories/sessions',
    postPluginsMlMemoryContainersMemoryContainerIdMemoriesSessionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/_plugins/_ml/memory/_search',
    getPluginsMlMemorySearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/memory/_search',
    postPluginsMlMemorySearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/memory/:memory_id',
    getPluginsMlMemoryMemoryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_ml/memory/:memory_id',
    putPluginsMlMemoryMemoryIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_ml/memory/:memory_id',
    deletePluginsMlMemoryMemoryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/memory/:memory_id/_search',
    getPluginsMlMemoryMemoryIdSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/memory/:memory_id/_search',
    postPluginsMlMemoryMemoryIdSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/memory/:memory_id/messages',
    getPluginsMlMemoryMemoryIdMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/memory/:memory_id/messages',
    postPluginsMlMemoryMemoryIdMessagesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/memory/message/:message_id',
    getPluginsMlMemoryMessageMessageIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_ml/memory/message/:message_id',
    putPluginsMlMemoryMessageMessageIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/memory/message/:message_id/traces',
    getPluginsMlMemoryMessageMessageIdTracesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/model_groups/_register',
    postPluginsMlModelGroupsRegisterHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/model_groups/_search',
    getPluginsMlModelGroupsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/model_groups/_search',
    postPluginsMlModelGroupsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/model_groups/:model_group_id',
    getPluginsMlModelGroupsModelGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_ml/model_groups/:model_group_id',
    putPluginsMlModelGroupsModelGroupIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_ml/model_groups/:model_group_id',
    deletePluginsMlModelGroupsModelGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/models/_register',
    postPluginsMlModelsRegisterHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/models/_register_meta',
    postPluginsMlModelsRegisterMetaHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/models/_search',
    getPluginsMlModelsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/models/_search',
    postPluginsMlModelsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/models/_undeploy',
    postPluginsMlModelsUndeployHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/models/_unload',
    postPluginsMlModelsUnloadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/models/_upload',
    postPluginsMlModelsUploadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/models/:model_id',
    getPluginsMlModelsModelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_ml/models/:model_id',
    putPluginsMlModelsModelIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_ml/models/:model_id',
    deletePluginsMlModelsModelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/models/:model_id/_deploy',
    postPluginsMlModelsModelIdDeployHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/models/:model_id/_load',
    postPluginsMlModelsModelIdLoadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/models/:model_id/_predict',
    postPluginsMlModelsModelIdPredictHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/models/:model_id/_predict/stream',
    postPluginsMlModelsModelIdPredictStreamHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/models/:model_id/_undeploy',
    postPluginsMlModelsModelIdUndeployHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/models/:model_id/_unload',
    postPluginsMlModelsModelIdUnloadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/models/:model_id/chunk/:chunk_number',
    postPluginsMlModelsModelIdChunkChunkNumberHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/models/:model_id/upload_chunk/:chunk_number',
    postPluginsMlModelsModelIdUploadChunkChunkNumberHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/_plugins/_ml/models/meta',
    postPluginsMlModelsMetaHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/profile',
    getPluginsMlProfileHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/profile/models',
    getPluginsMlProfileModelsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/profile/models/:model_id',
    getPluginsMlProfileModelsModelIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/profile/tasks',
    getPluginsMlProfileTasksHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/profile/tasks/:task_id',
    getPluginsMlProfileTasksTaskIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/stats',
    getPluginsMlStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/stats/:stat',
    getPluginsMlStatsStatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/tasks/_search',
    getPluginsMlTasksSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/tasks/_search',
    postPluginsMlTasksSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/tasks/:task_id',
    getPluginsMlTasksTaskIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_ml/tasks/:task_id',
    deletePluginsMlTasksTaskIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/tools',
    getPluginsMlToolsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ml/tools/_execute/:tool_name',
    postPluginsMlToolsExecuteToolNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ml/tools/:tool_name',
    getPluginsMlToolsToolNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_neural/:node_id/stats',
    getPluginsNeuralNodeIdStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_neural/:node_id/stats/:stat',
    getPluginsNeuralNodeIdStatsStatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_neural/stats',
    getPluginsNeuralStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_neural/stats/:stat',
    getPluginsNeuralStatsStatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_notifications/channels',
    getPluginsNotificationsChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_notifications/configs',
    getPluginsNotificationsConfigsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_notifications/configs',
    postPluginsNotificationsConfigsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_notifications/configs',
    deletePluginsNotificationsConfigsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_notifications/configs/:config_id',
    getPluginsNotificationsConfigsConfigIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_notifications/configs/:config_id',
    putPluginsNotificationsConfigsConfigIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_notifications/configs/:config_id',
    deletePluginsNotificationsConfigsConfigIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_notifications/feature/test/:config_id',
    getPluginsNotificationsFeatureTestConfigIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_notifications/feature/test/:config_id',
    postPluginsNotificationsFeatureTestConfigIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_notifications/features',
    getPluginsNotificationsFeaturesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_observability/_local/stats',
    getPluginsObservabilityLocalStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_observability/object',
    getPluginsObservabilityObjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_observability/object',
    postPluginsObservabilityObjectHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_observability/object',
    deletePluginsObservabilityObjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_observability/object/:object_id',
    getPluginsObservabilityObjectObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_observability/object/:object_id',
    putPluginsObservabilityObjectObjectIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_observability/object/:object_id',
    deletePluginsObservabilityObjectObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ppl',
    postPluginsPplHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ppl/_explain',
    postPluginsPplExplainHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_ppl/stats',
    getPluginsPplStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_ppl/stats',
    postPluginsPplStatsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_query/_datasources',
    getPluginsQueryDatasourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_query/_datasources',
    putPluginsQueryDatasourcesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_query/_datasources',
    postPluginsQueryDatasourcesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_query/_datasources/:datasource_name',
    getPluginsQueryDatasourcesDatasourceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_query/_datasources/:datasource_name',
    deletePluginsQueryDatasourcesDatasourceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_query/settings',
    putPluginsQuerySettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_refresh_search_analyzers/:index',
    postPluginsRefreshSearchAnalyzersIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_replication/_autofollow',
    postPluginsReplicationAutofollowHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_replication/_autofollow',
    deletePluginsReplicationAutofollowHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_replication/:index/_pause',
    postPluginsReplicationIndexPauseHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_replication/:index/_resume',
    postPluginsReplicationIndexResumeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_replication/:index/_start',
    putPluginsReplicationIndexStartHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_replication/:index/_status',
    getPluginsReplicationIndexStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_replication/:index/_stop',
    postPluginsReplicationIndexStopHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_replication/:index/_update',
    putPluginsReplicationIndexUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_replication/autofollow_stats',
    getPluginsReplicationAutofollowStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_replication/follower_stats',
    getPluginsReplicationFollowerStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_replication/leader_stats',
    getPluginsReplicationLeaderStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_rollup/jobs/:id',
    getPluginsRollupJobsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_rollup/jobs/:id',
    putPluginsRollupJobsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_rollup/jobs/:id',
    deletePluginsRollupJobsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_rollup/jobs/:id/_explain',
    getPluginsRollupJobsIdExplainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_rollup/jobs/:id/_start',
    postPluginsRollupJobsIdStartHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_rollup/jobs/:id/_stop',
    postPluginsRollupJobsIdStopHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_search_relevance/:node_id/stats',
    getPluginsSearchRelevanceNodeIdStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_search_relevance/:node_id/stats/:stat',
    getPluginsSearchRelevanceNodeIdStatsStatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_search_relevance/experiments',
    getPluginsSearchRelevanceExperimentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_search_relevance/experiments',
    putPluginsSearchRelevanceExperimentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_search_relevance/experiments/:experiment_id',
    getPluginsSearchRelevanceExperimentsExperimentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_search_relevance/experiments/:experiment_id',
    deletePluginsSearchRelevanceExperimentsExperimentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_search_relevance/experiments/schedule',
    getPluginsSearchRelevanceExperimentsScheduleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_search_relevance/experiments/schedule',
    postPluginsSearchRelevanceExperimentsScheduleHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_search_relevance/experiments/schedule/:experiment_id',
    getPluginsSearchRelevanceExperimentsScheduleExperimentIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/_plugins/_search_relevance/experiments/schedule/:experiment_id',
    deletePluginsSearchRelevanceExperimentsScheduleExperimentIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/_plugins/_search_relevance/judgments',
    getPluginsSearchRelevanceJudgmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_search_relevance/judgments',
    putPluginsSearchRelevanceJudgmentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_search_relevance/judgments/:judgment_id',
    getPluginsSearchRelevanceJudgmentsJudgmentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_search_relevance/judgments/:judgment_id',
    deletePluginsSearchRelevanceJudgmentsJudgmentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_search_relevance/query_sets',
    getPluginsSearchRelevanceQuerySetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_search_relevance/query_sets',
    putPluginsSearchRelevanceQuerySetsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_search_relevance/query_sets',
    postPluginsSearchRelevanceQuerySetsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_search_relevance/query_sets/:query_set_id',
    getPluginsSearchRelevanceQuerySetsQuerySetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_search_relevance/query_sets/:query_set_id',
    deletePluginsSearchRelevanceQuerySetsQuerySetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_search_relevance/search_configurations',
    getPluginsSearchRelevanceSearchConfigurationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_search_relevance/search_configurations',
    putPluginsSearchRelevanceSearchConfigurationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_search_relevance/search_configurations/:search_configuration_id',
    getPluginsSearchRelevanceSearchConfigurationsSearchConfigurationIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/_plugins/_search_relevance/search_configurations/:search_configuration_id',
    deletePluginsSearchRelevanceSearchConfigurationsSearchConfigurationIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/_plugins/_search_relevance/stats',
    getPluginsSearchRelevanceStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_search_relevance/stats/:stat',
    getPluginsSearchRelevanceStatsStatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security_analytics/alerts',
    getPluginsSecurityAnalyticsAlertsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security_analytics/findings/_search',
    getPluginsSecurityAnalyticsFindingsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security_analytics/findings/correlate',
    getPluginsSecurityAnalyticsFindingsCorrelateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/_upgrade_check',
    getPluginsSecurityApiUpgradeCheckHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_security/api/_upgrade_perform',
    postPluginsSecurityApiUpgradePerformHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/account',
    getPluginsSecurityApiAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_security/api/account',
    putPluginsSecurityApiAccountHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/actiongroups',
    getPluginsSecurityApiActiongroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_plugins/_security/api/actiongroups',
    patchPluginsSecurityApiActiongroupsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/actiongroups/:action_group',
    getPluginsSecurityApiActiongroupsActionGroupHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_security/api/actiongroups/:action_group',
    putPluginsSecurityApiActiongroupsActionGroupHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_security/api/actiongroups/:action_group',
    deletePluginsSecurityApiActiongroupsActionGroupHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_plugins/_security/api/actiongroups/:action_group',
    patchPluginsSecurityApiActiongroupsActionGroupHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/allowlist',
    getPluginsSecurityApiAllowlistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_security/api/allowlist',
    putPluginsSecurityApiAllowlistHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_plugins/_security/api/allowlist',
    patchPluginsSecurityApiAllowlistHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/audit',
    getPluginsSecurityApiAuditHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_plugins/_security/api/audit',
    patchPluginsSecurityApiAuditHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_security/api/audit/config',
    putPluginsSecurityApiAuditConfigHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_security/api/authtoken',
    postPluginsSecurityApiAuthtokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/cache',
    getPluginsSecurityApiCacheHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_security/api/cache',
    putPluginsSecurityApiCacheHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_security/api/cache',
    postPluginsSecurityApiCacheHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_security/api/cache',
    deletePluginsSecurityApiCacheHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/certificates',
    getPluginsSecurityApiCertificatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/certificates/:node_id',
    getPluginsSecurityApiCertificatesNodeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_security/api/generateonbehalfoftoken',
    postPluginsSecurityApiGenerateonbehalfoftokenHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/internalusers',
    getPluginsSecurityApiInternalusersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_plugins/_security/api/internalusers',
    patchPluginsSecurityApiInternalusersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/internalusers/:username',
    getPluginsSecurityApiInternalusersUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_security/api/internalusers/:username',
    putPluginsSecurityApiInternalusersUsernameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_security/api/internalusers/:username',
    deletePluginsSecurityApiInternalusersUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_plugins/_security/api/internalusers/:username',
    patchPluginsSecurityApiInternalusersUsernameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_security/api/internalusers/:username/authtoken',
    postPluginsSecurityApiInternalusersUsernameAuthtokenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_security/api/migrate',
    postPluginsSecurityApiMigrateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/nodesdn',
    getPluginsSecurityApiNodesdnHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_plugins/_security/api/nodesdn',
    patchPluginsSecurityApiNodesdnHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/nodesdn/:cluster_name',
    getPluginsSecurityApiNodesdnClusterNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_security/api/nodesdn/:cluster_name',
    putPluginsSecurityApiNodesdnClusterNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_security/api/nodesdn/:cluster_name',
    deletePluginsSecurityApiNodesdnClusterNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_plugins/_security/api/nodesdn/:cluster_name',
    patchPluginsSecurityApiNodesdnClusterNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/permissionsinfo',
    getPluginsSecurityApiPermissionsinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/roles',
    getPluginsSecurityApiRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_plugins/_security/api/roles',
    patchPluginsSecurityApiRolesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/roles/:role',
    getPluginsSecurityApiRolesRoleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_security/api/roles/:role',
    putPluginsSecurityApiRolesRoleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_security/api/roles/:role',
    deletePluginsSecurityApiRolesRoleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_plugins/_security/api/roles/:role',
    patchPluginsSecurityApiRolesRoleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/rolesmapping',
    getPluginsSecurityApiRolesmappingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_plugins/_security/api/rolesmapping',
    patchPluginsSecurityApiRolesmappingHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/rolesmapping/:role',
    getPluginsSecurityApiRolesmappingRoleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_security/api/rolesmapping/:role',
    putPluginsSecurityApiRolesmappingRoleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_security/api/rolesmapping/:role',
    deletePluginsSecurityApiRolesmappingRoleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_plugins/_security/api/rolesmapping/:role',
    patchPluginsSecurityApiRolesmappingRoleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/securityconfig',
    getPluginsSecurityApiSecurityconfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_plugins/_security/api/securityconfig',
    patchPluginsSecurityApiSecurityconfigHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_security/api/securityconfig/config',
    putPluginsSecurityApiSecurityconfigConfigHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/ssl/certs',
    getPluginsSecurityApiSslCertsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_security/api/ssl/http/reloadcerts',
    putPluginsSecurityApiSslHttpReloadcertsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_security/api/ssl/transport/reloadcerts',
    putPluginsSecurityApiSslTransportReloadcertsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/tenancy/config',
    getPluginsSecurityApiTenancyConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_security/api/tenancy/config',
    putPluginsSecurityApiTenancyConfigHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/tenants',
    getPluginsSecurityApiTenantsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_plugins/_security/api/tenants',
    patchPluginsSecurityApiTenantsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/tenants/:tenant',
    getPluginsSecurityApiTenantsTenantHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_security/api/tenants/:tenant',
    putPluginsSecurityApiTenantsTenantHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_security/api/tenants/:tenant',
    deletePluginsSecurityApiTenantsTenantHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_plugins/_security/api/tenants/:tenant',
    patchPluginsSecurityApiTenantsTenantHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/user',
    getPluginsSecurityApiUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/user/:username',
    getPluginsSecurityApiUserUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_security/api/user/:username',
    putPluginsSecurityApiUserUsernameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_security/api/user/:username',
    deletePluginsSecurityApiUserUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_security/api/user/:username/authtoken',
    postPluginsSecurityApiUserUsernameAuthtokenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/api/validate',
    getPluginsSecurityApiValidateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/authinfo',
    getPluginsSecurityAuthinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_security/authinfo',
    postPluginsSecurityAuthinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/dashboardsinfo',
    getPluginsSecurityDashboardsinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_security/dashboardsinfo',
    postPluginsSecurityDashboardsinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/health',
    getPluginsSecurityHealthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_security/health',
    postPluginsSecurityHealthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/tenantinfo',
    getPluginsSecurityTenantinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_security/tenantinfo',
    postPluginsSecurityTenantinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/whoami',
    getPluginsSecurityWhoamiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_security/whoami',
    postPluginsSecurityWhoamiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_security/whoamiprotected',
    getPluginsSecurityWhoamiprotectedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_sm/policies',
    getPluginsSmPoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_sm/policies/:policy_name',
    getPluginsSmPoliciesPolicyNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_sm/policies/:policy_name',
    putPluginsSmPoliciesPolicyNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_sm/policies/:policy_name',
    postPluginsSmPoliciesPolicyNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_sm/policies/:policy_name',
    deletePluginsSmPoliciesPolicyNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_sm/policies/:policy_name/_explain',
    getPluginsSmPoliciesPolicyNameExplainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_sm/policies/:policy_name/_start',
    postPluginsSmPoliciesPolicyNameStartHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_sm/policies/:policy_name/_stop',
    postPluginsSmPoliciesPolicyNameStopHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_sql',
    postPluginsSqlHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_sql/_explain',
    postPluginsSqlExplainHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_sql/close',
    postPluginsSqlCloseHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_sql/stats',
    getPluginsSqlStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_sql/stats',
    postPluginsSqlStatsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_transform',
    getPluginsTransformHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_transform/_preview',
    postPluginsTransformPreviewHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_transform/:id',
    getPluginsTransformIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/_transform/:id',
    putPluginsTransformIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/_transform/:id',
    deletePluginsTransformIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/_transform/:id/_explain',
    getPluginsTransformIdExplainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_transform/:id/_start',
    postPluginsTransformIdStartHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/_transform/:id/_stop',
    postPluginsTransformIdStopHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/geospatial/_upload/stats',
    getPluginsGeospatialUploadStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/geospatial/geojson/_upload',
    putPluginsGeospatialGeojsonUploadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_plugins/geospatial/geojson/_upload',
    postPluginsGeospatialGeojsonUploadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/geospatial/ip2geo/datasource',
    getPluginsGeospatialIp2geoDatasourceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_plugins/geospatial/ip2geo/datasource/:name',
    getPluginsGeospatialIp2geoDatasourceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/geospatial/ip2geo/datasource/:name',
    putPluginsGeospatialIp2geoDatasourceNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_plugins/geospatial/ip2geo/datasource/:name',
    deletePluginsGeospatialIp2geoDatasourceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_plugins/geospatial/ip2geo/datasource/:name/_settings',
    putPluginsGeospatialIp2geoDatasourceNameSettingsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/_plugins/ubi/initialize',
    postPluginsUbiInitializeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
