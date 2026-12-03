import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CompleteDestinationOAuthRequestSchema,
  CompleteSourceOauthRequestSchema,
  ConnectionCreateSchema,
  ConnectionIdRequestBodySchema,
  ConnectionSearchSchema,
  ConnectionStateCreateOrUpdateSchema,
  ConnectionUpdateSchema,
  CustomDestinationDefinitionCreateSchema,
  CustomSourceDefinitionCreateSchema,
  DestinationCloneRequestBodySchema,
  DestinationCoreConfigSchema,
  DestinationCreateSchema,
  DestinationDefinitionIdRequestBodySchema,
  DestinationDefinitionIdWithWorkspaceIdSchema,
  DestinationDefinitionUpdateSchema,
  DestinationIdRequestBodySchema,
  DestinationOauthConsentRequestSchema,
  DestinationSearchSchema,
  DestinationUpdateSchema,
  JobIdRequestBodySchema,
  JobListRequestBodySchema,
  LogsRequestBodySchema,
  NotificationSchema,
  OperationCreateSchema,
  OperationIdRequestBodySchema,
  OperationUpdateSchema,
  OperatorConfigurationSchema,
  SaveAttemptSyncConfigRequestBodySchema,
  SaveStatsRequestBodySchema,
  SetInstancewideDestinationOauthParamsRequestBodySchema,
  SetInstancewideSourceOauthParamsRequestBodySchema,
  SetWorkflowInAttemptRequestBodySchema,
  SlugRequestBodySchema,
  SourceCloneRequestBodySchema,
  SourceCoreConfigSchema,
  SourceCreateSchema,
  SourceDefinitionIdRequestBodySchema,
  SourceDefinitionIdWithWorkspaceIdSchema,
  SourceDefinitionUpdateSchema,
  SourceDiscoverSchemaRequestBodySchema,
  SourceDiscoverSchemaWriteRequestBodySchema,
  SourceIdRequestBodySchema,
  SourceOauthConsentRequestSchema,
  SourceSearchSchema,
  SourceUpdateSchema,
  WebBackendConnectionCreateSchema,
  WebBackendConnectionListRequestBodySchema,
  WebBackendConnectionRequestBodySchema,
  WebBackendConnectionUpdateSchema,
  WebBackendWorkspaceStateSchema,
  WorkspaceCreateSchema,
  WorkspaceGiveFeedbackSchema,
  WorkspaceIdRequestBodySchema,
  WorkspaceUpdateSchema,
  WorkspaceUpdateNameSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/attempt/save_stats',
    sValidator('json', Schema.toStandardSchemaV1(SaveStatsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/save_sync_config',
    sValidator('json', Schema.toStandardSchemaV1(SaveAttemptSyncConfigRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/set_workflow_in_attempt',
    sValidator('json', Schema.toStandardSchemaV1(SetWorkflowInAttemptRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/create',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/delete',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/get',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/list',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/list_all',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/reset',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/search',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/sync',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/update',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definition_specifications/get',
    sValidator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/create_custom',
    sValidator('json', Schema.toStandardSchemaV1(CustomDestinationDefinitionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/delete',
    sValidator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get',
    sValidator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get_for_workspace',
    sValidator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/grant_definition',
    sValidator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destination_definitions/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/destination_definitions/list_for_workspace',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destination_definitions/list_latest', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/destination_definitions/list_private',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/revoke_definition',
    sValidator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/update',
    sValidator('json', Schema.toStandardSchemaV1(DestinationDefinitionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/complete_oauth',
    sValidator('json', Schema.toStandardSchemaV1(CompleteDestinationOAuthRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/get_consent_url',
    sValidator('json', Schema.toStandardSchemaV1(DestinationOauthConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/oauth_params/create',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(SetInstancewideDestinationOauthParamsRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/check_connection',
    sValidator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/check_connection_for_update',
    sValidator('json', Schema.toStandardSchemaV1(DestinationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/clone',
    sValidator('json', Schema.toStandardSchemaV1(DestinationCloneRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/create',
    sValidator('json', Schema.toStandardSchemaV1(DestinationCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/delete',
    sValidator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/get',
    sValidator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/list',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/search',
    sValidator('json', Schema.toStandardSchemaV1(DestinationSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/update',
    sValidator('json', Schema.toStandardSchemaV1(DestinationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/health', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jobs/cancel',
    sValidator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get',
    sValidator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_debug_info',
    sValidator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_last_replication_job',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_light',
    sValidator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_normalization_status',
    sValidator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/list',
    sValidator('json', Schema.toStandardSchemaV1(JobListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/logs/get',
    sValidator('json', Schema.toStandardSchemaV1(LogsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/try',
    sValidator('json', Schema.toStandardSchemaV1(NotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/openapi', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/operations/check',
    sValidator('json', Schema.toStandardSchemaV1(OperatorConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/create',
    sValidator('json', Schema.toStandardSchemaV1(OperationCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/delete',
    sValidator('json', Schema.toStandardSchemaV1(OperationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/get',
    sValidator('json', Schema.toStandardSchemaV1(OperationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/list',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/update',
    sValidator('json', Schema.toStandardSchemaV1(OperationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scheduler/destinations/check_connection',
    sValidator('json', Schema.toStandardSchemaV1(DestinationCoreConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scheduler/sources/check_connection',
    sValidator('json', Schema.toStandardSchemaV1(SourceCoreConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scheduler/sources/discover_schema',
    sValidator('json', Schema.toStandardSchemaV1(SourceCoreConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definition_specifications/get',
    sValidator('json', Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/create_custom',
    sValidator('json', Schema.toStandardSchemaV1(CustomSourceDefinitionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/delete',
    sValidator('json', Schema.toStandardSchemaV1(SourceDefinitionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get',
    sValidator('json', Schema.toStandardSchemaV1(SourceDefinitionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get_for_workspace',
    sValidator('json', Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/grant_definition',
    sValidator('json', Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/source_definitions/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/source_definitions/list_for_workspace',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/source_definitions/list_latest', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/source_definitions/list_private',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/revoke_definition',
    sValidator('json', Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/update',
    sValidator('json', Schema.toStandardSchemaV1(SourceDefinitionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/complete_oauth',
    sValidator('json', Schema.toStandardSchemaV1(CompleteSourceOauthRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/get_consent_url',
    sValidator('json', Schema.toStandardSchemaV1(SourceOauthConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/oauth_params/create',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(SetInstancewideSourceOauthParamsRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/check_connection',
    sValidator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/check_connection_for_update',
    sValidator('json', Schema.toStandardSchemaV1(SourceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/clone',
    sValidator('json', Schema.toStandardSchemaV1(SourceCloneRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/create',
    sValidator('json', Schema.toStandardSchemaV1(SourceCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/delete',
    sValidator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/discover_schema',
    sValidator('json', Schema.toStandardSchemaV1(SourceDiscoverSchemaRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/get',
    sValidator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/list',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/most_recent_source_actor_catalog',
    sValidator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/search',
    sValidator('json', Schema.toStandardSchemaV1(SourceSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/update',
    sValidator('json', Schema.toStandardSchemaV1(SourceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/write_discover_catalog_result',
    sValidator('json', Schema.toStandardSchemaV1(SourceDiscoverSchemaWriteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/state/create_or_update',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionStateCreateOrUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/state/get',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/web_backend/check_updates', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/web_backend/connections/create',
    sValidator('json', Schema.toStandardSchemaV1(WebBackendConnectionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/get',
    sValidator('json', Schema.toStandardSchemaV1(WebBackendConnectionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/list',
    sValidator('json', Schema.toStandardSchemaV1(WebBackendConnectionListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/update',
    sValidator('json', Schema.toStandardSchemaV1(WebBackendConnectionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/web_backend/geographies/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/web_backend/state/get_type',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/workspace/state',
    sValidator('json', Schema.toStandardSchemaV1(WebBackendWorkspaceStateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/create',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/delete',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_by_connection_id',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_by_slug',
    sValidator('json', Schema.toStandardSchemaV1(SlugRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces/tag_feedback_status_as_done',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceGiveFeedbackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/update',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/update_name',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceUpdateNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
