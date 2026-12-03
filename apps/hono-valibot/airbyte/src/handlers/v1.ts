import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        sourceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', FusionSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/:destinationId/search',
    sValidator(
      'param',
      v.object({
        destinationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', FusionSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:sourceId/search-status',
    sValidator(
      'param',
      v.object({
        sourceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/destinations/:destinationId/search-status',
    sValidator(
      'param',
      v.object({
        destinationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:sourceId/enablement',
    sValidator(
      'param',
      v.object({
        sourceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sources/:sourceId/enablement',
    sValidator(
      'param',
      v.object({
        sourceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', FusionSourceEnablementUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/:sourceId/enablement',
    sValidator(
      'param',
      v.object({
        sourceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', FusionSourceEnablementCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sources/:sourceId/enablement',
    sValidator(
      'param',
      v.object({
        sourceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/destinations/:destinationId/enablement',
    sValidator(
      'param',
      v.object({
        destinationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/destinations/:destinationId/enablement',
    sValidator(
      'param',
      v.object({
        destinationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', FusionDestinationEnablementUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/:destinationId/enablement',
    sValidator(
      'param',
      v.object({
        destinationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', FusionDestinationEnablementCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/destinations/:destinationId/enablement',
    sValidator(
      'param',
      v.object({
        destinationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connections/:connectionId/enablement',
    sValidator(
      'param',
      v.object({
        connectionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/connections/:connectionId/enablement',
    sValidator(
      'param',
      v.object({
        connectionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', FusionConnectionEnablementUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/:connectionId/enablement',
    sValidator(
      'param',
      v.object({
        connectionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', FusionConnectionEnablementCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connections/:connectionId/enablement',
    sValidator(
      'param',
      v.object({
        connectionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/resolve_enablement_for_sync',
    sValidator('json', FusionEnablementResolveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/:connectionId/backfill',
    sValidator(
      'param',
      v.object({
        connectionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', FusionConnectionBackfillRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/create', sValidator('json', WorkspaceCreateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces/create_if_not_exist',
    sValidator('json', WorkspaceCreateWithIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/delete', sValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces/list_paginated',
    sValidator('json', ListResourcesForWorkspacesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/list_by_organization_id',
    sValidator('json', ListWorkspacesInOrganizationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/list_by_user_id',
    sValidator('json', ListWorkspacesByUserRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_available_dbt_jobs',
    sValidator('json', WorkspaceGetDbtJobsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/get', sValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/workspaces/get_by_slug', sValidator('json', SlugRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces/get_by_connection_id',
    sValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_by_connection_id_with_tombstone',
    sValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_organization_info',
    sValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/update', sValidator('json', WorkspaceUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/workspaces/update_name', sValidator('json', WorkspaceUpdateNameSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces/update_organization',
    sValidator('json', WorkspaceUpdateOrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workspaces/get_usage', sValidator('json', WorkspaceUsageRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workspaces/get_data_worker_availability',
    sValidator('json', WorkspaceDataWorkerAvailabilityRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/tag_feedback_status_as_done',
    sValidator('json', WorkspaceGiveFeedbackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/notifications/try', sValidator('json', NotificationSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/notifications/try_webhook',
    sValidator('json', NotificationWebhookConfigValidationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/update',
    sValidator('json', SourceDefinitionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/source_definitions/list', (c) => { throw new Error('Not implemented') })
  .post('/v1/source_definitions/list_latest', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/source_definitions/get',
    sValidator('json', SourceDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/delete',
    sValidator('json', SourceDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/list_private',
    sValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/list_for_workspace',
    sValidator('json', WorkspaceIdActorDefinitionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/source_definitions/list_enterprise_source_stubs', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/source_definitions/list_enterprise_stubs_for_workspace',
    sValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/create_custom',
    sValidator('json', CustomSourceDefinitionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get_for_workspace',
    sValidator('json', SourceDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get_for_scope',
    sValidator('json', ActorDefinitionIdWithScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/grant_definition',
    sValidator('json', ActorDefinitionIdWithScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/revoke_definition',
    sValidator('json', ActorDefinitionIdWithScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definition_versions/get_for_source',
    sValidator('json', SourceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definition_specifications/get',
    sValidator('json', SourceDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definition_specifications/get_for_source',
    sValidator('json', SourceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definition_versions/resolve',
    sValidator('json', ResolveActorDefinitionVersionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definition_versions/get_default',
    sValidator('json', GetActorDefinitionVersionDefaultRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definitions/create',
    sValidator(
      'json',
      v.object({
        workspaceId: v.optional(WorkspaceIdSchema),
        scopeId: v.optional(ScopeIdSchema),
        scopeType: v.optional(ScopeTypeSchema),
        actorType: ActorTypeSchema,
        actorDefinition: ActorDefinitionSpecSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definitions/update',
    sValidator(
      'json',
      v.object({
        actorDefinitionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the actor definition to update'),
        ),
        actorType: ActorTypeSchema,
        name: v.optional(
          v.pipe(v.string(), v.description('Optional name update (mainly for custom connectors)')),
        ),
        dockerImageTag: v.pipe(v.string(), v.description('The new docker image tag to update to')),
        resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
        workspaceId: WorkspaceIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definitions/finish',
    sValidator('json', ActorDefinitionFinishRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definitions/result',
    sValidator(
      'json',
      v.object({
        requestId: v.pipe(
          v.string(),
          v.description('The request ID returned from the create or update operation'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/declarative_source_definitions/create_manifest',
    sValidator('json', DeclarativeSourceDefinitionCreateManifestRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/declarative_source_definitions/update_active_manifest',
    sValidator('json', UpdateActiveManifestRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/declarative_source_definitions/list_manifests',
    sValidator('json', ListDeclarativeManifestsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/create',
    sValidator('json', ConnectorBuilderProjectWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/publish',
    sValidator('json', ConnectorBuilderPublishRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/get_base_image',
    sValidator('json', DeclarativeManifestRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/update',
    sValidator('json', ExistingConnectorBuilderProjectWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/delete',
    sValidator('json', ConnectorBuilderProjectIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/list',
    sValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/get_with_manifest',
    sValidator('json', ConnectorBuilderProjectIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/get_for_definition_id',
    sValidator('json', BuilderProjectForDefinitionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/update_testing_values',
    sValidator('json', ConnectorBuilderProjectTestingValuesUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/read_stream',
    sValidator('json', ConnectorBuilderProjectStreamReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/full_resolve',
    sValidator('json', ConnectorBuilderProjectFullResolveRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/resolve',
    sValidator('json', ConnectorBuilderProjectResolveRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/capabilities',
    sValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/fork',
    sValidator('json', ConnectorBuilderProjectForkRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/contribute/check',
    sValidator('json', CheckContributionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/contribute/generate',
    sValidator('json', GenerateContributionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_assist/process',
    sValidator('json', AssistV1ProcessRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_assist/warm',
    sValidator('json', AssistV1ProcessRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_documentation/get',
    sValidator('json', ConnectorDocumentationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sources/create', sValidator('json', SourceCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sources/update', sValidator('json', SourceUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sources/partial_update', sValidator('json', PartialSourceUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sources/upgrade_version', sValidator('json', SourceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/list',
    sValidator('json', ActorListCursorPaginatedRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/list_paginated',
    sValidator('json', ListResourcesForWorkspacesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sources/get', sValidator('json', SourceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/get_with_metadata',
    sValidator('json', SourceIdWithSecretCoordinatesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/most_recent_source_actor_catalog',
    sValidator('json', SourceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sources/search', sValidator('json', SourceSearchSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sources/delete', sValidator('json', SourceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/workspaces/:workspaceId/skills/docs',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.object({ id: v.string(), section: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/:destinationId/execute',
    sValidator(
      'param',
      v.object({
        destinationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', DestinationExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/:sourceId/execute',
    sValidator(
      'param',
      v.object({
        sourceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', SourceExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sources/check_connection', sValidator('json', SourceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/check_connection_for_update',
    sValidator('json', SourceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/discover_schema',
    sValidator('json', SourceDiscoverSchemaRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/apply_schema_changes',
    sValidator('json', SourceAutoPropagateChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/write_discover_catalog_result',
    sValidator('json', SourceDiscoverSchemaWriteRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/write_discover_catalog_result',
    sValidator('json', DestinationDiscoverSchemaWriteRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/update',
    sValidator('json', DestinationDefinitionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destination_definitions/list', (c) => { throw new Error('Not implemented') })
  .post('/v1/destination_definitions/list_latest', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/destination_definitions/get',
    sValidator('json', DestinationDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/delete',
    sValidator('json', DestinationDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list_private',
    sValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list_for_workspace',
    sValidator('json', WorkspaceIdActorDefinitionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list_enterprise_stubs_for_workspace',
    sValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/create_custom',
    sValidator('json', CustomDestinationDefinitionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get_for_workspace',
    sValidator('json', DestinationDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get_for_scope',
    sValidator('json', ActorDefinitionIdWithScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/grant_definition',
    sValidator('json', ActorDefinitionIdWithScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/revoke_definition',
    sValidator('json', ActorDefinitionIdWithScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definition_versions/get_for_destination',
    sValidator('json', DestinationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definition_specifications/get',
    sValidator('json', DestinationDefinitionIdWithWorkspaceIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definition_specifications/get_for_destination',
    sValidator('json', DestinationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destinations/create', sValidator('json', DestinationCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/destinations/update', sValidator('json', DestinationUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/destinations/partial_update',
    sValidator('json', PartialDestinationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/upgrade_version',
    sValidator('json', DestinationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/list',
    sValidator('json', ActorListCursorPaginatedRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/list_paginated',
    sValidator('json', ListResourcesForWorkspacesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destinations/get', sValidator('json', DestinationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/destinations/discover_schema',
    sValidator('json', DestinationDiscoverSchemaRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/get_catalog_for_connection',
    sValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/destinations/search', sValidator('json', DestinationSearchSchema), (c) => { throw new Error('Not implemented') })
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
  .post('/v1/destinations/delete', sValidator('json', DestinationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/create', sValidator('json', ConnectionCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/update', sValidator('json', ConnectionUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/connections/update_with_reason',
    sValidator('json', ConnectionUpdateWithReasonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/connections/list', sValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/connections/list_paginated',
    sValidator('json', ListConnectionsForWorkspacesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/connections/list_all', sValidator('json', WorkspaceIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/connections/status',
    sValidator('json', ConnectionStatusesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/sync_progress',
    sValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/history/uptime',
    sValidator('json', ConnectionUptimeHistoryRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/history/data',
    sValidator('json', ConnectionDataHistoryRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/stream_history',
    sValidator('json', ConnectionStreamHistoryRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/get',
    sValidator('json', ConnectionEventIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/list',
    sValidator('json', ConnectionEventsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/list_minimal',
    sValidator('json', ConnectionEventsListMinimalRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/backfill',
    sValidator('json', ConnectionEventsBackfillRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/list_for_job',
    sValidator('json', JobIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/last_job_per_stream',
    sValidator('json', ConnectionLastJobPerStreamRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/connections/get', sValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/connections/getForJob',
    sValidator('json', ConnectionAndJobIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/list_by_actor_definition',
    sValidator('json', ActorDefinitionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/apply_schema_changes',
    sValidator('json', ConnectionAutoPropagateSchemaChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/postprocess_discovered_catalog',
    sValidator('json', PostprocessDiscoveredCatalogRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/connections/get_context', sValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/state/get', sValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/state/create_or_update',
    sValidator('json', ConnectionStateCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/state/create_or_update_safe',
    sValidator('json', ConnectionStateCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/connections/search', sValidator('json', ConnectionSearchSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/delete', sValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/sync', sValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/reset', sValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/connections/clear', sValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/connections/auto_disable',
    sValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/clear/stream',
    sValidator('json', ConnectionStreamRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/reset/stream',
    sValidator('json', ConnectionStreamRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/refresh',
    sValidator('json', ConnectionStreamRefreshRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/operations/check', sValidator('json', OperatorConfigurationSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/create', sValidator('json', OperationCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/update', sValidator('json', OperationUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/list', sValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/get', sValidator('json', OperationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/operations/delete', sValidator('json', OperationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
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
    '/v1/scheduler/destinations/check_connection',
    sValidator('json', DestinationCoreConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/oauth_params/create',
    sValidator('json', SetInstancewideSourceOauthParamsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/get_consent_url',
    sValidator('json', SourceOauthConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/get_embedded_consent_url',
    sValidator('json', EmbeddedSourceOauthConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/get_oauth_consent_url',
    sValidator('json', BuilderProjectOauthConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/complete_oauth',
    sValidator('json', CompleteSourceOauthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/complete_oauth',
    sValidator('json', CompleteConnectorBuilderProjectOauthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/revoke',
    sValidator('json', RevokeSourceOauthTokensRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/get_scopes',
    sValidator('json', SourceOAuthScopesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/get_consent_url',
    sValidator('json', DestinationOauthConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/complete_oauth',
    sValidator('json', CompleteDestinationOAuthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/oauth_params/create',
    sValidator('json', SetInstancewideDestinationOauthParamsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/web_backend/check_updates', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/web_backend/mappers/validate',
    sValidator('json', WebBackendValidateMappersRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/list',
    sValidator('json', WebBackendConnectionListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/status_counts',
    sValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/get',
    sValidator('json', WebBackendConnectionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/create',
    sValidator('json', WebBackendConnectionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/update',
    sValidator('json', WebBackendConnectionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/describe_cron_expression',
    sValidator('json', WebBackendDescribeCronExpressionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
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
  .get('/v1/web_backend/config', (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/create', sValidator('json', JobCreateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jobs/job_success_with_attempt_number',
    sValidator(
      'json',
      v.object({
        jobId: JobIdSchema,
        attemptNumber: AttemptNumberSchema,
        connectionId: ConnectionIdSchema,
        standardSyncOutput: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Absent when the attempt produced no output; the attempt still succeeds.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jobs/list', sValidator('json', JobListRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jobs/list_for_workspaces',
    sValidator('json', JobListForWorkspacesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jobs/get', sValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jobs/get_last_replication_job',
    sValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_last_replication_job_with_cancel',
    sValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jobs/get_without_logs', sValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/get_light', sValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/cancel', sValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/get_debug_info', sValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/get_input', sValidator('json', SyncInputSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/fail_non_terminal', sValidator('json', ConnectionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jobs/reportJobStart',
    sValidator('json', v.object({ jobId: JobIdSchema, connectionId: ConnectionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jobs/setJobQueued', sValidator('json', v.object({ jobId: JobIdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/cancelQueuedJob', sValidator('json', v.object({ jobId: JobIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jobs/checkDataWorkerCapacity',
    sValidator(
      'json',
      v.object({
        jobId: JobIdSchema,
        connectionId: ConnectionIdSchema,
        organizationId: OrganizationIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/getWebhookConfig',
    sValidator(
      'json',
      v.object({
        jobId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/job_failure',
    sValidator(
      'json',
      v.object({
        jobId: JobIdSchema,
        attemptNumber: AttemptNumberSchema,
        connectionId: ConnectionIdSchema,
        reason: v.pipe(v.string(), v.description('Reason of the failure')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/delete_stream_reset_records',
    sValidator('json', v.object({ connectionId: ConnectionIdSchema, jobId: JobIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jobs/explain', sValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/evaluate_outlier', sValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/jobs/finalize', sValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/users/get', sValidator('json', UserIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/users/get_by_auth_id', sValidator('json', UserAuthIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/users/get_by_email', sValidator('json', UserEmailRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/users/get_or_create_by_auth_id',
    sValidator('json', UserAuthIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/users/update', sValidator('json', UserUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/users/delete', sValidator('json', UserIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/users/list_access_info_by_workspace_id',
    sValidator('json', WorkspaceIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/list_by_organization_id',
    sValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/users/list_instance_admin', (c) => { throw new Error('Not implemented') })
  .post('/v1/permissions/create', sValidator('json', PermissionCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/permissions/get', sValidator('json', PermissionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/permissions/check', sValidator('json', PermissionCheckRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/permissions/check_multiple_workspaces',
    sValidator('json', PermissionsCheckMultipleWorkspacesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/permissions/update', sValidator('json', PermissionUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/secrets_persistence_config/get',
    sValidator('json', SecretPersistenceConfigGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secrets_persistence_config/create_or_update',
    sValidator('json', CreateOrUpdateSecretsPersistenceConfigRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secret_storage/create',
    sValidator('json', SecretStorageCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secret_storage/list',
    sValidator('json', SecretStorageListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secret_storage/delete',
    sValidator('json', SecretStorageIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/secret_storage/get', sValidator('json', SecretStorageIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/secret_storage/migrate',
    sValidator('json', MigrateSecretStorageRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/permissions/delete', sValidator('json', PermissionIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/permissions/delete_user_from_workspace',
    sValidator('json', PermissionDeleteUserFromWorkspaceRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/permissions/list_by_user', sValidator('json', UserIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/health', (c) => { throw new Error('Not implemented') })
  .get('/v1/openapi', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/attempt/create_new_attempt_number',
    sValidator('json', v.object({ jobId: JobIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/save_stream_metadata',
    sValidator('json', SaveStreamAttemptMetadataRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/attempt/save_stats', sValidator('json', SaveStatsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/attempt/save_sync_config',
    sValidator('json', SaveAttemptSyncConfigRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/fail',
    sValidator(
      'json',
      v.object({
        jobId: JobIdSchema,
        attemptNumber: AttemptNumberSchema,
        failureSummary: v.optional(
          v.pipe(v.object({}), v.description('Attempt failure summary serialized as a raw object')),
        ),
        standardSyncOutput: v.optional(
          v.pipe(v.object({}), v.description('Sync output serialized as a raw object')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/get_combined_stats',
    sValidator('json', GetAttemptStatsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/attempt/get_for_job', sValidator('json', GetAttemptStatsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/stream_statuses/list',
    sValidator('json', StreamStatusListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream_statuses/latest_per_run_state',
    sValidator('json', ConnectionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream_statuses/create',
    sValidator('json', StreamStatusCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream_statuses/update',
    sValidator('json', StreamStatusUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/instance_configuration', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/instance_configuration/setup',
    sValidator('json', InstanceConfigurationSetupRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/retry_states/create_or_update',
    sValidator('json', JobRetryStateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jobs/retry_states/get', sValidator('json', JobIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jobs/did_previous_job_succeed',
    sValidator('json', ConnectionJobRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/persist_cancellation',
    sValidator('json', PersistCancelJobRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/customer_portal',
    sValidator('json', CustomerPortalRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/backfill_usage',
    sValidator('json', BillingBackfillUsageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/billing/handle_webhook', sValidator('json', BillingEventSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/billing/list_invoices', sValidator('json', OrganizationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/billing/payment_information',
    sValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscription_info',
    sValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/billing/trial_status', sValidator('json', OrganizationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/billing/cancel_subscription',
    sValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/unschedule_cancel_subscription',
    sValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/unschedule_plan_change',
    sValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/billing/disable_delinquent_workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/billing/notification_settings/get',
    sValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/notification_settings/update',
    sValidator('json', BillingNotificationSettingsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organization_payment_config/:organizationId',
    sValidator(
      'param',
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organization_payment_config',
    sValidator('json', OrganizationPaymentConfigUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organization_payment_config/:organizationId/end_grace_period',
    sValidator(
      'param',
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/organizations/get', sValidator('json', OrganizationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/organizations/get_semantic_search_enablement',
    sValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/update_semantic_search_enablement',
    sValidator('json', OrganizationSemanticSearchEnablementUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/onboarding/update',
    sValidator('json', OrganizationOnboardingStatusUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/onboarding/send_mobile_handoff_email',
    sValidator('json', OrganizationOnboardingMobileHandoffEmailRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/create',
    sValidator('json', OrganizationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/update',
    sValidator('json', OrganizationUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/agentic_status',
    sValidator('json', OrganizationAgenticStatusUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/organizations/delete', sValidator('json', OrganizationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/organizations/list_by_user_id',
    sValidator('json', ListOrganizationsByUserRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/get_usage',
    sValidator('json', OrganizationUsageRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/get_data_worker_usage',
    sValidator('json', OrganizationDataWorkerUsageRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/list_summaries',
    sValidator('json', ListOrganizationSummariesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/get_organization_info',
    sValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/groups/list', sValidator('json', OrganizationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/groups/get', sValidator('json', GroupIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/groups/create', sValidator('json', GroupCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/groups/update', sValidator('json', GroupUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/groups/delete', sValidator('json', GroupIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/groups/list_members', sValidator('json', GroupIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/groups/add_member', sValidator('json', GroupMemberRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/groups/remove_member', sValidator('json', GroupMemberRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/group_permissions/list', sValidator('json', GroupIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/group_permissions/create', sValidator('json', GroupPermissionCreateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/group_permissions/delete',
    sValidator('json', GroupPermissionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/domain_verifications/list_pending', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/domain_verifications/check',
    sValidator('json', DomainVerificationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/deployment/metadata', (c) => { throw new Error('Not implemented') })
  .post('/v1/applications/list', (c) => { throw new Error('Not implemented') })
  .post('/v1/applications/delete', sValidator('json', ApplicationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/applications/create', sValidator('json', ApplicationCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/applications/token', sValidator('json', ApplicationTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/scoped_configuration/list',
    sValidator('json', ScopedConfigurationListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/get_context',
    sValidator('json', ScopedConfigurationContextRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/create',
    sValidator('json', ScopedConfigurationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/get',
    sValidator('json', ScopedConfigurationReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/update',
    sValidator('json', ScopedConfigurationUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/delete',
    sValidator('json', ScopedConfigurationDeleteRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/list',
    sValidator('json', ConnectorRolloutListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/list_by_actor_definition_id',
    sValidator('json', ConnectorRolloutListByActorDefinitionIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/connector_rollout/list_all', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/connector_rollout/get',
    sValidator('json', ConnectorRolloutReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/get_actor_sync_info',
    sValidator('json', ConnectorRolloutGetActorSyncInfoRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/start',
    sValidator('json', ConnectorRolloutStartRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/rollout',
    sValidator('json', ConnectorRolloutRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/update_state',
    sValidator('json', ConnectorRolloutUpdateStateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/finalize',
    sValidator('json', ConnectorRolloutFinalizeRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/manual_start',
    sValidator('json', ConnectorRolloutManualStartRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/manual_rollout',
    sValidator('json', ConnectorRolloutManualRolloutRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/manual_finalize',
    sValidator('json', ConnectorRolloutManualFinalizeRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/manual_pause',
    sValidator('json', ConnectorRolloutUpdateStateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/entitlements/is_entitled',
    sValidator('json', OrganizationIsEntitledRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/entitlements/get_entitlements',
    sValidator('json', GetEntitlementsByOrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/entitlements/list_plans', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/entitlements/update_plan',
    sValidator('json', UpdateOrganizationEntitlementPlanRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user_invitations/create',
    sValidator('json', UserInvitationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user_invitations/by_code/:inviteCode',
    sValidator('param', v.object({ inviteCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user_invitations/list_pending',
    sValidator('json', UserInvitationListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/user_invitations/accept', sValidator('json', InviteCodeRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/user_invitations/decline', sValidator('json', InviteCodeRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/user_invitations/cancel',
    sValidator('json', UserInvitationCancelRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/tags/list', sValidator('json', TagListRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/tags/update', sValidator('json', TagUpdateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/tags/delete', sValidator('json', TagDeleteRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/tags/create', sValidator('json', TagCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/diagnostic_tool/generate_report',
    sValidator('json', DiagnosticReportRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/signal', sValidator('json', SignalInputSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/catalogs/diff',
    sValidator(
      'json',
      v.object({
        current_catalog_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the current catalog'),
        ),
        new_catalog_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the new catalog'),
        ),
        connection_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Optional connection ID for additional workspace validation and breaking change detection based on configured streams',
            ),
          ),
        ),
        persist_changes: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, persist the catalog changes to the connection (requires connection_id and WORKSPACE_EDITOR role). Updates breakingChange flag and status (set to INACTIVE if breaking change detected or if nonBreakingChangesPreference is DISABLE and there are any changes). Does not update sourceCatalogId or syncCatalog.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/run/check',
    sValidator(
      'json',
      v.object({
        id: v.pipe(v.string(), v.description('a command id which acts as an idempotency key.')),
        workspace_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        actor_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        actor_definition_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        config: v.optional(v.object({})),
        job_id: v.optional(v.pipe(v.string(), v.description('internal usage'))),
        attempt_number: v.optional(AttemptNumberSchema),
        priority: v.optional(v.pipe(v.string(), v.description('internal usage'))),
        signal_input: v.optional(v.pipe(v.string(), v.description('internal usage'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/run/discover',
    sValidator(
      'json',
      v.object({
        id: v.pipe(v.string(), v.description('a command id which acts as an idempotency key.')),
        actor_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        jobId: v.optional(v.pipe(v.string(), v.description('internal usage'))),
        attemptNumber: v.optional(v.pipe(AttemptNumberSchema, v.description('internal usage'))),
        priority: v.optional(v.pipe(v.string(), v.description('internal usage'))),
        signal_input: v.optional(v.pipe(v.string(), v.description('internal usage'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/run/connect',
    sValidator(
      'json',
      v.object({
        id: v.pipe(v.string(), v.description('a command id which acts as an idempotency key.')),
        workspace_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        host: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253)),
        port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/run/replicate',
    sValidator(
      'json',
      v.object({
        id: v.pipe(v.string(), v.description('a command id which acts as an idempotency key.')),
        connection_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        job_id: v.pipe(v.string(), v.description('internal usage')),
        attempt_number: v.pipe(AttemptNumberSchema, v.description('internal usage')),
        applied_catalog_diff: v.optional(
          v.pipe(CatalogDiffSchema, v.description('internal usage')),
        ),
        signal_input: v.optional(v.pipe(v.string(), v.description('internal usage'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/run/spec',
    sValidator(
      'json',
      v.object({
        id: v.pipe(v.string(), v.description('a command id which acts as an idempotency key.')),
        workspace_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        docker_image: v.optional(
          v.pipe(
            v.string(),
            v.description('the docker image (without tag) for a custom connector'),
          ),
        ),
        docker_image_tag: v.pipe(v.string(), v.description('the docker image tag')),
        actor_definition_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('the actor definition id for a registered connector'),
          ),
        ),
        signal_input: v.optional(v.pipe(v.string(), v.description('internal usage'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/output/check',
    sValidator('json', v.object({ id: v.string(), with_logs: v.optional(v.boolean(), false) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/commands/output/connect', sValidator('json', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/commands/output/discover',
    sValidator('json', v.object({ id: v.string(), with_logs: v.optional(v.boolean(), false) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/output/replicate',
    sValidator('json', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/output/spec',
    sValidator('json', v.object({ id: v.string(), with_logs: v.optional(v.boolean(), false) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/commands/status', sValidator('json', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v1/commands/get', sValidator('json', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v1/commands/cancel', sValidator('json', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workload_output/write',
    sValidator('json', v.object({ workloadId: v.string(), output: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane_group/create',
    sValidator('json', DataplaneGroupCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane_group/update',
    sValidator('json', DataplaneGroupUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane_group/delete',
    sValidator('json', DataplaneGroupDeleteRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane_group/list',
    sValidator('json', DataplaneGroupListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/list',
    sValidator('json', DataWorkerAllocationListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/get',
    sValidator('json', DataWorkerAllocationGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/reallocate',
    sValidator('json', DataWorkerReallocateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/add_capacity',
    sValidator('json', DataWorkerAddCapacityRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/remove_capacity',
    sValidator('json', DataWorkerRemoveCapacityRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/dataplanes/create', sValidator('json', DataplaneCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/dataplanes/update', sValidator('json', DataplaneUpdateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/dataplanes/delete', sValidator('json', DataplaneDeleteRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/dataplanes/list', sValidator('json', DataplaneListRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/dataplanes/token',
    sValidator('header', v.partial(v.object({ 'x-airbyte-diagnostics-dataplane-id': v.string() }))),
    sValidator('json', DataplaneTokenRequestBodySchema),
    sValidator('form', DataplaneTokenRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/heartbeat',
    sValidator('header', v.partial(v.object({ 'x-airbyte-version': v.string() }))),
    sValidator('json', DataplaneHeartbeatRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/secret_storages/list',
    sValidator('json', DataplaneSecretStoragesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/dataplanes/health', sValidator('json', OrganizationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/dataplanes/initialize',
    sValidator('header', v.partial(v.object({ 'x-airbyte-version': v.string() }))),
    sValidator('json', DataplaneInitRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sso_config/get', sValidator('json', GetSSOConfigRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sso_config/create', sValidator('json', CreateSSOConfigRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/sso_config/delete', sValidator('json', DeleteSSOConfigRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sso_config/update_credentials',
    sValidator('json', UpdateSSOCredentialsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sso_config/activate',
    sValidator('json', ActivateSSOConfigRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sso_config/validate_token',
    sValidator('json', ValidateSSOTokenRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/scim_config/get', sValidator('json', OrganizationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/scim_config/enable', sValidator('json', EnableScimRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/scim_config/rotate_token',
    sValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/scim_config/disable', sValidator('json', OrganizationIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/audit_logs/list', sValidator('json', AuditLogListRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/service_accounts/token',
    sValidator('json', ServiceAccountTokenRequestBodySchema),
    sValidator('form', ServiceAccountTokenRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/create',
    sValidator('json', DomainVerificationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/list',
    sValidator('json', OrganizationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/delete',
    sValidator('json', DomainVerificationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/reset',
    sValidator('json', DomainVerificationIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/airbyte_releases/create',
    sValidator('json', AirbyteReleaseCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/create',
    sValidator('json', PrivateLinkCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private_link/list', sValidator('json', PrivateLinkListRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/private_link/delete', sValidator('json', PrivateLinkIdRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private_link/get',
    sValidator('json', PrivateLinkInternalIdRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/update',
    sValidator('json', PrivateLinkUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/list_by_status',
    sValidator('json', PrivateLinkListByStatusRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/tool_calls/usage',
    sValidator(
      'param',
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
