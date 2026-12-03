import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  FusionSourceEnablementCreateSchema,
  FusionSourceEnablementUpdateSchema,
  FusionDestinationEnablementCreateSchema,
  FusionDestinationEnablementUpdateSchema,
  FusionConnectionEnablementCreateSchema,
  FusionConnectionEnablementUpdateSchema,
  FusionEnablementResolveRequestSchema,
  PrivateLinkCreateRequestBodySchema,
  PrivateLinkListRequestBodySchema,
  PrivateLinkListByStatusRequestBodySchema,
  PrivateLinkIdRequestBodySchema,
  PrivateLinkInternalIdRequestBodySchema,
  PrivateLinkUpdateRequestBodySchema,
  ScopedConfigurationListRequestBodySchema,
  ScopedConfigurationCreateRequestBodySchema,
  ScopedConfigurationContextRequestBodySchema,
  ScopedConfigurationReadRequestBodySchema,
  ScopedConfigurationUpdateRequestBodySchema,
  ScopedConfigurationDeleteRequestBodySchema,
  ConnectorRolloutListRequestBodySchema,
  ConnectorRolloutListByActorDefinitionIdRequestBodySchema,
  ConnectorRolloutReadRequestBodySchema,
  ConnectorRolloutStartRequestBodySchema,
  ConnectorRolloutRequestBodySchema,
  ConnectorRolloutUpdateStateRequestBodySchema,
  ConnectorRolloutFinalizeRequestBodySchema,
  ConnectorRolloutGetActorSyncInfoRequestBodySchema,
  ConnectorRolloutManualStartRequestBodySchema,
  ConnectorRolloutManualRolloutRequestBodySchema,
  ConnectorRolloutManualFinalizeRequestBodySchema,
  OrganizationIsEntitledRequestBodySchema,
  GetEntitlementsByOrganizationIdRequestBodySchema,
  UpdateOrganizationEntitlementPlanRequestBodySchema,
  DomainVerificationCreateRequestBodySchema,
  AirbyteReleaseCreateRequestBodySchema,
  WorkspaceIdSchema,
  WorkspaceCreateSchema,
  WorkspaceCreateWithIdSchema,
  NotificationSchema,
  WorkspaceIdRequestBodySchema,
  WorkspaceIdActorDefinitionRequestBodySchema,
  ListConnectionsForWorkspacesRequestBodySchema,
  ListResourcesForWorkspacesRequestBodySchema,
  WorkspaceUpdateNameSchema,
  WorkspaceUpdateOrganizationSchema,
  WorkspaceUpdateSchema,
  WorkspaceGetDbtJobsRequestSchema,
  WorkspaceUsageRequestBodySchema,
  WorkspaceDataWorkerAvailabilityRequestBodySchema,
  WorkspaceGiveFeedbackSchema,
  WebBackendWorkspaceStateSchema,
  SlugRequestBodySchema,
  DeclarativeManifestRequestBodySchema,
  ConnectorBuilderProjectIdWithWorkspaceIdSchema,
  ConnectorBuilderProjectForkRequestBodySchema,
  ExistingConnectorBuilderProjectWithWorkspaceIdSchema,
  ConnectorBuilderProjectWithWorkspaceIdSchema,
  BuilderProjectForDefinitionRequestBodySchema,
  ConnectorBuilderPublishRequestBodySchema,
  ConnectorBuilderProjectTestingValuesUpdateSchema,
  ConnectorBuilderProjectStreamReadRequestBodySchema,
  ConnectorBuilderProjectFullResolveRequestBodySchema,
  ConnectorBuilderProjectResolveRequestBodySchema,
  CheckContributionRequestBodySchema,
  GenerateContributionRequestBodySchema,
  AssistV1ProcessRequestBodySchema,
  ConnectorDocumentationRequestBodySchema,
  SourceDefinitionIdRequestBodySchema,
  SourceDefinitionUpdateSchema,
  ScopeIdSchema,
  ScopeTypeSchema,
  CustomSourceDefinitionCreateSchema,
  SourceDefinitionIdWithWorkspaceIdSchema,
  ActorDefinitionIdWithScopeSchema,
  ActorDefinitionSpecSchema,
  ActorDefinitionFinishRequestSchema,
  ResolveActorDefinitionVersionRequestBodySchema,
  GetActorDefinitionVersionDefaultRequestBodySchema,
  ListDeclarativeManifestsRequestBodySchema,
  DeclarativeSourceDefinitionCreateManifestRequestBodySchema,
  UpdateActiveManifestRequestBodySchema,
  SourceIdRequestBodySchema,
  SourceIdWithSecretCoordinatesRequestBodySchema,
  SourceCoreConfigSchema,
  SourceCreateSchema,
  SourceDiscoverSchemaRequestBodySchema,
  DestinationDiscoverSchemaRequestBodySchema,
  PostprocessDiscoveredCatalogRequestBodySchema,
  PartialSourceUpdateSchema,
  SourceUpdateSchema,
  ActorListCursorPaginatedRequestBodySchema,
  SourceDiscoverSchemaWriteRequestBodySchema,
  DestinationDiscoverSchemaWriteRequestBodySchema,
  SourceAutoPropagateChangeSchema,
  SourceSearchSchema,
  DestinationDefinitionIdRequestBodySchema,
  DestinationDefinitionUpdateSchema,
  CustomDestinationDefinitionCreateSchema,
  DestinationDefinitionIdWithWorkspaceIdSchema,
  DestinationIdRequestBodySchema,
  DestinationCoreConfigSchema,
  DestinationCreateSchema,
  DestinationUpdateSchema,
  PartialDestinationUpdateSchema,
  DestinationSearchSchema,
  ConnectionIdSchema,
  ConnectionIdRequestBodySchema,
  ConnectionAndJobIdRequestBodySchema,
  ConnectionUptimeHistoryRequestBodySchema,
  ConnectionDataHistoryRequestBodySchema,
  ConnectionStreamHistoryRequestBodySchema,
  ConnectionLastJobPerStreamRequestBodySchema,
  ConnectionStreamRequestBodySchema,
  ConnectionStreamRefreshRequestBodySchema,
  WebBackendConnectionRequestBodySchema,
  ConnectionCreateSchema,
  WebBackendConnectionCreateSchema,
  ConnectionStateCreateOrUpdateSchema,
  ConnectionUpdateSchema,
  ConnectionUpdateWithReasonSchema,
  WebBackendConnectionUpdateSchema,
  ConnectionStatusesRequestBodySchema,
  ConnectionEventIdRequestBodySchema,
  ConnectionEventsRequestBodySchema,
  ConnectionEventsListMinimalRequestBodySchema,
  ConnectionEventsBackfillRequestBodySchema,
  ConnectionSearchSchema,
  ConnectionAutoPropagateSchemaChangeSchema,
  OperationIdRequestBodySchema,
  OperationCreateSchema,
  OperationUpdateSchema,
  OperatorConfigurationSchema,
  BillingBackfillUsageRequestSchema,
  CustomerPortalRequestBodySchema,
  BillingEventSchema,
  OrganizationPaymentConfigUpdateRequestBodySchema,
  BillingNotificationSettingsUpdateRequestBodySchema,
  AuditLogListRequestBodySchema,
  OrganizationIdSchema,
  OrganizationIdRequestBodySchema,
  OrganizationSemanticSearchEnablementUpdateRequestBodySchema,
  OrganizationOnboardingStatusUpdateRequestBodySchema,
  OrganizationOnboardingMobileHandoffEmailRequestBodySchema,
  OrganizationUpdateRequestBodySchema,
  OrganizationAgenticStatusUpdateRequestBodySchema,
  OrganizationCreateRequestBodySchema,
  ListOrganizationsByUserRequestBodySchema,
  OrganizationUsageRequestBodySchema,
  OrganizationDataWorkerUsageRequestBodySchema,
  ListOrganizationSummariesRequestBodySchema,
  DomainVerificationIdRequestBodySchema,
  PermissionIdRequestBodySchema,
  PermissionCreateSchema,
  PermissionDeleteUserFromWorkspaceRequestBodySchema,
  PermissionUpdateSchema,
  PermissionCheckRequestSchema,
  PermissionsCheckMultipleWorkspacesRequestSchema,
  UserIdRequestBodySchema,
  UserUpdateSchema,
  UserAuthIdRequestBodySchema,
  UserEmailRequestBodySchema,
  JobIdSchema,
  JobCreateSchema,
  JobListRequestBodySchema,
  JobListForWorkspacesRequestBodySchema,
  JobIdRequestBodySchema,
  SyncInputSchema,
  CatalogDiffSchema,
  ScopedResourceRequirementsSchema,
  ActorDefinitionRequestBodySchema,
  EmbeddedSourceOauthConsentRequestSchema,
  SourceOauthConsentRequestSchema,
  BuilderProjectOauthConsentRequestSchema,
  DestinationOauthConsentRequestSchema,
  CompleteConnectorBuilderProjectOauthRequestSchema,
  CompleteSourceOauthRequestSchema,
  RevokeSourceOauthTokensRequestSchema,
  SourceOAuthScopesRequestSchema,
  CompleteDestinationOAuthRequestSchema,
  SetInstancewideSourceOauthParamsRequestBodySchema,
  SetInstancewideDestinationOauthParamsRequestBodySchema,
  ActorTypeSchema,
  WebBackendValidateMappersRequestBodySchema,
  WebBackendConnectionListRequestBodySchema,
  WebBackendDescribeCronExpressionRequestBodySchema,
  AttemptNumberSchema,
  SaveStatsRequestBodySchema,
  SaveStreamAttemptMetadataRequestBodySchema,
  SaveAttemptSyncConfigRequestBodySchema,
  GetAttemptStatsRequestBodySchema,
  StreamStatusListRequestBodySchema,
  StreamStatusCreateRequestBodySchema,
  StreamStatusUpdateRequestBodySchema,
  InstanceConfigurationSetupRequestBodySchema,
  NotificationWebhookConfigValidationRequestBodySchema,
  JobRetryStateRequestBodySchema,
  ListWorkspacesInOrganizationRequestBodySchema,
  ListWorkspacesByUserRequestBodySchema,
  TagListRequestBodySchema,
  TagUpdateRequestBodySchema,
  TagDeleteRequestBodySchema,
  TagCreateRequestBodySchema,
  ConnectionJobRequestBodySchema,
  PersistCancelJobRequestBodySchema,
  SecretStorageCreateRequestBodySchema,
  SecretStorageListRequestBodySchema,
  CreateOrUpdateSecretsPersistenceConfigRequestBodySchema,
  SecretPersistenceConfigGetRequestBodySchema,
  SecretStorageIdRequestBodySchema,
  MigrateSecretStorageRequestBodySchema,
  ApplicationCreateSchema,
  ApplicationIdRequestBodySchema,
  ApplicationTokenRequestSchema,
  UserInvitationCreateRequestBodySchema,
  UserInvitationListRequestBodySchema,
  InviteCodeRequestBodySchema,
  UserInvitationCancelRequestBodySchema,
  FusionSearchRequestSchema,
  FusionConnectionBackfillRequestSchema,
  SourceExecuteRequestSchema,
  DestinationExecuteRequestSchema,
  GroupCreateSchema,
  GroupUpdateSchema,
  GroupIdRequestBodySchema,
  GroupMemberRequestBodySchema,
  GroupPermissionCreateSchema,
  GroupPermissionIdRequestBodySchema,
  DiagnosticReportRequestBodySchema,
  SignalInputSchema,
  DataplaneGroupCreateRequestBodySchema,
  DataplaneGroupUpdateRequestBodySchema,
  DataplaneGroupDeleteRequestBodySchema,
  DataplaneGroupListRequestBodySchema,
  DataWorkerAllocationListRequestBodySchema,
  DataWorkerAllocationGetRequestBodySchema,
  DataWorkerReallocateRequestBodySchema,
  DataWorkerAddCapacityRequestBodySchema,
  DataWorkerRemoveCapacityRequestBodySchema,
  DataplaneCreateRequestBodySchema,
  DataplaneUpdateRequestBodySchema,
  DataplaneDeleteRequestBodySchema,
  DataplaneListRequestBodySchema,
  DataplaneTokenRequestBodySchema,
  DataplaneSecretStoragesRequestBodySchema,
  DataplaneHeartbeatRequestBodySchema,
  DataplaneInitRequestBodySchema,
  ServiceAccountTokenRequestBodySchema,
  GetSSOConfigRequestBodySchema,
  CreateSSOConfigRequestBodySchema,
  DeleteSSOConfigRequestBodySchema,
  UpdateSSOCredentialsRequestBodySchema,
  ValidateSSOTokenRequestBodySchema,
  ActivateSSOConfigRequestBodySchema,
  EnableScimRequestBodySchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/sources/:sourceId/search',
    tbValidator('param', Type.Object({ sourceId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', FusionSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/:destinationId/search',
    tbValidator('param', Type.Object({ destinationId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', FusionSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:sourceId/search-status',
    tbValidator('param', Type.Object({ sourceId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/destinations/:destinationId/search-status',
    tbValidator('param', Type.Object({ destinationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:sourceId/enablement',
    tbValidator('param', Type.Object({ sourceId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sources/:sourceId/enablement',
    tbValidator('param', Type.Object({ sourceId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', FusionSourceEnablementUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/:sourceId/enablement',
    tbValidator('param', Type.Object({ sourceId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', FusionSourceEnablementCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sources/:sourceId/enablement',
    tbValidator('param', Type.Object({ sourceId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/destinations/:destinationId/enablement',
    tbValidator('param', Type.Object({ destinationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/destinations/:destinationId/enablement',
    tbValidator('param', Type.Object({ destinationId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', FusionDestinationEnablementUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/:destinationId/enablement',
    tbValidator('param', Type.Object({ destinationId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', FusionDestinationEnablementCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/destinations/:destinationId/enablement',
    tbValidator('param', Type.Object({ destinationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connections/:connectionId/enablement',
    tbValidator('param', Type.Object({ connectionId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/connections/:connectionId/enablement',
    tbValidator('param', Type.Object({ connectionId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', FusionConnectionEnablementUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/:connectionId/enablement',
    tbValidator('param', Type.Object({ connectionId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', FusionConnectionEnablementCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connections/:connectionId/enablement',
    tbValidator('param', Type.Object({ connectionId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/resolve_enablement_for_sync',
    tbValidator('json', FusionEnablementResolveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/:connectionId/backfill',
    tbValidator('param', Type.Object({ connectionId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', FusionConnectionBackfillRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/create', tbValidator('json', WorkspaceCreateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces/create_if_not_exist',
    tbValidator('json', WorkspaceCreateWithIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/delete', tbValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces/list_paginated',
    tbValidator('json', ListResourcesForWorkspacesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/list_by_organization_id',
    tbValidator('json', ListWorkspacesInOrganizationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/list_by_user_id',
    tbValidator('json', ListWorkspacesByUserRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_available_dbt_jobs',
    tbValidator('json', WorkspaceGetDbtJobsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/get', tbValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/workspaces/get_by_slug', tbValidator('json', SlugRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces/get_by_connection_id',
    tbValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_by_connection_id_with_tombstone',
    tbValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_organization_info',
    tbValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/update', tbValidator('json', WorkspaceUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/workspaces/update_name', tbValidator('json', WorkspaceUpdateNameSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces/update_organization',
    tbValidator('json', WorkspaceUpdateOrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/get_usage', tbValidator('json', WorkspaceUsageRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces/get_data_worker_availability',
    tbValidator('json', WorkspaceDataWorkerAvailabilityRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/tag_feedback_status_as_done',
    tbValidator('json', WorkspaceGiveFeedbackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/notifications/try', tbValidator('json', NotificationSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/notifications/try_webhook',
    tbValidator('json', NotificationWebhookConfigValidationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/update',
    tbValidator('json', SourceDefinitionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/source_definitions/list', (c) => { throw new Error('Not implemented') })
  .post('/v1/source_definitions/list_latest', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/source_definitions/get',
    tbValidator('json', SourceDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/delete',
    tbValidator('json', SourceDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/list_private',
    tbValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/list_for_workspace',
    tbValidator('json', WorkspaceIdActorDefinitionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/source_definitions/list_enterprise_source_stubs', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/source_definitions/list_enterprise_stubs_for_workspace',
    tbValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/create_custom',
    tbValidator('json', CustomSourceDefinitionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get_for_workspace',
    tbValidator('json', SourceDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get_for_scope',
    tbValidator('json', ActorDefinitionIdWithScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/grant_definition',
    tbValidator('json', ActorDefinitionIdWithScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/revoke_definition',
    tbValidator('json', ActorDefinitionIdWithScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definition_versions/get_for_source',
    tbValidator('json', SourceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definition_specifications/get',
    tbValidator('json', SourceDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definition_specifications/get_for_source',
    tbValidator('json', SourceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definition_versions/resolve',
    tbValidator('json', ResolveActorDefinitionVersionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definition_versions/get_default',
    tbValidator('json', GetActorDefinitionVersionDefaultRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definitions/create',
    tbValidator(
      'json',
      Type.Object({
        workspaceId: Type.Optional(WorkspaceIdSchema),
        scopeId: Type.Optional(ScopeIdSchema),
        scopeType: Type.Optional(ScopeTypeSchema),
        actorType: ActorTypeSchema,
        actorDefinition: ActorDefinitionSpecSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definitions/update',
    tbValidator(
      'json',
      Type.Object({
        actorDefinitionId: Type.String({
          format: 'uuid',
          description: 'The ID of the actor definition to update',
        }),
        actorType: ActorTypeSchema,
        name: Type.Optional(
          Type.String({ description: 'Optional name update (mainly for custom connectors)' }),
        ),
        dockerImageTag: Type.String({ description: 'The new docker image tag to update to' }),
        resourceRequirements: Type.Optional(ScopedResourceRequirementsSchema),
        workspaceId: WorkspaceIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definitions/finish',
    tbValidator('json', ActorDefinitionFinishRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definitions/result',
    tbValidator(
      'json',
      Type.Object({
        requestId: Type.String({
          description: 'The request ID returned from the create or update operation',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/declarative_source_definitions/create_manifest',
    tbValidator('json', DeclarativeSourceDefinitionCreateManifestRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/declarative_source_definitions/update_active_manifest',
    tbValidator('json', UpdateActiveManifestRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/declarative_source_definitions/list_manifests',
    tbValidator('json', ListDeclarativeManifestsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/create',
    tbValidator('json', ConnectorBuilderProjectWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/publish',
    tbValidator('json', ConnectorBuilderPublishRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/get_base_image',
    tbValidator('json', DeclarativeManifestRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/update',
    tbValidator('json', ExistingConnectorBuilderProjectWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/delete',
    tbValidator('json', ConnectorBuilderProjectIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/list',
    tbValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/get_with_manifest',
    tbValidator('json', ConnectorBuilderProjectIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/get_for_definition_id',
    tbValidator('json', BuilderProjectForDefinitionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/update_testing_values',
    tbValidator('json', ConnectorBuilderProjectTestingValuesUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/read_stream',
    tbValidator('json', ConnectorBuilderProjectStreamReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/full_resolve',
    tbValidator('json', ConnectorBuilderProjectFullResolveRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/resolve',
    tbValidator('json', ConnectorBuilderProjectResolveRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/capabilities',
    tbValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/fork',
    tbValidator('json', ConnectorBuilderProjectForkRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/contribute/check',
    tbValidator('json', CheckContributionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/contribute/generate',
    tbValidator('json', GenerateContributionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_assist/process',
    tbValidator('json', AssistV1ProcessRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_assist/warm',
    tbValidator('json', AssistV1ProcessRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_documentation/get',
    tbValidator('json', ConnectorDocumentationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sources/create', tbValidator('json', SourceCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sources/update', tbValidator('json', SourceUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sources/partial_update', tbValidator('json', PartialSourceUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sources/upgrade_version', tbValidator('json', SourceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/list',
    tbValidator('json', ActorListCursorPaginatedRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/list_paginated',
    tbValidator('json', ListResourcesForWorkspacesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sources/get', tbValidator('json', SourceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/get_with_metadata',
    tbValidator('json', SourceIdWithSecretCoordinatesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/most_recent_source_actor_catalog',
    tbValidator('json', SourceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sources/search', tbValidator('json', SourceSearchSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sources/delete', tbValidator('json', SourceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/workspaces/:workspaceId/skills/docs',
    tbValidator('param', Type.Object({ workspaceId: Type.String() })),
    tbValidator('query', Type.Object({ id: Type.String(), section: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/:destinationId/execute',
    tbValidator('param', Type.Object({ destinationId: Type.String() })),
    tbValidator('json', DestinationExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/:sourceId/execute',
    tbValidator('param', Type.Object({ sourceId: Type.String() })),
    tbValidator('json', SourceExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sources/check_connection', tbValidator('json', SourceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/check_connection_for_update',
    tbValidator('json', SourceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/discover_schema',
    tbValidator('json', SourceDiscoverSchemaRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/apply_schema_changes',
    tbValidator('json', SourceAutoPropagateChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/write_discover_catalog_result',
    tbValidator('json', SourceDiscoverSchemaWriteRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/write_discover_catalog_result',
    tbValidator('json', DestinationDiscoverSchemaWriteRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/update',
    tbValidator('json', DestinationDefinitionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destination_definitions/list', (c) => { throw new Error('Not implemented') })
  .post('/v1/destination_definitions/list_latest', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/destination_definitions/get',
    tbValidator('json', DestinationDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/delete',
    tbValidator('json', DestinationDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list_private',
    tbValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list_for_workspace',
    tbValidator('json', WorkspaceIdActorDefinitionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list_enterprise_stubs_for_workspace',
    tbValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/create_custom',
    tbValidator('json', CustomDestinationDefinitionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get_for_workspace',
    tbValidator('json', DestinationDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get_for_scope',
    tbValidator('json', ActorDefinitionIdWithScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/grant_definition',
    tbValidator('json', ActorDefinitionIdWithScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/revoke_definition',
    tbValidator('json', ActorDefinitionIdWithScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definition_versions/get_for_destination',
    tbValidator('json', DestinationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definition_specifications/get',
    tbValidator('json', DestinationDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definition_specifications/get_for_destination',
    tbValidator('json', DestinationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destinations/create', tbValidator('json', DestinationCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/destinations/update', tbValidator('json', DestinationUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/destinations/partial_update',
    tbValidator('json', PartialDestinationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/upgrade_version',
    tbValidator('json', DestinationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/list',
    tbValidator('json', ActorListCursorPaginatedRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/list_paginated',
    tbValidator('json', ListResourcesForWorkspacesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destinations/get', tbValidator('json', DestinationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/destinations/discover_schema',
    tbValidator('json', DestinationDiscoverSchemaRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/get_catalog_for_connection',
    tbValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destinations/search', tbValidator('json', DestinationSearchSchema), (c) => { throw new Error('Not implemented') })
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
  .post('/v1/destinations/delete', tbValidator('json', DestinationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/create', tbValidator('json', ConnectionCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/update', tbValidator('json', ConnectionUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/connections/update_with_reason',
    tbValidator('json', ConnectionUpdateWithReasonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/connections/list', tbValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/connections/list_paginated',
    tbValidator('json', ListConnectionsForWorkspacesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/connections/list_all', tbValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/connections/status',
    tbValidator('json', ConnectionStatusesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/sync_progress',
    tbValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/history/uptime',
    tbValidator('json', ConnectionUptimeHistoryRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/history/data',
    tbValidator('json', ConnectionDataHistoryRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/stream_history',
    tbValidator('json', ConnectionStreamHistoryRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/get',
    tbValidator('json', ConnectionEventIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/list',
    tbValidator('json', ConnectionEventsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/list_minimal',
    tbValidator('json', ConnectionEventsListMinimalRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/backfill',
    tbValidator('json', ConnectionEventsBackfillRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/list_for_job',
    tbValidator('json', JobIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/last_job_per_stream',
    tbValidator('json', ConnectionLastJobPerStreamRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/connections/get', tbValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/connections/getForJob',
    tbValidator('json', ConnectionAndJobIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/list_by_actor_definition',
    tbValidator('json', ActorDefinitionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/apply_schema_changes',
    tbValidator('json', ConnectionAutoPropagateSchemaChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/postprocess_discovered_catalog',
    tbValidator('json', PostprocessDiscoveredCatalogRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/get_context',
    tbValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/state/get', tbValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/state/create_or_update',
    tbValidator('json', ConnectionStateCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/state/create_or_update_safe',
    tbValidator('json', ConnectionStateCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/connections/search', tbValidator('json', ConnectionSearchSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/delete', tbValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/sync', tbValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/reset', tbValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/clear', tbValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/connections/auto_disable',
    tbValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/clear/stream',
    tbValidator('json', ConnectionStreamRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/reset/stream',
    tbValidator('json', ConnectionStreamRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/refresh',
    tbValidator('json', ConnectionStreamRefreshRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/operations/check', tbValidator('json', OperatorConfigurationSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/create', tbValidator('json', OperationCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/update', tbValidator('json', OperationUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/list', tbValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/get', tbValidator('json', OperationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/delete', tbValidator('json', OperationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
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
    '/v1/scheduler/destinations/check_connection',
    tbValidator('json', DestinationCoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/oauth_params/create',
    tbValidator('json', SetInstancewideSourceOauthParamsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/get_consent_url',
    tbValidator('json', SourceOauthConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/get_embedded_consent_url',
    tbValidator('json', EmbeddedSourceOauthConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/get_oauth_consent_url',
    tbValidator('json', BuilderProjectOauthConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/complete_oauth',
    tbValidator('json', CompleteSourceOauthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/complete_oauth',
    tbValidator('json', CompleteConnectorBuilderProjectOauthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/revoke',
    tbValidator('json', RevokeSourceOauthTokensRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/get_scopes',
    tbValidator('json', SourceOAuthScopesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/get_consent_url',
    tbValidator('json', DestinationOauthConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/complete_oauth',
    tbValidator('json', CompleteDestinationOAuthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/oauth_params/create',
    tbValidator('json', SetInstancewideDestinationOauthParamsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/web_backend/check_updates', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/web_backend/mappers/validate',
    tbValidator('json', WebBackendValidateMappersRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/list',
    tbValidator('json', WebBackendConnectionListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/status_counts',
    tbValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/get',
    tbValidator('json', WebBackendConnectionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/create',
    tbValidator('json', WebBackendConnectionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/update',
    tbValidator('json', WebBackendConnectionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/describe_cron_expression',
    tbValidator('json', WebBackendDescribeCronExpressionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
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
  .get('/v1/web_backend/config', (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/create', tbValidator('json', JobCreateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jobs/job_success_with_attempt_number',
    tbValidator(
      'json',
      Type.Object({
        jobId: JobIdSchema,
        attemptNumber: AttemptNumberSchema,
        connectionId: ConnectionIdSchema,
        standardSyncOutput: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'Absent when the attempt produced no output; the attempt still succeeds.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jobs/list', tbValidator('json', JobListRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jobs/list_for_workspaces',
    tbValidator('json', JobListForWorkspacesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jobs/get', tbValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jobs/get_last_replication_job',
    tbValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_last_replication_job_with_cancel',
    tbValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jobs/get_without_logs', tbValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/get_light', tbValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/cancel', tbValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/get_debug_info', tbValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/get_input', tbValidator('json', SyncInputSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/fail_non_terminal', tbValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jobs/reportJobStart',
    tbValidator('json', Type.Object({ jobId: JobIdSchema, connectionId: ConnectionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/setJobQueued',
    tbValidator('json', Type.Object({ jobId: JobIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/cancelQueuedJob',
    tbValidator('json', Type.Object({ jobId: JobIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/checkDataWorkerCapacity',
    tbValidator(
      'json',
      Type.Object({
        jobId: JobIdSchema,
        connectionId: ConnectionIdSchema,
        organizationId: OrganizationIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/getWebhookConfig',
    tbValidator('json', Type.Object({ jobId: Type.Integer() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/job_failure',
    tbValidator(
      'json',
      Type.Object({
        jobId: JobIdSchema,
        attemptNumber: AttemptNumberSchema,
        connectionId: ConnectionIdSchema,
        reason: Type.String({ description: 'Reason of the failure' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/delete_stream_reset_records',
    tbValidator('json', Type.Object({ connectionId: ConnectionIdSchema, jobId: JobIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jobs/explain', tbValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/evaluate_outlier', tbValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/finalize', tbValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/users/get', tbValidator('json', UserIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/users/get_by_auth_id', tbValidator('json', UserAuthIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/users/get_by_email', tbValidator('json', UserEmailRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/users/get_or_create_by_auth_id',
    tbValidator('json', UserAuthIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/users/update', tbValidator('json', UserUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/users/delete', tbValidator('json', UserIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/users/list_access_info_by_workspace_id',
    tbValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/list_by_organization_id',
    tbValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/users/list_instance_admin', (c) => { throw new Error('Not implemented') })
  .post('/v1/permissions/create', tbValidator('json', PermissionCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/permissions/get', tbValidator('json', PermissionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/permissions/check', tbValidator('json', PermissionCheckRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/permissions/check_multiple_workspaces',
    tbValidator('json', PermissionsCheckMultipleWorkspacesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/permissions/update', tbValidator('json', PermissionUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/secrets_persistence_config/get',
    tbValidator('json', SecretPersistenceConfigGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secrets_persistence_config/create_or_update',
    tbValidator('json', CreateOrUpdateSecretsPersistenceConfigRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secret_storage/create',
    tbValidator('json', SecretStorageCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secret_storage/list',
    tbValidator('json', SecretStorageListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secret_storage/delete',
    tbValidator('json', SecretStorageIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/secret_storage/get', tbValidator('json', SecretStorageIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/secret_storage/migrate',
    tbValidator('json', MigrateSecretStorageRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/permissions/delete', tbValidator('json', PermissionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/permissions/delete_user_from_workspace',
    tbValidator('json', PermissionDeleteUserFromWorkspaceRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/permissions/list_by_user', tbValidator('json', UserIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/health', (c) => { throw new Error('Not implemented') })
  .get('/v1/openapi', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/attempt/create_new_attempt_number',
    tbValidator('json', Type.Object({ jobId: JobIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/save_stream_metadata',
    tbValidator('json', SaveStreamAttemptMetadataRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/attempt/save_stats', tbValidator('json', SaveStatsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/attempt/save_sync_config',
    tbValidator('json', SaveAttemptSyncConfigRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/fail',
    tbValidator(
      'json',
      Type.Object({
        jobId: JobIdSchema,
        attemptNumber: AttemptNumberSchema,
        failureSummary: Type.Optional(
          Type.Object({}, { description: 'Attempt failure summary serialized as a raw object' }),
        ),
        standardSyncOutput: Type.Optional(
          Type.Object({}, { description: 'Sync output serialized as a raw object' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/get_combined_stats',
    tbValidator('json', GetAttemptStatsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/attempt/get_for_job', tbValidator('json', GetAttemptStatsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/stream_statuses/list',
    tbValidator('json', StreamStatusListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream_statuses/latest_per_run_state',
    tbValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream_statuses/create',
    tbValidator('json', StreamStatusCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream_statuses/update',
    tbValidator('json', StreamStatusUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/instance_configuration', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/instance_configuration/setup',
    tbValidator('json', InstanceConfigurationSetupRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/retry_states/create_or_update',
    tbValidator('json', JobRetryStateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jobs/retry_states/get', tbValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jobs/did_previous_job_succeed',
    tbValidator('json', ConnectionJobRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/persist_cancellation',
    tbValidator('json', PersistCancelJobRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/customer_portal',
    tbValidator('json', CustomerPortalRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/backfill_usage',
    tbValidator('json', BillingBackfillUsageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/billing/handle_webhook', tbValidator('json', BillingEventSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/billing/list_invoices',
    tbValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/payment_information',
    tbValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscription_info',
    tbValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/billing/trial_status', tbValidator('json', OrganizationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/billing/cancel_subscription',
    tbValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/unschedule_cancel_subscription',
    tbValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/unschedule_plan_change',
    tbValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/billing/disable_delinquent_workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/billing/notification_settings/get',
    tbValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/notification_settings/update',
    tbValidator('json', BillingNotificationSettingsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organization_payment_config/:organizationId',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organization_payment_config',
    tbValidator('json', OrganizationPaymentConfigUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organization_payment_config/:organizationId/end_grace_period',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/organizations/get', tbValidator('json', OrganizationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/organizations/get_semantic_search_enablement',
    tbValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/update_semantic_search_enablement',
    tbValidator('json', OrganizationSemanticSearchEnablementUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/onboarding/update',
    tbValidator('json', OrganizationOnboardingStatusUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/onboarding/send_mobile_handoff_email',
    tbValidator('json', OrganizationOnboardingMobileHandoffEmailRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/create',
    tbValidator('json', OrganizationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/update',
    tbValidator('json', OrganizationUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/agentic_status',
    tbValidator('json', OrganizationAgenticStatusUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/organizations/delete', tbValidator('json', OrganizationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/organizations/list_by_user_id',
    tbValidator('json', ListOrganizationsByUserRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/get_usage',
    tbValidator('json', OrganizationUsageRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/get_data_worker_usage',
    tbValidator('json', OrganizationDataWorkerUsageRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/list_summaries',
    tbValidator('json', ListOrganizationSummariesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/get_organization_info',
    tbValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/groups/list', tbValidator('json', OrganizationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/groups/get', tbValidator('json', GroupIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/groups/create', tbValidator('json', GroupCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/groups/update', tbValidator('json', GroupUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/groups/delete', tbValidator('json', GroupIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/groups/list_members', tbValidator('json', GroupIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/groups/add_member', tbValidator('json', GroupMemberRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/groups/remove_member', tbValidator('json', GroupMemberRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/group_permissions/list', tbValidator('json', GroupIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/group_permissions/create', tbValidator('json', GroupPermissionCreateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/group_permissions/delete',
    tbValidator('json', GroupPermissionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/domain_verifications/list_pending', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/domain_verifications/check',
    tbValidator('json', DomainVerificationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/deployment/metadata', (c) => { throw new Error('Not implemented') })
  .post('/v1/applications/list', (c) => { throw new Error('Not implemented') })
  .post('/v1/applications/delete', tbValidator('json', ApplicationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/applications/create', tbValidator('json', ApplicationCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/applications/token', tbValidator('json', ApplicationTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/scoped_configuration/list',
    tbValidator('json', ScopedConfigurationListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/get_context',
    tbValidator('json', ScopedConfigurationContextRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/create',
    tbValidator('json', ScopedConfigurationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/get',
    tbValidator('json', ScopedConfigurationReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/update',
    tbValidator('json', ScopedConfigurationUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/delete',
    tbValidator('json', ScopedConfigurationDeleteRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/list',
    tbValidator('json', ConnectorRolloutListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/list_by_actor_definition_id',
    tbValidator('json', ConnectorRolloutListByActorDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/connector_rollout/list_all', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/connector_rollout/get',
    tbValidator('json', ConnectorRolloutReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/get_actor_sync_info',
    tbValidator('json', ConnectorRolloutGetActorSyncInfoRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/start',
    tbValidator('json', ConnectorRolloutStartRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/rollout',
    tbValidator('json', ConnectorRolloutRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/update_state',
    tbValidator('json', ConnectorRolloutUpdateStateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/finalize',
    tbValidator('json', ConnectorRolloutFinalizeRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/manual_start',
    tbValidator('json', ConnectorRolloutManualStartRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/manual_rollout',
    tbValidator('json', ConnectorRolloutManualRolloutRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/manual_finalize',
    tbValidator('json', ConnectorRolloutManualFinalizeRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/manual_pause',
    tbValidator('json', ConnectorRolloutUpdateStateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/entitlements/is_entitled',
    tbValidator('json', OrganizationIsEntitledRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/entitlements/get_entitlements',
    tbValidator('json', GetEntitlementsByOrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/entitlements/list_plans', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/entitlements/update_plan',
    tbValidator('json', UpdateOrganizationEntitlementPlanRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user_invitations/create',
    tbValidator('json', UserInvitationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user_invitations/by_code/:inviteCode',
    tbValidator('param', Type.Object({ inviteCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user_invitations/list_pending',
    tbValidator('json', UserInvitationListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/user_invitations/accept', tbValidator('json', InviteCodeRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/user_invitations/decline', tbValidator('json', InviteCodeRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/user_invitations/cancel',
    tbValidator('json', UserInvitationCancelRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/tags/list', tbValidator('json', TagListRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/tags/update', tbValidator('json', TagUpdateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/tags/delete', tbValidator('json', TagDeleteRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/tags/create', tbValidator('json', TagCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/diagnostic_tool/generate_report',
    tbValidator('json', DiagnosticReportRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/signal', tbValidator('json', SignalInputSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/catalogs/diff',
    tbValidator(
      'json',
      Type.Object({
        current_catalog_id: Type.String({
          format: 'uuid',
          description: 'The ID of the current catalog',
        }),
        new_catalog_id: Type.String({ format: 'uuid', description: 'The ID of the new catalog' }),
        connection_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'Optional connection ID for additional workspace validation and breaking change detection based on configured streams',
          }),
        ),
        persist_changes: Type.Optional(
          Type.Boolean({
            description:
              'If true, persist the catalog changes to the connection (requires connection_id and WORKSPACE_EDITOR role). Updates breakingChange flag and status (set to INACTIVE if breaking change detected or if nonBreakingChangesPreference is DISABLE and there are any changes). Does not update sourceCatalogId or syncCatalog.',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/run/check',
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({ description: 'a command id which acts as an idempotency key.' }),
        workspace_id: Type.Optional(Type.String({ format: 'uuid' })),
        actor_id: Type.Optional(Type.String({ format: 'uuid' })),
        actor_definition_id: Type.Optional(Type.String({ format: 'uuid' })),
        config: Type.Optional(Type.Object({})),
        job_id: Type.Optional(Type.String({ description: 'internal usage' })),
        attempt_number: Type.Optional(AttemptNumberSchema),
        priority: Type.Optional(Type.String({ description: 'internal usage' })),
        signal_input: Type.Optional(Type.String({ description: 'internal usage' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/run/discover',
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({ description: 'a command id which acts as an idempotency key.' }),
        actor_id: Type.String({ format: 'uuid' }),
        jobId: Type.Optional(Type.String({ description: 'internal usage' })),
        attemptNumber: Type.Optional(AttemptNumberSchema),
        priority: Type.Optional(Type.String({ description: 'internal usage' })),
        signal_input: Type.Optional(Type.String({ description: 'internal usage' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/run/connect',
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({ description: 'a command id which acts as an idempotency key.' }),
        workspace_id: Type.String({ format: 'uuid' }),
        host: Type.String({ minLength: 1, maxLength: 253 }),
        port: Type.Integer({ minimum: 1, maximum: 65535 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/run/replicate',
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({ description: 'a command id which acts as an idempotency key.' }),
        connection_id: Type.String({ format: 'uuid' }),
        job_id: Type.String({ description: 'internal usage' }),
        attempt_number: AttemptNumberSchema,
        applied_catalog_diff: Type.Optional(CatalogDiffSchema),
        signal_input: Type.Optional(Type.String({ description: 'internal usage' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/run/spec',
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({ description: 'a command id which acts as an idempotency key.' }),
        workspace_id: Type.String({ format: 'uuid' }),
        docker_image: Type.Optional(
          Type.String({ description: 'the docker image (without tag) for a custom connector' }),
        ),
        docker_image_tag: Type.String({ description: 'the docker image tag' }),
        actor_definition_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'the actor definition id for a registered connector',
          }),
        ),
        signal_input: Type.Optional(Type.String({ description: 'internal usage' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/output/check',
    tbValidator(
      'json',
      Type.Object({
        id: Type.String(),
        with_logs: Type.Optional(Type.Boolean({ default: false })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/output/connect',
    tbValidator('json', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/output/discover',
    tbValidator(
      'json',
      Type.Object({
        id: Type.String(),
        with_logs: Type.Optional(Type.Boolean({ default: false })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/output/replicate',
    tbValidator('json', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/output/spec',
    tbValidator(
      'json',
      Type.Object({
        id: Type.String(),
        with_logs: Type.Optional(Type.Boolean({ default: false })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/commands/status', tbValidator('json', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/v1/commands/get', tbValidator('json', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/v1/commands/cancel', tbValidator('json', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workload_output/write',
    tbValidator('json', Type.Object({ workloadId: Type.String(), output: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane_group/create',
    tbValidator('json', DataplaneGroupCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane_group/update',
    tbValidator('json', DataplaneGroupUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane_group/delete',
    tbValidator('json', DataplaneGroupDeleteRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane_group/list',
    tbValidator('json', DataplaneGroupListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/list',
    tbValidator('json', DataWorkerAllocationListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/get',
    tbValidator('json', DataWorkerAllocationGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/reallocate',
    tbValidator('json', DataWorkerReallocateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/add_capacity',
    tbValidator('json', DataWorkerAddCapacityRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/remove_capacity',
    tbValidator('json', DataWorkerRemoveCapacityRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/dataplanes/create', tbValidator('json', DataplaneCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/dataplanes/update', tbValidator('json', DataplaneUpdateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/dataplanes/delete', tbValidator('json', DataplaneDeleteRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/dataplanes/list', tbValidator('json', DataplaneListRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/dataplanes/token',
    tbValidator(
      'header',
      Type.Object({ 'x-airbyte-diagnostics-dataplane-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', DataplaneTokenRequestBodySchema),
    tbValidator('form', DataplaneTokenRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/heartbeat',
    tbValidator('header', Type.Object({ 'x-airbyte-version': Type.Optional(Type.String()) })),
    tbValidator('json', DataplaneHeartbeatRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/secret_storages/list',
    tbValidator('json', DataplaneSecretStoragesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/dataplanes/health', tbValidator('json', OrganizationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/dataplanes/initialize',
    tbValidator('header', Type.Object({ 'x-airbyte-version': Type.Optional(Type.String()) })),
    tbValidator('json', DataplaneInitRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sso_config/get', tbValidator('json', GetSSOConfigRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sso_config/create', tbValidator('json', CreateSSOConfigRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sso_config/delete', tbValidator('json', DeleteSSOConfigRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sso_config/update_credentials',
    tbValidator('json', UpdateSSOCredentialsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sso_config/activate',
    tbValidator('json', ActivateSSOConfigRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sso_config/validate_token',
    tbValidator('json', ValidateSSOTokenRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/scim_config/get', tbValidator('json', OrganizationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/scim_config/enable', tbValidator('json', EnableScimRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/scim_config/rotate_token',
    tbValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/scim_config/disable', tbValidator('json', OrganizationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/audit_logs/list', tbValidator('json', AuditLogListRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/service_accounts/token',
    tbValidator('json', ServiceAccountTokenRequestBodySchema),
    tbValidator('form', ServiceAccountTokenRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/create',
    tbValidator('json', DomainVerificationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/list',
    tbValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/delete',
    tbValidator('json', DomainVerificationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/reset',
    tbValidator('json', DomainVerificationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/airbyte_releases/create',
    tbValidator('json', AirbyteReleaseCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/create',
    tbValidator('json', PrivateLinkCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private_link/list', tbValidator('json', PrivateLinkListRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/private_link/delete', tbValidator('json', PrivateLinkIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private_link/get',
    tbValidator('json', PrivateLinkInternalIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/update',
    tbValidator('json', PrivateLinkUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/list_by_status',
    tbValidator('json', PrivateLinkListByStatusRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/tool_calls/usage',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
