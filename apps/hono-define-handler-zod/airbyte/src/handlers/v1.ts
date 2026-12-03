import { Hono } from 'hono'
import {
  postV1SourcesSourceIdSearchHandler,
  postV1DestinationsDestinationIdSearchHandler,
  getV1SourcesSourceIdSearchStatusHandler,
  getV1DestinationsDestinationIdSearchStatusHandler,
  getV1SourcesSourceIdEnablementHandler,
  putV1SourcesSourceIdEnablementHandler,
  postV1SourcesSourceIdEnablementHandler,
  deleteV1SourcesSourceIdEnablementHandler,
  getV1DestinationsDestinationIdEnablementHandler,
  putV1DestinationsDestinationIdEnablementHandler,
  postV1DestinationsDestinationIdEnablementHandler,
  deleteV1DestinationsDestinationIdEnablementHandler,
  getV1ConnectionsConnectionIdEnablementHandler,
  putV1ConnectionsConnectionIdEnablementHandler,
  postV1ConnectionsConnectionIdEnablementHandler,
  deleteV1ConnectionsConnectionIdEnablementHandler,
  postV1ConnectionsResolveEnablementForSyncHandler,
  postV1ConnectionsConnectionIdBackfillHandler,
  postV1WorkspacesCreateHandler,
  postV1WorkspacesCreateIfNotExistHandler,
  postV1WorkspacesDeleteHandler,
  postV1WorkspacesListPaginatedHandler,
  postV1WorkspacesListByOrganizationIdHandler,
  postV1WorkspacesListByUserIdHandler,
  postV1WorkspacesGetAvailableDbtJobsHandler,
  postV1WorkspacesGetHandler,
  postV1WorkspacesGetBySlugHandler,
  postV1WorkspacesGetByConnectionIdHandler,
  postV1WorkspacesGetByConnectionIdWithTombstoneHandler,
  postV1WorkspacesGetOrganizationInfoHandler,
  postV1WorkspacesUpdateHandler,
  postV1WorkspacesUpdateNameHandler,
  postV1WorkspacesUpdateOrganizationHandler,
  postV1WorkspacesGetUsageHandler,
  postV1WorkspacesGetDataWorkerAvailabilityHandler,
  postV1WorkspacesTagFeedbackStatusAsDoneHandler,
  postV1NotificationsTryHandler,
  postV1NotificationsTryWebhookHandler,
  postV1SourceDefinitionsUpdateHandler,
  postV1SourceDefinitionsListHandler,
  postV1SourceDefinitionsListLatestHandler,
  postV1SourceDefinitionsGetHandler,
  postV1SourceDefinitionsDeleteHandler,
  postV1SourceDefinitionsListPrivateHandler,
  postV1SourceDefinitionsListForWorkspaceHandler,
  postV1SourceDefinitionsListEnterpriseSourceStubsHandler,
  postV1SourceDefinitionsListEnterpriseStubsForWorkspaceHandler,
  postV1SourceDefinitionsCreateCustomHandler,
  postV1SourceDefinitionsGetForWorkspaceHandler,
  postV1SourceDefinitionsGetForScopeHandler,
  postV1SourceDefinitionsGrantDefinitionHandler,
  postV1SourceDefinitionsRevokeDefinitionHandler,
  postV1ActorDefinitionVersionsGetForSourceHandler,
  postV1SourceDefinitionSpecificationsGetHandler,
  postV1SourceDefinitionSpecificationsGetForSourceHandler,
  postV1ActorDefinitionVersionsResolveHandler,
  postV1ActorDefinitionVersionsGetDefaultHandler,
  postV1ActorDefinitionsCreateHandler,
  postV1ActorDefinitionsUpdateHandler,
  postV1ActorDefinitionsFinishHandler,
  postV1ActorDefinitionsResultHandler,
  postV1DeclarativeSourceDefinitionsCreateManifestHandler,
  postV1DeclarativeSourceDefinitionsUpdateActiveManifestHandler,
  postV1DeclarativeSourceDefinitionsListManifestsHandler,
  postV1ConnectorBuilderProjectsCreateHandler,
  postV1ConnectorBuilderProjectsPublishHandler,
  postV1ConnectorBuilderProjectsGetBaseImageHandler,
  postV1ConnectorBuilderProjectsUpdateHandler,
  postV1ConnectorBuilderProjectsDeleteHandler,
  postV1ConnectorBuilderProjectsListHandler,
  postV1ConnectorBuilderProjectsGetWithManifestHandler,
  postV1ConnectorBuilderProjectsGetForDefinitionIdHandler,
  postV1ConnectorBuilderProjectsUpdateTestingValuesHandler,
  postV1ConnectorBuilderProjectsReadStreamHandler,
  postV1ConnectorBuilderProjectsFullResolveHandler,
  postV1ConnectorBuilderProjectsResolveHandler,
  postV1ConnectorBuilderProjectsCapabilitiesHandler,
  postV1ConnectorBuilderProjectsForkHandler,
  postV1ConnectorBuilderProjectsContributeCheckHandler,
  postV1ConnectorBuilderProjectsContributeGenerateHandler,
  postV1ConnectorBuilderAssistProcessHandler,
  postV1ConnectorBuilderAssistWarmHandler,
  postV1ConnectorDocumentationGetHandler,
  postV1SourcesCreateHandler,
  postV1SourcesUpdateHandler,
  postV1SourcesPartialUpdateHandler,
  postV1SourcesUpgradeVersionHandler,
  postV1SourcesListHandler,
  postV1SourcesListPaginatedHandler,
  postV1SourcesGetHandler,
  postV1SourcesGetWithMetadataHandler,
  postV1SourcesMostRecentSourceActorCatalogHandler,
  postV1SourcesSearchHandler,
  postV1SourcesDeleteHandler,
  getV1WorkspacesWorkspaceIdSkillsDocsHandler,
  postV1DestinationsDestinationIdExecuteHandler,
  postV1SourcesSourceIdExecuteHandler,
  postV1SourcesCheckConnectionHandler,
  postV1SourcesCheckConnectionForUpdateHandler,
  postV1SourcesDiscoverSchemaHandler,
  postV1SourcesApplySchemaChangesHandler,
  postV1SourcesWriteDiscoverCatalogResultHandler,
  postV1DestinationsWriteDiscoverCatalogResultHandler,
  postV1DestinationDefinitionsUpdateHandler,
  postV1DestinationDefinitionsListHandler,
  postV1DestinationDefinitionsListLatestHandler,
  postV1DestinationDefinitionsGetHandler,
  postV1DestinationDefinitionsDeleteHandler,
  postV1DestinationDefinitionsListPrivateHandler,
  postV1DestinationDefinitionsListForWorkspaceHandler,
  postV1DestinationDefinitionsListEnterpriseStubsForWorkspaceHandler,
  postV1DestinationDefinitionsCreateCustomHandler,
  postV1DestinationDefinitionsGetForWorkspaceHandler,
  postV1DestinationDefinitionsGetForScopeHandler,
  postV1DestinationDefinitionsGrantDefinitionHandler,
  postV1DestinationDefinitionsRevokeDefinitionHandler,
  postV1ActorDefinitionVersionsGetForDestinationHandler,
  postV1DestinationDefinitionSpecificationsGetHandler,
  postV1DestinationDefinitionSpecificationsGetForDestinationHandler,
  postV1DestinationsCreateHandler,
  postV1DestinationsUpdateHandler,
  postV1DestinationsPartialUpdateHandler,
  postV1DestinationsUpgradeVersionHandler,
  postV1DestinationsListHandler,
  postV1DestinationsListPaginatedHandler,
  postV1DestinationsGetHandler,
  postV1DestinationsDiscoverSchemaHandler,
  postV1DestinationsGetCatalogForConnectionHandler,
  postV1DestinationsSearchHandler,
  postV1DestinationsCheckConnectionHandler,
  postV1DestinationsCheckConnectionForUpdateHandler,
  postV1DestinationsDeleteHandler,
  postV1ConnectionsCreateHandler,
  postV1ConnectionsUpdateHandler,
  postV1ConnectionsUpdateWithReasonHandler,
  postV1ConnectionsListHandler,
  postV1ConnectionsListPaginatedHandler,
  postV1ConnectionsListAllHandler,
  postV1ConnectionsStatusHandler,
  postV1ConnectionsSyncProgressHandler,
  postV1ConnectionsHistoryUptimeHandler,
  postV1ConnectionsHistoryDataHandler,
  postV1ConnectionsStreamHistoryHandler,
  postV1ConnectionsEventsGetHandler,
  postV1ConnectionsEventsListHandler,
  postV1ConnectionsEventsListMinimalHandler,
  postV1ConnectionsEventsBackfillHandler,
  postV1ConnectionsEventsListForJobHandler,
  postV1ConnectionsLastJobPerStreamHandler,
  postV1ConnectionsGetHandler,
  postV1ConnectionsGetForJobHandler,
  postV1ConnectionsListByActorDefinitionHandler,
  postV1ConnectionsApplySchemaChangesHandler,
  postV1ConnectionsPostprocessDiscoveredCatalogHandler,
  postV1ConnectionsGetContextHandler,
  postV1StateGetHandler,
  postV1StateCreateOrUpdateHandler,
  postV1StateCreateOrUpdateSafeHandler,
  postV1ConnectionsSearchHandler,
  postV1ConnectionsDeleteHandler,
  postV1ConnectionsSyncHandler,
  postV1ConnectionsResetHandler,
  postV1ConnectionsClearHandler,
  postV1ConnectionsAutoDisableHandler,
  postV1ConnectionsClearStreamHandler,
  postV1ConnectionsResetStreamHandler,
  postV1ConnectionsRefreshHandler,
  postV1OperationsCheckHandler,
  postV1OperationsCreateHandler,
  postV1OperationsUpdateHandler,
  postV1OperationsListHandler,
  postV1OperationsGetHandler,
  postV1OperationsDeleteHandler,
  postV1SchedulerSourcesCheckConnectionHandler,
  postV1SchedulerSourcesDiscoverSchemaHandler,
  postV1SchedulerDestinationsCheckConnectionHandler,
  postV1SourceOauthsOauthParamsCreateHandler,
  postV1SourceOauthsGetConsentUrlHandler,
  postV1SourceOauthsGetEmbeddedConsentUrlHandler,
  postV1ConnectorBuilderProjectsGetOauthConsentUrlHandler,
  postV1SourceOauthsCompleteOauthHandler,
  postV1ConnectorBuilderProjectsCompleteOauthHandler,
  postV1SourceOauthsRevokeHandler,
  postV1SourceOauthsGetScopesHandler,
  postV1DestinationOauthsGetConsentUrlHandler,
  postV1DestinationOauthsCompleteOauthHandler,
  postV1DestinationOauthsOauthParamsCreateHandler,
  postV1WebBackendCheckUpdatesHandler,
  postV1WebBackendMappersValidateHandler,
  postV1WebBackendConnectionsListHandler,
  postV1WebBackendConnectionsStatusCountsHandler,
  postV1WebBackendConnectionsGetHandler,
  postV1WebBackendConnectionsCreateHandler,
  postV1WebBackendConnectionsUpdateHandler,
  postV1WebBackendDescribeCronExpressionHandler,
  postV1WebBackendStateGetTypeHandler,
  postV1WebBackendWorkspaceStateHandler,
  getV1WebBackendConfigHandler,
  postV1JobsCreateHandler,
  postV1JobsJobSuccessWithAttemptNumberHandler,
  postV1JobsListHandler,
  postV1JobsListForWorkspacesHandler,
  postV1JobsGetHandler,
  postV1JobsGetLastReplicationJobHandler,
  postV1JobsGetLastReplicationJobWithCancelHandler,
  postV1JobsGetWithoutLogsHandler,
  postV1JobsGetLightHandler,
  postV1JobsCancelHandler,
  postV1JobsGetDebugInfoHandler,
  postV1JobsGetInputHandler,
  postV1JobsFailNonTerminalHandler,
  postV1JobsReportJobStartHandler,
  postV1JobsSetJobQueuedHandler,
  postV1JobsCancelQueuedJobHandler,
  postV1JobsCheckDataWorkerCapacityHandler,
  postV1JobsGetWebhookConfigHandler,
  postV1JobsJobFailureHandler,
  postV1JobsDeleteStreamResetRecordsHandler,
  postV1JobsExplainHandler,
  postV1JobsEvaluateOutlierHandler,
  postV1JobsFinalizeHandler,
  postV1UsersGetHandler,
  postV1UsersGetByAuthIdHandler,
  postV1UsersGetByEmailHandler,
  postV1UsersGetOrCreateByAuthIdHandler,
  postV1UsersUpdateHandler,
  postV1UsersDeleteHandler,
  postV1UsersListAccessInfoByWorkspaceIdHandler,
  postV1UsersListByOrganizationIdHandler,
  postV1UsersListInstanceAdminHandler,
  postV1PermissionsCreateHandler,
  postV1PermissionsGetHandler,
  postV1PermissionsCheckHandler,
  postV1PermissionsCheckMultipleWorkspacesHandler,
  postV1PermissionsUpdateHandler,
  postV1SecretsPersistenceConfigGetHandler,
  postV1SecretsPersistenceConfigCreateOrUpdateHandler,
  postV1SecretStorageCreateHandler,
  postV1SecretStorageListHandler,
  postV1SecretStorageDeleteHandler,
  postV1SecretStorageGetHandler,
  postV1SecretStorageMigrateHandler,
  postV1PermissionsDeleteHandler,
  postV1PermissionsDeleteUserFromWorkspaceHandler,
  postV1PermissionsListByUserHandler,
  getV1HealthHandler,
  getV1OpenapiHandler,
  postV1AttemptCreateNewAttemptNumberHandler,
  postV1AttemptSaveStreamMetadataHandler,
  postV1AttemptSaveStatsHandler,
  postV1AttemptSaveSyncConfigHandler,
  postV1AttemptFailHandler,
  postV1AttemptGetCombinedStatsHandler,
  postV1AttemptGetForJobHandler,
  postV1StreamStatusesListHandler,
  postV1StreamStatusesLatestPerRunStateHandler,
  postV1StreamStatusesCreateHandler,
  postV1StreamStatusesUpdateHandler,
  getV1InstanceConfigurationHandler,
  postV1InstanceConfigurationSetupHandler,
  postV1JobsRetryStatesCreateOrUpdateHandler,
  postV1JobsRetryStatesGetHandler,
  postV1JobsDidPreviousJobSucceedHandler,
  postV1JobsPersistCancellationHandler,
  postV1BillingCustomerPortalHandler,
  postV1BillingBackfillUsageHandler,
  postV1BillingHandleWebhookHandler,
  postV1BillingListInvoicesHandler,
  postV1BillingPaymentInformationHandler,
  postV1BillingSubscriptionInfoHandler,
  postV1BillingTrialStatusHandler,
  postV1BillingCancelSubscriptionHandler,
  postV1BillingUnscheduleCancelSubscriptionHandler,
  postV1BillingUnschedulePlanChangeHandler,
  postV1BillingDisableDelinquentWorkspacesHandler,
  postV1BillingNotificationSettingsGetHandler,
  postV1BillingNotificationSettingsUpdateHandler,
  getV1OrganizationPaymentConfigOrganizationIdHandler,
  postV1OrganizationPaymentConfigHandler,
  postV1OrganizationPaymentConfigOrganizationIdEndGracePeriodHandler,
  postV1OrganizationsGetHandler,
  postV1OrganizationsGetSemanticSearchEnablementHandler,
  postV1OrganizationsUpdateSemanticSearchEnablementHandler,
  postV1OrganizationsOnboardingUpdateHandler,
  postV1OrganizationsOnboardingSendMobileHandoffEmailHandler,
  postV1OrganizationsCreateHandler,
  postV1OrganizationsUpdateHandler,
  postV1OrganizationsAgenticStatusHandler,
  postV1OrganizationsDeleteHandler,
  postV1OrganizationsListByUserIdHandler,
  postV1OrganizationsGetUsageHandler,
  postV1OrganizationsGetDataWorkerUsageHandler,
  postV1OrganizationsListSummariesHandler,
  postV1OrganizationsGetOrganizationInfoHandler,
  postV1GroupsListHandler,
  postV1GroupsGetHandler,
  postV1GroupsCreateHandler,
  postV1GroupsUpdateHandler,
  postV1GroupsDeleteHandler,
  postV1GroupsListMembersHandler,
  postV1GroupsAddMemberHandler,
  postV1GroupsRemoveMemberHandler,
  postV1GroupPermissionsListHandler,
  postV1GroupPermissionsCreateHandler,
  postV1GroupPermissionsDeleteHandler,
  postV1DomainVerificationsListPendingHandler,
  postV1DomainVerificationsCheckHandler,
  postV1DeploymentMetadataHandler,
  postV1ApplicationsListHandler,
  postV1ApplicationsDeleteHandler,
  postV1ApplicationsCreateHandler,
  postV1ApplicationsTokenHandler,
  postV1ScopedConfigurationListHandler,
  postV1ScopedConfigurationGetContextHandler,
  postV1ScopedConfigurationCreateHandler,
  postV1ScopedConfigurationGetHandler,
  postV1ScopedConfigurationUpdateHandler,
  postV1ScopedConfigurationDeleteHandler,
  postV1ConnectorRolloutListHandler,
  postV1ConnectorRolloutListByActorDefinitionIdHandler,
  postV1ConnectorRolloutListAllHandler,
  postV1ConnectorRolloutGetHandler,
  postV1ConnectorRolloutGetActorSyncInfoHandler,
  postV1ConnectorRolloutStartHandler,
  postV1ConnectorRolloutRolloutHandler,
  postV1ConnectorRolloutUpdateStateHandler,
  postV1ConnectorRolloutFinalizeHandler,
  postV1ConnectorRolloutManualStartHandler,
  postV1ConnectorRolloutManualRolloutHandler,
  postV1ConnectorRolloutManualFinalizeHandler,
  postV1ConnectorRolloutManualPauseHandler,
  postV1EntitlementsIsEntitledHandler,
  postV1EntitlementsGetEntitlementsHandler,
  postV1EntitlementsListPlansHandler,
  postV1EntitlementsUpdatePlanHandler,
  postV1UserInvitationsCreateHandler,
  getV1UserInvitationsByCodeInviteCodeHandler,
  postV1UserInvitationsListPendingHandler,
  postV1UserInvitationsAcceptHandler,
  postV1UserInvitationsDeclineHandler,
  postV1UserInvitationsCancelHandler,
  postV1TagsListHandler,
  postV1TagsUpdateHandler,
  postV1TagsDeleteHandler,
  postV1TagsCreateHandler,
  postV1DiagnosticToolGenerateReportHandler,
  postV1SignalHandler,
  postV1CatalogsDiffHandler,
  postV1CommandsRunCheckHandler,
  postV1CommandsRunDiscoverHandler,
  postV1CommandsRunConnectHandler,
  postV1CommandsRunReplicateHandler,
  postV1CommandsRunSpecHandler,
  postV1CommandsOutputCheckHandler,
  postV1CommandsOutputConnectHandler,
  postV1CommandsOutputDiscoverHandler,
  postV1CommandsOutputReplicateHandler,
  postV1CommandsOutputSpecHandler,
  postV1CommandsStatusHandler,
  postV1CommandsGetHandler,
  postV1CommandsCancelHandler,
  postV1WorkloadOutputWriteHandler,
  postV1DataplaneGroupCreateHandler,
  postV1DataplaneGroupUpdateHandler,
  postV1DataplaneGroupDeleteHandler,
  postV1DataplaneGroupListHandler,
  postV1DataWorkerAllocationListHandler,
  postV1DataWorkerAllocationGetHandler,
  postV1DataWorkerAllocationReallocateHandler,
  postV1DataWorkerAllocationAddCapacityHandler,
  postV1DataWorkerAllocationRemoveCapacityHandler,
  postV1DataplanesCreateHandler,
  postV1DataplanesUpdateHandler,
  postV1DataplanesDeleteHandler,
  postV1DataplanesListHandler,
  postV1DataplanesTokenHandler,
  postV1DataplanesHeartbeatHandler,
  postV1DataplanesSecretStoragesListHandler,
  postV1DataplanesHealthHandler,
  postV1DataplanesInitializeHandler,
  postV1SsoConfigGetHandler,
  postV1SsoConfigCreateHandler,
  postV1SsoConfigDeleteHandler,
  postV1SsoConfigUpdateCredentialsHandler,
  postV1SsoConfigActivateHandler,
  postV1SsoConfigValidateTokenHandler,
  postV1ScimConfigGetHandler,
  postV1ScimConfigEnableHandler,
  postV1ScimConfigRotateTokenHandler,
  postV1ScimConfigDisableHandler,
  postV1AuditLogsListHandler,
  postV1ServiceAccountsTokenHandler,
  postV1DomainVerificationsCreateHandler,
  postV1DomainVerificationsListHandler,
  postV1DomainVerificationsDeleteHandler,
  postV1DomainVerificationsResetHandler,
  postV1AirbyteReleasesCreateHandler,
  postV1PrivateLinkCreateHandler,
  postV1PrivateLinkListHandler,
  postV1PrivateLinkDeleteHandler,
  postV1PrivateLinkGetHandler,
  postV1PrivateLinkUpdateHandler,
  postV1PrivateLinkListByStatusHandler,
  getV1OrganizationsOrganizationIdToolCallsUsageHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/sources/:sourceId/search',
    postV1SourcesSourceIdSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/:destinationId/search',
    postV1DestinationsDestinationIdSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sources/:sourceId/search-status',
    getV1SourcesSourceIdSearchStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/destinations/:destinationId/search-status',
    getV1DestinationsDestinationIdSearchStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sources/:sourceId/enablement',
    getV1SourcesSourceIdEnablementHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/sources/:sourceId/enablement',
    putV1SourcesSourceIdEnablementHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/:sourceId/enablement',
    postV1SourcesSourceIdEnablementHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/sources/:sourceId/enablement',
    deleteV1SourcesSourceIdEnablementHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/destinations/:destinationId/enablement',
    getV1DestinationsDestinationIdEnablementHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/destinations/:destinationId/enablement',
    putV1DestinationsDestinationIdEnablementHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/:destinationId/enablement',
    postV1DestinationsDestinationIdEnablementHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/destinations/:destinationId/enablement',
    deleteV1DestinationsDestinationIdEnablementHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/connections/:connectionId/enablement',
    getV1ConnectionsConnectionIdEnablementHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/connections/:connectionId/enablement',
    putV1ConnectionsConnectionIdEnablementHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/:connectionId/enablement',
    postV1ConnectionsConnectionIdEnablementHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/connections/:connectionId/enablement',
    deleteV1ConnectionsConnectionIdEnablementHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/resolve_enablement_for_sync',
    postV1ConnectionsResolveEnablementForSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/:connectionId/backfill',
    postV1ConnectionsConnectionIdBackfillHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/create',
    postV1WorkspacesCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/create_if_not_exist',
    postV1WorkspacesCreateIfNotExistHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/delete',
    postV1WorkspacesDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/list_paginated',
    postV1WorkspacesListPaginatedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/list_by_organization_id',
    postV1WorkspacesListByOrganizationIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/list_by_user_id',
    postV1WorkspacesListByUserIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/get_available_dbt_jobs',
    postV1WorkspacesGetAvailableDbtJobsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/get',
    postV1WorkspacesGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/get_by_slug',
    postV1WorkspacesGetBySlugHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/get_by_connection_id',
    postV1WorkspacesGetByConnectionIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/get_by_connection_id_with_tombstone',
    postV1WorkspacesGetByConnectionIdWithTombstoneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/get_organization_info',
    postV1WorkspacesGetOrganizationInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/update',
    postV1WorkspacesUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/update_name',
    postV1WorkspacesUpdateNameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/update_organization',
    postV1WorkspacesUpdateOrganizationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/get_usage',
    postV1WorkspacesGetUsageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/get_data_worker_availability',
    postV1WorkspacesGetDataWorkerAvailabilityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/tag_feedback_status_as_done',
    postV1WorkspacesTagFeedbackStatusAsDoneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/notifications/try',
    postV1NotificationsTryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/notifications/try_webhook',
    postV1NotificationsTryWebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/update',
    postV1SourceDefinitionsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/list',
    postV1SourceDefinitionsListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/list_latest',
    postV1SourceDefinitionsListLatestHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/get',
    postV1SourceDefinitionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/delete',
    postV1SourceDefinitionsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/list_private',
    postV1SourceDefinitionsListPrivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/list_for_workspace',
    postV1SourceDefinitionsListForWorkspaceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/list_enterprise_source_stubs',
    postV1SourceDefinitionsListEnterpriseSourceStubsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/list_enterprise_stubs_for_workspace',
    postV1SourceDefinitionsListEnterpriseStubsForWorkspaceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/create_custom',
    postV1SourceDefinitionsCreateCustomHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/get_for_workspace',
    postV1SourceDefinitionsGetForWorkspaceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/get_for_scope',
    postV1SourceDefinitionsGetForScopeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/grant_definition',
    postV1SourceDefinitionsGrantDefinitionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/revoke_definition',
    postV1SourceDefinitionsRevokeDefinitionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/actor_definition_versions/get_for_source',
    postV1ActorDefinitionVersionsGetForSourceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definition_specifications/get',
    postV1SourceDefinitionSpecificationsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definition_specifications/get_for_source',
    postV1SourceDefinitionSpecificationsGetForSourceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/actor_definition_versions/resolve',
    postV1ActorDefinitionVersionsResolveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/actor_definition_versions/get_default',
    postV1ActorDefinitionVersionsGetDefaultHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/actor_definitions/create',
    postV1ActorDefinitionsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/actor_definitions/update',
    postV1ActorDefinitionsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/actor_definitions/finish',
    postV1ActorDefinitionsFinishHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/actor_definitions/result',
    postV1ActorDefinitionsResultHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/declarative_source_definitions/create_manifest',
    postV1DeclarativeSourceDefinitionsCreateManifestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/declarative_source_definitions/update_active_manifest',
    postV1DeclarativeSourceDefinitionsUpdateActiveManifestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/declarative_source_definitions/list_manifests',
    postV1DeclarativeSourceDefinitionsListManifestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/create',
    postV1ConnectorBuilderProjectsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/publish',
    postV1ConnectorBuilderProjectsPublishHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/get_base_image',
    postV1ConnectorBuilderProjectsGetBaseImageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/update',
    postV1ConnectorBuilderProjectsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/delete',
    postV1ConnectorBuilderProjectsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/list',
    postV1ConnectorBuilderProjectsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/get_with_manifest',
    postV1ConnectorBuilderProjectsGetWithManifestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/get_for_definition_id',
    postV1ConnectorBuilderProjectsGetForDefinitionIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/update_testing_values',
    postV1ConnectorBuilderProjectsUpdateTestingValuesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/read_stream',
    postV1ConnectorBuilderProjectsReadStreamHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/full_resolve',
    postV1ConnectorBuilderProjectsFullResolveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/resolve',
    postV1ConnectorBuilderProjectsResolveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/capabilities',
    postV1ConnectorBuilderProjectsCapabilitiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/fork',
    postV1ConnectorBuilderProjectsForkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/contribute/check',
    postV1ConnectorBuilderProjectsContributeCheckHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/contribute/generate',
    postV1ConnectorBuilderProjectsContributeGenerateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_assist/process',
    postV1ConnectorBuilderAssistProcessHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_assist/warm',
    postV1ConnectorBuilderAssistWarmHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_documentation/get',
    postV1ConnectorDocumentationGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/create',
    postV1SourcesCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/update',
    postV1SourcesUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/partial_update',
    postV1SourcesPartialUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/upgrade_version',
    postV1SourcesUpgradeVersionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/list',
    postV1SourcesListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/list_paginated',
    postV1SourcesListPaginatedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/get',
    postV1SourcesGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/get_with_metadata',
    postV1SourcesGetWithMetadataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/most_recent_source_actor_catalog',
    postV1SourcesMostRecentSourceActorCatalogHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/search',
    postV1SourcesSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/delete',
    postV1SourcesDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workspaces/:workspaceId/skills/docs',
    getV1WorkspacesWorkspaceIdSkillsDocsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/:destinationId/execute',
    postV1DestinationsDestinationIdExecuteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/:sourceId/execute',
    postV1SourcesSourceIdExecuteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/check_connection',
    postV1SourcesCheckConnectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/check_connection_for_update',
    postV1SourcesCheckConnectionForUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/discover_schema',
    postV1SourcesDiscoverSchemaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/apply_schema_changes',
    postV1SourcesApplySchemaChangesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/write_discover_catalog_result',
    postV1SourcesWriteDiscoverCatalogResultHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/write_discover_catalog_result',
    postV1DestinationsWriteDiscoverCatalogResultHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/update',
    postV1DestinationDefinitionsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/list',
    postV1DestinationDefinitionsListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/list_latest',
    postV1DestinationDefinitionsListLatestHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/get',
    postV1DestinationDefinitionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/delete',
    postV1DestinationDefinitionsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/list_private',
    postV1DestinationDefinitionsListPrivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/list_for_workspace',
    postV1DestinationDefinitionsListForWorkspaceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/list_enterprise_stubs_for_workspace',
    postV1DestinationDefinitionsListEnterpriseStubsForWorkspaceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/create_custom',
    postV1DestinationDefinitionsCreateCustomHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/get_for_workspace',
    postV1DestinationDefinitionsGetForWorkspaceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/get_for_scope',
    postV1DestinationDefinitionsGetForScopeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/grant_definition',
    postV1DestinationDefinitionsGrantDefinitionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/revoke_definition',
    postV1DestinationDefinitionsRevokeDefinitionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/actor_definition_versions/get_for_destination',
    postV1ActorDefinitionVersionsGetForDestinationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definition_specifications/get',
    postV1DestinationDefinitionSpecificationsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definition_specifications/get_for_destination',
    postV1DestinationDefinitionSpecificationsGetForDestinationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/create',
    postV1DestinationsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/update',
    postV1DestinationsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/partial_update',
    postV1DestinationsPartialUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/upgrade_version',
    postV1DestinationsUpgradeVersionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/list',
    postV1DestinationsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/list_paginated',
    postV1DestinationsListPaginatedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/get',
    postV1DestinationsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/discover_schema',
    postV1DestinationsDiscoverSchemaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/get_catalog_for_connection',
    postV1DestinationsGetCatalogForConnectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/search',
    postV1DestinationsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/check_connection',
    postV1DestinationsCheckConnectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/check_connection_for_update',
    postV1DestinationsCheckConnectionForUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/delete',
    postV1DestinationsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/create',
    postV1ConnectionsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/update',
    postV1ConnectionsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/update_with_reason',
    postV1ConnectionsUpdateWithReasonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/list',
    postV1ConnectionsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/list_paginated',
    postV1ConnectionsListPaginatedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/list_all',
    postV1ConnectionsListAllHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/status',
    postV1ConnectionsStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/sync_progress',
    postV1ConnectionsSyncProgressHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/history/uptime',
    postV1ConnectionsHistoryUptimeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/history/data',
    postV1ConnectionsHistoryDataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/stream_history',
    postV1ConnectionsStreamHistoryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/events/get',
    postV1ConnectionsEventsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/events/list',
    postV1ConnectionsEventsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/events/list_minimal',
    postV1ConnectionsEventsListMinimalHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/events/backfill',
    postV1ConnectionsEventsBackfillHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/events/list_for_job',
    postV1ConnectionsEventsListForJobHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/last_job_per_stream',
    postV1ConnectionsLastJobPerStreamHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/get',
    postV1ConnectionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/getForJob',
    postV1ConnectionsGetForJobHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/list_by_actor_definition',
    postV1ConnectionsListByActorDefinitionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/apply_schema_changes',
    postV1ConnectionsApplySchemaChangesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/postprocess_discovered_catalog',
    postV1ConnectionsPostprocessDiscoveredCatalogHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/get_context',
    postV1ConnectionsGetContextHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/state/get',
    postV1StateGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/state/create_or_update',
    postV1StateCreateOrUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/state/create_or_update_safe',
    postV1StateCreateOrUpdateSafeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/search',
    postV1ConnectionsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/delete',
    postV1ConnectionsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/sync',
    postV1ConnectionsSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/reset',
    postV1ConnectionsResetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/clear',
    postV1ConnectionsClearHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/auto_disable',
    postV1ConnectionsAutoDisableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/clear/stream',
    postV1ConnectionsClearStreamHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/reset/stream',
    postV1ConnectionsResetStreamHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/refresh',
    postV1ConnectionsRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/operations/check',
    postV1OperationsCheckHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/operations/create',
    postV1OperationsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/operations/update',
    postV1OperationsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/operations/list',
    postV1OperationsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/operations/get',
    postV1OperationsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/operations/delete',
    postV1OperationsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/scheduler/sources/check_connection',
    postV1SchedulerSourcesCheckConnectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/scheduler/sources/discover_schema',
    postV1SchedulerSourcesDiscoverSchemaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/scheduler/destinations/check_connection',
    postV1SchedulerDestinationsCheckConnectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_oauths/oauth_params/create',
    postV1SourceOauthsOauthParamsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_oauths/get_consent_url',
    postV1SourceOauthsGetConsentUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_oauths/get_embedded_consent_url',
    postV1SourceOauthsGetEmbeddedConsentUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/get_oauth_consent_url',
    postV1ConnectorBuilderProjectsGetOauthConsentUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_oauths/complete_oauth',
    postV1SourceOauthsCompleteOauthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_builder_projects/complete_oauth',
    postV1ConnectorBuilderProjectsCompleteOauthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_oauths/revoke',
    postV1SourceOauthsRevokeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_oauths/get_scopes',
    postV1SourceOauthsGetScopesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_oauths/get_consent_url',
    postV1DestinationOauthsGetConsentUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_oauths/complete_oauth',
    postV1DestinationOauthsCompleteOauthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_oauths/oauth_params/create',
    postV1DestinationOauthsOauthParamsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/check_updates',
    postV1WebBackendCheckUpdatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/mappers/validate',
    postV1WebBackendMappersValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/connections/list',
    postV1WebBackendConnectionsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/connections/status_counts',
    postV1WebBackendConnectionsStatusCountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/connections/get',
    postV1WebBackendConnectionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/connections/create',
    postV1WebBackendConnectionsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/connections/update',
    postV1WebBackendConnectionsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/describe_cron_expression',
    postV1WebBackendDescribeCronExpressionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/state/get_type',
    postV1WebBackendStateGetTypeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/workspace/state',
    postV1WebBackendWorkspaceStateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/web_backend/config',
    getV1WebBackendConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/create',
    postV1JobsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/job_success_with_attempt_number',
    postV1JobsJobSuccessWithAttemptNumberHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/list',
    postV1JobsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/list_for_workspaces',
    postV1JobsListForWorkspacesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/get',
    postV1JobsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/get_last_replication_job',
    postV1JobsGetLastReplicationJobHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/get_last_replication_job_with_cancel',
    postV1JobsGetLastReplicationJobWithCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/get_without_logs',
    postV1JobsGetWithoutLogsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/get_light',
    postV1JobsGetLightHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/cancel',
    postV1JobsCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/get_debug_info',
    postV1JobsGetDebugInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/get_input',
    postV1JobsGetInputHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/fail_non_terminal',
    postV1JobsFailNonTerminalHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/reportJobStart',
    postV1JobsReportJobStartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/setJobQueued',
    postV1JobsSetJobQueuedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/cancelQueuedJob',
    postV1JobsCancelQueuedJobHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/checkDataWorkerCapacity',
    postV1JobsCheckDataWorkerCapacityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/getWebhookConfig',
    postV1JobsGetWebhookConfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/job_failure',
    postV1JobsJobFailureHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/delete_stream_reset_records',
    postV1JobsDeleteStreamResetRecordsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/explain',
    postV1JobsExplainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/evaluate_outlier',
    postV1JobsEvaluateOutlierHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/finalize',
    postV1JobsFinalizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/get',
    postV1UsersGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/get_by_auth_id',
    postV1UsersGetByAuthIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/get_by_email',
    postV1UsersGetByEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/get_or_create_by_auth_id',
    postV1UsersGetOrCreateByAuthIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/update',
    postV1UsersUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/delete',
    postV1UsersDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/list_access_info_by_workspace_id',
    postV1UsersListAccessInfoByWorkspaceIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/list_by_organization_id',
    postV1UsersListByOrganizationIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/list_instance_admin',
    postV1UsersListInstanceAdminHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/permissions/create',
    postV1PermissionsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/permissions/get',
    postV1PermissionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/permissions/check',
    postV1PermissionsCheckHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/permissions/check_multiple_workspaces',
    postV1PermissionsCheckMultipleWorkspacesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/permissions/update',
    postV1PermissionsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/secrets_persistence_config/get',
    postV1SecretsPersistenceConfigGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/secrets_persistence_config/create_or_update',
    postV1SecretsPersistenceConfigCreateOrUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/secret_storage/create',
    postV1SecretStorageCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/secret_storage/list',
    postV1SecretStorageListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/secret_storage/delete',
    postV1SecretStorageDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/secret_storage/get',
    postV1SecretStorageGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/secret_storage/migrate',
    postV1SecretStorageMigrateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/permissions/delete',
    postV1PermissionsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/permissions/delete_user_from_workspace',
    postV1PermissionsDeleteUserFromWorkspaceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/permissions/list_by_user',
    postV1PermissionsListByUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/health',
    getV1HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/openapi',
    getV1OpenapiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/attempt/create_new_attempt_number',
    postV1AttemptCreateNewAttemptNumberHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/attempt/save_stream_metadata',
    postV1AttemptSaveStreamMetadataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/attempt/save_stats',
    postV1AttemptSaveStatsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/attempt/save_sync_config',
    postV1AttemptSaveSyncConfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/attempt/fail',
    postV1AttemptFailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/attempt/get_combined_stats',
    postV1AttemptGetCombinedStatsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/attempt/get_for_job',
    postV1AttemptGetForJobHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/stream_statuses/list',
    postV1StreamStatusesListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/stream_statuses/latest_per_run_state',
    postV1StreamStatusesLatestPerRunStateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/stream_statuses/create',
    postV1StreamStatusesCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/stream_statuses/update',
    postV1StreamStatusesUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/instance_configuration',
    getV1InstanceConfigurationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/instance_configuration/setup',
    postV1InstanceConfigurationSetupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/retry_states/create_or_update',
    postV1JobsRetryStatesCreateOrUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/retry_states/get',
    postV1JobsRetryStatesGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/did_previous_job_succeed',
    postV1JobsDidPreviousJobSucceedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/persist_cancellation',
    postV1JobsPersistCancellationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/customer_portal',
    postV1BillingCustomerPortalHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/backfill_usage',
    postV1BillingBackfillUsageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/handle_webhook',
    postV1BillingHandleWebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/list_invoices',
    postV1BillingListInvoicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/payment_information',
    postV1BillingPaymentInformationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/subscription_info',
    postV1BillingSubscriptionInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/trial_status',
    postV1BillingTrialStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/cancel_subscription',
    postV1BillingCancelSubscriptionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/unschedule_cancel_subscription',
    postV1BillingUnscheduleCancelSubscriptionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/unschedule_plan_change',
    postV1BillingUnschedulePlanChangeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/disable_delinquent_workspaces',
    postV1BillingDisableDelinquentWorkspacesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/notification_settings/get',
    postV1BillingNotificationSettingsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing/notification_settings/update',
    postV1BillingNotificationSettingsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organization_payment_config/:organizationId',
    getV1OrganizationPaymentConfigOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organization_payment_config',
    postV1OrganizationPaymentConfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organization_payment_config/:organizationId/end_grace_period',
    postV1OrganizationPaymentConfigOrganizationIdEndGracePeriodHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/get',
    postV1OrganizationsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/get_semantic_search_enablement',
    postV1OrganizationsGetSemanticSearchEnablementHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/update_semantic_search_enablement',
    postV1OrganizationsUpdateSemanticSearchEnablementHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/onboarding/update',
    postV1OrganizationsOnboardingUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/onboarding/send_mobile_handoff_email',
    postV1OrganizationsOnboardingSendMobileHandoffEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/create',
    postV1OrganizationsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/update',
    postV1OrganizationsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/agentic_status',
    postV1OrganizationsAgenticStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/delete',
    postV1OrganizationsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/list_by_user_id',
    postV1OrganizationsListByUserIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/get_usage',
    postV1OrganizationsGetUsageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/get_data_worker_usage',
    postV1OrganizationsGetDataWorkerUsageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/list_summaries',
    postV1OrganizationsListSummariesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/get_organization_info',
    postV1OrganizationsGetOrganizationInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/groups/list',
    postV1GroupsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/groups/get',
    postV1GroupsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/groups/create',
    postV1GroupsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/groups/update',
    postV1GroupsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/groups/delete',
    postV1GroupsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/groups/list_members',
    postV1GroupsListMembersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/groups/add_member',
    postV1GroupsAddMemberHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/groups/remove_member',
    postV1GroupsRemoveMemberHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/group_permissions/list',
    postV1GroupPermissionsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/group_permissions/create',
    postV1GroupPermissionsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/group_permissions/delete',
    postV1GroupPermissionsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domain_verifications/list_pending',
    postV1DomainVerificationsListPendingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domain_verifications/check',
    postV1DomainVerificationsCheckHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/deployment/metadata',
    postV1DeploymentMetadataHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/applications/list',
    postV1ApplicationsListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/applications/delete',
    postV1ApplicationsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/applications/create',
    postV1ApplicationsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/applications/token',
    postV1ApplicationsTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/scoped_configuration/list',
    postV1ScopedConfigurationListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/scoped_configuration/get_context',
    postV1ScopedConfigurationGetContextHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/scoped_configuration/create',
    postV1ScopedConfigurationCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/scoped_configuration/get',
    postV1ScopedConfigurationGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/scoped_configuration/update',
    postV1ScopedConfigurationUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/scoped_configuration/delete',
    postV1ScopedConfigurationDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_rollout/list',
    postV1ConnectorRolloutListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_rollout/list_by_actor_definition_id',
    postV1ConnectorRolloutListByActorDefinitionIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_rollout/list_all',
    postV1ConnectorRolloutListAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_rollout/get',
    postV1ConnectorRolloutGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_rollout/get_actor_sync_info',
    postV1ConnectorRolloutGetActorSyncInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_rollout/start',
    postV1ConnectorRolloutStartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_rollout/rollout',
    postV1ConnectorRolloutRolloutHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_rollout/update_state',
    postV1ConnectorRolloutUpdateStateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_rollout/finalize',
    postV1ConnectorRolloutFinalizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_rollout/manual_start',
    postV1ConnectorRolloutManualStartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_rollout/manual_rollout',
    postV1ConnectorRolloutManualRolloutHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_rollout/manual_finalize',
    postV1ConnectorRolloutManualFinalizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connector_rollout/manual_pause',
    postV1ConnectorRolloutManualPauseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/entitlements/is_entitled',
    postV1EntitlementsIsEntitledHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/entitlements/get_entitlements',
    postV1EntitlementsGetEntitlementsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/entitlements/list_plans',
    postV1EntitlementsListPlansHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/entitlements/update_plan',
    postV1EntitlementsUpdatePlanHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/user_invitations/create',
    postV1UserInvitationsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/user_invitations/by_code/:inviteCode',
    getV1UserInvitationsByCodeInviteCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/user_invitations/list_pending',
    postV1UserInvitationsListPendingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/user_invitations/accept',
    postV1UserInvitationsAcceptHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/user_invitations/decline',
    postV1UserInvitationsDeclineHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/user_invitations/cancel',
    postV1UserInvitationsCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tags/list',
    postV1TagsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tags/update',
    postV1TagsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tags/delete',
    postV1TagsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tags/create',
    postV1TagsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/diagnostic_tool/generate_report',
    postV1DiagnosticToolGenerateReportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/signal',
    postV1SignalHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/catalogs/diff',
    postV1CatalogsDiffHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/run/check',
    postV1CommandsRunCheckHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/run/discover',
    postV1CommandsRunDiscoverHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/run/connect',
    postV1CommandsRunConnectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/run/replicate',
    postV1CommandsRunReplicateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/run/spec',
    postV1CommandsRunSpecHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/output/check',
    postV1CommandsOutputCheckHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/output/connect',
    postV1CommandsOutputConnectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/output/discover',
    postV1CommandsOutputDiscoverHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/output/replicate',
    postV1CommandsOutputReplicateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/output/spec',
    postV1CommandsOutputSpecHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/status',
    postV1CommandsStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/get',
    postV1CommandsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/commands/cancel',
    postV1CommandsCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workload_output/write',
    postV1WorkloadOutputWriteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dataplane_group/create',
    postV1DataplaneGroupCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dataplane_group/update',
    postV1DataplaneGroupUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dataplane_group/delete',
    postV1DataplaneGroupDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dataplane_group/list',
    postV1DataplaneGroupListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/data_worker_allocation/list',
    postV1DataWorkerAllocationListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/data_worker_allocation/get',
    postV1DataWorkerAllocationGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/data_worker_allocation/reallocate',
    postV1DataWorkerAllocationReallocateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/data_worker_allocation/add_capacity',
    postV1DataWorkerAllocationAddCapacityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/data_worker_allocation/remove_capacity',
    postV1DataWorkerAllocationRemoveCapacityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dataplanes/create',
    postV1DataplanesCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dataplanes/update',
    postV1DataplanesUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dataplanes/delete',
    postV1DataplanesDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dataplanes/list',
    postV1DataplanesListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dataplanes/token',
    postV1DataplanesTokenHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dataplanes/heartbeat',
    postV1DataplanesHeartbeatHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dataplanes/secret_storages/list',
    postV1DataplanesSecretStoragesListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dataplanes/health',
    postV1DataplanesHealthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dataplanes/initialize',
    postV1DataplanesInitializeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sso_config/get',
    postV1SsoConfigGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sso_config/create',
    postV1SsoConfigCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sso_config/delete',
    postV1SsoConfigDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sso_config/update_credentials',
    postV1SsoConfigUpdateCredentialsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sso_config/activate',
    postV1SsoConfigActivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sso_config/validate_token',
    postV1SsoConfigValidateTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/scim_config/get',
    postV1ScimConfigGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/scim_config/enable',
    postV1ScimConfigEnableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/scim_config/rotate_token',
    postV1ScimConfigRotateTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/scim_config/disable',
    postV1ScimConfigDisableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/audit_logs/list',
    postV1AuditLogsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/service_accounts/token',
    postV1ServiceAccountsTokenHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domain_verifications/create',
    postV1DomainVerificationsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domain_verifications/list',
    postV1DomainVerificationsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domain_verifications/delete',
    postV1DomainVerificationsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domain_verifications/reset',
    postV1DomainVerificationsResetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/airbyte_releases/create',
    postV1AirbyteReleasesCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private_link/create',
    postV1PrivateLinkCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private_link/list',
    postV1PrivateLinkListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private_link/delete',
    postV1PrivateLinkDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private_link/get',
    postV1PrivateLinkGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private_link/update',
    postV1PrivateLinkUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/private_link/list_by_status',
    postV1PrivateLinkListByStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/tool_calls/usage',
    getV1OrganizationsOrganizationIdToolCallsUsageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
