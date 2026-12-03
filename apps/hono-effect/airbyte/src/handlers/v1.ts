import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FusionSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/:destinationId/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FusionSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:sourceId/search-status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/destinations/:destinationId/search-status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:sourceId/enablement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sources/:sourceId/enablement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FusionSourceEnablementUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/:sourceId/enablement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FusionSourceEnablementCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sources/:sourceId/enablement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/destinations/:destinationId/enablement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/destinations/:destinationId/enablement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FusionDestinationEnablementUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/:destinationId/enablement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FusionDestinationEnablementCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/destinations/:destinationId/enablement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connections/:connectionId/enablement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/connections/:connectionId/enablement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FusionConnectionEnablementUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/:connectionId/enablement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FusionConnectionEnablementCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connections/:connectionId/enablement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/resolve_enablement_for_sync',
    sValidator('json', Schema.toStandardSchemaV1(FusionEnablementResolveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/:connectionId/backfill',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FusionConnectionBackfillRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/create',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/create_if_not_exist',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceCreateWithIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/delete',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/list_paginated',
    sValidator('json', Schema.toStandardSchemaV1(ListResourcesForWorkspacesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/list_by_organization_id',
    sValidator('json', Schema.toStandardSchemaV1(ListWorkspacesInOrganizationRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/list_by_user_id',
    sValidator('json', Schema.toStandardSchemaV1(ListWorkspacesByUserRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_available_dbt_jobs',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceGetDbtJobsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_by_slug',
    sValidator('json', Schema.toStandardSchemaV1(SlugRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_by_connection_id',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_by_connection_id_with_tombstone',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_organization_info',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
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
  .post(
    '/v1/workspaces/update_organization',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceUpdateOrganizationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_usage',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceUsageRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_data_worker_availability',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceDataWorkerAvailabilityRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/tag_feedback_status_as_done',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceGiveFeedbackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/try',
    sValidator('json', Schema.toStandardSchemaV1(NotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/try_webhook',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(NotificationWebhookConfigValidationRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/update',
    sValidator('json', Schema.toStandardSchemaV1(SourceDefinitionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/source_definitions/list', (c) => { throw new Error('Not implemented') })
  .post('/v1/source_definitions/list_latest', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/source_definitions/get',
    sValidator('json', Schema.toStandardSchemaV1(SourceDefinitionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/delete',
    sValidator('json', Schema.toStandardSchemaV1(SourceDefinitionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/list_private',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/list_for_workspace',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdActorDefinitionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/source_definitions/list_enterprise_source_stubs', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/source_definitions/list_enterprise_stubs_for_workspace',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/create_custom',
    sValidator('json', Schema.toStandardSchemaV1(CustomSourceDefinitionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get_for_workspace',
    sValidator('json', Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get_for_scope',
    sValidator('json', Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/grant_definition',
    sValidator('json', Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/revoke_definition',
    sValidator('json', Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definition_versions/get_for_source',
    sValidator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definition_specifications/get',
    sValidator('json', Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definition_specifications/get_for_source',
    sValidator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definition_versions/resolve',
    sValidator('json', Schema.toStandardSchemaV1(ResolveActorDefinitionVersionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definition_versions/get_default',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(GetActorDefinitionVersionDefaultRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definitions/create',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.optionalKey(WorkspaceIdSchema),
          scopeId: Schema.optionalKey(ScopeIdSchema),
          scopeType: Schema.optionalKey(ScopeTypeSchema),
          actorType: ActorTypeSchema,
          actorDefinition: ActorDefinitionSpecSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definitions/update',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actorDefinitionId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The ID of the actor definition to update',
          }),
          actorType: ActorTypeSchema,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional name update (mainly for custom connectors)',
            }),
          ),
          dockerImageTag: Schema.String.annotate({
            description: 'The new docker image tag to update to',
          }),
          resourceRequirements: Schema.optionalKey(ScopedResourceRequirementsSchema),
          workspaceId: WorkspaceIdSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definitions/finish',
    sValidator('json', Schema.toStandardSchemaV1(ActorDefinitionFinishRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definitions/result',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.String.annotate({
            description: 'The request ID returned from the create or update operation',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/declarative_source_definitions/create_manifest',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(DeclarativeSourceDefinitionCreateManifestRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/declarative_source_definitions/update_active_manifest',
    sValidator('json', Schema.toStandardSchemaV1(UpdateActiveManifestRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/declarative_source_definitions/list_manifests',
    sValidator('json', Schema.toStandardSchemaV1(ListDeclarativeManifestsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/create',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorBuilderProjectWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/publish',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorBuilderPublishRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/get_base_image',
    sValidator('json', Schema.toStandardSchemaV1(DeclarativeManifestRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/update',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ExistingConnectorBuilderProjectWithWorkspaceIdSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/delete',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorBuilderProjectIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/list',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/get_with_manifest',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorBuilderProjectIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/get_for_definition_id',
    sValidator('json', Schema.toStandardSchemaV1(BuilderProjectForDefinitionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/update_testing_values',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorBuilderProjectTestingValuesUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/read_stream',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ConnectorBuilderProjectStreamReadRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/full_resolve',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ConnectorBuilderProjectFullResolveRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/resolve',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorBuilderProjectResolveRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/capabilities',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/fork',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorBuilderProjectForkRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/contribute/check',
    sValidator('json', Schema.toStandardSchemaV1(CheckContributionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/contribute/generate',
    sValidator('json', Schema.toStandardSchemaV1(GenerateContributionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_assist/process',
    sValidator('json', Schema.toStandardSchemaV1(AssistV1ProcessRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_assist/warm',
    sValidator('json', Schema.toStandardSchemaV1(AssistV1ProcessRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_documentation/get',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorDocumentationRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/create',
    sValidator('json', Schema.toStandardSchemaV1(SourceCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/update',
    sValidator('json', Schema.toStandardSchemaV1(SourceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/partial_update',
    sValidator('json', Schema.toStandardSchemaV1(PartialSourceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/upgrade_version',
    sValidator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/list',
    sValidator('json', Schema.toStandardSchemaV1(ActorListCursorPaginatedRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/list_paginated',
    sValidator('json', Schema.toStandardSchemaV1(ListResourcesForWorkspacesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/get',
    sValidator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/get_with_metadata',
    sValidator('json', Schema.toStandardSchemaV1(SourceIdWithSecretCoordinatesRequestBodySchema)),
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
    '/v1/sources/delete',
    sValidator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId/skills/docs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, section: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/:destinationId/execute',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DestinationExecuteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/:sourceId/execute',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SourceExecuteRequestSchema)),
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
    '/v1/sources/discover_schema',
    sValidator('json', Schema.toStandardSchemaV1(SourceDiscoverSchemaRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/apply_schema_changes',
    sValidator('json', Schema.toStandardSchemaV1(SourceAutoPropagateChangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/write_discover_catalog_result',
    sValidator('json', Schema.toStandardSchemaV1(SourceDiscoverSchemaWriteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/write_discover_catalog_result',
    sValidator('json', Schema.toStandardSchemaV1(DestinationDiscoverSchemaWriteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/update',
    sValidator('json', Schema.toStandardSchemaV1(DestinationDefinitionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destination_definitions/list', (c) => { throw new Error('Not implemented') })
  .post('/v1/destination_definitions/list_latest', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/destination_definitions/get',
    sValidator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/delete',
    sValidator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list_private',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list_for_workspace',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdActorDefinitionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list_enterprise_stubs_for_workspace',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/create_custom',
    sValidator('json', Schema.toStandardSchemaV1(CustomDestinationDefinitionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get_for_workspace',
    sValidator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get_for_scope',
    sValidator('json', Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/grant_definition',
    sValidator('json', Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/revoke_definition',
    sValidator('json', Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definition_versions/get_for_destination',
    sValidator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definition_specifications/get',
    sValidator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definition_specifications/get_for_destination',
    sValidator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/create',
    sValidator('json', Schema.toStandardSchemaV1(DestinationCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/update',
    sValidator('json', Schema.toStandardSchemaV1(DestinationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/partial_update',
    sValidator('json', Schema.toStandardSchemaV1(PartialDestinationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/upgrade_version',
    sValidator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/list',
    sValidator('json', Schema.toStandardSchemaV1(ActorListCursorPaginatedRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/list_paginated',
    sValidator('json', Schema.toStandardSchemaV1(ListResourcesForWorkspacesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/get',
    sValidator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/discover_schema',
    sValidator('json', Schema.toStandardSchemaV1(DestinationDiscoverSchemaRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/get_catalog_for_connection',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/search',
    sValidator('json', Schema.toStandardSchemaV1(DestinationSearchSchema)),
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
    '/v1/destinations/delete',
    sValidator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/create',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/update',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/update_with_reason',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionUpdateWithReasonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/list',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/list_paginated',
    sValidator('json', Schema.toStandardSchemaV1(ListConnectionsForWorkspacesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/list_all',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/status',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionStatusesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/sync_progress',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/history/uptime',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionUptimeHistoryRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/history/data',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionDataHistoryRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/stream_history',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionStreamHistoryRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/get',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionEventIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/list',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionEventsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/list_minimal',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionEventsListMinimalRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/backfill',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionEventsBackfillRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/list_for_job',
    sValidator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/last_job_per_stream',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionLastJobPerStreamRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/get',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/getForJob',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionAndJobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/list_by_actor_definition',
    sValidator('json', Schema.toStandardSchemaV1(ActorDefinitionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/apply_schema_changes',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionAutoPropagateSchemaChangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/postprocess_discovered_catalog',
    sValidator('json', Schema.toStandardSchemaV1(PostprocessDiscoveredCatalogRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/get_context',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/state/get',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/state/create_or_update',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionStateCreateOrUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/state/create_or_update_safe',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionStateCreateOrUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/search',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/delete',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/sync',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/reset',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/clear',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/auto_disable',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/clear/stream',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionStreamRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/reset/stream',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionStreamRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/refresh',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionStreamRefreshRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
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
    '/v1/operations/update',
    sValidator('json', Schema.toStandardSchemaV1(OperationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/list',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/get',
    sValidator('json', Schema.toStandardSchemaV1(OperationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/delete',
    sValidator('json', Schema.toStandardSchemaV1(OperationIdRequestBodySchema)),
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
    '/v1/scheduler/destinations/check_connection',
    sValidator('json', Schema.toStandardSchemaV1(DestinationCoreConfigSchema)),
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
    '/v1/source_oauths/get_consent_url',
    sValidator('json', Schema.toStandardSchemaV1(SourceOauthConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/get_embedded_consent_url',
    sValidator('json', Schema.toStandardSchemaV1(EmbeddedSourceOauthConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/get_oauth_consent_url',
    sValidator('json', Schema.toStandardSchemaV1(BuilderProjectOauthConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/complete_oauth',
    sValidator('json', Schema.toStandardSchemaV1(CompleteSourceOauthRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/complete_oauth',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(CompleteConnectorBuilderProjectOauthRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/revoke',
    sValidator('json', Schema.toStandardSchemaV1(RevokeSourceOauthTokensRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/get_scopes',
    sValidator('json', Schema.toStandardSchemaV1(SourceOAuthScopesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/get_consent_url',
    sValidator('json', Schema.toStandardSchemaV1(DestinationOauthConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/complete_oauth',
    sValidator('json', Schema.toStandardSchemaV1(CompleteDestinationOAuthRequestSchema)),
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
  .post('/v1/web_backend/check_updates', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/web_backend/mappers/validate',
    sValidator('json', Schema.toStandardSchemaV1(WebBackendValidateMappersRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/list',
    sValidator('json', Schema.toStandardSchemaV1(WebBackendConnectionListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/status_counts',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/get',
    sValidator('json', Schema.toStandardSchemaV1(WebBackendConnectionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/create',
    sValidator('json', Schema.toStandardSchemaV1(WebBackendConnectionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/update',
    sValidator('json', Schema.toStandardSchemaV1(WebBackendConnectionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/describe_cron_expression',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(WebBackendDescribeCronExpressionRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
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
  .get('/v1/web_backend/config', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jobs/create',
    sValidator('json', Schema.toStandardSchemaV1(JobCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/job_success_with_attempt_number',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: JobIdSchema,
          attemptNumber: AttemptNumberSchema,
          connectionId: ConnectionIdSchema,
          standardSyncOutput: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Absent when the attempt produced no output; the attempt still succeeds.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/list',
    sValidator('json', Schema.toStandardSchemaV1(JobListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/list_for_workspaces',
    sValidator('json', Schema.toStandardSchemaV1(JobListForWorkspacesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get',
    sValidator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_last_replication_job',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_last_replication_job_with_cancel',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_without_logs',
    sValidator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_light',
    sValidator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/cancel',
    sValidator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_debug_info',
    sValidator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_input',
    sValidator('json', Schema.toStandardSchemaV1(SyncInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/fail_non_terminal',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/reportJobStart',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: JobIdSchema, connectionId: ConnectionIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/setJobQueued',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ jobId: JobIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/cancelQueuedJob',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ jobId: JobIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/checkDataWorkerCapacity',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: JobIdSchema,
          connectionId: ConnectionIdSchema,
          organizationId: OrganizationIdSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/getWebhookConfig',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/job_failure',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: JobIdSchema,
          attemptNumber: AttemptNumberSchema,
          connectionId: ConnectionIdSchema,
          reason: Schema.String.annotate({ description: 'Reason of the failure' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/delete_stream_reset_records',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: ConnectionIdSchema, jobId: JobIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/explain',
    sValidator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/evaluate_outlier',
    sValidator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/finalize',
    sValidator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/get',
    sValidator('json', Schema.toStandardSchemaV1(UserIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/get_by_auth_id',
    sValidator('json', Schema.toStandardSchemaV1(UserAuthIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/get_by_email',
    sValidator('json', Schema.toStandardSchemaV1(UserEmailRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/get_or_create_by_auth_id',
    sValidator('json', Schema.toStandardSchemaV1(UserAuthIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/update',
    sValidator('json', Schema.toStandardSchemaV1(UserUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/delete',
    sValidator('json', Schema.toStandardSchemaV1(UserIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/list_access_info_by_workspace_id',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/list_by_organization_id',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/users/list_instance_admin', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/permissions/create',
    sValidator('json', Schema.toStandardSchemaV1(PermissionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/permissions/get',
    sValidator('json', Schema.toStandardSchemaV1(PermissionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/permissions/check',
    sValidator('json', Schema.toStandardSchemaV1(PermissionCheckRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/permissions/check_multiple_workspaces',
    sValidator('json', Schema.toStandardSchemaV1(PermissionsCheckMultipleWorkspacesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/permissions/update',
    sValidator('json', Schema.toStandardSchemaV1(PermissionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secrets_persistence_config/get',
    sValidator('json', Schema.toStandardSchemaV1(SecretPersistenceConfigGetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secrets_persistence_config/create_or_update',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(CreateOrUpdateSecretsPersistenceConfigRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secret_storage/create',
    sValidator('json', Schema.toStandardSchemaV1(SecretStorageCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secret_storage/list',
    sValidator('json', Schema.toStandardSchemaV1(SecretStorageListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secret_storage/delete',
    sValidator('json', Schema.toStandardSchemaV1(SecretStorageIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secret_storage/get',
    sValidator('json', Schema.toStandardSchemaV1(SecretStorageIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secret_storage/migrate',
    sValidator('json', Schema.toStandardSchemaV1(MigrateSecretStorageRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/permissions/delete',
    sValidator('json', Schema.toStandardSchemaV1(PermissionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/permissions/delete_user_from_workspace',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(PermissionDeleteUserFromWorkspaceRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/permissions/list_by_user',
    sValidator('json', Schema.toStandardSchemaV1(UserIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/health', (c) => { throw new Error('Not implemented') })
  .get('/v1/openapi', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/attempt/create_new_attempt_number',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ jobId: JobIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/save_stream_metadata',
    sValidator('json', Schema.toStandardSchemaV1(SaveStreamAttemptMetadataRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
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
    '/v1/attempt/fail',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: JobIdSchema,
          attemptNumber: AttemptNumberSchema,
          failureSummary: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Attempt failure summary serialized as a raw object',
            }),
          ),
          standardSyncOutput: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Sync output serialized as a raw object' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/get_combined_stats',
    sValidator('json', Schema.toStandardSchemaV1(GetAttemptStatsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/get_for_job',
    sValidator('json', Schema.toStandardSchemaV1(GetAttemptStatsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream_statuses/list',
    sValidator('json', Schema.toStandardSchemaV1(StreamStatusListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream_statuses/latest_per_run_state',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream_statuses/create',
    sValidator('json', Schema.toStandardSchemaV1(StreamStatusCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream_statuses/update',
    sValidator('json', Schema.toStandardSchemaV1(StreamStatusUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/instance_configuration', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/instance_configuration/setup',
    sValidator('json', Schema.toStandardSchemaV1(InstanceConfigurationSetupRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/retry_states/create_or_update',
    sValidator('json', Schema.toStandardSchemaV1(JobRetryStateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/retry_states/get',
    sValidator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/did_previous_job_succeed',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionJobRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/persist_cancellation',
    sValidator('json', Schema.toStandardSchemaV1(PersistCancelJobRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/customer_portal',
    sValidator('json', Schema.toStandardSchemaV1(CustomerPortalRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/backfill_usage',
    sValidator('json', Schema.toStandardSchemaV1(BillingBackfillUsageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/handle_webhook',
    sValidator('json', Schema.toStandardSchemaV1(BillingEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/list_invoices',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/payment_information',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscription_info',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/trial_status',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/cancel_subscription',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/unschedule_cancel_subscription',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/unschedule_plan_change',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/billing/disable_delinquent_workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/billing/notification_settings/get',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/notification_settings/update',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BillingNotificationSettingsUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organization_payment_config/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organization_payment_config',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationPaymentConfigUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organization_payment_config/:organizationId/end_grace_period',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/get',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/get_semantic_search_enablement',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/update_semantic_search_enablement',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(OrganizationSemanticSearchEnablementUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/onboarding/update',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(OrganizationOnboardingStatusUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/onboarding/send_mobile_handoff_email',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(OrganizationOnboardingMobileHandoffEmailRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/create',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/update',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/agentic_status',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationAgenticStatusUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/delete',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/list_by_user_id',
    sValidator('json', Schema.toStandardSchemaV1(ListOrganizationsByUserRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/get_usage',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationUsageRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/get_data_worker_usage',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationDataWorkerUsageRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/list_summaries',
    sValidator('json', Schema.toStandardSchemaV1(ListOrganizationSummariesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/get_organization_info',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/groups/list',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/groups/get',
    sValidator('json', Schema.toStandardSchemaV1(GroupIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/groups/create',
    sValidator('json', Schema.toStandardSchemaV1(GroupCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/groups/update',
    sValidator('json', Schema.toStandardSchemaV1(GroupUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/groups/delete',
    sValidator('json', Schema.toStandardSchemaV1(GroupIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/groups/list_members',
    sValidator('json', Schema.toStandardSchemaV1(GroupIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/groups/add_member',
    sValidator('json', Schema.toStandardSchemaV1(GroupMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/groups/remove_member',
    sValidator('json', Schema.toStandardSchemaV1(GroupMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/group_permissions/list',
    sValidator('json', Schema.toStandardSchemaV1(GroupIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/group_permissions/create',
    sValidator('json', Schema.toStandardSchemaV1(GroupPermissionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/group_permissions/delete',
    sValidator('json', Schema.toStandardSchemaV1(GroupPermissionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/domain_verifications/list_pending', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/domain_verifications/check',
    sValidator('json', Schema.toStandardSchemaV1(DomainVerificationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/deployment/metadata', (c) => { throw new Error('Not implemented') })
  .post('/v1/applications/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/applications/delete',
    sValidator('json', Schema.toStandardSchemaV1(ApplicationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/applications/create',
    sValidator('json', Schema.toStandardSchemaV1(ApplicationCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/applications/token',
    sValidator('json', Schema.toStandardSchemaV1(ApplicationTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/list',
    sValidator('json', Schema.toStandardSchemaV1(ScopedConfigurationListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/get_context',
    sValidator('json', Schema.toStandardSchemaV1(ScopedConfigurationContextRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/create',
    sValidator('json', Schema.toStandardSchemaV1(ScopedConfigurationCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/get',
    sValidator('json', Schema.toStandardSchemaV1(ScopedConfigurationReadRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/update',
    sValidator('json', Schema.toStandardSchemaV1(ScopedConfigurationUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/delete',
    sValidator('json', Schema.toStandardSchemaV1(ScopedConfigurationDeleteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/list',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorRolloutListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/list_by_actor_definition_id',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ConnectorRolloutListByActorDefinitionIdRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/connector_rollout/list_all', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/connector_rollout/get',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorRolloutReadRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/get_actor_sync_info',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ConnectorRolloutGetActorSyncInfoRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/start',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorRolloutStartRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/rollout',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorRolloutRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/update_state',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorRolloutUpdateStateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/finalize',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorRolloutFinalizeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/manual_start',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorRolloutManualStartRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/manual_rollout',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorRolloutManualRolloutRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/manual_finalize',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorRolloutManualFinalizeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/manual_pause',
    sValidator('json', Schema.toStandardSchemaV1(ConnectorRolloutUpdateStateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/entitlements/is_entitled',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIsEntitledRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/entitlements/get_entitlements',
    sValidator('json', Schema.toStandardSchemaV1(GetEntitlementsByOrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/entitlements/list_plans', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/entitlements/update_plan',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(UpdateOrganizationEntitlementPlanRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user_invitations/create',
    sValidator('json', Schema.toStandardSchemaV1(UserInvitationCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user_invitations/by_code/:inviteCode',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ inviteCode: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user_invitations/list_pending',
    sValidator('json', Schema.toStandardSchemaV1(UserInvitationListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user_invitations/accept',
    sValidator('json', Schema.toStandardSchemaV1(InviteCodeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user_invitations/decline',
    sValidator('json', Schema.toStandardSchemaV1(InviteCodeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user_invitations/cancel',
    sValidator('json', Schema.toStandardSchemaV1(UserInvitationCancelRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags/list',
    sValidator('json', Schema.toStandardSchemaV1(TagListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags/update',
    sValidator('json', Schema.toStandardSchemaV1(TagUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags/delete',
    sValidator('json', Schema.toStandardSchemaV1(TagDeleteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags/create',
    sValidator('json', Schema.toStandardSchemaV1(TagCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/diagnostic_tool/generate_report',
    sValidator('json', Schema.toStandardSchemaV1(DiagnosticReportRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/signal', sValidator('json', Schema.toStandardSchemaV1(SignalInputSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/catalogs/diff',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          current_catalog_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The ID of the current catalog',
          }),
          new_catalog_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The ID of the new catalog',
          }),
          connection_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Optional connection ID for additional workspace validation and breaking change detection based on configured streams',
            }),
          ),
          persist_changes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, persist the catalog changes to the connection (requires connection_id and WORKSPACE_EDITOR role). Updates breakingChange flag and status (set to INACTIVE if breaking change detected or if nonBreakingChangesPreference is DISABLE and there are any changes). Does not update sourceCatalogId or syncCatalog.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/run/check',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'a command id which acts as an idempotency key.',
          }),
          workspace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          actor_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          actor_definition_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          config: Schema.optionalKey(Schema.Struct({})),
          job_id: Schema.optionalKey(Schema.String.annotate({ description: 'internal usage' })),
          attempt_number: Schema.optionalKey(AttemptNumberSchema),
          priority: Schema.optionalKey(Schema.String.annotate({ description: 'internal usage' })),
          signal_input: Schema.optionalKey(
            Schema.String.annotate({ description: 'internal usage' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/run/discover',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'a command id which acts as an idempotency key.',
          }),
          actor_id: Schema.String.check(Schema.isUUID()),
          jobId: Schema.optionalKey(Schema.String.annotate({ description: 'internal usage' })),
          attemptNumber: Schema.optionalKey(
            AttemptNumberSchema.annotate({ description: 'internal usage' }),
          ),
          priority: Schema.optionalKey(Schema.String.annotate({ description: 'internal usage' })),
          signal_input: Schema.optionalKey(
            Schema.String.annotate({ description: 'internal usage' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/run/connect',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'a command id which acts as an idempotency key.',
          }),
          workspace_id: Schema.String.check(Schema.isUUID()),
          host: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 253, {
              expected: 'a string of at most 253 characters',
            }),
          ),
          port: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(65535),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/run/replicate',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'a command id which acts as an idempotency key.',
          }),
          connection_id: Schema.String.check(Schema.isUUID()),
          job_id: Schema.String.annotate({ description: 'internal usage' }),
          attempt_number: AttemptNumberSchema.annotate({ description: 'internal usage' }),
          applied_catalog_diff: Schema.optionalKey(
            CatalogDiffSchema.annotate({ description: 'internal usage' }),
          ),
          signal_input: Schema.optionalKey(
            Schema.String.annotate({ description: 'internal usage' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/run/spec',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'a command id which acts as an idempotency key.',
          }),
          workspace_id: Schema.String.check(Schema.isUUID()),
          docker_image: Schema.optionalKey(
            Schema.String.annotate({
              description: 'the docker image (without tag) for a custom connector',
            }),
          ),
          docker_image_tag: Schema.String.annotate({ description: 'the docker image tag' }),
          actor_definition_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'the actor definition id for a registered connector',
            }),
          ),
          signal_input: Schema.optionalKey(
            Schema.String.annotate({ description: 'internal usage' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/output/check',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          with_logs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/output/connect',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/output/discover',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          with_logs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/output/replicate',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/output/spec',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          with_logs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/status',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/get',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/cancel',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workload_output/write',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workloadId: Schema.String, output: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane_group/create',
    sValidator('json', Schema.toStandardSchemaV1(DataplaneGroupCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane_group/update',
    sValidator('json', Schema.toStandardSchemaV1(DataplaneGroupUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane_group/delete',
    sValidator('json', Schema.toStandardSchemaV1(DataplaneGroupDeleteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane_group/list',
    sValidator('json', Schema.toStandardSchemaV1(DataplaneGroupListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/list',
    sValidator('json', Schema.toStandardSchemaV1(DataWorkerAllocationListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/get',
    sValidator('json', Schema.toStandardSchemaV1(DataWorkerAllocationGetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/reallocate',
    sValidator('json', Schema.toStandardSchemaV1(DataWorkerReallocateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/add_capacity',
    sValidator('json', Schema.toStandardSchemaV1(DataWorkerAddCapacityRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/remove_capacity',
    sValidator('json', Schema.toStandardSchemaV1(DataWorkerRemoveCapacityRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/create',
    sValidator('json', Schema.toStandardSchemaV1(DataplaneCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/update',
    sValidator('json', Schema.toStandardSchemaV1(DataplaneUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/delete',
    sValidator('json', Schema.toStandardSchemaV1(DataplaneDeleteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/list',
    sValidator('json', Schema.toStandardSchemaV1(DataplaneListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/token',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-airbyte-diagnostics-dataplane-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataplaneTokenRequestBodySchema)),
    sValidator('form', Schema.toStandardSchemaV1(DataplaneTokenRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/heartbeat',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-airbyte-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataplaneHeartbeatRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/secret_storages/list',
    sValidator('json', Schema.toStandardSchemaV1(DataplaneSecretStoragesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/health',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/initialize',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-airbyte-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataplaneInitRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sso_config/get',
    sValidator('json', Schema.toStandardSchemaV1(GetSSOConfigRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sso_config/create',
    sValidator('json', Schema.toStandardSchemaV1(CreateSSOConfigRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sso_config/delete',
    sValidator('json', Schema.toStandardSchemaV1(DeleteSSOConfigRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sso_config/update_credentials',
    sValidator('json', Schema.toStandardSchemaV1(UpdateSSOCredentialsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sso_config/activate',
    sValidator('json', Schema.toStandardSchemaV1(ActivateSSOConfigRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sso_config/validate_token',
    sValidator('json', Schema.toStandardSchemaV1(ValidateSSOTokenRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scim_config/get',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scim_config/enable',
    sValidator('json', Schema.toStandardSchemaV1(EnableScimRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scim_config/rotate_token',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scim_config/disable',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audit_logs/list',
    sValidator('json', Schema.toStandardSchemaV1(AuditLogListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/service_accounts/token',
    sValidator('json', Schema.toStandardSchemaV1(ServiceAccountTokenRequestBodySchema)),
    sValidator('form', Schema.toStandardSchemaV1(ServiceAccountTokenRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/create',
    sValidator('json', Schema.toStandardSchemaV1(DomainVerificationCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/list',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/delete',
    sValidator('json', Schema.toStandardSchemaV1(DomainVerificationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/reset',
    sValidator('json', Schema.toStandardSchemaV1(DomainVerificationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/airbyte_releases/create',
    sValidator('json', Schema.toStandardSchemaV1(AirbyteReleaseCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/create',
    sValidator('json', Schema.toStandardSchemaV1(PrivateLinkCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/list',
    sValidator('json', Schema.toStandardSchemaV1(PrivateLinkListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/delete',
    sValidator('json', Schema.toStandardSchemaV1(PrivateLinkIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/get',
    sValidator('json', Schema.toStandardSchemaV1(PrivateLinkInternalIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/update',
    sValidator('json', Schema.toStandardSchemaV1(PrivateLinkUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/list_by_status',
    sValidator('json', Schema.toStandardSchemaV1(PrivateLinkListByStatusRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/tool_calls/usage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
