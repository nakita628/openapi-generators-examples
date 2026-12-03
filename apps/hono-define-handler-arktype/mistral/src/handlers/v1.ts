import { Hono } from 'hono'
import {
  postV1AudioSpeechHandler,
  getV1ModelsHandler,
  getV1ModelsModelIdHandler,
  deleteV1ModelsModelIdHandler,
  postV1ResponsesHandler,
  postV1ResponsesInputTokensHandler,
  postV1ClientSessionsHandler,
  getV1ServiceAccountsHandler,
  postV1ServiceAccountsHandler,
  getV1ServiceAccountsAssignableRolesHandler,
  getV1ServiceAccountsServiceAccountIdHandler,
  deleteV1ServiceAccountsServiceAccountIdHandler,
  patchV1ServiceAccountsServiceAccountIdHandler,
  getV1ServiceAccountsServiceAccountIdRolesHandler,
  putV1ServiceAccountsServiceAccountIdRolesHandler,
  getV1ConversationsHandler,
  postV1ConversationsHandler,
  getV1ConversationsConversationIdHandler,
  postV1ConversationsConversationIdHandler,
  deleteV1ConversationsConversationIdHandler,
  getV1ConversationsConversationIdHistoryHandler,
  getV1ConversationsConversationIdMessagesHandler,
  postV1ConversationsConversationIdRestartHandler,
  getV1AgentsHandler,
  postV1AgentsHandler,
  getV1AgentsPagesHandler,
  getV1AgentsAgentIdHandler,
  deleteV1AgentsAgentIdHandler,
  patchV1AgentsAgentIdHandler,
  patchV1AgentsAgentIdVersionHandler,
  getV1AgentsAgentIdVersionsHandler,
  getV1AgentsAgentIdVersionsVersionHandler,
  getV1AgentsAgentIdAliasesHandler,
  putV1AgentsAgentIdAliasesHandler,
  deleteV1AgentsAgentIdAliasesHandler,
  postV1ConversationsStreamHandler,
  postV1ConversationsConversationIdStreamHandler,
  postV1ConversationsConversationIdRestartStreamHandler,
  getV1FilesHandler,
  postV1FilesHandler,
  getV1FilesFileIdHandler,
  deleteV1FilesFileIdHandler,
  getV1FilesFileIdContentHandler,
  getV1FilesFileIdUrlHandler,
  patchV1FineTuningModelsModelIdHandler,
  postV1FineTuningModelsModelIdArchiveHandler,
  deleteV1FineTuningModelsModelIdArchiveHandler,
  getV1BatchJobsHandler,
  postV1BatchJobsHandler,
  getV1BatchJobsJobIdHandler,
  deleteV1BatchJobsJobIdHandler,
  postV1BatchJobsJobIdCancelHandler,
  postV1ChatCompletionsHandler,
  postV1FimCompletionsHandler,
  postV1AgentsCompletionsHandler,
  postV1EmbeddingsHandler,
  postV1ModerationsHandler,
  postV1ChatModerationsHandler,
  postV1OcrHandler,
  postV1ClassificationsHandler,
  postV1ChatClassificationsHandler,
  postV1AudioTranscriptionsHandler,
  postV1AudioTranscriptionsStreamHandler,
  getV1LibrariesHandler,
  postV1LibrariesHandler,
  getV1LibrariesLibraryIdHandler,
  putV1LibrariesLibraryIdHandler,
  deleteV1LibrariesLibraryIdHandler,
  patchV1LibrariesLibraryIdHandler,
  getV1LibrariesLibraryIdDocumentsHandler,
  postV1LibrariesLibraryIdDocumentsHandler,
  getV1LibrariesLibraryIdDocumentsDocumentIdHandler,
  putV1LibrariesLibraryIdDocumentsDocumentIdHandler,
  deleteV1LibrariesLibraryIdDocumentsDocumentIdHandler,
  patchV1LibrariesLibraryIdDocumentsDocumentIdHandler,
  getV1LibrariesLibraryIdDocumentsDocumentIdTextContentHandler,
  getV1LibrariesLibraryIdDocumentsDocumentIdStatusHandler,
  getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrlHandler,
  getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrlHandler,
  postV1LibrariesLibraryIdDocumentsDocumentIdReprocessHandler,
  getV1LibrariesLibraryIdShareHandler,
  putV1LibrariesLibraryIdShareHandler,
  deleteV1LibrariesLibraryIdShareHandler,
  getV1ObservabilityDatasetsHandler,
  postV1ObservabilityDatasetsHandler,
  getV1ObservabilityDatasetsDatasetIdHandler,
  deleteV1ObservabilityDatasetsDatasetIdHandler,
  patchV1ObservabilityDatasetsDatasetIdHandler,
  getV1ObservabilityDatasetsDatasetIdRecordsHandler,
  postV1ObservabilityDatasetsDatasetIdRecordsHandler,
  postV1ObservabilityDatasetsDatasetIdRecordsBulkHandler,
  postV1ObservabilityDatasetsDatasetIdImportsFromFileHandler,
  postV1ObservabilityDatasetsDatasetIdImportsFromSpansHandler,
  postV1ObservabilityDatasetsDatasetIdImportsFromDatasetHandler,
  getV1ObservabilityDatasetsDatasetIdExportsToJsonlHandler,
  getV1ObservabilityDatasetsDatasetIdTasksTaskIdHandler,
  getV1ObservabilityDatasetsDatasetIdTasksHandler,
  getV1ObservabilityDatasetRecordsDatasetRecordIdHandler,
  deleteV1ObservabilityDatasetRecordsDatasetRecordIdHandler,
  postV1ObservabilityDatasetRecordsBulkDeleteHandler,
  putV1ObservabilityDatasetRecordsDatasetRecordIdPayloadHandler,
  putV1ObservabilityDatasetRecordsDatasetRecordIdPropertiesHandler,
  getV1ObservabilityPipelinesHandler,
  postV1ObservabilityPipelinesHandler,
  getV1ObservabilityPipelinesPipelineIdHandler,
  putV1ObservabilityPipelinesPipelineIdHandler,
  deleteV1ObservabilityPipelinesPipelineIdHandler,
  postV1ObservabilityLogsSearchHandler,
  postV1ObservabilityTracesSearchHandler,
  postV1ObservabilityTracesAggregateHandler,
  postV1ObservabilitySpansSearchHandler,
  postV1ObservabilitySpansAggregateHandler,
  postV1ObservabilitySpansEvaluationsAggregateHandler,
  postV1ObservabilitySpansEvaluationsSearchHandler,
  postV1ObservabilitySpansEvaluationsSearchLatestHandler,
  postV1ObservabilityPipelineResultsSearchHandler,
  getV1ObservabilityPipelinesPipelineIdResultsFieldsHandler,
  getV1ObservabilityTracesFieldsHandler,
  getV1ObservabilityTracesTraceIdHandler,
  getV1ObservabilityTracesTraceIdSpansHandler,
  getV1ObservabilityLogsFieldsHandler,
  getV1ObservabilitySpansFieldsHandler,
  getV1ObservabilitySpansEvaluationsFieldsHandler,
  getV1ObservabilityTracesFieldsFieldNameOptionsHandler,
  getV1ObservabilityLogsFieldsFieldNameOptionsHandler,
  getV1ObservabilitySpansFieldsFieldNameOptionsHandler,
  getV1ObservabilitySpansEvaluationsFieldsFieldNameOptionsHandler,
  getV1ObservabilityTracesTraceIdSpansSpanIdHandler,
  getV1ObservabilityProjectsHandler,
  getV1ObservabilityProjectsProjectSlugHandler,
  getV1ObservabilityProjectsProjectSlugEvaluationsV2Handler,
  getV1ObservabilityEvaluationsV2EvaluationSlugHandler,
  postV1ObservabilityEvaluationsV2EvaluationSlugRunsSearchHandler,
  postV1ObservabilityEvaluationRunsV2SearchHandler,
  getV1ObservabilityEvaluationRunsV2RunIdHandler,
  getV1ObservabilityEvaluationRunsV2RunIdStatisticsHandler,
  postV1ObservabilityEvaluationRunsV2RunIdStatisticsComputeHandler,
  getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordIdHandler,
  postV1ObservabilityEvaluationRunsV2RunIdRecordsSearchHandler,
  getV1ObservabilityOptimizationsHandler,
  getV1ObservabilityOptimizationsOptimizationIdHandler,
  getV1ObservabilityOptimizationsOptimizationIdTrialsHandler,
  getV1ObservabilityScorersHandler,
  postV1ObservabilityScorersHandler,
  getV1ObservabilityScorersScorerSlugHandler,
  patchV1ObservabilityScorersScorerSlugHandler,
  getV1ConnectorsHandler,
  postV1ConnectorsHandler,
  getV1ConnectorsConnectorIdOrNameAuthUrlHandler,
  putV1ConnectorsConnectorIdShareHandler,
  deleteV1ConnectorsConnectorIdShareHandler,
  putV1ConnectorsConnectorIdOrganizationShareHandler,
  deleteV1ConnectorsConnectorIdOrganizationShareHandler,
  postV1ConnectorsConnectorIdConsumerScopeActivateHandler,
  postV1ConnectorsConnectorIdConsumerScopeDeactivateHandler,
  postV1ConnectorsConnectorIdOrNameToolsToolNameCallHandler,
  getV1ConnectorsConnectorIdOrNameToolsHandler,
  getV1ConnectorsConnectorIdOrNameAuthenticationMethodsHandler,
  getV1ConnectorsConnectorIdOrNameOrganizationCredentialsHandler,
  getV1ConnectorsConnectorIdOrNameWorkspaceCredentialsHandler,
  getV1ConnectorsConnectorIdOrNameUserCredentialsHandler,
  deleteV1ConnectorsConnectorIdOrNameUserCredentialsHandler,
  postV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsHandler,
  patchV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsHandler,
  deleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsNameHandler,
  getV1ConnectorsConnectorIdOrNameIdOrNameHandler,
  deleteV1ConnectorsConnectorIdIdHandler,
  patchV1ConnectorsConnectorIdIdHandler,
  getV1AudioVoicesHandler,
  postV1AudioVoicesHandler,
  getV1AudioVoicesVoiceIdHandler,
  deleteV1AudioVoicesVoiceIdHandler,
  patchV1AudioVoicesVoiceIdHandler,
  getV1AudioVoicesVoiceIdSampleHandler,
  postV1AudioSessionsHandler,
  getV1AudioSessionsSessionIdHandler,
  deleteV1AudioSessionsSessionIdHandler,
  patchV1AudioSessionsSessionIdHandler,
  getV1AudioAgentsHandler,
  postV1AudioAgentsHandler,
  getV1AudioAgentsAgentIdHandler,
  putV1AudioAgentsAgentIdHandler,
  deleteV1AudioAgentsAgentIdHandler,
  getV1AudioAgentsAgentIdVersionsHandler,
  getV1AudioAgentsAgentIdSessionsHandler,
  getV1WorkflowsExecutionsExecutionIdHandler,
  getV1WorkflowsExecutionsExecutionIdHistoryHandler,
  postV1WorkflowsExecutionsExecutionIdSignalsHandler,
  postV1WorkflowsExecutionsExecutionIdQueriesHandler,
  postV1WorkflowsExecutionsExecutionIdTerminateHandler,
  postV1WorkflowsExecutionsTerminateHandler,
  postV1WorkflowsExecutionsExecutionIdCancelHandler,
  postV1WorkflowsExecutionsCancelHandler,
  postV1WorkflowsExecutionsExecutionIdResetHandler,
  postV1WorkflowsExecutionsExecutionIdUpdatesHandler,
  getV1WorkflowsExecutionsExecutionIdTraceInfoHandler,
  getV1WorkflowsExecutionsExecutionIdTraceOtelHandler,
  getV1WorkflowsExecutionsExecutionIdTraceSummaryHandler,
  getV1WorkflowsExecutionsExecutionIdTraceEventsHandler,
  getV1WorkflowsExecutionsExecutionIdStreamHandler,
  getV1WorkflowsExecutionsExecutionIdLogsHandler,
  getV1WorkflowsExecutionsExecutionIdLogsStreamHandler,
  getV1WorkflowsWorkflowNameMetricsHandler,
  getV1WorkflowsRunsHandler,
  getV1WorkflowsRunsRunIdHandler,
  getV1WorkflowsRunsRunIdHistoryHandler,
  getV1WorkflowsSchedulesHandler,
  postV1WorkflowsSchedulesHandler,
  getV1WorkflowsSchedulesScheduleIdHandler,
  deleteV1WorkflowsSchedulesScheduleIdHandler,
  patchV1WorkflowsSchedulesScheduleIdHandler,
  postV1WorkflowsSchedulesScheduleIdPauseHandler,
  postV1WorkflowsSchedulesScheduleIdResumeHandler,
  postV1WorkflowsSchedulesScheduleIdTriggerHandler,
  getV1WorkflowsEventsStreamHandler,
  getV1WorkflowsEventsListHandler,
  postV1WorkflowsDeploymentsDeploymentIdUnhardenHandler,
  getV1WorkflowsDeploymentsHandler,
  postV1WorkflowsDeploymentsHandler,
  getV1WorkflowsDeploymentsNameHandler,
  deleteV1WorkflowsDeploymentsNameHandler,
  patchV1WorkflowsDeploymentsNameHandler,
  postV1WorkflowsDeploymentsNameStopHandler,
  postV1WorkflowsDeploymentsNameStartHandler,
  postV1WorkflowsDeploymentsNameRestartHandler,
  getV1WorkflowsDeploymentsNameWorkersHandler,
  getV1WorkflowsDeploymentsNameArchiveHandler,
  postV1WorkflowsDeploymentsArchivesHandler,
  getV1WorkflowsDeploymentsNameLogsHandler,
  getV1WorkflowsDeploymentsNameLogsStreamHandler,
  getV1WorkflowsHandler,
  getV1WorkflowsRegistrationsHandler,
  postV1WorkflowsWorkflowIdentifierExecuteHandler,
  postV1WorkflowsRegistrationsWorkflowRegistrationIdExecuteHandler,
  getV1WorkflowsWorkflowIdentifierHandler,
  putV1WorkflowsWorkflowIdentifierHandler,
  getV1WorkflowsRegistrationsWorkflowRegistrationIdHandler,
  putV1WorkflowsArchiveHandler,
  putV1WorkflowsUnarchiveHandler,
  postV1WorkflowsWorkflowIdentifierTagsHandler,
  putV1WorkflowsWorkflowIdentifierArchiveHandler,
  putV1WorkflowsWorkflowIdentifierUnarchiveHandler,
  getV1RagIngestionPipelineConfigurationsHandler,
  putV1RagIngestionPipelineConfigurationsHandler,
  putV1RagIngestionPipelineConfigurationsIdRunInfoHandler,
  getV1ContextSearchIndexesHandler,
  postV1ContextSearchIndexesHandler,
  getV1ContextSearchIndexesIndexNameHandler,
  putV1ContextSearchIndexesIndexNameHandler,
  deleteV1ContextSearchIndexesIndexNameHandler,
  postV1ContextSearchIndexesIndexNameDocumentsHandler,
  deleteV1ContextSearchIndexesIndexNameDocumentsHandler,
  postV1ContextSearchIndexesIndexNameSearchHandler,
  postV1ContextSearchIndexesIndexNameNavigateHandler,
  postV1ContextSearchIndexesIndexNameReadHandler,
  postV1ContextSearchIndexesIndexNameGrepHandler,
  getV1ContextSearchIndexesIndexNameChunksChunkIdHandler,
  getV1ContextSearchIndexesIndexNameSummaryFieldLanguageHandler,
  putV1ContextSearchIndexesIndexNameSummaryFieldLanguageHandler,
  postV1ContextSearchIndexesIndexNameSummaryFieldLanguageHandler,
  getV1TriggersHandler,
  postV1TriggersHandler,
  getV1TriggersTriggerIdHandler,
  deleteV1TriggersTriggerIdHandler,
  getV1TriggersTriggerIdEventsHandler,
  getV1WebhooksHandler,
  postV1WebhooksHandler,
  getV1WebhooksWebhookIdHandler,
  deleteV1WebhooksWebhookIdHandler,
  getV1WebhooksWebhookIdSigningSecretHandler,
  getV1UsersMeHandler,
  getV1UsersMeOrganizationsHandler,
  getV1UsersMeWorkspacesHandler,
  getV1WhoamiHandler,
  getV1BillingBudgetHandler,
  getV1BillingSubscriptionHandler,
  postV1AdminUsageQueryHandler,
  getV1AdminSpendingLimitsHandler,
  postV1AdminSpendingLimitsHandler,
  getV1AdminSpendingLimitsAppliedHandler,
  getV1AdminSpendingLimitsLimitIdHandler,
  deleteV1AdminSpendingLimitsLimitIdHandler,
  patchV1AdminSpendingLimitsLimitIdHandler,
  getV1AdminSpendingLimitsLimitIdApiKeysHandler,
  getV1AdminSpendingLimitsLimitIdUsersHandler,
  getV1AdminUsersHandler,
  postV1AdminUsersHandler,
  getV1AdminUsersInviteHandler,
  postV1AdminUsersInviteHandler,
  deleteV1AdminUsersInviteInviteUuidHandler,
  getV1AdminUsersUserIdHandler,
  deleteV1AdminUsersUserIdHandler,
  patchV1AdminUsersUserIdHandler,
  postV1AdminUsersUserIdDeactivateHandler,
  postV1AdminUsersUserIdReactivateHandler,
  getV1AdminUsersUserIdWorkspacesHandler,
  getV1AdminRolesHandler,
  getV1AdminWorkspacesHandler,
  postV1AdminWorkspacesHandler,
  deleteV1AdminWorkspacesWorkspaceUuidHandler,
  patchV1AdminWorkspacesWorkspaceUuidHandler,
  getV1AdminWorkspacesWorkspaceUuidUsersHandler,
  patchV1AdminWorkspacesWorkspaceUuidUsersHandler,
  postV1AdminWorkspacesWorkspaceUuidAddUsersHandler,
  deleteV1AdminWorkspacesWorkspaceUuidRemoveUsersHandler,
  getV1AdminRateLimitHandler,
  getV1AdminSpendLimitHandler,
  postV1AdminSpendLimitHandler,
  getV1AdminUsageHandler,
  getV1AdminAuditLogsHandler,
  getV1AdminUserGroupsHandler,
  postV1AdminUserGroupsHandler,
  postV1AdminUserGroupsProvisionWorkspaceHandler,
  getV1AdminUserGroupsGroupUuidHandler,
  deleteV1AdminUserGroupsGroupUuidHandler,
  patchV1AdminUserGroupsGroupUuidHandler,
  getV1AdminUserGroupsGroupUuidMembersHandler,
  postV1AdminUserGroupsGroupUuidMembersHandler,
  deleteV1AdminUserGroupsGroupUuidMembersHandler,
  getV1AdminUserGroupsGroupUuidWorkspacesHandler,
  postV1AdminUserGroupsGroupUuidWorkspacesHandler,
  deleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidHandler,
  patchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidHandler,
  patchV1AdminUserGroupsGroupUuidOrganizationRoleHandler,
  getV1AdminApiKeysHandler,
  postV1AdminApiKeysHandler,
  deleteV1AdminApiKeysKeyIdHandler,
  postV1AdminScimSyncHandler,
  getV1AdminScimSyncRunIdHandler,
  getV1AdminAnalyticsVibeWorkUsageByUserStatsHandler,
  getV1AdminAnalyticsVibeWorkUsageByAgentStatsHandler,
  getV1AdminAnalyticsVibeWorkUsageByTimeStatsHandler,
  getV1AdminAnalyticsVibeCodeUsageByWorkspaceHandler,
  getV1AdminAnalyticsVibeCodeUsageByOrganizationHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/audio/speech',
    postV1AudioSpeechHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/models',
    getV1ModelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/models/:model_id',
    getV1ModelsModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/models/:model_id',
    deleteV1ModelsModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/responses',
    postV1ResponsesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/responses/input_tokens',
    postV1ResponsesInputTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/client/sessions',
    postV1ClientSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/service-accounts',
    getV1ServiceAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/service-accounts',
    postV1ServiceAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/service-accounts/assignable-roles',
    getV1ServiceAccountsAssignableRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/service-accounts/:service_account_id',
    getV1ServiceAccountsServiceAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/service-accounts/:service_account_id',
    deleteV1ServiceAccountsServiceAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/service-accounts/:service_account_id',
    patchV1ServiceAccountsServiceAccountIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/service-accounts/:service_account_id/roles',
    getV1ServiceAccountsServiceAccountIdRolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/service-accounts/:service_account_id/roles',
    putV1ServiceAccountsServiceAccountIdRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/conversations',
    getV1ConversationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/conversations',
    postV1ConversationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/conversations/:conversation_id',
    getV1ConversationsConversationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/conversations/:conversation_id',
    postV1ConversationsConversationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/conversations/:conversation_id',
    deleteV1ConversationsConversationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/conversations/:conversation_id/history',
    getV1ConversationsConversationIdHistoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/conversations/:conversation_id/messages',
    getV1ConversationsConversationIdMessagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/conversations/:conversation_id/restart',
    postV1ConversationsConversationIdRestartHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/agents',
    getV1AgentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/agents',
    postV1AgentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/agents/pages',
    getV1AgentsPagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/agents/:agent_id',
    getV1AgentsAgentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/agents/:agent_id',
    deleteV1AgentsAgentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/agents/:agent_id',
    patchV1AgentsAgentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/agents/:agent_id/version',
    patchV1AgentsAgentIdVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/agents/:agent_id/versions',
    getV1AgentsAgentIdVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/agents/:agent_id/versions/:version',
    getV1AgentsAgentIdVersionsVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/agents/:agent_id/aliases',
    getV1AgentsAgentIdAliasesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/agents/:agent_id/aliases',
    putV1AgentsAgentIdAliasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/agents/:agent_id/aliases',
    deleteV1AgentsAgentIdAliasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/conversations#stream',
    postV1ConversationsStreamHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/conversations/:conversation_id#stream',
    postV1ConversationsConversationIdStreamHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/conversations/:conversation_id/restart#stream',
    postV1ConversationsConversationIdRestartStreamHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files',
    getV1FilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/files',
    postV1FilesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files/:file_id',
    getV1FilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/files/:file_id',
    deleteV1FilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files/:file_id/content',
    getV1FilesFileIdContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files/:file_id/url',
    getV1FilesFileIdUrlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/fine_tuning/models/:model_id',
    patchV1FineTuningModelsModelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/fine_tuning/models/:model_id/archive',
    postV1FineTuningModelsModelIdArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/fine_tuning/models/:model_id/archive',
    deleteV1FineTuningModelsModelIdArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/batch/jobs',
    getV1BatchJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/batch/jobs',
    postV1BatchJobsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/batch/jobs/:job_id',
    getV1BatchJobsJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/batch/jobs/:job_id',
    deleteV1BatchJobsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/batch/jobs/:job_id/cancel',
    postV1BatchJobsJobIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/chat/completions',
    postV1ChatCompletionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/fim/completions',
    postV1FimCompletionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/agents/completions',
    postV1AgentsCompletionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/embeddings',
    postV1EmbeddingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/moderations',
    postV1ModerationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/chat/moderations',
    postV1ChatModerationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ocr',
    postV1OcrHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/classifications',
    postV1ClassificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/chat/classifications',
    postV1ChatClassificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/audio/transcriptions',
    postV1AudioTranscriptionsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/audio/transcriptions#stream',
    postV1AudioTranscriptionsStreamHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/libraries',
    getV1LibrariesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/libraries',
    postV1LibrariesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/libraries/:library_id',
    getV1LibrariesLibraryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/libraries/:library_id',
    putV1LibrariesLibraryIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/libraries/:library_id',
    deleteV1LibrariesLibraryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/libraries/:library_id',
    patchV1LibrariesLibraryIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/libraries/:library_id/documents',
    getV1LibrariesLibraryIdDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/libraries/:library_id/documents',
    postV1LibrariesLibraryIdDocumentsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id',
    getV1LibrariesLibraryIdDocumentsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/libraries/:library_id/documents/:document_id',
    putV1LibrariesLibraryIdDocumentsDocumentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/libraries/:library_id/documents/:document_id',
    deleteV1LibrariesLibraryIdDocumentsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/libraries/:library_id/documents/:document_id',
    patchV1LibrariesLibraryIdDocumentsDocumentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id/text_content',
    getV1LibrariesLibraryIdDocumentsDocumentIdTextContentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id/status',
    getV1LibrariesLibraryIdDocumentsDocumentIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id/signed-url',
    getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id/extracted-text-signed-url',
    getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrlHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/libraries/:library_id/documents/:document_id/reprocess',
    postV1LibrariesLibraryIdDocumentsDocumentIdReprocessHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/libraries/:library_id/share',
    getV1LibrariesLibraryIdShareHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/libraries/:library_id/share',
    putV1LibrariesLibraryIdShareHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/libraries/:library_id/share',
    deleteV1LibrariesLibraryIdShareHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/datasets',
    getV1ObservabilityDatasetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/datasets',
    postV1ObservabilityDatasetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/datasets/:dataset_id',
    getV1ObservabilityDatasetsDatasetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/observability/datasets/:dataset_id',
    deleteV1ObservabilityDatasetsDatasetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/observability/datasets/:dataset_id',
    patchV1ObservabilityDatasetsDatasetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/datasets/:dataset_id/records',
    getV1ObservabilityDatasetsDatasetIdRecordsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/datasets/:dataset_id/records',
    postV1ObservabilityDatasetsDatasetIdRecordsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/datasets/:dataset_id/records/bulk',
    postV1ObservabilityDatasetsDatasetIdRecordsBulkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/datasets/:dataset_id/imports/from-file',
    postV1ObservabilityDatasetsDatasetIdImportsFromFileHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/datasets/:dataset_id/imports/from-spans',
    postV1ObservabilityDatasetsDatasetIdImportsFromSpansHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/datasets/:dataset_id/imports/from-dataset',
    postV1ObservabilityDatasetsDatasetIdImportsFromDatasetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/datasets/:dataset_id/exports/to-jsonl',
    getV1ObservabilityDatasetsDatasetIdExportsToJsonlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/datasets/:dataset_id/tasks/:task_id',
    getV1ObservabilityDatasetsDatasetIdTasksTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/datasets/:dataset_id/tasks',
    getV1ObservabilityDatasetsDatasetIdTasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/dataset-records/:dataset_record_id',
    getV1ObservabilityDatasetRecordsDatasetRecordIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/observability/dataset-records/:dataset_record_id',
    deleteV1ObservabilityDatasetRecordsDatasetRecordIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/dataset-records/bulk-delete',
    postV1ObservabilityDatasetRecordsBulkDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/observability/dataset-records/:dataset_record_id/payload',
    putV1ObservabilityDatasetRecordsDatasetRecordIdPayloadHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/observability/dataset-records/:dataset_record_id/properties',
    putV1ObservabilityDatasetRecordsDatasetRecordIdPropertiesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/observability/pipelines',
    getV1ObservabilityPipelinesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/pipelines',
    postV1ObservabilityPipelinesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/pipelines/:pipeline_id',
    getV1ObservabilityPipelinesPipelineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/observability/pipelines/:pipeline_id',
    putV1ObservabilityPipelinesPipelineIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/observability/pipelines/:pipeline_id',
    deleteV1ObservabilityPipelinesPipelineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/logs/search',
    postV1ObservabilityLogsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/traces/search',
    postV1ObservabilityTracesSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/traces/aggregate',
    postV1ObservabilityTracesAggregateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/spans/search',
    postV1ObservabilitySpansSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/spans/aggregate',
    postV1ObservabilitySpansAggregateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/spans/evaluations/aggregate',
    postV1ObservabilitySpansEvaluationsAggregateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/spans/evaluations/search',
    postV1ObservabilitySpansEvaluationsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/spans/evaluations/search/latest',
    postV1ObservabilitySpansEvaluationsSearchLatestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/pipeline-results/search',
    postV1ObservabilityPipelineResultsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/pipelines/:pipeline_id/results/fields',
    getV1ObservabilityPipelinesPipelineIdResultsFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/traces/fields',
    getV1ObservabilityTracesFieldsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/traces/:trace_id',
    getV1ObservabilityTracesTraceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/traces/:trace_id/spans',
    getV1ObservabilityTracesTraceIdSpansHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/logs/fields',
    getV1ObservabilityLogsFieldsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/spans/fields',
    getV1ObservabilitySpansFieldsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/spans/evaluations/fields',
    getV1ObservabilitySpansEvaluationsFieldsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/traces/fields/:field_name/options',
    getV1ObservabilityTracesFieldsFieldNameOptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/logs/fields/:field_name/options',
    getV1ObservabilityLogsFieldsFieldNameOptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/spans/fields/:field_name/options',
    getV1ObservabilitySpansFieldsFieldNameOptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/spans/evaluations/fields/:field_name/options',
    getV1ObservabilitySpansEvaluationsFieldsFieldNameOptionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/observability/traces/:trace_id/spans/:span_id',
    getV1ObservabilityTracesTraceIdSpansSpanIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/projects',
    getV1ObservabilityProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/projects/:project_slug',
    getV1ObservabilityProjectsProjectSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/projects/:project_slug/evaluations_v2',
    getV1ObservabilityProjectsProjectSlugEvaluationsV2Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/evaluations_v2/:evaluation_slug',
    getV1ObservabilityEvaluationsV2EvaluationSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/evaluations_v2/:evaluation_slug/runs/search',
    postV1ObservabilityEvaluationsV2EvaluationSlugRunsSearchHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/observability/evaluation-runs_v2/search',
    postV1ObservabilityEvaluationRunsV2SearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/evaluation-runs_v2/:run_id',
    getV1ObservabilityEvaluationRunsV2RunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/evaluation-runs_v2/:run_id/statistics',
    getV1ObservabilityEvaluationRunsV2RunIdStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/evaluation-runs_v2/:run_id/statistics/compute',
    postV1ObservabilityEvaluationRunsV2RunIdStatisticsComputeHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/observability/evaluation-runs_v2/:run_id/records/:record_id',
    getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/evaluation-runs_v2/:run_id/records/search',
    postV1ObservabilityEvaluationRunsV2RunIdRecordsSearchHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/observability/optimizations',
    getV1ObservabilityOptimizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/optimizations/:optimization_id',
    getV1ObservabilityOptimizationsOptimizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/optimizations/:optimization_id/trials',
    getV1ObservabilityOptimizationsOptimizationIdTrialsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/scorers',
    getV1ObservabilityScorersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/observability/scorers',
    postV1ObservabilityScorersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/observability/scorers/:scorer_slug',
    getV1ObservabilityScorersScorerSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/observability/scorers/:scorer_slug',
    patchV1ObservabilityScorersScorerSlugHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/connectors',
    getV1ConnectorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connectors',
    postV1ConnectorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/connectors/:connector_id_or_name/auth_url',
    getV1ConnectorsConnectorIdOrNameAuthUrlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/connectors/:connector_id/share',
    putV1ConnectorsConnectorIdShareHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/connectors/:connector_id/share',
    deleteV1ConnectorsConnectorIdShareHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/connectors/:connector_id/organization/share',
    putV1ConnectorsConnectorIdOrganizationShareHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/connectors/:connector_id/organization/share',
    deleteV1ConnectorsConnectorIdOrganizationShareHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connectors/:connector_id/:consumer_scope/activate',
    postV1ConnectorsConnectorIdConsumerScopeActivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connectors/:connector_id/:consumer_scope/deactivate',
    postV1ConnectorsConnectorIdConsumerScopeDeactivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connectors/:connector_id_or_name/tools/:tool_name/call',
    postV1ConnectorsConnectorIdOrNameToolsToolNameCallHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/connectors/:connector_id_or_name/tools',
    getV1ConnectorsConnectorIdOrNameToolsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/connectors/:connector_id_or_name/authentication_methods',
    getV1ConnectorsConnectorIdOrNameAuthenticationMethodsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/connectors/:connector_id_or_name/organization/credentials',
    getV1ConnectorsConnectorIdOrNameOrganizationCredentialsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/connectors/:connector_id_or_name/workspace/credentials',
    getV1ConnectorsConnectorIdOrNameWorkspaceCredentialsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/connectors/:connector_id_or_name/user/credentials',
    getV1ConnectorsConnectorIdOrNameUserCredentialsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/connectors/:connector_id_or_name/user/credentials',
    deleteV1ConnectorsConnectorIdOrNameUserCredentialsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connectors/:connector_id_or_name/:consumer_scope/credentials',
    postV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/connectors/:connector_id_or_name/:consumer_scope/credentials',
    patchV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/connectors/:connector_id_or_name/:consumer_scope/credentials/:credentials_name',
    deleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/connectors/:connector_id_or_name#idOrName',
    getV1ConnectorsConnectorIdOrNameIdOrNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/connectors/:connector_id#id',
    deleteV1ConnectorsConnectorIdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/connectors/:connector_id#id',
    patchV1ConnectorsConnectorIdIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/audio/voices',
    getV1AudioVoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/audio/voices',
    postV1AudioVoicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/audio/voices/:voice_id',
    getV1AudioVoicesVoiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/audio/voices/:voice_id',
    deleteV1AudioVoicesVoiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/audio/voices/:voice_id',
    patchV1AudioVoicesVoiceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/audio/voices/:voice_id/sample',
    getV1AudioVoicesVoiceIdSampleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/audio/sessions',
    postV1AudioSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/audio/sessions/:session_id',
    getV1AudioSessionsSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/audio/sessions/:session_id',
    deleteV1AudioSessionsSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/audio/sessions/:session_id',
    patchV1AudioSessionsSessionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/audio/agents',
    getV1AudioAgentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/audio/agents',
    postV1AudioAgentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/audio/agents/:agent_id',
    getV1AudioAgentsAgentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/audio/agents/:agent_id',
    putV1AudioAgentsAgentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/audio/agents/:agent_id',
    deleteV1AudioAgentsAgentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/audio/agents/:agent_id/versions',
    getV1AudioAgentsAgentIdVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/audio/agents/:agent_id/sessions',
    getV1AudioAgentsAgentIdSessionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/executions/:execution_id',
    getV1WorkflowsExecutionsExecutionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/executions/:execution_id/history',
    getV1WorkflowsExecutionsExecutionIdHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/executions/:execution_id/signals',
    postV1WorkflowsExecutionsExecutionIdSignalsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/executions/:execution_id/queries',
    postV1WorkflowsExecutionsExecutionIdQueriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/executions/:execution_id/terminate',
    postV1WorkflowsExecutionsExecutionIdTerminateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/executions/terminate',
    postV1WorkflowsExecutionsTerminateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/executions/:execution_id/cancel',
    postV1WorkflowsExecutionsExecutionIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/executions/cancel',
    postV1WorkflowsExecutionsCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/executions/:execution_id/reset',
    postV1WorkflowsExecutionsExecutionIdResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/executions/:execution_id/updates',
    postV1WorkflowsExecutionsExecutionIdUpdatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/executions/:execution_id/trace/info',
    getV1WorkflowsExecutionsExecutionIdTraceInfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/executions/:execution_id/trace/otel',
    getV1WorkflowsExecutionsExecutionIdTraceOtelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/executions/:execution_id/trace/summary',
    getV1WorkflowsExecutionsExecutionIdTraceSummaryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/executions/:execution_id/trace/events',
    getV1WorkflowsExecutionsExecutionIdTraceEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/executions/:execution_id/stream',
    getV1WorkflowsExecutionsExecutionIdStreamHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/executions/:execution_id/logs',
    getV1WorkflowsExecutionsExecutionIdLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/executions/:execution_id/logs/stream',
    getV1WorkflowsExecutionsExecutionIdLogsStreamHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/:workflow_name/metrics',
    getV1WorkflowsWorkflowNameMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/runs',
    getV1WorkflowsRunsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/runs/:run_id',
    getV1WorkflowsRunsRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/runs/:run_id/history',
    getV1WorkflowsRunsRunIdHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/schedules',
    getV1WorkflowsSchedulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/schedules',
    postV1WorkflowsSchedulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/schedules/:schedule_id',
    getV1WorkflowsSchedulesScheduleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/workflows/schedules/:schedule_id',
    deleteV1WorkflowsSchedulesScheduleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/workflows/schedules/:schedule_id',
    patchV1WorkflowsSchedulesScheduleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/schedules/:schedule_id/pause',
    postV1WorkflowsSchedulesScheduleIdPauseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/schedules/:schedule_id/resume',
    postV1WorkflowsSchedulesScheduleIdResumeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/schedules/:schedule_id/trigger',
    postV1WorkflowsSchedulesScheduleIdTriggerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/events/stream',
    getV1WorkflowsEventsStreamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/events/list',
    getV1WorkflowsEventsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/deployments/:deployment_id/unharden',
    postV1WorkflowsDeploymentsDeploymentIdUnhardenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/deployments',
    getV1WorkflowsDeploymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/deployments',
    postV1WorkflowsDeploymentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/deployments/:name',
    getV1WorkflowsDeploymentsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/workflows/deployments/:name',
    deleteV1WorkflowsDeploymentsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/workflows/deployments/:name',
    patchV1WorkflowsDeploymentsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/deployments/:name/stop',
    postV1WorkflowsDeploymentsNameStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/deployments/:name/start',
    postV1WorkflowsDeploymentsNameStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/deployments/:name/restart',
    postV1WorkflowsDeploymentsNameRestartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/deployments/:name/workers',
    getV1WorkflowsDeploymentsNameWorkersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/deployments/:name/archive',
    getV1WorkflowsDeploymentsNameArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/deployments/archives',
    postV1WorkflowsDeploymentsArchivesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/deployments/:name/logs',
    getV1WorkflowsDeploymentsNameLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/deployments/:name/logs/stream',
    getV1WorkflowsDeploymentsNameLogsStreamHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows',
    getV1WorkflowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/registrations',
    getV1WorkflowsRegistrationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/:workflow_identifier/execute',
    postV1WorkflowsWorkflowIdentifierExecuteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/registrations/:workflow_registration_id/execute',
    postV1WorkflowsRegistrationsWorkflowRegistrationIdExecuteHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/workflows/:workflow_identifier',
    getV1WorkflowsWorkflowIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workflows/:workflow_identifier',
    putV1WorkflowsWorkflowIdentifierHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/registrations/:workflow_registration_id',
    getV1WorkflowsRegistrationsWorkflowRegistrationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workflows/archive',
    putV1WorkflowsArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workflows/unarchive',
    putV1WorkflowsUnarchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/:workflow_identifier/tags',
    postV1WorkflowsWorkflowIdentifierTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workflows/:workflow_identifier/archive',
    putV1WorkflowsWorkflowIdentifierArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workflows/:workflow_identifier/unarchive',
    putV1WorkflowsWorkflowIdentifierUnarchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/rag/ingestion_pipeline_configurations',
    getV1RagIngestionPipelineConfigurationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/rag/ingestion_pipeline_configurations',
    putV1RagIngestionPipelineConfigurationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/rag/ingestion_pipeline_configurations/:id/run_info',
    putV1RagIngestionPipelineConfigurationsIdRunInfoHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/context/search-indexes',
    getV1ContextSearchIndexesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/context/search-indexes',
    postV1ContextSearchIndexesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/context/search-indexes/:index_name',
    getV1ContextSearchIndexesIndexNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/context/search-indexes/:index_name',
    putV1ContextSearchIndexesIndexNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/context/search-indexes/:index_name',
    deleteV1ContextSearchIndexesIndexNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/context/search-indexes/:index_name/documents',
    postV1ContextSearchIndexesIndexNameDocumentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/context/search-indexes/:index_name/documents',
    deleteV1ContextSearchIndexesIndexNameDocumentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/context/search-indexes/:index_name/search',
    postV1ContextSearchIndexesIndexNameSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/context/search-indexes/:index_name/navigate',
    postV1ContextSearchIndexesIndexNameNavigateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/context/search-indexes/:index_name/read',
    postV1ContextSearchIndexesIndexNameReadHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/context/search-indexes/:index_name/grep',
    postV1ContextSearchIndexesIndexNameGrepHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/context/search-indexes/:index_name/chunks/:chunk_id',
    getV1ContextSearchIndexesIndexNameChunksChunkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/context/search-indexes/:index_name/summary_field/:language',
    getV1ContextSearchIndexesIndexNameSummaryFieldLanguageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/context/search-indexes/:index_name/summary_field/:language',
    putV1ContextSearchIndexesIndexNameSummaryFieldLanguageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/context/search-indexes/:index_name/summary_field/:language',
    postV1ContextSearchIndexesIndexNameSummaryFieldLanguageHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/triggers',
    getV1TriggersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/triggers',
    postV1TriggersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/triggers/:trigger_id',
    getV1TriggersTriggerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/triggers/:trigger_id',
    deleteV1TriggersTriggerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/triggers/:trigger_id/events',
    getV1TriggersTriggerIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/webhooks',
    getV1WebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/webhooks',
    postV1WebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/webhooks/:webhook_id',
    getV1WebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/webhooks/:webhook_id',
    deleteV1WebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/webhooks/:webhook_id/signing-secret',
    getV1WebhooksWebhookIdSigningSecretHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/me',
    getV1UsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/me/organizations',
    getV1UsersMeOrganizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/me/workspaces',
    getV1UsersMeWorkspacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/whoami',
    getV1WhoamiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/billing/budget',
    getV1BillingBudgetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/billing/subscription',
    getV1BillingSubscriptionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/usage/query',
    postV1AdminUsageQueryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/spending-limits',
    getV1AdminSpendingLimitsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/spending-limits',
    postV1AdminSpendingLimitsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/spending-limits/applied',
    getV1AdminSpendingLimitsAppliedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/spending-limits/:limit_id',
    getV1AdminSpendingLimitsLimitIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/admin/spending-limits/:limit_id',
    deleteV1AdminSpendingLimitsLimitIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/admin/spending-limits/:limit_id',
    patchV1AdminSpendingLimitsLimitIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/spending-limits/:limit_id/api-keys',
    getV1AdminSpendingLimitsLimitIdApiKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/spending-limits/:limit_id/users',
    getV1AdminSpendingLimitsLimitIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/users',
    getV1AdminUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/users',
    postV1AdminUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/users-invite',
    getV1AdminUsersInviteHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/users-invite',
    postV1AdminUsersInviteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/admin/users-invite/:invite_uuid',
    deleteV1AdminUsersInviteInviteUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/users/:user_id',
    getV1AdminUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/admin/users/:user_id',
    deleteV1AdminUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/admin/users/:user_id',
    patchV1AdminUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/users/:user_id/deactivate',
    postV1AdminUsersUserIdDeactivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/users/:user_id/reactivate',
    postV1AdminUsersUserIdReactivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/users/:user_id/workspaces',
    getV1AdminUsersUserIdWorkspacesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/roles',
    getV1AdminRolesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/workspaces',
    getV1AdminWorkspacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/workspaces',
    postV1AdminWorkspacesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/admin/workspaces/:workspace_uuid',
    deleteV1AdminWorkspacesWorkspaceUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/admin/workspaces/:workspace_uuid',
    patchV1AdminWorkspacesWorkspaceUuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/workspaces/:workspace_uuid/users',
    getV1AdminWorkspacesWorkspaceUuidUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/admin/workspaces/:workspace_uuid/users',
    patchV1AdminWorkspacesWorkspaceUuidUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/workspaces/:workspace_uuid/add-users',
    postV1AdminWorkspacesWorkspaceUuidAddUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/admin/workspaces/:workspace_uuid/remove-users',
    deleteV1AdminWorkspacesWorkspaceUuidRemoveUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/rate-limit',
    getV1AdminRateLimitHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/spend-limit',
    getV1AdminSpendLimitHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/spend-limit',
    postV1AdminSpendLimitHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/usage',
    getV1AdminUsageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/audit-logs',
    getV1AdminAuditLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/user-groups',
    getV1AdminUserGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/user-groups',
    postV1AdminUserGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/user-groups/provision-workspace',
    postV1AdminUserGroupsProvisionWorkspaceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/user-groups/:group_uuid',
    getV1AdminUserGroupsGroupUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/admin/user-groups/:group_uuid',
    deleteV1AdminUserGroupsGroupUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/admin/user-groups/:group_uuid',
    patchV1AdminUserGroupsGroupUuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/user-groups/:group_uuid/members',
    getV1AdminUserGroupsGroupUuidMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/user-groups/:group_uuid/members',
    postV1AdminUserGroupsGroupUuidMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/admin/user-groups/:group_uuid/members',
    deleteV1AdminUserGroupsGroupUuidMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/user-groups/:group_uuid/workspaces',
    getV1AdminUserGroupsGroupUuidWorkspacesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/user-groups/:group_uuid/workspaces',
    postV1AdminUserGroupsGroupUuidWorkspacesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/admin/user-groups/:group_uuid/workspaces/:workspace_uuid',
    deleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/admin/user-groups/:group_uuid/workspaces/:workspace_uuid',
    patchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/admin/user-groups/:group_uuid/organization-role',
    patchV1AdminUserGroupsGroupUuidOrganizationRoleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/api-keys',
    getV1AdminApiKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/api-keys',
    postV1AdminApiKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/admin/api-keys/:key_id',
    deleteV1AdminApiKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/scim/sync',
    postV1AdminScimSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/scim/sync/:run_id',
    getV1AdminScimSyncRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/analytics/vibe/work/usage/by_user_stats',
    getV1AdminAnalyticsVibeWorkUsageByUserStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/analytics/vibe/work/usage/by_agent_stats',
    getV1AdminAnalyticsVibeWorkUsageByAgentStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/analytics/vibe/work/usage/by_time_stats',
    getV1AdminAnalyticsVibeWorkUsageByTimeStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/analytics/vibe/code/usage/by_workspace',
    getV1AdminAnalyticsVibeCodeUsageByWorkspaceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/analytics/vibe/code/usage/by_organization',
    getV1AdminAnalyticsVibeCodeUsageByOrganizationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
