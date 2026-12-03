import { Hono } from 'hono'
import {
  postV1InternalAgentInsightsEnrollmentHandler,
  postV1InternalAnalyticsQueriesProjectsProjectIdHandler,
  postV1InternalAnalyticsQueriesHandler,
  postV1InternalDashboardSavedQueriesHandler,
  getV1InternalDashboardSavedQueriesIdHandler,
  postV1InternalTopicsProjectsProjectIdResetHandler,
  postV1InternalTopicsResetHandler,
  postV1InternalTopicsProjectsProjectIdRunHandler,
  postV1InternalTopicsProjectsProjectIdNightHandler,
  postV1InternalUsageProjectsHandler,
  getV1InternalUsageBiDatasetsHandler,
  getV1InternalUsageBiExperimentsHandler,
  getV1InternalUsageBiSpansHandler,
  getV1InternalUsageWorkspaceSpanCountsBreakdownHandler,
  getV1InternalUsageWorkspaceSpanCountsHandler,
  getV1InternalUsageBiTracesHandler,
  getV1InternalUsageWorkspaceTraceCountsHandler,
  postV1PrivateAgentConfigsBlueprintsHandler,
  patchV1PrivateAgentConfigsBlueprintsHandler,
  postV1PrivateAgentConfigsBlueprintsProjectsProjectIdMasksMaskIdHandler,
  postV1PrivateAgentConfigsBlueprintsEnvironmentsHandler,
  getV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdHandler,
  putV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdHandler,
  deleteV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdHandler,
  getV1PrivateAgentConfigsBlueprintsBlueprintIdHandler,
  getV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesNameHandler,
  getV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectIdHandler,
  getV1PrivateAgentConfigsBlueprintsBlueprintIdDeltasHandler,
  getV1PrivateAgentConfigsBlueprintsLatestProjectsProjectIdHandler,
  postV1PrivateAgentConfigsBlueprintsRemoveKeysHandler,
  getV1PrivateAgentInsightsJobsProjectIdHandler,
  postV1PrivateAgentInsightsJobsProjectIdHandler,
  patchV1PrivateAgentInsightsJobsProjectIdHandler,
  postV1PrivateAgentInsightsJobsProjectIdTriggerHandler,
  putV1PrivateAgentInsightsJobsProjectIdGuidanceHandler,
  getV1PrivateAgentInsightsIssuesHandler,
  postV1PrivateAgentInsightsIssuesHandler,
  getV1PrivateAgentInsightsIssuesIssueIdHandler,
  patchV1PrivateAgentInsightsIssuesIssueIdHandler,
  getV1PrivateAlertsHandler,
  postV1PrivateAlertsHandler,
  postV1PrivateAlertsDeleteHandler,
  getV1PrivateAlertsIdHandler,
  putV1PrivateAlertsIdHandler,
  getV1PrivateAlertsWebhooksExamplesHandler,
  postV1PrivateAlertsWebhooksTestsHandler,
  postV1PrivateAnalyticsQueriesHandler,
  postV1PrivateAnnotationQueuesIdItemsAddHandler,
  getV1PrivateAnnotationQueuesHandler,
  postV1PrivateAnnotationQueuesHandler,
  postV1PrivateAnnotationQueuesBatchHandler,
  postV1PrivateAnnotationQueuesDeleteHandler,
  getV1PrivateAnnotationQueuesIdHandler,
  patchV1PrivateAnnotationQueuesIdHandler,
  getV1PrivateAnnotationQueuesQueueIdLocksHandler,
  putV1PrivateAnnotationQueuesQueueIdItemsItemIdLockHandler,
  postV1PrivateAnnotationQueuesIdItemsDeleteHandler,
  postV1PrivateAnnotationQueuesIdItemsSearchHandler,
  putV1PrivateAssertionResultsHandler,
  getV1PrivateAttachmentListHandler,
  postV1PrivateAttachmentUploadCompleteHandler,
  postV1PrivateAttachmentDeleteHandler,
  getV1PrivateAttachmentDownloadHandler,
  postV1PrivateAttachmentUploadStartHandler,
  putV1PrivateAttachmentUploadHandler,
  postV1PrivateAuthHandler,
  getV1PrivateAuthWorkspaceHandler,
  getV1PrivateAutomationsEvaluatorsHandler,
  postV1PrivateAutomationsEvaluatorsHandler,
  postV1PrivateAutomationsEvaluatorsDeleteHandler,
  getV1PrivateAutomationsEvaluatorsIdHandler,
  patchV1PrivateAutomationsEvaluatorsIdHandler,
  getV1PrivateAutomationsEvaluatorsIdLogsHandler,
  getV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatusesHandler,
  postV1PrivateChatCompletionsHandler,
  getV1PrivateDashboardsHandler,
  postV1PrivateDashboardsHandler,
  getV1PrivateDashboardsDashboardIdHandler,
  deleteV1PrivateDashboardsDashboardIdHandler,
  patchV1PrivateDashboardsDashboardIdHandler,
  postV1PrivateDashboardsDeleteBatchHandler,
  postV1PrivateDashboardsDashboardIdWidgetsWidgetIdQueryHandler,
  postV1PrivateDatasetsIdItemsChangesHandler,
  patchV1PrivateDatasetsItemsBatchHandler,
  getV1PrivateDatasetsHandler,
  postV1PrivateDatasetsHandler,
  putV1PrivateDatasetsItemsHandler,
  postV1PrivateDatasetsItemsFromCsvHandler,
  postV1PrivateDatasetsItemsFromJsonHandler,
  postV1PrivateDatasetsDatasetIdItemsFromSpansHandler,
  postV1PrivateDatasetsDatasetIdItemsFromTracesHandler,
  getV1PrivateDatasetsIdHandler,
  putV1PrivateDatasetsIdHandler,
  deleteV1PrivateDatasetsIdHandler,
  postV1PrivateDatasetsDeleteHandler,
  postV1PrivateDatasetsItemsDeleteHandler,
  postV1PrivateDatasetsDeleteBatchHandler,
  getV1PrivateDatasetsExportJobsJobIdDownloadHandler,
  postV1PrivateDatasetsIdExpansionsHandler,
  getV1PrivateDatasetsIdItemsExperimentsItemsHandler,
  postV1PrivateDatasetsRetrieveHandler,
  getV1PrivateDatasetsIdItemsExperimentsItemsStatsHandler,
  getV1PrivateDatasetsExportJobsJobIdHandler,
  getV1PrivateDatasetsExportJobsHandler,
  getV1PrivateDatasetsItemsItemIdHandler,
  patchV1PrivateDatasetsItemsItemIdHandler,
  getV1PrivateDatasetsIdItemsHandler,
  getV1PrivateDatasetsIdItemsExperimentsItemsOutputColumnsHandler,
  putV1PrivateDatasetsExportJobsJobIdMarkViewedHandler,
  postV1PrivateDatasetsIdExportHandler,
  postV1PrivateDatasetsItemsExperimentsItemsStreamHandler,
  postV1PrivateDatasetsItemsStreamHandler,
  getV1PrivateDatasetsIdVersionsDiffHandler,
  postV1PrivateDatasetsIdVersionsHashVersionHashTagsHandler,
  deleteV1PrivateDatasetsIdVersionsVersionHashTagsTagHandler,
  getV1PrivateDatasetsIdVersionsHashVersionHashHandler,
  patchV1PrivateDatasetsIdVersionsHashVersionHashHandler,
  getV1PrivateDatasetsIdVersionsHandler,
  postV1PrivateDatasetsIdVersionsRestoreHandler,
  postV1PrivateDatasetsIdVersionsRetrieveHandler,
  getV1PrivateEnvironmentsHandler,
  postV1PrivateEnvironmentsHandler,
  postV1PrivateEnvironmentsDeleteHandler,
  getV1PrivateEnvironmentsIdHandler,
  patchV1PrivateEnvironmentsIdHandler,
  patchV1PrivateExperimentsBatchHandler,
  putV1PrivateExperimentsCancelHandler,
  getV1PrivateExperimentsHandler,
  postV1PrivateExperimentsHandler,
  postV1PrivateExperimentsItemsHandler,
  postV1PrivateExperimentsItemsDeleteHandler,
  postV1PrivateExperimentsDeleteHandler,
  postV1PrivateExperimentsExecuteHandler,
  putV1PrivateExperimentsItemsBulkHandler,
  getV1PrivateExperimentsFeedbackScoresNamesHandler,
  getV1PrivateExperimentsGroupsHandler,
  getV1PrivateExperimentsGroupsAggregationsHandler,
  postV1PrivateExperimentsFinishHandler,
  getV1PrivateExperimentsIdHandler,
  patchV1PrivateExperimentsIdHandler,
  getV1PrivateExperimentsItemsIdHandler,
  postV1PrivateExperimentsItemsStreamHandler,
  postV1PrivateExperimentsStreamHandler,
  getV1PrivateFeedbackDefinitionsHandler,
  postV1PrivateFeedbackDefinitionsHandler,
  getV1PrivateFeedbackDefinitionsIdHandler,
  putV1PrivateFeedbackDefinitionsIdHandler,
  deleteV1PrivateFeedbackDefinitionsIdHandler,
  postV1PrivateFeedbackDefinitionsDeleteHandler,
  postV1PrivateGuardrailsModelsIdRunsRunIdCancelHandler,
  getV1PrivateGuardrailsModelsHandler,
  postV1PrivateGuardrailsModelsHandler,
  getV1PrivateGuardrailsModelsIdHandler,
  deleteV1PrivateGuardrailsModelsIdHandler,
  patchV1PrivateGuardrailsModelsIdHandler,
  getV1PrivateGuardrailsModelsIdRunsHandler,
  postV1PrivateGuardrailsModelsIdRunsHandler,
  getV1PrivateGuardrailsModelsIdRunsRunIdHandler,
  getV1PrivateGuardrailsPoliciesHandler,
  postV1PrivateGuardrailsPoliciesHandler,
  getV1PrivateGuardrailsPoliciesIdHandler,
  putV1PrivateGuardrailsPoliciesIdHandler,
  deleteV1PrivateGuardrailsPoliciesIdHandler,
  postV1PrivateGuardrailsHandler,
  postV1PrivateGuardrailsValidationsHandler,
  getV1PrivateInsightsViewsHandler,
  postV1PrivateInsightsViewsHandler,
  getV1PrivateInsightsViewsInsightsViewIdHandler,
  deleteV1PrivateInsightsViewsInsightsViewIdHandler,
  patchV1PrivateInsightsViewsInsightsViewIdHandler,
  postV1PrivateInsightsViewsDeleteBatchHandler,
  postV1PrivateInsightsViewsInsightsViewIdWidgetsWidgetIdQueryHandler,
  getV1PrivateLlmModelsHandler,
  getV1PrivateLlmModelsProfilesHandler,
  postV1PrivateLlmProviderKeyDeleteHandler,
  getV1PrivateLlmProviderKeyHandler,
  postV1PrivateLlmProviderKeyHandler,
  getV1PrivateLlmProviderKeyIdHandler,
  patchV1PrivateLlmProviderKeyIdHandler,
  getV1PrivateLlmProviderKeyOpenrouterRegionHandler,
  postV1PrivateLlmProviderKeyAuthConfigTestHandler,
  getV1PrivateLocalRunnersJobsJobIdLogsHandler,
  postV1PrivateLocalRunnersJobsJobIdLogsHandler,
  postV1PrivateLocalRunnersJobsJobIdCancelHandler,
  postV1PrivateLocalRunnersRunnerIdBridgeCommandsHandler,
  postV1PrivateLocalRunnersJobsHandler,
  getV1PrivateLocalRunnersRunnerIdHandler,
  deleteV1PrivateLocalRunnersRunnerIdHandler,
  getV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdHandler,
  getV1PrivateLocalRunnersJobsJobIdHandler,
  postV1PrivateLocalRunnersRunnerIdHeartbeatsHandler,
  getV1PrivateLocalRunnersRunnerIdJobsHandler,
  getV1PrivateLocalRunnersHandler,
  postV1PrivateLocalRunnersRunnerIdBridgeCommandsNextHandler,
  postV1PrivateLocalRunnersRunnerIdJobsNextHandler,
  patchV1PrivateLocalRunnersRunnerIdChecklistHandler,
  putV1PrivateLocalRunnersRunnerIdAgentsHandler,
  postV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdResultsHandler,
  postV1PrivateLocalRunnersJobsJobIdResultsHandler,
  postV1PrivateManualEvaluationSpansHandler,
  postV1PrivateManualEvaluationThreadsHandler,
  postV1PrivateManualEvaluationTracesHandler,
  postV1PrivateOllamaModelsHandler,
  postV1PrivateOllamaTestConnectionHandler,
  getV1PrivateOllieStateHandler,
  putV1PrivateOllieStateHandler,
  deleteV1PrivateOllieStateHandler,
  postV1PrivateOtelV1TracesHandler,
  getV1PrivateOptimizationsHandler,
  putV1PrivateOptimizationsHandler,
  postV1PrivateOptimizationsHandler,
  postV1PrivateOptimizationsDeleteHandler,
  getV1PrivateOptimizationsIdHandler,
  putV1PrivateOptimizationsIdHandler,
  getV1PrivateOptimizationsStudioIdLogsHandler,
  postV1PrivatePairingSessionsSessionIdActivateHandler,
  postV1PrivatePairingSessionsHandler,
  getV1PrivateProjectsProjectIdAlertsHandler,
  getV1PrivateProjectsProjectIdDashboardsHandler,
  getV1PrivateProjectsProjectIdDatasetsHandler,
  getV1PrivateProjectsProjectIdExperimentsHandler,
  getV1PrivateProjectsProjectIdOptimizationsHandler,
  getV1PrivateProjectsProjectIdPromptsHandler,
  getV1PrivateProjectsHandler,
  postV1PrivateProjectsHandler,
  getV1PrivateProjectsIdHandler,
  deleteV1PrivateProjectsIdHandler,
  patchV1PrivateProjectsIdHandler,
  postV1PrivateProjectsDeleteHandler,
  getV1PrivateProjectsFeedbackScoresNamesHandler,
  getV1PrivateProjectsIdTokenUsageNamesHandler,
  postV1PrivateProjectsIdKpiCardsHandler,
  postV1PrivateProjectsIdMetricsHandler,
  getV1PrivateProjectsStatsHandler,
  postV1PrivateProjectsRetrieveHandler,
  getV1PrivatePromptsHandler,
  postV1PrivatePromptsHandler,
  postV1PrivatePromptsVersionsHandler,
  patchV1PrivatePromptsVersionsHandler,
  getV1PrivatePromptsIdHandler,
  putV1PrivatePromptsIdHandler,
  deleteV1PrivatePromptsIdHandler,
  postV1PrivatePromptsDeleteHandler,
  getV1PrivatePromptsByCommitCommitHandler,
  getV1PrivatePromptsVersionsVersionIdHandler,
  getV1PrivatePromptsPromptIdVersionsByNumberVersionNumberHandler,
  getV1PrivatePromptsIdVersionsHandler,
  postV1PrivatePromptsRetrieveByCommitsHandler,
  postV1PrivatePromptsPromptIdVersionsVersionIdRestoreHandler,
  postV1PrivatePromptsVersionsRetrieveHandler,
  postV1PrivatePromptsVersionsRetrieveByIdsHandler,
  patchV1PrivatePromptsVersionsVersionIdEnvironmentsHandler,
  getV1PrivateProjectsProjectIdActivitiesHandler,
  getV1PrivateReportFailuresHandler,
  postV1PrivateReportFailuresHandler,
  postV1PrivateProjectsProjectIdReportsReportIdCompleteHandler,
  postV1PrivateProjectsProjectIdReportsGenerateHandler,
  getV1PrivateProjectsProjectIdReportsPreferencesHandler,
  putV1PrivateProjectsProjectIdReportsPreferencesHandler,
  getV1PrivateProjectsProjectIdReportsHandler,
  getV1PrivateRetentionRulesHandler,
  postV1PrivateRetentionRulesHandler,
  getV1PrivateRetentionRulesRuleIdHandler,
  deleteV1PrivateRetentionRulesRuleIdHandler,
  getV1PrivateTogglesHandler,
  postV1PrivateSpansIdCommentsHandler,
  putV1PrivateSpansIdFeedbackScoresHandler,
  postV1PrivateSpansBatchHandler,
  patchV1PrivateSpansBatchHandler,
  getV1PrivateSpansHandler,
  postV1PrivateSpansHandler,
  getV1PrivateSpansIdHandler,
  deleteV1PrivateSpansIdHandler,
  patchV1PrivateSpansIdHandler,
  postV1PrivateSpansCommentsDeleteHandler,
  postV1PrivateSpansIdFeedbackScoresDeleteHandler,
  getV1PrivateSpansFeedbackScoresNamesHandler,
  getV1PrivateSpansSpanIdCommentsCommentIdHandler,
  getV1PrivateSpansStatsHandler,
  putV1PrivateSpansFeedbackScoresHandler,
  postV1PrivateSpansSearchHandler,
  getV1PrivateSpansExistsHandler,
  patchV1PrivateSpansCommentsCommentIdHandler,
  getV1PrivateTopicsHandler,
  postV1PrivateTracesThreadsIdCommentsHandler,
  postV1PrivateTracesIdCommentsHandler,
  putV1PrivateTracesIdFeedbackScoresHandler,
  postV1PrivateTracesBatchHandler,
  patchV1PrivateTracesBatchHandler,
  patchV1PrivateTracesThreadsBatchHandler,
  putV1PrivateTracesThreadsCloseHandler,
  getV1PrivateTracesHandler,
  postV1PrivateTracesHandler,
  getV1PrivateTracesIdHandler,
  deleteV1PrivateTracesIdHandler,
  patchV1PrivateTracesIdHandler,
  postV1PrivateTracesThreadsCommentsDeleteHandler,
  postV1PrivateTracesThreadsFeedbackScoresDeleteHandler,
  postV1PrivateTracesCommentsDeleteHandler,
  postV1PrivateTracesIdFeedbackScoresDeleteHandler,
  postV1PrivateTracesThreadsDeleteHandler,
  postV1PrivateTracesDeleteHandler,
  getV1PrivateTracesFeedbackScoresNamesHandler,
  getV1PrivateTracesThreadsFeedbackScoresNamesHandler,
  getV1PrivateTracesStatsHandler,
  getV1PrivateTracesThreadsThreadIdCommentsCommentIdHandler,
  getV1PrivateTracesThreadsStatsHandler,
  getV1PrivateTracesTraceIdCommentsCommentIdHandler,
  postV1PrivateTracesThreadsRetrieveHandler,
  getV1PrivateTracesThreadsHandler,
  putV1PrivateTracesThreadsOpenHandler,
  putV1PrivateTracesThreadsFeedbackScoresHandler,
  putV1PrivateTracesFeedbackScoresHandler,
  postV1PrivateTracesThreadsSearchHandler,
  postV1PrivateTracesSearchHandler,
  getV1PrivateTracesExistsHandler,
  patchV1PrivateTracesThreadsThreadModelIdHandler,
  patchV1PrivateTracesThreadsCommentsCommentIdHandler,
  patchV1PrivateTracesCommentsCommentIdHandler,
  postV1PrivateViewsHandler,
  getV1PrivateViewsIdVersionsHandler,
  postV1PrivateViewsIdVersionsHandler,
  getV1PrivateViewsIdHandler,
  deleteV1PrivateViewsIdHandler,
  patchV1PrivateViewsIdHandler,
  getV1PrivateViewsIdVersionsVersionHandler,
  deleteV1PrivateViewsIdVersionsVersionHandler,
  putV1PrivateViewsIdCurrentHandler,
  getV1PrivateWelcomeWizardHandler,
  postV1PrivateWelcomeWizardHandler,
  getV1PrivateWorkspacePermissionsHandler,
  postV1PrivateWorkspacesCostsSummariesHandler,
  getV1PrivateWorkspacesConfigurationsHandler,
  putV1PrivateWorkspacesConfigurationsHandler,
  deleteV1PrivateWorkspacesConfigurationsHandler,
  postV1PrivateWorkspacesCostsHandler,
  postV1PrivateWorkspacesMetricsHandler,
  postV1PrivateWorkspacesMetricsSpansHandler,
  postV1PrivateWorkspacesTokenUsageNamesHandler,
  postV1PrivateWorkspacesMetricsSummariesHandler,
  getV1SessionRedirectDatasetsHandler,
  getV1SessionRedirectExperimentsHandler,
  getV1SessionRedirectOptimizationsHandler,
  getV1SessionRedirectProjectsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/internal/agent-insights/enrollment',
    postV1InternalAgentInsightsEnrollmentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/internal/analytics-queries/projects/:projectId',
    postV1InternalAnalyticsQueriesProjectsProjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/internal/analytics-queries',
    postV1InternalAnalyticsQueriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/internal/dashboard-saved-queries',
    postV1InternalDashboardSavedQueriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/internal/dashboard-saved-queries/:id',
    getV1InternalDashboardSavedQueriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/internal/topics/projects/:projectId/reset',
    postV1InternalTopicsProjectsProjectIdResetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/internal/topics/reset',
    postV1InternalTopicsResetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/internal/topics/projects/:projectId/run',
    postV1InternalTopicsProjectsProjectIdRunHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/internal/topics/projects/:projectId/night',
    postV1InternalTopicsProjectsProjectIdNightHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/internal/usage/projects',
    postV1InternalUsageProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/internal/usage/bi-datasets',
    getV1InternalUsageBiDatasetsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/internal/usage/bi-experiments',
    getV1InternalUsageBiExperimentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/internal/usage/bi-spans',
    getV1InternalUsageBiSpansHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/internal/usage/workspace-span-counts-breakdown',
    getV1InternalUsageWorkspaceSpanCountsBreakdownHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/internal/usage/workspace-span-counts',
    getV1InternalUsageWorkspaceSpanCountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/internal/usage/bi-traces',
    getV1InternalUsageBiTracesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/internal/usage/workspace-trace-counts',
    getV1InternalUsageWorkspaceTraceCountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/agent-configs/blueprints',
    postV1PrivateAgentConfigsBlueprintsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/agent-configs/blueprints',
    patchV1PrivateAgentConfigsBlueprintsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/agent-configs/blueprints/projects/:project_id/masks/:mask_id',
    postV1PrivateAgentConfigsBlueprintsProjectsProjectIdMasksMaskIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/private/agent-configs/blueprints/environments',
    postV1PrivateAgentConfigsBlueprintsEnvironmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    getV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    putV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    deleteV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/private/agent-configs/blueprints/:blueprint_id',
    getV1PrivateAgentConfigsBlueprintsBlueprintIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/agent-configs/blueprints/projects/:project_id/names/:name',
    getV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/private/agent-configs/blueprints/history/projects/:project_id',
    getV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/private/agent-configs/blueprints/:blueprint_id/deltas',
    getV1PrivateAgentConfigsBlueprintsBlueprintIdDeltasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/agent-configs/blueprints/latest/projects/:project_id',
    getV1PrivateAgentConfigsBlueprintsLatestProjectsProjectIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/private/agent-configs/blueprints/remove-keys',
    postV1PrivateAgentConfigsBlueprintsRemoveKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/agent-insights/jobs/:projectId',
    getV1PrivateAgentInsightsJobsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/agent-insights/jobs/:projectId',
    postV1PrivateAgentInsightsJobsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/agent-insights/jobs/:projectId',
    patchV1PrivateAgentInsightsJobsProjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/agent-insights/jobs/:projectId/trigger',
    postV1PrivateAgentInsightsJobsProjectIdTriggerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/agent-insights/jobs/:projectId/guidance',
    putV1PrivateAgentInsightsJobsProjectIdGuidanceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/agent-insights/issues',
    getV1PrivateAgentInsightsIssuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/agent-insights/issues',
    postV1PrivateAgentInsightsIssuesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/agent-insights/issues/:issue_id',
    getV1PrivateAgentInsightsIssuesIssueIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/agent-insights/issues/:issue_id',
    patchV1PrivateAgentInsightsIssuesIssueIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/alerts',
    getV1PrivateAlertsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/alerts',
    postV1PrivateAlertsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/alerts/delete',
    postV1PrivateAlertsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/alerts/:id',
    getV1PrivateAlertsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/alerts/:id',
    putV1PrivateAlertsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/alerts/webhooks/examples',
    getV1PrivateAlertsWebhooksExamplesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/alerts/webhooks/tests',
    postV1PrivateAlertsWebhooksTestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/analytics-queries',
    postV1PrivateAnalyticsQueriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/annotation-queues/:id/items/add',
    postV1PrivateAnnotationQueuesIdItemsAddHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/annotation-queues',
    getV1PrivateAnnotationQueuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/annotation-queues',
    postV1PrivateAnnotationQueuesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/annotation-queues/batch',
    postV1PrivateAnnotationQueuesBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/annotation-queues/delete',
    postV1PrivateAnnotationQueuesDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/annotation-queues/:id',
    getV1PrivateAnnotationQueuesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/annotation-queues/:id',
    patchV1PrivateAnnotationQueuesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/annotation-queues/:queueId/locks',
    getV1PrivateAnnotationQueuesQueueIdLocksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/annotation-queues/:queueId/items/:itemId/lock',
    putV1PrivateAnnotationQueuesQueueIdItemsItemIdLockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/annotation-queues/:id/items/delete',
    postV1PrivateAnnotationQueuesIdItemsDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/annotation-queues/:id/items/search',
    postV1PrivateAnnotationQueuesIdItemsSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/assertion-results',
    putV1PrivateAssertionResultsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/attachment/list',
    getV1PrivateAttachmentListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/attachment/upload-complete',
    postV1PrivateAttachmentUploadCompleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/attachment/delete',
    postV1PrivateAttachmentDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/attachment/download',
    getV1PrivateAttachmentDownloadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/attachment/upload-start',
    postV1PrivateAttachmentUploadStartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/attachment/upload',
    putV1PrivateAttachmentUploadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/auth',
    postV1PrivateAuthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/auth/workspace',
    getV1PrivateAuthWorkspaceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/automations/evaluators',
    getV1PrivateAutomationsEvaluatorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/automations/evaluators',
    postV1PrivateAutomationsEvaluatorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/automations/evaluators/delete',
    postV1PrivateAutomationsEvaluatorsDeleteHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/automations/evaluators/:id',
    getV1PrivateAutomationsEvaluatorsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/automations/evaluators/:id',
    patchV1PrivateAutomationsEvaluatorsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/automations/evaluators/:id/logs',
    getV1PrivateAutomationsEvaluatorsIdLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/automations/evaluators/traces/:trace_id/scoring-statuses',
    getV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatusesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/private/chat/completions',
    postV1PrivateChatCompletionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/dashboards',
    getV1PrivateDashboardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/dashboards',
    postV1PrivateDashboardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/dashboards/:dashboardId',
    getV1PrivateDashboardsDashboardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/dashboards/:dashboardId',
    deleteV1PrivateDashboardsDashboardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/dashboards/:dashboardId',
    patchV1PrivateDashboardsDashboardIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/dashboards/delete-batch',
    postV1PrivateDashboardsDeleteBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/dashboards/:dashboardId/widgets/:widgetId/query',
    postV1PrivateDashboardsDashboardIdWidgetsWidgetIdQueryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets/:id/items/changes',
    postV1PrivateDatasetsIdItemsChangesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/datasets/items/batch',
    patchV1PrivateDatasetsItemsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/datasets',
    getV1PrivateDatasetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets',
    postV1PrivateDatasetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/datasets/items',
    putV1PrivateDatasetsItemsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets/items/from-csv',
    postV1PrivateDatasetsItemsFromCsvHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets/items/from-json',
    postV1PrivateDatasetsItemsFromJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets/:dataset_id/items/from-spans',
    postV1PrivateDatasetsDatasetIdItemsFromSpansHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets/:dataset_id/items/from-traces',
    postV1PrivateDatasetsDatasetIdItemsFromTracesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/datasets/:id',
    getV1PrivateDatasetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/datasets/:id',
    putV1PrivateDatasetsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/datasets/:id',
    deleteV1PrivateDatasetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets/delete',
    postV1PrivateDatasetsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets/items/delete',
    postV1PrivateDatasetsItemsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets/delete-batch',
    postV1PrivateDatasetsDeleteBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/datasets/export-jobs/:jobId/download',
    getV1PrivateDatasetsExportJobsJobIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets/:id/expansions',
    postV1PrivateDatasetsIdExpansionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/datasets/:id/items/experiments/items',
    getV1PrivateDatasetsIdItemsExperimentsItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets/retrieve',
    postV1PrivateDatasetsRetrieveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/datasets/:id/items/experiments/items/stats',
    getV1PrivateDatasetsIdItemsExperimentsItemsStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/datasets/export-jobs/:jobId',
    getV1PrivateDatasetsExportJobsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/datasets/export-jobs',
    getV1PrivateDatasetsExportJobsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/datasets/items/:itemId',
    getV1PrivateDatasetsItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/datasets/items/:itemId',
    patchV1PrivateDatasetsItemsItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/datasets/:id/items',
    getV1PrivateDatasetsIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/datasets/:id/items/experiments/items/output/columns',
    getV1PrivateDatasetsIdItemsExperimentsItemsOutputColumnsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/private/datasets/export-jobs/:jobId/mark-viewed',
    putV1PrivateDatasetsExportJobsJobIdMarkViewedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets/:id/export',
    postV1PrivateDatasetsIdExportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets/items/experiments/items/stream',
    postV1PrivateDatasetsItemsExperimentsItemsStreamHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets/items/stream',
    postV1PrivateDatasetsItemsStreamHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/datasets/:id/versions/diff',
    getV1PrivateDatasetsIdVersionsDiffHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets/:id/versions/hash/:versionHash/tags',
    postV1PrivateDatasetsIdVersionsHashVersionHashTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/datasets/:id/versions/:versionHash/tags/:tag',
    deleteV1PrivateDatasetsIdVersionsVersionHashTagsTagHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/datasets/:id/versions/hash/:versionHash',
    getV1PrivateDatasetsIdVersionsHashVersionHashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/datasets/:id/versions/hash/:versionHash',
    patchV1PrivateDatasetsIdVersionsHashVersionHashHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/datasets/:id/versions',
    getV1PrivateDatasetsIdVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets/:id/versions/restore',
    postV1PrivateDatasetsIdVersionsRestoreHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/datasets/:id/versions/retrieve',
    postV1PrivateDatasetsIdVersionsRetrieveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/environments',
    getV1PrivateEnvironmentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/environments',
    postV1PrivateEnvironmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/environments/delete',
    postV1PrivateEnvironmentsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/environments/:id',
    getV1PrivateEnvironmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/environments/:id',
    patchV1PrivateEnvironmentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/experiments/batch',
    patchV1PrivateExperimentsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/experiments/cancel',
    putV1PrivateExperimentsCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/experiments',
    getV1PrivateExperimentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/experiments',
    postV1PrivateExperimentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/experiments/items',
    postV1PrivateExperimentsItemsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/experiments/items/delete',
    postV1PrivateExperimentsItemsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/experiments/delete',
    postV1PrivateExperimentsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/experiments/execute',
    postV1PrivateExperimentsExecuteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/experiments/items/bulk',
    putV1PrivateExperimentsItemsBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/experiments/feedback-scores/names',
    getV1PrivateExperimentsFeedbackScoresNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/experiments/groups',
    getV1PrivateExperimentsGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/experiments/groups/aggregations',
    getV1PrivateExperimentsGroupsAggregationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/experiments/finish',
    postV1PrivateExperimentsFinishHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/experiments/:id',
    getV1PrivateExperimentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/experiments/:id',
    patchV1PrivateExperimentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/experiments/items/:id',
    getV1PrivateExperimentsItemsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/experiments/items/stream',
    postV1PrivateExperimentsItemsStreamHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/experiments/stream',
    postV1PrivateExperimentsStreamHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/feedback-definitions',
    getV1PrivateFeedbackDefinitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/feedback-definitions',
    postV1PrivateFeedbackDefinitionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/feedback-definitions/:id',
    getV1PrivateFeedbackDefinitionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/feedback-definitions/:id',
    putV1PrivateFeedbackDefinitionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/feedback-definitions/:id',
    deleteV1PrivateFeedbackDefinitionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/feedback-definitions/delete',
    postV1PrivateFeedbackDefinitionsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/guardrails/models/:id/runs/:runId/cancel',
    postV1PrivateGuardrailsModelsIdRunsRunIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/guardrails/models',
    getV1PrivateGuardrailsModelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/guardrails/models',
    postV1PrivateGuardrailsModelsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/guardrails/models/:id',
    getV1PrivateGuardrailsModelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/guardrails/models/:id',
    deleteV1PrivateGuardrailsModelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/guardrails/models/:id',
    patchV1PrivateGuardrailsModelsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/guardrails/models/:id/runs',
    getV1PrivateGuardrailsModelsIdRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/guardrails/models/:id/runs',
    postV1PrivateGuardrailsModelsIdRunsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/guardrails/models/:id/runs/:runId',
    getV1PrivateGuardrailsModelsIdRunsRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/guardrails/policies',
    getV1PrivateGuardrailsPoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/guardrails/policies',
    postV1PrivateGuardrailsPoliciesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/guardrails/policies/:id',
    getV1PrivateGuardrailsPoliciesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/guardrails/policies/:id',
    putV1PrivateGuardrailsPoliciesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/guardrails/policies/:id',
    deleteV1PrivateGuardrailsPoliciesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/guardrails',
    postV1PrivateGuardrailsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/guardrails/validations',
    postV1PrivateGuardrailsValidationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/insights-views',
    getV1PrivateInsightsViewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/insights-views',
    postV1PrivateInsightsViewsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/insights-views/:insightsViewId',
    getV1PrivateInsightsViewsInsightsViewIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/insights-views/:insightsViewId',
    deleteV1PrivateInsightsViewsInsightsViewIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/insights-views/:insightsViewId',
    patchV1PrivateInsightsViewsInsightsViewIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/insights-views/delete-batch',
    postV1PrivateInsightsViewsDeleteBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/insights-views/:insightsViewId/widgets/:widgetId/query',
    postV1PrivateInsightsViewsInsightsViewIdWidgetsWidgetIdQueryHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/private/llm/models',
    getV1PrivateLlmModelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/llm/models/profiles',
    getV1PrivateLlmModelsProfilesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/llm-provider-key/delete',
    postV1PrivateLlmProviderKeyDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/llm-provider-key',
    getV1PrivateLlmProviderKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/llm-provider-key',
    postV1PrivateLlmProviderKeyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/llm-provider-key/:id',
    getV1PrivateLlmProviderKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/llm-provider-key/:id',
    patchV1PrivateLlmProviderKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/llm-provider-key/openrouter/region',
    getV1PrivateLlmProviderKeyOpenrouterRegionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/llm-provider-key/auth-config/test',
    postV1PrivateLlmProviderKeyAuthConfigTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/local-runners/jobs/:jobId/logs',
    getV1PrivateLocalRunnersJobsJobIdLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/logs',
    postV1PrivateLocalRunnersJobsJobIdLogsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/cancel',
    postV1PrivateLocalRunnersJobsJobIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands',
    postV1PrivateLocalRunnersRunnerIdBridgeCommandsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/local-runners/jobs',
    postV1PrivateLocalRunnersJobsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/local-runners/:runnerId',
    getV1PrivateLocalRunnersRunnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/local-runners/:runnerId',
    deleteV1PrivateLocalRunnersRunnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/local-runners/:runnerId/bridge/commands/:commandId',
    getV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/private/local-runners/jobs/:jobId',
    getV1PrivateLocalRunnersJobsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/local-runners/:runnerId/heartbeats',
    postV1PrivateLocalRunnersRunnerIdHeartbeatsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/local-runners/:runnerId/jobs',
    getV1PrivateLocalRunnersRunnerIdJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/local-runners',
    getV1PrivateLocalRunnersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands/next',
    postV1PrivateLocalRunnersRunnerIdBridgeCommandsNextHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/local-runners/:runnerId/jobs/next',
    postV1PrivateLocalRunnersRunnerIdJobsNextHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/local-runners/:runnerId/checklist',
    patchV1PrivateLocalRunnersRunnerIdChecklistHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/local-runners/:runnerId/agents',
    putV1PrivateLocalRunnersRunnerIdAgentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands/:commandId/results',
    postV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdResultsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/results',
    postV1PrivateLocalRunnersJobsJobIdResultsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/manual-evaluation/spans',
    postV1PrivateManualEvaluationSpansHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/manual-evaluation/threads',
    postV1PrivateManualEvaluationThreadsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/manual-evaluation/traces',
    postV1PrivateManualEvaluationTracesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/ollama/models',
    postV1PrivateOllamaModelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/ollama/test-connection',
    postV1PrivateOllamaTestConnectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/ollie/state',
    getV1PrivateOllieStateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/ollie/state',
    putV1PrivateOllieStateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/ollie/state',
    deleteV1PrivateOllieStateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/otel/v1/traces',
    postV1PrivateOtelV1TracesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/optimizations',
    getV1PrivateOptimizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/optimizations',
    putV1PrivateOptimizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/optimizations',
    postV1PrivateOptimizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/optimizations/delete',
    postV1PrivateOptimizationsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/optimizations/:id',
    getV1PrivateOptimizationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/optimizations/:id',
    putV1PrivateOptimizationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/optimizations/studio/:id/logs',
    getV1PrivateOptimizationsStudioIdLogsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/pairing/sessions/:sessionId/activate',
    postV1PrivatePairingSessionsSessionIdActivateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/pairing/sessions',
    postV1PrivatePairingSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/projects/:projectId/alerts',
    getV1PrivateProjectsProjectIdAlertsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/projects/:projectId/dashboards',
    getV1PrivateProjectsProjectIdDashboardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/projects/:projectId/datasets',
    getV1PrivateProjectsProjectIdDatasetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/projects/:projectId/experiments',
    getV1PrivateProjectsProjectIdExperimentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/projects/:projectId/optimizations',
    getV1PrivateProjectsProjectIdOptimizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/projects/:projectId/prompts',
    getV1PrivateProjectsProjectIdPromptsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/projects',
    getV1PrivateProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/projects',
    postV1PrivateProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/projects/:id',
    getV1PrivateProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/projects/:id',
    deleteV1PrivateProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/projects/:id',
    patchV1PrivateProjectsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/projects/delete',
    postV1PrivateProjectsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/projects/feedback-scores/names',
    getV1PrivateProjectsFeedbackScoresNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/projects/:id/token-usage/names',
    getV1PrivateProjectsIdTokenUsageNamesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/projects/:id/kpi-cards',
    postV1PrivateProjectsIdKpiCardsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/projects/:id/metrics',
    postV1PrivateProjectsIdMetricsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/projects/stats',
    getV1PrivateProjectsStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/projects/retrieve',
    postV1PrivateProjectsRetrieveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/prompts',
    getV1PrivatePromptsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/prompts',
    postV1PrivatePromptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/prompts/versions',
    postV1PrivatePromptsVersionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/prompts/versions',
    patchV1PrivatePromptsVersionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/prompts/:id',
    getV1PrivatePromptsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/prompts/:id',
    putV1PrivatePromptsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/prompts/:id',
    deleteV1PrivatePromptsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/prompts/delete',
    postV1PrivatePromptsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/prompts/by-commit/:commit',
    getV1PrivatePromptsByCommitCommitHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/prompts/versions/:versionId',
    getV1PrivatePromptsVersionsVersionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/prompts/:promptId/versions/by-number/:versionNumber',
    getV1PrivatePromptsPromptIdVersionsByNumberVersionNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/prompts/:id/versions',
    getV1PrivatePromptsIdVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/prompts/retrieve-by-commits',
    postV1PrivatePromptsRetrieveByCommitsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/prompts/:promptId/versions/:versionId/restore',
    postV1PrivatePromptsPromptIdVersionsVersionIdRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/prompts/versions/retrieve',
    postV1PrivatePromptsVersionsRetrieveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/prompts/versions/retrieve-by-ids',
    postV1PrivatePromptsVersionsRetrieveByIdsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/prompts/versions/:versionId/environments',
    patchV1PrivatePromptsVersionsVersionIdEnvironmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/projects/:projectId/activities',
    getV1PrivateProjectsProjectIdActivitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/report-failures',
    getV1PrivateReportFailuresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/report-failures',
    postV1PrivateReportFailuresHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/projects/:projectId/reports/:reportId/complete',
    postV1PrivateProjectsProjectIdReportsReportIdCompleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/projects/:projectId/reports/generate',
    postV1PrivateProjectsProjectIdReportsGenerateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/projects/:projectId/reports/preferences',
    getV1PrivateProjectsProjectIdReportsPreferencesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/projects/:projectId/reports/preferences',
    putV1PrivateProjectsProjectIdReportsPreferencesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/projects/:projectId/reports',
    getV1PrivateProjectsProjectIdReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/retention/rules',
    getV1PrivateRetentionRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/retention/rules',
    postV1PrivateRetentionRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/retention/rules/:ruleId',
    getV1PrivateRetentionRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/retention/rules/:ruleId',
    deleteV1PrivateRetentionRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/toggles',
    getV1PrivateTogglesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/spans/:id/comments',
    postV1PrivateSpansIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/spans/:id/feedback-scores',
    putV1PrivateSpansIdFeedbackScoresHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/spans/batch',
    postV1PrivateSpansBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/spans/batch',
    patchV1PrivateSpansBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/spans',
    getV1PrivateSpansHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/spans',
    postV1PrivateSpansHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/spans/:id',
    getV1PrivateSpansIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/spans/:id',
    deleteV1PrivateSpansIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/spans/:id',
    patchV1PrivateSpansIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/spans/comments/delete',
    postV1PrivateSpansCommentsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/spans/:id/feedback-scores/delete',
    postV1PrivateSpansIdFeedbackScoresDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/spans/feedback-scores/names',
    getV1PrivateSpansFeedbackScoresNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/spans/:spanId/comments/:commentId',
    getV1PrivateSpansSpanIdCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/spans/stats',
    getV1PrivateSpansStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/spans/feedback-scores',
    putV1PrivateSpansFeedbackScoresHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/spans/search',
    postV1PrivateSpansSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/spans/exists',
    getV1PrivateSpansExistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/spans/comments/:commentId',
    patchV1PrivateSpansCommentsCommentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/topics',
    getV1PrivateTopicsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/traces/threads/:id/comments',
    postV1PrivateTracesThreadsIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/traces/:id/comments',
    postV1PrivateTracesIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/traces/:id/feedback-scores',
    putV1PrivateTracesIdFeedbackScoresHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/traces/batch',
    postV1PrivateTracesBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/traces/batch',
    patchV1PrivateTracesBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/traces/threads/batch',
    patchV1PrivateTracesThreadsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/traces/threads/close',
    putV1PrivateTracesThreadsCloseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/traces',
    getV1PrivateTracesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/traces',
    postV1PrivateTracesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/traces/:id',
    getV1PrivateTracesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/traces/:id',
    deleteV1PrivateTracesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/traces/:id',
    patchV1PrivateTracesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/traces/threads/comments/delete',
    postV1PrivateTracesThreadsCommentsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/traces/threads/feedback-scores/delete',
    postV1PrivateTracesThreadsFeedbackScoresDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/traces/comments/delete',
    postV1PrivateTracesCommentsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/traces/:id/feedback-scores/delete',
    postV1PrivateTracesIdFeedbackScoresDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/traces/threads/delete',
    postV1PrivateTracesThreadsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/traces/delete',
    postV1PrivateTracesDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/traces/feedback-scores/names',
    getV1PrivateTracesFeedbackScoresNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/traces/threads/feedback-scores/names',
    getV1PrivateTracesThreadsFeedbackScoresNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/traces/stats',
    getV1PrivateTracesStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/traces/threads/:threadId/comments/:commentId',
    getV1PrivateTracesThreadsThreadIdCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/traces/threads/stats',
    getV1PrivateTracesThreadsStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/traces/:traceId/comments/:commentId',
    getV1PrivateTracesTraceIdCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/traces/threads/retrieve',
    postV1PrivateTracesThreadsRetrieveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/traces/threads',
    getV1PrivateTracesThreadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/traces/threads/open',
    putV1PrivateTracesThreadsOpenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/traces/threads/feedback-scores',
    putV1PrivateTracesThreadsFeedbackScoresHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/traces/feedback-scores',
    putV1PrivateTracesFeedbackScoresHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/traces/threads/search',
    postV1PrivateTracesThreadsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/traces/search',
    postV1PrivateTracesSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/traces/exists',
    getV1PrivateTracesExistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/traces/threads/:threadModelId',
    patchV1PrivateTracesThreadsThreadModelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/traces/threads/comments/:commentId',
    patchV1PrivateTracesThreadsCommentsCommentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/traces/comments/:commentId',
    patchV1PrivateTracesCommentsCommentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/views',
    postV1PrivateViewsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/views/:id/versions',
    getV1PrivateViewsIdVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/views/:id/versions',
    postV1PrivateViewsIdVersionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/views/:id',
    getV1PrivateViewsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/views/:id',
    deleteV1PrivateViewsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/private/views/:id',
    patchV1PrivateViewsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/views/:id/versions/:version',
    getV1PrivateViewsIdVersionsVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/views/:id/versions/:version',
    deleteV1PrivateViewsIdVersionsVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/views/:id/current',
    putV1PrivateViewsIdCurrentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/welcome-wizard',
    getV1PrivateWelcomeWizardHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/welcome-wizard',
    postV1PrivateWelcomeWizardHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/workspace-permissions',
    getV1PrivateWorkspacePermissionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/workspaces/costs/summaries',
    postV1PrivateWorkspacesCostsSummariesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/private/workspaces/configurations',
    getV1PrivateWorkspacesConfigurationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/private/workspaces/configurations',
    putV1PrivateWorkspacesConfigurationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/private/workspaces/configurations',
    deleteV1PrivateWorkspacesConfigurationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/workspaces/costs',
    postV1PrivateWorkspacesCostsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/workspaces/metrics',
    postV1PrivateWorkspacesMetricsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/workspaces/metrics/spans',
    postV1PrivateWorkspacesMetricsSpansHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/workspaces/token-usage/names',
    postV1PrivateWorkspacesTokenUsageNamesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private/workspaces/metrics/summaries',
    postV1PrivateWorkspacesMetricsSummariesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/session/redirect/datasets',
    getV1SessionRedirectDatasetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/session/redirect/experiments',
    getV1SessionRedirectExperimentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/session/redirect/optimizations',
    getV1SessionRedirectOptimizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/session/redirect/projects',
    getV1SessionRedirectProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
