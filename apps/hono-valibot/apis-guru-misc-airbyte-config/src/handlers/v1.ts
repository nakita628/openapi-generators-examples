import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
  .post('/v1/attempt/save_stats', sValidator('json', SaveStatsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/attempt/save_sync_config',
    sValidator('json', SaveAttemptSyncConfigRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/set_workflow_in_attempt',
    sValidator('json', SetWorkflowInAttemptRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/connections/create', sValidator('json', ConnectionCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/delete', sValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/get', sValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/list', sValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/list_all', sValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/reset', sValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/search', sValidator('json', ConnectionSearchSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/sync', sValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/update', sValidator('json', ConnectionUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/destination_definition_specifications/get',
    sValidator('json', DestinationDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/create_custom',
    sValidator('json', CustomDestinationDefinitionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/delete',
    sValidator('json', DestinationDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get',
    sValidator('json', DestinationDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get_for_workspace',
    sValidator('json', DestinationDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/grant_definition',
    sValidator('json', DestinationDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destination_definitions/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/destination_definitions/list_for_workspace',
    sValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destination_definitions/list_latest', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/destination_definitions/list_private',
    sValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/revoke_definition',
    sValidator('json', DestinationDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/update',
    sValidator('json', DestinationDefinitionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/complete_oauth',
    sValidator('json', CompleteDestinationOAuthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/get_consent_url',
    sValidator('json', DestinationOauthConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/oauth_params/create',
    sValidator('json', SetInstancewideDestinationOauthParamsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/check_connection',
    sValidator('json', DestinationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/check_connection_for_update',
    sValidator('json', DestinationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destinations/clone', sValidator('json', DestinationCloneRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/destinations/create', sValidator('json', DestinationCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/destinations/delete', sValidator('json', DestinationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/destinations/get', sValidator('json', DestinationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/destinations/list', sValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/destinations/search', sValidator('json', DestinationSearchSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/destinations/update', sValidator('json', DestinationUpdateSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/health', (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/cancel', sValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/get', sValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/get_debug_info', sValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jobs/get_last_replication_job',
    sValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jobs/get_light', sValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/get_normalization_status', sValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/list', sValidator('json', JobListRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/logs/get', sValidator('json', LogsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/notifications/try', sValidator('json', NotificationSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/openapi', (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/check', sValidator('json', OperatorConfigurationSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/create', sValidator('json', OperationCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/delete', sValidator('json', OperationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/get', sValidator('json', OperationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/list', sValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/update', sValidator('json', OperationUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/scheduler/destinations/check_connection',
    sValidator('json', DestinationCoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scheduler/sources/check_connection',
    sValidator('json', SourceCoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scheduler/sources/discover_schema',
    sValidator('json', SourceCoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definition_specifications/get',
    sValidator('json', SourceDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/create_custom',
    sValidator('json', CustomSourceDefinitionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/delete',
    sValidator('json', SourceDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get',
    sValidator('json', SourceDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get_for_workspace',
    sValidator('json', SourceDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/grant_definition',
    sValidator('json', SourceDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/source_definitions/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/source_definitions/list_for_workspace',
    sValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/source_definitions/list_latest', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/source_definitions/list_private',
    sValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/revoke_definition',
    sValidator('json', SourceDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/update',
    sValidator('json', SourceDefinitionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/complete_oauth',
    sValidator('json', CompleteSourceOauthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/get_consent_url',
    sValidator('json', SourceOauthConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/oauth_params/create',
    sValidator('json', SetInstancewideSourceOauthParamsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sources/check_connection', sValidator('json', SourceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/check_connection_for_update',
    sValidator('json', SourceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sources/clone', sValidator('json', SourceCloneRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sources/create', sValidator('json', SourceCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sources/delete', sValidator('json', SourceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/discover_schema',
    sValidator('json', SourceDiscoverSchemaRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sources/get', sValidator('json', SourceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sources/list', sValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/most_recent_source_actor_catalog',
    sValidator('json', SourceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sources/search', sValidator('json', SourceSearchSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sources/update', sValidator('json', SourceUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/write_discover_catalog_result',
    sValidator('json', SourceDiscoverSchemaWriteRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/state/create_or_update',
    sValidator('json', ConnectionStateCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/state/get', sValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/web_backend/check_updates', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/web_backend/connections/create',
    sValidator('json', WebBackendConnectionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/get',
    sValidator('json', WebBackendConnectionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/list',
    sValidator('json', WebBackendConnectionListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/update',
    sValidator('json', WebBackendConnectionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/web_backend/geographies/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/web_backend/state/get_type',
    sValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/workspace/state',
    sValidator('json', WebBackendWorkspaceStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/create', sValidator('json', WorkspaceCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/workspaces/delete', sValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/workspaces/get', sValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces/get_by_connection_id',
    sValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/get_by_slug', sValidator('json', SlugRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/workspaces/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces/tag_feedback_status_as_done',
    sValidator('json', WorkspaceGiveFeedbackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/update', sValidator('json', WorkspaceUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/workspaces/update_name', sValidator('json', WorkspaceUpdateNameSchema), (c) => { throw new Error('Not implemented') })
