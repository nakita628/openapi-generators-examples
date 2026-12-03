import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
  .post('/v1/attempt/save_stats', tbValidator('json', SaveStatsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/attempt/save_sync_config',
    tbValidator('json', SaveAttemptSyncConfigRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/set_workflow_in_attempt',
    tbValidator('json', SetWorkflowInAttemptRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/connections/create', tbValidator('json', ConnectionCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/delete', tbValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/get', tbValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/list', tbValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/list_all', tbValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/reset', tbValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/search', tbValidator('json', ConnectionSearchSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/sync', tbValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/update', tbValidator('json', ConnectionUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/destination_definition_specifications/get',
    tbValidator('json', DestinationDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/create_custom',
    tbValidator('json', CustomDestinationDefinitionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/delete',
    tbValidator('json', DestinationDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get',
    tbValidator('json', DestinationDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get_for_workspace',
    tbValidator('json', DestinationDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/grant_definition',
    tbValidator('json', DestinationDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destination_definitions/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/destination_definitions/list_for_workspace',
    tbValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destination_definitions/list_latest', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/destination_definitions/list_private',
    tbValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/revoke_definition',
    tbValidator('json', DestinationDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/update',
    tbValidator('json', DestinationDefinitionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/complete_oauth',
    tbValidator('json', CompleteDestinationOAuthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/get_consent_url',
    tbValidator('json', DestinationOauthConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/oauth_params/create',
    tbValidator('json', SetInstancewideDestinationOauthParamsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/check_connection',
    tbValidator('json', DestinationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/check_connection_for_update',
    tbValidator('json', DestinationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destinations/clone', tbValidator('json', DestinationCloneRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/destinations/create', tbValidator('json', DestinationCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/destinations/delete', tbValidator('json', DestinationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/destinations/get', tbValidator('json', DestinationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/destinations/list', tbValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/destinations/search', tbValidator('json', DestinationSearchSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/destinations/update', tbValidator('json', DestinationUpdateSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/health', (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/cancel', tbValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/get', tbValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/get_debug_info', tbValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jobs/get_last_replication_job',
    tbValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jobs/get_light', tbValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/get_normalization_status', tbValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/list', tbValidator('json', JobListRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/logs/get', tbValidator('json', LogsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/notifications/try', tbValidator('json', NotificationSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/openapi', (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/check', tbValidator('json', OperatorConfigurationSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/create', tbValidator('json', OperationCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/delete', tbValidator('json', OperationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/get', tbValidator('json', OperationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/list', tbValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/update', tbValidator('json', OperationUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/scheduler/destinations/check_connection',
    tbValidator('json', DestinationCoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scheduler/sources/check_connection',
    tbValidator('json', SourceCoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scheduler/sources/discover_schema',
    tbValidator('json', SourceCoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definition_specifications/get',
    tbValidator('json', SourceDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/create_custom',
    tbValidator('json', CustomSourceDefinitionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/delete',
    tbValidator('json', SourceDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get',
    tbValidator('json', SourceDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get_for_workspace',
    tbValidator('json', SourceDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/grant_definition',
    tbValidator('json', SourceDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/source_definitions/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/source_definitions/list_for_workspace',
    tbValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/source_definitions/list_latest', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/source_definitions/list_private',
    tbValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/revoke_definition',
    tbValidator('json', SourceDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/update',
    tbValidator('json', SourceDefinitionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/complete_oauth',
    tbValidator('json', CompleteSourceOauthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/get_consent_url',
    tbValidator('json', SourceOauthConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/oauth_params/create',
    tbValidator('json', SetInstancewideSourceOauthParamsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sources/check_connection', tbValidator('json', SourceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/check_connection_for_update',
    tbValidator('json', SourceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sources/clone', tbValidator('json', SourceCloneRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sources/create', tbValidator('json', SourceCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sources/delete', tbValidator('json', SourceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/discover_schema',
    tbValidator('json', SourceDiscoverSchemaRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sources/get', tbValidator('json', SourceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sources/list', tbValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/most_recent_source_actor_catalog',
    tbValidator('json', SourceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sources/search', tbValidator('json', SourceSearchSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sources/update', tbValidator('json', SourceUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/write_discover_catalog_result',
    tbValidator('json', SourceDiscoverSchemaWriteRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/state/create_or_update',
    tbValidator('json', ConnectionStateCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/state/get', tbValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/web_backend/check_updates', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/web_backend/connections/create',
    tbValidator('json', WebBackendConnectionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/get',
    tbValidator('json', WebBackendConnectionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/list',
    tbValidator('json', WebBackendConnectionListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/update',
    tbValidator('json', WebBackendConnectionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/web_backend/geographies/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/web_backend/state/get_type',
    tbValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/workspace/state',
    tbValidator('json', WebBackendWorkspaceStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/create', tbValidator('json', WorkspaceCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/workspaces/delete', tbValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/workspaces/get', tbValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces/get_by_connection_id',
    tbValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/get_by_slug', tbValidator('json', SlugRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/workspaces/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces/tag_feedback_status_as_done',
    tbValidator('json', WorkspaceGiveFeedbackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/update', tbValidator('json', WorkspaceUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/workspaces/update_name', tbValidator('json', WorkspaceUpdateNameSchema), (c) => { throw new Error('Not implemented') })
