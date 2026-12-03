import { Hono } from 'hono'
import {
  postV1AttemptSaveStatsHandler,
  postV1AttemptSaveSyncConfigHandler,
  postV1AttemptSetWorkflowInAttemptHandler,
  postV1ConnectionsCreateHandler,
  postV1ConnectionsDeleteHandler,
  postV1ConnectionsGetHandler,
  postV1ConnectionsListHandler,
  postV1ConnectionsListAllHandler,
  postV1ConnectionsResetHandler,
  postV1ConnectionsSearchHandler,
  postV1ConnectionsSyncHandler,
  postV1ConnectionsUpdateHandler,
  postV1DestinationDefinitionSpecificationsGetHandler,
  postV1DestinationDefinitionsCreateCustomHandler,
  postV1DestinationDefinitionsDeleteHandler,
  postV1DestinationDefinitionsGetHandler,
  postV1DestinationDefinitionsGetForWorkspaceHandler,
  postV1DestinationDefinitionsGrantDefinitionHandler,
  postV1DestinationDefinitionsListHandler,
  postV1DestinationDefinitionsListForWorkspaceHandler,
  postV1DestinationDefinitionsListLatestHandler,
  postV1DestinationDefinitionsListPrivateHandler,
  postV1DestinationDefinitionsRevokeDefinitionHandler,
  postV1DestinationDefinitionsUpdateHandler,
  postV1DestinationOauthsCompleteOauthHandler,
  postV1DestinationOauthsGetConsentUrlHandler,
  postV1DestinationOauthsOauthParamsCreateHandler,
  postV1DestinationsCheckConnectionHandler,
  postV1DestinationsCheckConnectionForUpdateHandler,
  postV1DestinationsCloneHandler,
  postV1DestinationsCreateHandler,
  postV1DestinationsDeleteHandler,
  postV1DestinationsGetHandler,
  postV1DestinationsListHandler,
  postV1DestinationsSearchHandler,
  postV1DestinationsUpdateHandler,
  getV1HealthHandler,
  postV1JobsCancelHandler,
  postV1JobsGetHandler,
  postV1JobsGetDebugInfoHandler,
  postV1JobsGetLastReplicationJobHandler,
  postV1JobsGetLightHandler,
  postV1JobsGetNormalizationStatusHandler,
  postV1JobsListHandler,
  postV1LogsGetHandler,
  postV1NotificationsTryHandler,
  getV1OpenapiHandler,
  postV1OperationsCheckHandler,
  postV1OperationsCreateHandler,
  postV1OperationsDeleteHandler,
  postV1OperationsGetHandler,
  postV1OperationsListHandler,
  postV1OperationsUpdateHandler,
  postV1SchedulerDestinationsCheckConnectionHandler,
  postV1SchedulerSourcesCheckConnectionHandler,
  postV1SchedulerSourcesDiscoverSchemaHandler,
  postV1SourceDefinitionSpecificationsGetHandler,
  postV1SourceDefinitionsCreateCustomHandler,
  postV1SourceDefinitionsDeleteHandler,
  postV1SourceDefinitionsGetHandler,
  postV1SourceDefinitionsGetForWorkspaceHandler,
  postV1SourceDefinitionsGrantDefinitionHandler,
  postV1SourceDefinitionsListHandler,
  postV1SourceDefinitionsListForWorkspaceHandler,
  postV1SourceDefinitionsListLatestHandler,
  postV1SourceDefinitionsListPrivateHandler,
  postV1SourceDefinitionsRevokeDefinitionHandler,
  postV1SourceDefinitionsUpdateHandler,
  postV1SourceOauthsCompleteOauthHandler,
  postV1SourceOauthsGetConsentUrlHandler,
  postV1SourceOauthsOauthParamsCreateHandler,
  postV1SourcesCheckConnectionHandler,
  postV1SourcesCheckConnectionForUpdateHandler,
  postV1SourcesCloneHandler,
  postV1SourcesCreateHandler,
  postV1SourcesDeleteHandler,
  postV1SourcesDiscoverSchemaHandler,
  postV1SourcesGetHandler,
  postV1SourcesListHandler,
  postV1SourcesMostRecentSourceActorCatalogHandler,
  postV1SourcesSearchHandler,
  postV1SourcesUpdateHandler,
  postV1SourcesWriteDiscoverCatalogResultHandler,
  postV1StateCreateOrUpdateHandler,
  postV1StateGetHandler,
  postV1WebBackendCheckUpdatesHandler,
  postV1WebBackendConnectionsCreateHandler,
  postV1WebBackendConnectionsGetHandler,
  postV1WebBackendConnectionsListHandler,
  postV1WebBackendConnectionsUpdateHandler,
  postV1WebBackendGeographiesListHandler,
  postV1WebBackendStateGetTypeHandler,
  postV1WebBackendWorkspaceStateHandler,
  postV1WorkspacesCreateHandler,
  postV1WorkspacesDeleteHandler,
  postV1WorkspacesGetHandler,
  postV1WorkspacesGetByConnectionIdHandler,
  postV1WorkspacesGetBySlugHandler,
  postV1WorkspacesListHandler,
  postV1WorkspacesTagFeedbackStatusAsDoneHandler,
  postV1WorkspacesUpdateHandler,
  postV1WorkspacesUpdateNameHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/attempt/save_stats',
    postV1AttemptSaveStatsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/attempt/save_sync_config',
    postV1AttemptSaveSyncConfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/attempt/set_workflow_in_attempt',
    postV1AttemptSetWorkflowInAttemptHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/create',
    postV1ConnectionsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/delete',
    postV1ConnectionsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/get',
    postV1ConnectionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/list',
    postV1ConnectionsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/list_all',
    postV1ConnectionsListAllHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/reset',
    postV1ConnectionsResetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/search',
    postV1ConnectionsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/sync',
    postV1ConnectionsSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/update',
    postV1ConnectionsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definition_specifications/get',
    postV1DestinationDefinitionSpecificationsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/create_custom',
    postV1DestinationDefinitionsCreateCustomHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/delete',
    postV1DestinationDefinitionsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/get',
    postV1DestinationDefinitionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/get_for_workspace',
    postV1DestinationDefinitionsGetForWorkspaceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/grant_definition',
    postV1DestinationDefinitionsGrantDefinitionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/list',
    postV1DestinationDefinitionsListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/list_for_workspace',
    postV1DestinationDefinitionsListForWorkspaceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/list_latest',
    postV1DestinationDefinitionsListLatestHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/list_private',
    postV1DestinationDefinitionsListPrivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/revoke_definition',
    postV1DestinationDefinitionsRevokeDefinitionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_definitions/update',
    postV1DestinationDefinitionsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_oauths/complete_oauth',
    postV1DestinationOauthsCompleteOauthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_oauths/get_consent_url',
    postV1DestinationOauthsGetConsentUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destination_oauths/oauth_params/create',
    postV1DestinationOauthsOauthParamsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/v1/destinations/clone',
    postV1DestinationsCloneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/create',
    postV1DestinationsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/delete',
    postV1DestinationsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/get',
    postV1DestinationsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/list',
    postV1DestinationsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/search',
    postV1DestinationsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/destinations/update',
    postV1DestinationsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/health',
    getV1HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/cancel',
    postV1JobsCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/get',
    postV1JobsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/get_debug_info',
    postV1JobsGetDebugInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/get_last_replication_job',
    postV1JobsGetLastReplicationJobHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/get_light',
    postV1JobsGetLightHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/get_normalization_status',
    postV1JobsGetNormalizationStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs/list',
    postV1JobsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/logs/get',
    postV1LogsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/notifications/try',
    postV1NotificationsTryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/openapi',
    getV1OpenapiHandler(async (c) => { throw new Error('Not implemented') }),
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
    '/v1/operations/delete',
    postV1OperationsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/operations/get',
    postV1OperationsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/operations/list',
    postV1OperationsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/operations/update',
    postV1OperationsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/scheduler/destinations/check_connection',
    postV1SchedulerDestinationsCheckConnectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/v1/source_definition_specifications/get',
    postV1SourceDefinitionSpecificationsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/create_custom',
    postV1SourceDefinitionsCreateCustomHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/delete',
    postV1SourceDefinitionsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/get',
    postV1SourceDefinitionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/get_for_workspace',
    postV1SourceDefinitionsGetForWorkspaceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/grant_definition',
    postV1SourceDefinitionsGrantDefinitionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/list',
    postV1SourceDefinitionsListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/list_for_workspace',
    postV1SourceDefinitionsListForWorkspaceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/list_latest',
    postV1SourceDefinitionsListLatestHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/list_private',
    postV1SourceDefinitionsListPrivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/revoke_definition',
    postV1SourceDefinitionsRevokeDefinitionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_definitions/update',
    postV1SourceDefinitionsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_oauths/complete_oauth',
    postV1SourceOauthsCompleteOauthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_oauths/get_consent_url',
    postV1SourceOauthsGetConsentUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/source_oauths/oauth_params/create',
    postV1SourceOauthsOauthParamsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/v1/sources/clone',
    postV1SourcesCloneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/create',
    postV1SourcesCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/delete',
    postV1SourcesDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/discover_schema',
    postV1SourcesDiscoverSchemaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/get',
    postV1SourcesGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/list',
    postV1SourcesListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/v1/sources/update',
    postV1SourcesUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/write_discover_catalog_result',
    postV1SourcesWriteDiscoverCatalogResultHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/state/create_or_update',
    postV1StateCreateOrUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/state/get',
    postV1StateGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/check_updates',
    postV1WebBackendCheckUpdatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/connections/create',
    postV1WebBackendConnectionsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/connections/get',
    postV1WebBackendConnectionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/connections/list',
    postV1WebBackendConnectionsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/connections/update',
    postV1WebBackendConnectionsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/geographies/list',
    postV1WebBackendGeographiesListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/state/get_type',
    postV1WebBackendStateGetTypeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/web_backend/workspace/state',
    postV1WebBackendWorkspaceStateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/create',
    postV1WorkspacesCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/delete',
    postV1WorkspacesDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/get',
    postV1WorkspacesGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/get_by_connection_id',
    postV1WorkspacesGetByConnectionIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/get_by_slug',
    postV1WorkspacesGetBySlugHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/list',
    postV1WorkspacesListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/tag_feedback_status_as_done',
    postV1WorkspacesTagFeedbackStatusAsDoneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/update',
    postV1WorkspacesUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces/update_name',
    postV1WorkspacesUpdateNameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
