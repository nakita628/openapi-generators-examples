import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  FusionUsageReadSchema,
  FusionSourceEnablementCreateSchema,
  FusionSourceEnablementUpdateSchema,
  FusionSourceEnablementReadSchema,
  FusionDestinationEnablementCreateSchema,
  FusionDestinationEnablementUpdateSchema,
  FusionDestinationEnablementReadSchema,
  FusionConnectionEnablementCreateSchema,
  FusionConnectionEnablementUpdateSchema,
  FusionConnectionEnablementReadSchema,
  FusionEnablementResolveRequestSchema,
  FusionEnablementResolveResponseSchema,
  PrivateLinkCreateRequestBodySchema,
  PrivateLinkListRequestBodySchema,
  PrivateLinkListByStatusRequestBodySchema,
  PrivateLinkIdRequestBodySchema,
  PrivateLinkInternalIdRequestBodySchema,
  PrivateLinkUpdateRequestBodySchema,
  PrivateLinkReadSchema,
  PrivateLinkReadListSchema,
  ScopedConfigurationListRequestBodySchema,
  ScopedConfigurationListResponseSchema,
  ScopedConfigurationCreateRequestBodySchema,
  ScopedConfigurationCreateResponseSchema,
  ScopedConfigurationContextRequestBodySchema,
  ScopedConfigurationContextResponseSchema,
  ScopedConfigurationReadRequestBodySchema,
  ScopedConfigurationReadResponseSchema,
  ScopedConfigurationUpdateRequestBodySchema,
  ScopedConfigurationUpdateResponseSchema,
  ScopedConfigurationDeleteRequestBodySchema,
  ScopedConfigurationDeleteResponseSchema,
  ConnectorRolloutListRequestBodySchema,
  ConnectorRolloutListByActorDefinitionIdRequestBodySchema,
  ConnectorRolloutListResponseSchema,
  ConnectorRolloutReadRequestBodySchema,
  ConnectorRolloutReadResponseSchema,
  ConnectorRolloutStartRequestBodySchema,
  ConnectorRolloutStartResponseSchema,
  ConnectorRolloutRequestBodySchema,
  ConnectorRolloutResponseSchema,
  ConnectorRolloutUpdateStateRequestBodySchema,
  ConnectorRolloutFinalizeRequestBodySchema,
  ConnectorRolloutGetActorSyncInfoRequestBodySchema,
  ConnectorRolloutActorSyncInfoResponseSchema,
  ConnectorRolloutManualRolloutResponseSchema,
  ConnectorRolloutManualFinalizeResponseSchema,
  ConnectorRolloutFinalizeResponseSchema,
  ConnectorRolloutManualStartRequestBodySchema,
  ConnectorRolloutManualRolloutRequestBodySchema,
  ConnectorRolloutManualFinalizeRequestBodySchema,
  OrganizationIsEntitledRequestBodySchema,
  OrganizationIsEntitledResponseSchema,
  GetEntitlementsByOrganizationIdRequestBodySchema,
  GetEntitlementsByOrganizationIdResponseSchema,
  ListAllEntitlementPlansResponseSchema,
  UpdateOrganizationEntitlementPlanRequestBodySchema,
  UpdateOrganizationEntitlementPlanResponseSchema,
  DomainVerificationCreateRequestBodySchema,
  DomainVerificationResponseSchema,
  DomainVerificationListResponseSchema,
  AirbyteReleaseCreateRequestBodySchema,
  AirbyteReleaseReadSchema,
  WorkspaceIdSchema,
  WorkspaceCreateSchema,
  WorkspaceCreateWithIdSchema,
  NotificationSchema,
  NotificationReadSchema,
  WorkspaceIdRequestBodySchema,
  WorkspaceIdActorDefinitionRequestBodySchema,
  ListConnectionsForWorkspacesRequestBodySchema,
  ListResourcesForWorkspacesRequestBodySchema,
  WorkspaceReadListSchema,
  WorkspaceReadSchema,
  WorkspaceUpdateNameSchema,
  WorkspaceUpdateOrganizationSchema,
  WorkspaceUpdateSchema,
  WorkspaceGetDbtJobsRequestSchema,
  WorkspaceGetDbtJobsResponseSchema,
  WorkspaceUsageRequestBodySchema,
  WorkspaceUsageReadSchema,
  WorkspaceDataWorkerAvailabilityRequestBodySchema,
  WorkspaceDataWorkerAvailabilityReadSchema,
  WorkspaceGiveFeedbackSchema,
  WebBackendWorkspaceStateSchema,
  WebBackendWorkspaceStateResultSchema,
  WebBackendConnectionStatusCountsSchema,
  SlugRequestBodySchema,
  DeclarativeManifestBaseImageReadSchema,
  DeclarativeManifestRequestBodySchema,
  ConnectorBuilderProjectIdWithWorkspaceIdSchema,
  ConnectorBuilderProjectForkRequestBodySchema,
  ExistingConnectorBuilderProjectWithWorkspaceIdSchema,
  ConnectorBuilderProjectWithWorkspaceIdSchema,
  BuilderProjectForDefinitionRequestBodySchema,
  BuilderProjectForDefinitionResponseSchema,
  ConnectorBuilderProjectReadSchema,
  ConnectorBuilderProjectTestingValuesSchema,
  ConnectorBuilderProjectReadListSchema,
  ConnectorBuilderPublishRequestBodySchema,
  ConnectorBuilderProjectTestingValuesUpdateSchema,
  ConnectorBuilderProjectStreamReadRequestBodySchema,
  ConnectorBuilderProjectStreamReadSchema,
  ConnectorBuilderProjectFullResolveRequestBodySchema,
  ConnectorBuilderResolvedManifestSchema,
  ConnectorBuilderProjectResolveRequestBodySchema,
  ConnectorBuilderCapabilitiesSchema,
  CheckContributionRequestBodySchema,
  CheckContributionReadSchema,
  GenerateContributionRequestBodySchema,
  GenerateContributionResponseSchema,
  AssistV1ProcessRequestBodySchema,
  AssistV1ProcessSchema,
  SourceDefinitionIdBodySchema,
  ConnectorDocumentationRequestBodySchema,
  ConnectorDocumentationReadSchema,
  SourceDefinitionIdRequestBodySchema,
  SourceDefinitionUpdateSchema,
  SourceDefinitionReadSchema,
  SourceDefinitionReadListSchema,
  EnterpriseConnectorStubsReadListSchema,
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
  DeclarativeManifestsReadListSchema,
  DeclarativeSourceDefinitionCreateManifestRequestBodySchema,
  UpdateActiveManifestRequestBodySchema,
  PrivateSourceDefinitionReadSchema,
  PrivateSourceDefinitionReadListSchema,
  SourceDefinitionSpecificationReadSchema,
  SourceIdRequestBodySchema,
  SourceIdWithSecretCoordinatesRequestBodySchema,
  SourceCoreConfigSchema,
  SourceCreateSchema,
  SourceDiscoverSchemaRequestBodySchema,
  DestinationDiscoverSchemaRequestBodySchema,
  PostprocessDiscoveredCatalogRequestBodySchema,
  PostprocessDiscoveredCatalogResultSchema,
  PartialSourceUpdateSchema,
  SourceUpdateSchema,
  SourceReadSchema,
  SourceReadWithMetadataSchema,
  ActorListCursorPaginatedRequestBodySchema,
  SourceReadListSchema,
  SourceDiscoverSchemaWriteRequestBodySchema,
  DestinationDiscoverSchemaWriteRequestBodySchema,
  SourceDiscoverSchemaReadSchema,
  DestinationDiscoverReadSchema,
  DestinationCatalogSchema,
  SourceAutoPropagateChangeSchema,
  SourceSearchSchema,
  DestinationDefinitionIdRequestBodySchema,
  DestinationDefinitionUpdateSchema,
  DestinationDefinitionReadSchema,
  DestinationDefinitionReadListSchema,
  CustomDestinationDefinitionCreateSchema,
  DestinationDefinitionIdWithWorkspaceIdSchema,
  PrivateDestinationDefinitionReadSchema,
  PrivateDestinationDefinitionReadListSchema,
  DestinationDefinitionSpecificationReadSchema,
  DestinationIdRequestBodySchema,
  DestinationCoreConfigSchema,
  DestinationCreateSchema,
  DestinationUpdateSchema,
  PartialDestinationUpdateSchema,
  DestinationReadSchema,
  DestinationReadListSchema,
  DestinationSearchSchema,
  ActorDefinitionVersionReadSchema,
  ResolveActorDefinitionVersionResponseSchema,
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
  ConnectionReadSchema,
  ConnectionStatusesRequestBodySchema,
  ConnectionStatusesReadSchema,
  ConnectionSyncProgressReadSchema,
  ConnectionContextReadSchema,
  ConnectionUptimeHistoryReadSchema,
  ConnectionStreamHistoryReadSchema,
  ConnectionEventIdRequestBodySchema,
  ConnectionEventWithDetailsSchema,
  ConnectionEventListSchema,
  ConnectionEventListMinimalSchema,
  ConnectionEventsRequestBodySchema,
  ConnectionEventsListMinimalRequestBodySchema,
  ConnectionEventsBackfillRequestBodySchema,
  ConnectionLastJobPerStreamReadSchema,
  SchemaChangeSchema,
  ConnectionSearchSchema,
  ConnectionReadListSchema,
  ConnectionAutoPropagateSchemaChangeSchema,
  ConnectionAutoPropagateResultSchema,
  TagSchema,
  OperationIdRequestBodySchema,
  OperationCreateSchema,
  OperationUpdateSchema,
  OperationReadSchema,
  OperationReadListSchema,
  OperatorConfigurationSchema,
  CheckOperationReadSchema,
  BillingBackfillUsageRequestSchema,
  CustomerPortalRequestBodySchema,
  CustomerPortalReadSchema,
  BillingEventSchema,
  ListInvoicesReadSchema,
  PaymentInformationReadSchema,
  OrganizationSubscriptionInfoReadSchema,
  OrganizationTrialStatusReadSchema,
  CancelSubscriptionReadSchema,
  OrganizationPaymentConfigReadSchema,
  OrganizationPaymentConfigUpdateRequestBodySchema,
  BillingNotificationSettingsReadSchema,
  BillingNotificationSettingsUpdateRequestBodySchema,
  AuditLogListRequestBodySchema,
  AuditLogReadListSchema,
  OrganizationIdSchema,
  OrganizationIdRequestBodySchema,
  OrganizationSemanticSearchEnablementUpdateRequestBodySchema,
  OrganizationSemanticSearchEnablementReadSchema,
  OrganizationOnboardingStatusReadSchema,
  OrganizationOnboardingStatusUpdateRequestBodySchema,
  OrganizationOnboardingMobileHandoffEmailRequestBodySchema,
  OrganizationUpdateRequestBodySchema,
  OrganizationAgenticStatusUpdateRequestBodySchema,
  OrganizationCreateRequestBodySchema,
  OrganizationReadSchema,
  OrganizationInfoReadSchema,
  OrganizationReadListSchema,
  ListOrganizationsByUserRequestBodySchema,
  OrganizationUserReadListSchema,
  OrganizationUsageRequestBodySchema,
  OrganizationUsageReadSchema,
  OrganizationDataWorkerUsageRequestBodySchema,
  OrganizationDataWorkerUsageReadSchema,
  ListOrganizationSummariesRequestBodySchema,
  ListOrganizationSummariesResponseSchema,
  DomainVerificationIdRequestBodySchema,
  PermissionIdRequestBodySchema,
  PermissionCreateSchema,
  PermissionDeleteUserFromWorkspaceRequestBodySchema,
  PermissionReadSchema,
  PermissionReadListSchema,
  PermissionUpdateSchema,
  PermissionCheckRequestSchema,
  PermissionsCheckMultipleWorkspacesRequestSchema,
  PermissionCheckReadSchema,
  UserIdRequestBodySchema,
  UserReadSchema,
  UserUpdateSchema,
  UserAuthIdRequestBodySchema,
  UserEmailRequestBodySchema,
  UserGetOrCreateByAuthIdResponseSchema,
  ActorCatalogWithUpdatedAtSchema,
  AirbyteCatalogSchema,
  JobIdSchema,
  JobCreateSchema,
  JobListRequestBodySchema,
  JobListForWorkspacesRequestBodySchema,
  JobIdRequestBodySchema,
  JobReadResponseSchema,
  SyncInputSchema,
  SyncJobInputReadSchema,
  AttemptStatsSchema,
  FailureReasonSchema,
  JobReadListSchema,
  JobInfoReadSchema,
  JobInfoLightReadSchema,
  CheckDataWorkerCapacityReadSchema,
  JobOptionalReadSchema,
  JobDebugInfoReadSchema,
  JobExplainReadSchema,
  AttemptInfoReadSchema,
  JobLogsSchema,
  HealthCheckReadSchema,
  CheckConnectionReadSchema,
  ConnectionStateSchema,
  ConnectionStateTypeSchema,
  CatalogDiffSchema,
  ScopedResourceRequirementsSchema,
  ActorDefinitionRequestBodySchema,
  EmbeddedSourceOauthConsentRequestSchema,
  SourceOauthConsentRequestSchema,
  BuilderProjectOauthConsentRequestSchema,
  DestinationOauthConsentRequestSchema,
  OAuthConsentReadSchema,
  CompleteConnectorBuilderProjectOauthRequestSchema,
  CompleteSourceOauthRequestSchema,
  RevokeSourceOauthTokensRequestSchema,
  SourceOAuthScopesRequestSchema,
  SourceOAuthScopesReadSchema,
  CompleteDestinationOAuthRequestSchema,
  CompleteOAuthResponseSchema,
  SetInstancewideSourceOauthParamsRequestBodySchema,
  SetInstancewideDestinationOauthParamsRequestBodySchema,
  ActorTypeSchema,
  WebBackendCheckUpdatesReadSchema,
  WebBackendValidateMappersRequestBodySchema,
  WebBackendValidateMappersResponseSchema,
  WebBackendConnectionListRequestBodySchema,
  WebBackendConnectionReadSchema,
  WebBackendDescribeCronExpressionRequestBodySchema,
  WebBackendCronExpressionDescriptionSchema,
  WebBackendConnectionReadListSchema,
  AttemptNumberSchema,
  SaveStatsRequestBodySchema,
  SaveStreamAttemptMetadataRequestBodySchema,
  SaveAttemptSyncConfigRequestBodySchema,
  GetAttemptStatsRequestBodySchema,
  InternalOperationResultSchema,
  DiscoverCatalogResultSchema,
  StreamStatusListRequestBodySchema,
  StreamStatusCreateRequestBodySchema,
  StreamStatusUpdateRequestBodySchema,
  InstanceConfigurationResponseSchema,
  InstanceConfigurationSetupRequestBodySchema,
  StreamStatusReadSchema,
  WebappConfigResponseSchema,
  StreamStatusReadListSchema,
  NotificationWebhookConfigValidationRequestBodySchema,
  RetryStateReadSchema,
  JobRetryStateRequestBodySchema,
  ListWorkspacesInOrganizationRequestBodySchema,
  ListWorkspacesByUserRequestBodySchema,
  UserWithPermissionInfoReadListSchema,
  WorkspaceUserAccessInfoReadListSchema,
  DeploymentMetadataReadSchema,
  TagListRequestBodySchema,
  TagUpdateRequestBodySchema,
  TagDeleteRequestBodySchema,
  TagCreateRequestBodySchema,
  KnownExceptionInfoSchema,
  ConnectionJobRequestBodySchema,
  PersistCancelJobRequestBodySchema,
  BooleanReadSchema,
  SecretStorageCreateRequestBodySchema,
  SecretStorageListRequestBodySchema,
  CreateOrUpdateSecretsPersistenceConfigRequestBodySchema,
  SecretPersistenceConfigSchema,
  SecretPersistenceConfigGetRequestBodySchema,
  SecretStorageIdRequestBodySchema,
  MigrateSecretStorageRequestBodySchema,
  SecretStorageReadListSchema,
  SecretStorageReadSchema,
  ApplicationCreateSchema,
  ApplicationIdRequestBodySchema,
  ApplicationReadListSchema,
  ApplicationReadSchema,
  ApplicationTokenRequestSchema,
  AccessTokenSchema,
  UserInvitationCreateRequestBodySchema,
  UserInvitationCreateResponseSchema,
  UserInvitationAdminReadSchema,
  UserInvitationListRequestBodySchema,
  UserInvitationReadSchema,
  InviteCodeRequestBodySchema,
  UserInvitationCancelRequestBodySchema,
  FusionSearchRequestSchema,
  FusionSearchResponseSchema,
  FusionSearchStatusResponseSchema,
  FusionConnectionBackfillRequestSchema,
  FusionConnectionBackfillResponseSchema,
  SourceExecuteRequestSchema,
  SourceExecuteResponseSchema,
  DestinationExecuteRequestSchema,
  DestinationExecuteResponseSchema,
  SkillDocsResponseSchema,
  SourceExecuteProblemSchema,
  GroupReadSchema,
  GroupReadListSchema,
  GroupCreateSchema,
  GroupUpdateSchema,
  GroupIdRequestBodySchema,
  GroupMemberReadSchema,
  GroupMemberReadListSchema,
  GroupMemberRequestBodySchema,
  GroupPermissionReadSchema,
  GroupPermissionReadListSchema,
  GroupPermissionCreateSchema,
  GroupPermissionIdRequestBodySchema,
  DiagnosticReportRequestBodySchema,
  SignalInputSchema,
  DataplaneGroupCreateRequestBodySchema,
  DataplaneGroupUpdateRequestBodySchema,
  DataplaneGroupDeleteRequestBodySchema,
  DataplaneGroupListRequestBodySchema,
  DataplaneGroupReadSchema,
  DataplaneGroupListResponseSchema,
  DataWorkerAllocationListRequestBodySchema,
  DataWorkerAllocationGetRequestBodySchema,
  DataWorkerReallocateRequestBodySchema,
  DataWorkerAddCapacityRequestBodySchema,
  DataWorkerRemoveCapacityRequestBodySchema,
  DataWorkerAllocationReadSchema,
  DataWorkerAllocationListResponseSchema,
  DataplaneCreateRequestBodySchema,
  DataplaneCreateResponseSchema,
  DataplaneUpdateRequestBodySchema,
  DataplaneDeleteRequestBodySchema,
  DataplaneListRequestBodySchema,
  DataplaneReadSchema,
  DataplaneListResponseSchema,
  DataplaneTokenRequestBodySchema,
  DataplaneSecretStoragesRequestBodySchema,
  DataplaneSecretStoragesResponseSchema,
  DataplaneHeartbeatRequestBodySchema,
  DataplaneHeartbeatResponseSchema,
  DataplaneHealthListResponseSchema,
  DataplaneInitRequestBodySchema,
  DataplaneInitResponseSchema,
  ServiceAccountTokenRequestBodySchema,
  GetSSOConfigRequestBodySchema,
  SSOConfigReadSchema,
  CreateSSOConfigRequestBodySchema,
  DeleteSSOConfigRequestBodySchema,
  UpdateSSOCredentialsRequestBodySchema,
  ValidateSSOTokenRequestBodySchema,
  ActivateSSOConfigRequestBodySchema,
  EnableScimRequestBodySchema,
  ScimConfigResponseSchema,
  CloudExecutionProblemResponseResponse,
  NotFoundResponseResponse,
  InvalidInputResponseResponse,
  ForbiddenResponseResponse,
  ExceptionResponseResponse,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/sources/:sourceId/search',
    describeRoute({
      tags: ['fusion_search'],
      operationId: 'searchFusionSource',
      summary: 'Search indexed source records (Cloud only)',
      responses: {
        '200': {
          description: 'Search hits and per-index outcomes, including partial failures',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionSearchResponseSchema)),
            },
          },
        },
        '401': { description: 'Authentication required' },
        '403': { description: 'Workspace reader permission required' },
        '404': { description: 'Actor not found' },
        '409': { description: 'Search is unavailable in the current resource state' },
        '413': { description: 'Request too large' },
        '422': { description: 'Invalid search request' },
        '502': { description: 'Invalid upstream response' },
        '503': { description: 'Upstream unavailable' },
        '504': { description: 'Upstream timed out' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(FusionSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/:destinationId/search',
    describeRoute({
      tags: ['fusion_search'],
      operationId: 'searchFusionDestination',
      summary: 'Search indexed destination records (Cloud only)',
      responses: {
        '200': {
          description: 'Search hits and per-index outcomes, including partial failures',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionSearchResponseSchema)),
            },
          },
        },
        '401': { description: 'Authentication required' },
        '403': { description: 'Workspace reader permission required' },
        '404': { description: 'Actor not found' },
        '409': { description: 'Search is unavailable in the current resource state' },
        '413': { description: 'Request too large' },
        '422': { description: 'Invalid search request' },
        '502': { description: 'Invalid upstream response' },
        '503': { description: 'Upstream unavailable' },
        '504': { description: 'Upstream timed out' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FusionSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:sourceId/search-status',
    describeRoute({
      tags: ['fusion_search'],
      operationId: 'getFusionSourceSearchStatus',
      summary: 'Get source search indexing status (Cloud only)',
      responses: {
        '200': {
          description: 'Backfill and index status for each indexed stream',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionSearchStatusResponseSchema)),
            },
          },
        },
        '401': { description: 'Authentication required' },
        '403': { description: 'Workspace reader permission required' },
        '404': { description: 'Actor not found' },
        '409': { description: 'Search status is unavailable in the current resource state' },
        '502': { description: 'Invalid upstream response' },
        '503': { description: 'Upstream unavailable' },
        '504': { description: 'Upstream timed out' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/destinations/:destinationId/search-status',
    describeRoute({
      tags: ['fusion_search'],
      operationId: 'getFusionDestinationSearchStatus',
      summary: 'Get destination search indexing status (Cloud only)',
      responses: {
        '200': {
          description: 'Backfill and index status for each indexed stream',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionSearchStatusResponseSchema)),
            },
          },
        },
        '401': { description: 'Authentication required' },
        '403': { description: 'Workspace reader permission required' },
        '404': { description: 'Actor not found' },
        '409': { description: 'Search status is unavailable in the current resource state' },
        '502': { description: 'Invalid upstream response' },
        '503': { description: 'Upstream unavailable' },
        '504': { description: 'Upstream timed out' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:sourceId/enablement',
    describeRoute({
      tags: ['fusion_source_enablement'],
      operationId: 'getFusionSourceEnablement',
      summary: 'Get source enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing requires enable_agent_access. Sources cannot configure enable_backfill or backfill start timestamp. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
      responses: {
        '200': {
          description: 'Canonical actor enablements',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionSourceEnablementReadSchema)),
            },
          },
        },
        '400': { description: 'Invalid enablements' },
        '401': { description: 'Authentication required' },
        '403': { description: 'Actor permission required' },
        '404': { description: 'Active actor of the requested kind not found' },
        '409': {
          description: 'Stale expected state, conflicting initialization, or ineligible region',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sources/:sourceId/enablement',
    describeRoute({
      tags: ['fusion_source_enablement'],
      operationId: 'updateFusionSourceEnablement',
      summary: 'Update source enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing requires enable_agent_access. Sources cannot configure enable_backfill or backfill start timestamp. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
      responses: {
        '200': {
          description: 'Canonical actor enablements',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionSourceEnablementReadSchema)),
            },
          },
        },
        '400': { description: 'Invalid enablements' },
        '401': { description: 'Authentication required' },
        '403': { description: 'Actor permission required' },
        '404': { description: 'Active actor of the requested kind not found' },
        '409': {
          description: 'Stale expected state, conflicting initialization, or ineligible region',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(FusionSourceEnablementUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/:sourceId/enablement',
    describeRoute({
      tags: ['fusion_source_enablement'],
      operationId: 'createFusionSourceEnablement',
      summary: 'Create source enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing requires enable_agent_access. Sources cannot configure enable_backfill or backfill start timestamp. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
      responses: {
        '200': {
          description: 'Canonical actor enablements',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionSourceEnablementReadSchema)),
            },
          },
        },
        '400': { description: 'Invalid enablements' },
        '401': { description: 'Authentication required' },
        '403': { description: 'Actor permission required' },
        '404': { description: 'Active actor of the requested kind not found' },
        '409': {
          description: 'Stale expected state, conflicting initialization, or ineligible region',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(FusionSourceEnablementCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sources/:sourceId/enablement',
    describeRoute({
      tags: ['fusion_source_enablement'],
      operationId: 'deleteFusionSourceEnablement',
      summary: 'Delete source enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing requires enable_agent_access. Sources cannot configure enable_backfill or backfill start timestamp. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
      responses: {
        '200': {
          description: 'Canonical actor enablements',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionSourceEnablementReadSchema)),
            },
          },
        },
        '400': { description: 'Invalid enablements' },
        '401': { description: 'Authentication required' },
        '403': { description: 'Actor permission required' },
        '404': { description: 'Active actor of the requested kind not found' },
        '409': {
          description: 'Stale expected state, conflicting initialization, or ineligible region',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/destinations/:destinationId/enablement',
    describeRoute({
      tags: ['fusion_destination_enablement'],
      operationId: 'getFusionDestinationEnablement',
      summary: 'Get destination enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing and enable_backfill independently require enable_agent_access. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
      responses: {
        '200': {
          description: 'Canonical actor enablements',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionDestinationEnablementReadSchema)),
            },
          },
        },
        '400': { description: 'Invalid enablements' },
        '401': { description: 'Authentication required' },
        '403': { description: 'Actor permission required' },
        '404': { description: 'Active actor of the requested kind not found' },
        '409': {
          description: 'Stale expected state, conflicting initialization, or ineligible region',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/destinations/:destinationId/enablement',
    describeRoute({
      tags: ['fusion_destination_enablement'],
      operationId: 'updateFusionDestinationEnablement',
      summary: 'Update destination enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing and enable_backfill independently require enable_agent_access. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
      responses: {
        '200': {
          description: 'Canonical actor enablements',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionDestinationEnablementReadSchema)),
            },
          },
        },
        '400': { description: 'Invalid enablements' },
        '401': { description: 'Authentication required' },
        '403': { description: 'Actor permission required' },
        '404': { description: 'Active actor of the requested kind not found' },
        '409': {
          description: 'Stale expected state, conflicting initialization, or ineligible region',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FusionDestinationEnablementUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/:destinationId/enablement',
    describeRoute({
      tags: ['fusion_destination_enablement'],
      operationId: 'createFusionDestinationEnablement',
      summary: 'Create destination enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing and enable_backfill independently require enable_agent_access. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
      responses: {
        '200': {
          description: 'Canonical actor enablements',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionDestinationEnablementReadSchema)),
            },
          },
        },
        '400': { description: 'Invalid enablements' },
        '401': { description: 'Authentication required' },
        '403': { description: 'Actor permission required' },
        '404': { description: 'Active actor of the requested kind not found' },
        '409': {
          description: 'Stale expected state, conflicting initialization, or ineligible region',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FusionDestinationEnablementCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/destinations/:destinationId/enablement',
    describeRoute({
      tags: ['fusion_destination_enablement'],
      operationId: 'deleteFusionDestinationEnablement',
      summary: 'Delete destination enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing and enable_backfill independently require enable_agent_access. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
      responses: {
        '200': {
          description: 'Canonical actor enablements',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionDestinationEnablementReadSchema)),
            },
          },
        },
        '400': { description: 'Invalid enablements' },
        '401': { description: 'Authentication required' },
        '403': { description: 'Actor permission required' },
        '404': { description: 'Active actor of the requested kind not found' },
        '409': {
          description: 'Stale expected state, conflicting initialization, or ineligible region',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connections/:connectionId/enablement',
    describeRoute({
      tags: ['fusion_connection_enablement'],
      operationId: 'getFusionConnectionEnablement',
      summary: 'Get connection enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags, returning 409 on stale state. DELETE clears all flags without deleting the connection.',
      responses: {
        '200': {
          description: 'Canonical connection enablements',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionConnectionEnablementReadSchema)),
            },
          },
        },
        '400': { description: 'Invalid enablements' },
        '401': { description: 'Authentication required' },
        '403': { description: 'Connection permission required' },
        '404': { description: 'Active connection not found' },
        '409': { description: 'Stale expected state or conflicting initialization' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/connections/:connectionId/enablement',
    describeRoute({
      tags: ['fusion_connection_enablement'],
      operationId: 'updateFusionConnectionEnablement',
      summary: 'Update connection enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags, returning 409 on stale state. DELETE clears all flags without deleting the connection.',
      responses: {
        '200': {
          description: 'Canonical connection enablements',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionConnectionEnablementReadSchema)),
            },
          },
        },
        '400': { description: 'Invalid enablements' },
        '401': { description: 'Authentication required' },
        '403': { description: 'Connection permission required' },
        '404': { description: 'Active connection not found' },
        '409': { description: 'Stale expected state or conflicting initialization' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FusionConnectionEnablementUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/:connectionId/enablement',
    describeRoute({
      tags: ['fusion_connection_enablement'],
      operationId: 'createFusionConnectionEnablement',
      summary: 'Create connection enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags, returning 409 on stale state. DELETE clears all flags without deleting the connection.',
      responses: {
        '200': {
          description: 'Canonical connection enablements',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionConnectionEnablementReadSchema)),
            },
          },
        },
        '400': { description: 'Invalid enablements' },
        '401': { description: 'Authentication required' },
        '403': { description: 'Connection permission required' },
        '404': { description: 'Active connection not found' },
        '409': { description: 'Stale expected state or conflicting initialization' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FusionConnectionEnablementCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connections/:connectionId/enablement',
    describeRoute({
      tags: ['fusion_connection_enablement'],
      operationId: 'deleteFusionConnectionEnablement',
      summary: 'Delete connection enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags, returning 409 on stale state. DELETE clears all flags without deleting the connection.',
      responses: {
        '200': {
          description: 'Canonical connection enablements',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionConnectionEnablementReadSchema)),
            },
          },
        },
        '400': { description: 'Invalid enablements' },
        '401': { description: 'Authentication required' },
        '403': { description: 'Connection permission required' },
        '404': { description: 'Active connection not found' },
        '409': { description: 'Stale expected state or conflicting initialization' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/resolve_enablement_for_sync',
    describeRoute({
      tags: ['fusion_enablement_resolver'],
      operationId: 'resolveFusionEnablementForSync',
      summary: 'Resolve trusted destination runtime settings for an assigned sync (Cloud only)',
      description:
        'Requires a dataplane service account assigned to the persisted workload. All identity assertions and the actual connector image are verified against platform metadata. No secret values are returned. Rollout is disabled by default.',
      responses: {
        '200': {
          description: 'Trusted destination settings, or an explicit disabled result',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionEnablementResolveResponseSchema)),
            },
          },
        },
        '403': { description: 'Workload is not assigned to this dataplane identity' },
        '404': { description: 'Active sync identity not found' },
        '409': {
          description:
            'Enabled sync has invalid routing, connector image, or runtime configuration',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(FusionEnablementResolveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/:connectionId/backfill',
    describeRoute({
      tags: ['fusion_connection_backfill'],
      operationId: 'requestFusionConnectionBackfill',
      summary: 'Request a Fusion backfill for a connection (Cloud only)',
      description:
        "Forwards to Agents, which queues one backfill run per named stream, or one all-streams run when streams is omitted, and reports each stream's outcome. A stream whose current run is still queued or running keeps it and comes back as running, so retrying is safe. Requires the connection to be enabled for Fusion indexing.",
      responses: {
        '200': {
          description: 'Per-stream backfill outcomes',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionConnectionBackfillResponseSchema)),
            },
          },
        },
        '401': { description: 'Authentication required' },
        '403': { description: 'Insufficient workspace permission' },
        '404': { description: 'Connection not found' },
        '409': {
          description:
            'Connection is not enabled for Fusion backfill, or the request conflicts with the current resource state',
        },
        '422': { description: 'Invalid backfill request' },
        '502': { description: 'Invalid upstream response' },
        '503': { description: 'Upstream unavailable' },
        '504': { description: 'Upstream timed out' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FusionConnectionBackfillRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/create',
    describeRoute({
      tags: ['workspace'],
      summary: 'Creates a workspace',
      operationId: 'createWorkspace',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/create_if_not_exist',
    describeRoute({
      tags: ['workspace', 'internal'],
      summary:
        'Creates a workspace with an explicit workspace ID. This should be use in acceptance tests only.',
      operationId: 'createWorkspaceIfNotExist',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceCreateWithIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/delete',
    describeRoute({
      tags: ['workspace'],
      summary: 'Deletes a workspace',
      operationId: 'deleteWorkspace',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/list_paginated',
    describeRoute({
      tags: ['workspace'],
      summary:
        'List workspaces by given workspace IDs registered in the current Airbyte deployment. This function also supports pagination.',
      operationId: 'listWorkspacesPaginated',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadListSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ListResourcesForWorkspacesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/list_by_organization_id',
    describeRoute({
      summary:
        'List workspaces under the given org id. This function also supports searching by keyword and pagination.',
      tags: ['workspace'],
      operationId: 'listWorkspacesInOrganization',
      responses: {
        '200': {
          description: 'Successfully retrieved workspaces under the given org id.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ListWorkspacesInOrganizationRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/list_by_user_id',
    describeRoute({
      summary:
        'List workspaces by a given user id. The function also supports searching by keyword and pagination.',
      tags: ['workspace'],
      operationId: 'listWorkspacesByUser',
      responses: {
        '200': {
          description: 'Successfully retrieved workspaces by given user id.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ListWorkspacesByUserRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_available_dbt_jobs',
    describeRoute({
      tags: ['workspace'],
      summary:
        'Calls the dbt Cloud `List Accounts` and `List jobs` APIs to get the list of available jobs for the dbt auth token associated with the requested workspace config.',
      operationId: 'getAvailableDbtJobsForWorkspace',
      responses: {
        '200': {
          description: 'Successfully retrieved available dbt Cloud jobs',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceGetDbtJobsResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceGetDbtJobsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get',
    describeRoute({
      tags: ['workspace'],
      summary: 'Find workspace by ID',
      operationId: 'getWorkspace',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_by_slug',
    describeRoute({
      tags: ['workspace'],
      summary: 'Find workspace by slug',
      operationId: 'getWorkspaceBySlug',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SlugRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_by_connection_id',
    describeRoute({
      tags: ['workspace'],
      summary: 'Find workspace by connection id',
      operationId: 'getWorkspaceByConnectionId',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_by_connection_id_with_tombstone',
    describeRoute({
      tags: ['workspace'],
      summary: 'Find workspace by connection id including the tombstone ones',
      operationId: 'getWorkspaceByConnectionIdWithTombstone',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_organization_info',
    describeRoute({
      tags: ['workspace'],
      summary:
        "Retrieve a workspace's basic organization info that is accessible for all workspace members, regardless of organization membership.",
      operationId: 'getOrganizationInfo',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationInfoReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/update',
    describeRoute({
      tags: ['workspace'],
      summary: 'Update workspace state',
      operationId: 'updateWorkspace',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/update_name',
    describeRoute({
      tags: ['workspace'],
      summary: 'Update workspace name',
      operationId: 'updateWorkspaceName',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceUpdateNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/update_organization',
    describeRoute({
      tags: ['workspace'],
      summary: 'Update workspace organization',
      operationId: 'updateWorkspaceOrganization',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceUpdateOrganizationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_usage',
    describeRoute({
      tags: ['workspace', 'cloud-only'],
      summary: 'Get usage for a workspace',
      operationId: 'getWorkspaceUsage',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceUsageReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceUsageRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/get_data_worker_availability',
    describeRoute({
      tags: ['workspace', 'cloud-only'],
      summary: 'Get Data Worker availability for a workspace',
      operationId: 'getWorkspaceDataWorkerAvailability',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WorkspaceDataWorkerAvailabilityReadSchema),
              ),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceDataWorkerAvailabilityRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workspaces/tag_feedback_status_as_done',
    describeRoute({
      tags: ['workspace'],
      summary: 'Update workspace feedback state',
      operationId: 'updateWorkspaceFeedback',
      responses: {
        '204': { description: 'The feedback state has been properly updated' },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceGiveFeedbackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/try',
    describeRoute({
      tags: ['notifications'],
      summary: 'Try sending a notifications; to be deprecated',
      operationId: 'tryNotificationConfig',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(NotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/try_webhook',
    describeRoute({
      tags: ['notifications'],
      summary: 'Try sending a notifications to webhook',
      operationId: 'tryNotificationWebhookConfig',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(NotificationWebhookConfigValidationRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/update',
    describeRoute({
      tags: ['source_definition'],
      summary: 'Update a sourceDefinition',
      operationId: 'updateSourceDefinition',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceDefinitionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/list',
    describeRoute({
      tags: ['source_definition'],
      summary: 'List all the sourceDefinitions the current Airbyte deployment is configured to use',
      operationId: 'listSourceDefinitions',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionReadListSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/list_latest',
    describeRoute({
      tags: ['source_definition'],
      summary: 'List the latest sourceDefinitions Airbyte supports',
      description: 'Guaranteed to retrieve the latest information on supported sources.',
      operationId: 'listLatestSourceDefinitions',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionReadListSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get',
    describeRoute({
      tags: ['source_definition'],
      summary: 'Get source',
      operationId: 'getSourceDefinition',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceDefinitionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/delete',
    describeRoute({
      tags: ['source_definition'],
      summary: 'Delete a source definition',
      operationId: 'deleteSourceDefinition',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceDefinitionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/list_private',
    describeRoute({
      tags: ['source_definition'],
      summary:
        "List all private, non-custom sourceDefinitions, and for each indicate whether the given workspace has a grant for using the definition. Used by admins to view and modify a given workspace's grants.",
      operationId: 'listPrivateSourceDefinitions',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrivateSourceDefinitionReadListSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/list_for_workspace',
    describeRoute({
      tags: ['source_definition'],
      summary: 'List all the sourceDefinitions the given workspace is configured to use',
      operationId: 'listSourceDefinitionsForWorkspace',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionReadListSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdActorDefinitionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/list_enterprise_source_stubs',
    describeRoute({
      tags: ['source_definition'],
      summary: 'List all enterprise source connector stubs from a specified GCS bucket.',
      operationId: 'listEnterpriseSourceStubs',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EnterpriseConnectorStubsReadListSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/list_enterprise_stubs_for_workspace',
    describeRoute({
      tags: ['source_definition'],
      summary: 'List all enterprise source connector stubs for a specified workspace.',
      operationId: 'listEnterpriseSourceStubsForWorkspace',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EnterpriseConnectorStubsReadListSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/create_custom',
    describeRoute({
      tags: ['source_definition'],
      summary: 'Creates a custom sourceDefinition for the given workspace or organization',
      operationId: 'createCustomSourceDefinition',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CustomSourceDefinitionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get_for_workspace',
    describeRoute({
      tags: ['source_definition'],
      summary: 'Get a sourceDefinition that is configured for the given workspace',
      operationId: 'getSourceDefinitionForWorkspace',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/get_for_scope',
    describeRoute({
      tags: ['source_definition'],
      summary: 'Get a sourceDefinition that is configured for the given workspace or organization',
      operationId: 'getSourceDefinitionForScope',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/grant_definition',
    describeRoute({
      tags: ['source_definition'],
      summary: 'grant a private, non-custom sourceDefinition to a given workspace or organization',
      operationId: 'grantSourceDefinition',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrivateSourceDefinitionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definitions/revoke_definition',
    describeRoute({
      tags: ['source_definition'],
      summary:
        'revoke a grant to a private, non-custom sourceDefinition from a given workspace or organization',
      operationId: 'revokeSourceDefinition',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definition_versions/get_for_source',
    describeRoute({
      tags: ['actor_definition_version'],
      summary: 'Get actor definition version for a source.',
      operationId: 'getActorDefinitionVersionForSourceId',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActorDefinitionVersionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definition_specifications/get',
    describeRoute({
      tags: ['source_definition_specification'],
      summary: 'Get specification for a SourceDefinition.',
      operationId: 'getSourceDefinitionSpecification',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionSpecificationReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_definition_specifications/get_for_source',
    describeRoute({
      tags: ['source_definition_specification'],
      summary: 'Get specification for a source.',
      operationId: 'getSpecificationForSourceId',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionSpecificationReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definition_versions/resolve',
    describeRoute({
      tags: ['actor_definition_version'],
      summary: 'Resolve an actor definition version by version tag.',
      operationId: 'resolveActorDefinitionVersionByTag',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ResolveActorDefinitionVersionResponseSchema),
              ),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ResolveActorDefinitionVersionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definition_versions/get_default',
    describeRoute({
      tags: ['actor_definition_version'],
      summary: 'Get the default actor definition version for the actor.',
      operationId: 'getActorDefinitionVersionDefault',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActorDefinitionVersionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GetActorDefinitionVersionDefaultRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definitions/create',
    describeRoute({
      tags: ['actor_definition', 'internal'],
      summary:
        'Creates an actor definition (source or destination) for the given workspace or organization',
      operationId: 'createActorDefinition',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    requestId: Schema.String.annotate({
                      description:
                        'Unique identifier for the async actor definition creation request',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['actor_definition', 'internal'],
      summary: 'Updates an actor definition (source or destination)',
      operationId: 'updateActorDefinition',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    requestId: Schema.String.annotate({
                      description:
                        'Unique identifier for the async actor definition update request',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['actor_definition', 'internal'],
      summary: 'Finishes processing an actor definition create or update operation',
      operationId: 'finishActorDefinitionUpdate',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    actorDefinitionId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description:
                          'The ID of the actor definition (returned for create operations, null for updates)',
                      }),
                    ),
                    failureReason: Schema.optionalKey(FailureReasonSchema),
                  }),
                ),
              ),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ActorDefinitionFinishRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definitions/result',
    describeRoute({
      tags: ['actor_definition', 'internal'],
      summary: 'Get the result of an actor definition create or update operation',
      operationId: 'getActorDefinitionResult',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.Literals(['pending', 'running', 'succeeded', 'failed']).annotate(
                      { description: 'The status of the operation' },
                    ),
                    actorDefinitionId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description:
                          'The ID of the actor definition (only present when status is succeeded and operation was create)',
                      }),
                    ),
                    failureReason: Schema.optionalKey(FailureReasonSchema),
                  }),
                ),
              ),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['declarative_source_definitions'],
      summary: 'Create a declarative manifest to be used by the specified source definition',
      operationId: 'createDeclarativeSourceDefinitionManifest',
      responses: {
        '201': { description: 'Successful operation' },
        '400': { description: 'Definition is not declarative source' },
        '404': NotFoundResponseResponse,
        '409': { description: 'Version already exists for definition id' },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(DeclarativeSourceDefinitionCreateManifestRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/declarative_source_definitions/update_active_manifest',
    describeRoute({
      tags: ['declarative_source_definitions'],
      summary: 'Update the declarative manifest version for a source',
      operationId: 'updateDeclarativeManifestVersion',
      responses: {
        '204': { description: 'Successful operation' },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateActiveManifestRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/declarative_source_definitions/list_manifests',
    describeRoute({
      tags: ['declarative_source_definitions'],
      summary:
        'List all available declarative manifest versions of a declarative source definition',
      operationId: 'listDeclarativeManifests',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeclarativeManifestsReadListSchema)),
            },
          },
        },
        '400': { description: 'Definition is not declarative source' },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ListDeclarativeManifestsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/create',
    describeRoute({
      tags: ['connector_builder_project'],
      summary: 'Create new connector builder project',
      operationId: 'createConnectorBuilderProject',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConnectorBuilderProjectIdWithWorkspaceIdSchema),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorBuilderProjectWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/publish',
    describeRoute({
      tags: ['connector_builder_project'],
      summary: 'Publish a connector to the workspace',
      operationId: 'publishConnectorBuilderProject',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDefinitionIdBodySchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorBuilderPublishRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/get_base_image',
    describeRoute({
      tags: ['connector_builder_project'],
      summary: 'Get the base image for the declarative manifest',
      operationId: 'getDeclarativeManifestBaseImage',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeclarativeManifestBaseImageReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DeclarativeManifestRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/update',
    describeRoute({
      tags: ['connector_builder_project'],
      summary: 'Update connector builder project',
      operationId: 'updateConnectorBuilderProject',
      responses: { '204': { description: 'Successful operation' } },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(ExistingConnectorBuilderProjectWithWorkspaceIdSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/delete',
    describeRoute({
      tags: ['connector_builder_project'],
      summary: 'Deletes connector builder project',
      operationId: 'deleteConnectorBuilderProject',
      responses: { '204': { description: 'Successful operation' } },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorBuilderProjectIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/list',
    describeRoute({
      tags: ['connector_builder_project'],
      summary: 'List connector builder projects for workspace',
      operationId: 'listConnectorBuilderProjects',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorBuilderProjectReadListSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/get_with_manifest',
    describeRoute({
      tags: ['connector_builder_project'],
      summary: 'Get a connector builder project with draft manifest',
      operationId: 'getConnectorBuilderProject',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorBuilderProjectReadSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorBuilderProjectIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/get_for_definition_id',
    describeRoute({
      tags: ['connector_builder_project'],
      summary: 'Get a connector builder project by source definition ID',
      operationId: 'getConnectorBuilderProjectIdForDefinitionId',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BuilderProjectForDefinitionResponseSchema),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BuilderProjectForDefinitionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/update_testing_values',
    describeRoute({
      tags: ['connector_builder_project'],
      summary: 'Submit a set of testing values to persist for a connector builder project',
      operationId: 'updateConnectorBuilderProjectTestingValues',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConnectorBuilderProjectTestingValuesSchema),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorBuilderProjectTestingValuesUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/read_stream',
    describeRoute({
      tags: ['connector_builder_project'],
      summary:
        'Reads the target stream of the connector builder project using the persisted testing values',
      operationId: 'readConnectorBuilderProjectStream',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorBuilderProjectStreamReadSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(ConnectorBuilderProjectStreamReadRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/full_resolve',
    describeRoute({
      tags: ['connector_builder_project'],
      summary:
        'Given a JSON manifest, returns a JSON manifest with all dynamic streams and all of the $refs and $parameters resolved and flattened',
      operationId: 'fullResolveManifestBuilderProject',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorBuilderResolvedManifestSchema)),
            },
          },
        },
        '400': ExceptionResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(ConnectorBuilderProjectFullResolveRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/resolve',
    describeRoute({
      tags: ['connector_builder_project'],
      summary:
        'Given a JSON manifest, returns a JSON manifest with all of the $refs and $parameters resolved and flattened',
      operationId: 'resolveManifestBuilderProject',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorBuilderResolvedManifestSchema)),
            },
          },
        },
        '400': ExceptionResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorBuilderProjectResolveRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/capabilities',
    describeRoute({
      tags: ['connector_builder_project'],
      summary: 'Get connector builder capabilities',
      operationId: 'getConnectorBuilderCapabilities',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorBuilderCapabilitiesSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/fork',
    describeRoute({
      tags: ['connector_builder_project'],
      summary: 'Creates a new builder project that is a fork of an existing source definition',
      operationId: 'createForkedConnectorBuilderProject',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConnectorBuilderProjectIdWithWorkspaceIdSchema),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorBuilderProjectForkRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/contribute/check',
    describeRoute({
      tags: ['connector_builder_project'],
      summary: 'Checks if a connector being contributed already exists',
      operationId: 'checkContribution',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckContributionReadSchema)),
            },
          },
        },
        '400': ExceptionResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CheckContributionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/contribute/generate',
    describeRoute({
      tags: ['connector_builder_project'],
      summary: 'Generates a connector module and pushes it to Github as a PR',
      operationId: 'generateContribution',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenerateContributionResponseSchema)),
            },
          },
        },
        '400': ExceptionResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GenerateContributionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_assist/process',
    describeRoute({
      tags: ['connector_builder_assist'],
      summary: 'Assist server access point',
      operationId: 'assistV1Process',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssistV1ProcessSchema)),
            },
          },
        },
        '400': ExceptionResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AssistV1ProcessRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_assist/warm',
    describeRoute({
      tags: ['connector_builder_assist'],
      summary: 'Assist server warming access point',
      operationId: 'assistV1Warm',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssistV1ProcessSchema)),
            },
          },
        },
        '400': ExceptionResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AssistV1ProcessRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_documentation/get',
    describeRoute({
      tags: ['connector_documentation'],
      summary: 'Get the documentation for a connector',
      operationId: 'getConnectorDocumentation',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorDocumentationReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorDocumentationRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/create',
    describeRoute({
      tags: ['source'],
      summary: 'Create a source',
      operationId: 'createSource',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SourceReadSchema)) },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/update',
    describeRoute({
      tags: ['source'],
      summary: 'Update a source',
      operationId: 'updateSource',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SourceReadSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/partial_update',
    describeRoute({
      tags: ['source'],
      summary: 'Partially update a source',
      operationId: 'partialUpdateSource',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SourceReadSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PartialSourceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/upgrade_version',
    describeRoute({
      tags: ['source'],
      summary: 'Upgrade a source to the latest version',
      operationId: 'upgradeSourceVersion',
      responses: {
        '204': { description: 'Successful operation' },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/list',
    describeRoute({
      tags: ['source'],
      summary: 'List sources for workspace',
      description: 'List sources for workspace. Does not return deleted sources.',
      operationId: 'listSourcesForWorkspace',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ActorListCursorPaginatedRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/list_paginated',
    describeRoute({
      tags: ['source'],
      summary: 'List sources for workspace',
      description: 'List sources for workspace. Does not return deleted sources. Paginated.',
      operationId: 'listSourcesForWorkspacePaginated',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ListResourcesForWorkspacesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/get',
    describeRoute({
      tags: ['source'],
      summary: 'Get source',
      operationId: 'getSource',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SourceReadSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/get_with_metadata',
    describeRoute({
      tags: ['source'],
      summary: 'Get source with metadata',
      operationId: 'getSourceWithMetadata',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceReadWithMetadataSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceIdWithSecretCoordinatesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/most_recent_source_actor_catalog',
    describeRoute({
      tags: ['source'],
      summary: 'Get most recent ActorCatalog for source',
      operationId: 'getMostRecentSourceActorCatalog',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActorCatalogWithUpdatedAtSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/search',
    describeRoute({
      tags: ['source'],
      summary: 'Search sources',
      operationId: 'searchSources',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceReadListSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/delete',
    describeRoute({
      tags: ['source'],
      summary: 'Delete a source',
      operationId: 'deleteSource',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workspaces/:workspaceId/skills/docs',
    describeRoute({
      tags: ['workspace'],
      operationId: 'getWorkspaceSkillDocs',
      summary: 'Read connector skill documentation',
      description:
        'Cloud-only connector documentation. Requires workspace reader access and enabled agent access.',
      responses: {
        '200': {
          description: 'Connector skill documentation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SkillDocsResponseSchema)),
            },
          },
        },
        '401': CloudExecutionProblemResponseResponse,
        '403': CloudExecutionProblemResponseResponse,
        '404': CloudExecutionProblemResponseResponse,
        '422': CloudExecutionProblemResponseResponse,
        '502': CloudExecutionProblemResponseResponse,
        '503': CloudExecutionProblemResponseResponse,
        '504': CloudExecutionProblemResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, section: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/:destinationId/execute',
    describeRoute({
      tags: ['destination_execution'],
      operationId: 'executeDestination',
      summary: 'Execute a read-only destination SQL query',
      description:
        'Cloud-only sql_select execution for an enabled destination. Requires workspace reader access.',
      responses: {
        '200': {
          description: 'Query data and optional metadata.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationExecuteResponseSchema)),
            },
          },
        },
        '401': CloudExecutionProblemResponseResponse,
        '403': CloudExecutionProblemResponseResponse,
        '404': CloudExecutionProblemResponseResponse,
        '405': CloudExecutionProblemResponseResponse,
        '413': CloudExecutionProblemResponseResponse,
        '422': CloudExecutionProblemResponseResponse,
        '502': CloudExecutionProblemResponseResponse,
        '503': CloudExecutionProblemResponseResponse,
        '504': CloudExecutionProblemResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DestinationExecuteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/:sourceId/execute',
    describeRoute({
      tags: ['source_execution'],
      operationId: 'executeSource',
      summary: 'Execute a read-only source action',
      description:
        'Executes a supported JSON-only direct read for an explicitly enabled Cloud source. Available entities, actions and parameters depend on the source connector. Describe, writes, downloads, streaming and Context Store operations are not supported. Controlled Cloud-only availability; this operation is unavailable (503) until the execution backend is configured. This route is not exposed in non-Cloud deployments. Requires reader access to the source workspace. An organization administrator must enable the Context layer for the organization and workspace, and the source must be enabled for agent access. Semantic-search indexing is not required. Requests are limited to 64 KiB and responses to 1 MiB. Production activation is coordinated separately.',
      responses: {
        '200': {
          description: 'The source action returned JSON data and optional connector metadata.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceExecuteResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceExecuteProblemSchema)),
            },
          },
        },
        '403': {
          description: 'Source execution is not permitted.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceExecuteProblemSchema)),
            },
          },
        },
        '404': {
          description: 'Source not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceExecuteProblemSchema)),
            },
          },
        },
        '413': {
          description: 'Request exceeds the size limit.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceExecuteProblemSchema)),
            },
          },
        },
        '422': {
          description: 'Invalid or unsupported input.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceExecuteProblemSchema)),
            },
          },
        },
        '502': {
          description: 'Execution backend returned an invalid response or failed.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceExecuteProblemSchema)),
            },
          },
        },
        '503': {
          description: 'Execution is disabled, unavailable, or at capacity.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceExecuteProblemSchema)),
            },
          },
        },
        '504': {
          description: 'Execution timed out.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceExecuteProblemSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(SourceExecuteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/check_connection',
    describeRoute({
      tags: ['source'],
      summary: 'Check connection to the source',
      operationId: 'checkConnectionToSource',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckConnectionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/check_connection_for_update',
    describeRoute({
      tags: ['source'],
      summary: 'Check connection for a proposed update to a source',
      operationId: 'checkConnectionToSourceForUpdate',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckConnectionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/discover_schema',
    describeRoute({
      tags: ['source'],
      summary: 'Discover the schema catalog of the source',
      operationId: 'discoverSchemaForSource',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDiscoverSchemaReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceDiscoverSchemaRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/apply_schema_changes',
    describeRoute({
      tags: ['source'],
      summary:
        'Auto propagate the change on a catalog to a catalog saved in the DB. It will fetch all the connections linked to a source id and apply the provided diff to their catalog.',
      operationId: 'applySchemaChangeForSource',
      responses: {
        '204': { description: 'The schema was properly auto propagate' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceAutoPropagateChangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/write_discover_catalog_result',
    describeRoute({
      tags: ['source', 'internal'],
      summary:
        'Should only be called from job pods, to write result from discover activity back to DB.',
      operationId: 'writeDiscoverCatalogResult',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DiscoverCatalogResultSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceDiscoverSchemaWriteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/write_discover_catalog_result',
    describeRoute({
      tags: ['destination', 'internal'],
      summary:
        'Should only be called from job pods, to write result from destination discover activity back to DB.',
      operationId: 'writeDestinationDiscoverCatalogResult',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DiscoverCatalogResultSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationDiscoverSchemaWriteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/update',
    describeRoute({
      tags: ['destination_definition'],
      summary: 'Update destinationDefinition',
      operationId: 'updateDestinationDefinition',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationDefinitionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list',
    describeRoute({
      tags: ['destination_definition'],
      summary:
        'List all the destinationDefinitions the current Airbyte deployment is configured to use',
      operationId: 'listDestinationDefinitions',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDefinitionReadListSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list_latest',
    describeRoute({
      tags: ['destination_definition'],
      summary: 'List the latest destinationDefinitions Airbyte supports',
      description: 'Guaranteed to retrieve the latest information on supported destinations.',
      operationId: 'listLatestDestinationDefinitions',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDefinitionReadListSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get',
    describeRoute({
      tags: ['destination_definition'],
      summary: 'Get destinationDefinition',
      operationId: 'getDestinationDefinition',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/delete',
    describeRoute({
      tags: ['destination_definition'],
      summary: 'Delete a destination definition',
      operationId: 'deleteDestinationDefinition',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list_private',
    describeRoute({
      tags: ['destination_definition'],
      summary:
        "List all private, non-custom destinationDefinitions, and for each indicate whether the given workspace has a grant for using the definition. Used by admins to view and modify a given workspace's grants.",
      operationId: 'listPrivateDestinationDefinitions',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PrivateDestinationDefinitionReadListSchema),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list_for_workspace',
    describeRoute({
      tags: ['destination_definition'],
      summary: 'List all the destinationDefinitions the given workspace is configured to use',
      operationId: 'listDestinationDefinitionsForWorkspace',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDefinitionReadListSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdActorDefinitionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/list_enterprise_stubs_for_workspace',
    describeRoute({
      tags: ['destination_definition'],
      summary: 'List all enterprise destination connector stubs for a specified workspace.',
      operationId: 'listEnterpriseDestinationStubsForWorkspace',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EnterpriseConnectorStubsReadListSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/create_custom',
    describeRoute({
      tags: ['destination_definition'],
      summary: 'Creates a custom destinationDefinition for the given workspace',
      operationId: 'createCustomDestinationDefinition',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CustomDestinationDefinitionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get_for_workspace',
    describeRoute({
      tags: ['destination_definition'],
      summary: 'Get a destinationDefinition that is configured for the given workspace',
      operationId: 'getDestinationDefinitionForWorkspace',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/get_for_scope',
    describeRoute({
      tags: ['destination_definition'],
      summary: 'Get a destinationDefinition that is configured for the given scope',
      operationId: 'getDestinationDefinitionForScope',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/grant_definition',
    describeRoute({
      tags: ['destination_definition'],
      summary:
        'grant a private, non-custom destinationDefinition to a given workspace or organization',
      operationId: 'grantDestinationDefinition',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrivateDestinationDefinitionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definitions/revoke_definition',
    describeRoute({
      tags: ['destination_definition'],
      summary:
        'revoke a grant to a private, non-custom destinationDefinition from a given workspace or organization',
      operationId: 'revokeDestinationDefinition',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/actor_definition_versions/get_for_destination',
    describeRoute({
      tags: ['actor_definition_version'],
      summary: 'Get actor definition version for a destination.',
      operationId: 'getActorDefinitionVersionForDestinationId',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActorDefinitionVersionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definition_specifications/get',
    describeRoute({
      tags: ['destination_definition_specification'],
      summary: 'Get specification for a destinationDefinition',
      operationId: 'getDestinationDefinitionSpecification',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DestinationDefinitionSpecificationReadSchema),
              ),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_definition_specifications/get_for_destination',
    describeRoute({
      tags: ['destination_definition_specification'],
      summary: 'Get specification for a destination',
      operationId: 'getSpecificationForDestinationId',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DestinationDefinitionSpecificationReadSchema),
              ),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/create',
    describeRoute({
      tags: ['destination'],
      summary: 'Create a destination',
      operationId: 'createDestination',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/update',
    describeRoute({
      tags: ['destination'],
      summary: 'Update a destination',
      operationId: 'updateDestination',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/partial_update',
    describeRoute({
      tags: ['destination'],
      summary: 'Update a destination partially',
      operationId: 'partialUpdateDestination',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PartialDestinationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/upgrade_version',
    describeRoute({
      tags: ['destination'],
      summary: 'Upgrade a destination to the latest version',
      operationId: 'upgradeDestinationVersion',
      responses: {
        '204': { description: 'Successful operation' },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/list',
    describeRoute({
      tags: ['destination'],
      summary: 'List configured destinations for a workspace',
      operationId: 'listDestinationsForWorkspace',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ActorListCursorPaginatedRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/list_paginated',
    describeRoute({
      tags: ['destination'],
      summary: 'List configured destinations for a workspace. Pginated',
      operationId: 'listDestinationsForWorkspacesPaginated',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ListResourcesForWorkspacesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/get',
    describeRoute({
      tags: ['destination'],
      summary: 'Get configured destination',
      operationId: 'getDestination',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/discover_schema',
    describeRoute({
      tags: ['destination'],
      summary: 'Discover the catalog for a destination',
      operationId: 'discoverCatalogForDestination',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDiscoverReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationDiscoverSchemaRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/get_catalog_for_connection',
    describeRoute({
      tags: ['destination'],
      summary: 'Get the destination catalog for a connection',
      operationId: 'getCatalogForConnection',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationDiscoverReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/search',
    describeRoute({
      tags: ['destination'],
      summary: 'Search destinations',
      operationId: 'searchDestinations',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DestinationReadListSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/check_connection',
    describeRoute({
      tags: ['destination'],
      summary: 'Check connection to the destination',
      operationId: 'checkConnectionToDestination',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckConnectionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/check_connection_for_update',
    describeRoute({
      tags: ['destination'],
      summary: 'Check connection for a proposed update to a destination',
      operationId: 'checkConnectionToDestinationForUpdate',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckConnectionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destinations/delete',
    describeRoute({
      tags: ['destination'],
      summary: 'Delete the destination',
      operationId: 'deleteDestination',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/create',
    describeRoute({
      tags: ['connection'],
      summary: 'Create a connection between a source and a destination',
      operationId: 'createConnection',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/update',
    describeRoute({
      tags: ['connection'],
      summary: 'Update a connection',
      description:
        "Apply a patch-style update to a connection. Only fields present on the update request body will be updated.\nNote that if a catalog is present in the request body, the connection's entire catalog will be replaced\nwith the catalog from the request. This means that to modify a single stream, the entire new catalog\ncontaining the updated stream needs to be sent.\n",
      operationId: 'updateConnection',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/update_with_reason',
    describeRoute({
      tags: ['connection'],
      summary: 'Update a connection with reason',
      operationId: 'updateConnectionWithReason',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionUpdateWithReasonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/list',
    describeRoute({
      tags: ['connection'],
      summary: 'Returns all connections for a workspace.',
      description: 'List connections for workspace. Does not return deleted connections.',
      operationId: 'listConnectionsForWorkspace',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/list_paginated',
    describeRoute({
      tags: ['connection'],
      summary: 'Returns all connections for a workspace. Paginated.',
      description:
        'List connections for workspace. Does not return deleted connections. Paginated.',
      operationId: 'listConnectionsForWorkspacesPaginated',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ListConnectionsForWorkspacesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/list_all',
    describeRoute({
      tags: ['connection'],
      summary: 'Returns all connections for a workspace, including deleted connections.',
      description: 'List connections for workspace, including deleted connections.',
      operationId: 'listAllConnectionsForWorkspace',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/status',
    describeRoute({
      tags: ['connection'],
      summary: 'Get the status of multiple connections',
      operationId: 'getConnectionStatuses',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionStatusesReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionStatusesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/sync_progress',
    describeRoute({
      tags: ['connection'],
      summary: 'Get progress information of the current sync of a connection',
      operationId: 'getConnectionSyncProgress',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionSyncProgressReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/history/uptime',
    describeRoute({
      tags: ['connection'],
      summary: 'Get the uptime history of a connection',
      operationId: 'getConnectionUptimeHistory',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionUptimeHistoryReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionUptimeHistoryRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/history/data',
    describeRoute({
      tags: ['connection'],
      summary: 'Get the data history of a connection',
      operationId: 'getConnectionDataHistory',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionUptimeHistoryReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionDataHistoryRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/stream_history',
    describeRoute({
      tags: ['connection'],
      summary: 'Get the history of a connection',
      operationId: 'getConnectionStreamHistory',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionStreamHistoryReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionStreamHistoryRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/get',
    describeRoute({
      tags: ['connection'],
      summary: 'Get a single event (including details) in a connection by given event ID',
      operationId: 'getConnectionEvent',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionEventWithDetailsSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionEventIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/list',
    describeRoute({
      tags: ['connection'],
      summary: 'List most recent events in a connection (optional filters may apply)',
      operationId: 'listConnectionEvents',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionEventListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionEventsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/list_minimal',
    describeRoute({
      tags: ['connection'],
      summary: 'List all events in a given time span in a minimal representation',
      operationId: 'listConnectionEventsMinimal',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionEventListMinimalSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionEventsListMinimalRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/backfill',
    describeRoute({
      tags: ['connection'],
      summary: 'Backfill events for a connection',
      operationId: 'backfillConnectionEvents',
      responses: {
        '200': { description: 'Successful operation' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionEventsBackfillRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/events/list_for_job',
    describeRoute({
      tags: ['connection'],
      summary: 'List all connection events for a given job',
      operationId: 'listConnectionEventsForJob',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionEventListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/last_job_per_stream',
    describeRoute({
      tags: ['connection'],
      summary:
        'Get a summary of the last completed job for each indicated stream in the connection.',
      operationId: 'getConnectionLastJobPerStream',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionLastJobPerStreamReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionLastJobPerStreamRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/get',
    describeRoute({
      tags: ['connection'],
      summary: 'Get a connection',
      operationId: 'getConnection',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/getForJob',
    describeRoute({
      tags: ['connection'],
      summary: 'Get a connection for a given jobId',
      operationId: 'getConnectionForJob',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionAndJobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/list_by_actor_definition',
    describeRoute({
      tags: ['connection'],
      summary: 'List all connections that use the provided actor definition',
      operationId: 'listConnectionsByActorDefinition',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ActorDefinitionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/apply_schema_changes',
    describeRoute({
      tags: ['connection'],
      summary:
        'Auto propagate the change on a catalog to a catalog saved in the DB for the given connection.',
      operationId: 'applySchemaChangeForConnection',
      responses: {
        '204': {
          description: 'The schema was properly auto propagated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionAutoPropagateResultSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionAutoPropagateSchemaChangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/postprocess_discovered_catalog',
    describeRoute({
      tags: ['connection'],
      summary:
        'Generate the diff between stored catalog for the connection and catalog provided and postprocess as necessary',
      operationId: 'postprocessDiscoveredCatalogForConnection',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PostprocessDiscoveredCatalogResultSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PostprocessDiscoveredCatalogRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/get_context',
    describeRoute({
      tags: ['connection'],
      summary: 'Retrieves the domain ids for all objects related to a connection.',
      operationId: 'getConnectionContext',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionContextReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/state/get',
    describeRoute({
      tags: ['state'],
      summary: 'Fetch the current state for a connection.',
      operationId: 'getState',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionStateSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/state/create_or_update',
    describeRoute({
      tags: ['state', 'internal'],
      summary: 'Create or update the state for a connection.',
      operationId: 'createOrUpdateState',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionStateSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionStateCreateOrUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/state/create_or_update_safe',
    describeRoute({
      tags: ['state'],
      summary:
        'Create or update the state for a connection. Throws error if a sync is currently running when this is called.',
      operationId: 'createOrUpdateStateSafe',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionStateSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
        '423': ExceptionResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionStateCreateOrUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/search',
    describeRoute({
      tags: ['connection'],
      summary: 'Search connections',
      operationId: 'searchConnections',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionReadListSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/delete',
    describeRoute({
      tags: ['connection'],
      summary: 'Delete a connection',
      operationId: 'deleteConnection',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/sync',
    describeRoute({
      tags: ['connection'],
      summary: 'Trigger a manual sync of the connection',
      operationId: 'syncConnection',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobInfoReadSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/reset',
    describeRoute({
      tags: ['connection'],
      summary:
        'Reset the data for the connection. Deletes data generated by the connection in the destination. Resets any cursors back to initial state.',
      operationId: 'resetConnection',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobInfoReadSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/clear',
    describeRoute({
      tags: ['connection'],
      summary:
        'Clear the data for the connection. Deletes data generated by the connection in the destination. Clear any cursors back to initial state.',
      operationId: 'clearConnection',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobInfoReadSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/auto_disable',
    describeRoute({
      tags: ['connection', 'internal'],
      summary:
        'Sets connection to inactive if it has met any of the auto-disable conditions (i.e. it hits the max number of consecutive job failures or if it hits the max number of days with only failed jobs). Additionally, notifications will be sent if a connection is disabled or warned if it has reached halfway to disable limits. This endpoint is only able to inactivate connections with more than one non-cancelled job.\n',
      operationId: 'autoDisableConnection',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalOperationResultSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/clear/stream',
    describeRoute({
      tags: ['connection'],
      summary:
        'Clear the data for a specific stream in the connection. Deletes data generated by the stream in the destination. Clear any cursors back to initial state.',
      operationId: 'clearConnectionStream',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobInfoReadSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionStreamRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/reset/stream',
    describeRoute({
      tags: ['connection'],
      summary:
        'Reset the data for a specific stream in the connection. Deletes data generated by the stream in the destination. Resets any cursors back to initial state.',
      operationId: 'resetConnectionStream',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobInfoReadSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionStreamRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/refresh',
    describeRoute({
      tags: ['connection'],
      summary:
        'refresh the data for specific streams in the connection. If no stream is specify or the list of stream is empy, all the streams will be refreshed. Resets any cursors back to initial state.',
      operationId: 'refreshConnectionStream',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JobReadResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionStreamRefreshRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/check',
    describeRoute({
      tags: ['operation'],
      summary: 'Check if an operation to be created is valid',
      operationId: 'checkOperation',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckOperationReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OperatorConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/create',
    describeRoute({
      tags: ['operation'],
      summary: 'Create an operation to be applied as part of a connection pipeline',
      operationId: 'createOperation',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OperationCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/update',
    describeRoute({
      tags: ['operation'],
      summary: 'Update an operation',
      operationId: 'updateOperation',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OperationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/list',
    describeRoute({
      tags: ['operation'],
      summary: 'Returns all operations for a connection.',
      description: 'List operations for connection.',
      operationId: 'listOperationsForConnection',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/get',
    describeRoute({
      tags: ['operation'],
      summary: 'Returns an operation',
      operationId: 'getOperation',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OperationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/operations/delete',
    describeRoute({
      tags: ['operation'],
      summary: 'Delete an operation',
      operationId: 'deleteOperation',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OperationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scheduler/sources/check_connection',
    describeRoute({
      tags: ['scheduler'],
      summary: 'Run check connection for a given source configuration',
      operationId: 'executeSourceCheckConnection',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckConnectionReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceCoreConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scheduler/sources/discover_schema',
    describeRoute({
      tags: ['scheduler'],
      summary: 'Run discover schema for a saved source using its configuration',
      description:
        'The sourceId must identify a saved source because the discovery result is written back for that source.',
      operationId: 'executeSourceDiscoverSchema',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceDiscoverSchemaReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceCoreConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scheduler/destinations/check_connection',
    describeRoute({
      tags: ['scheduler'],
      summary: 'Run check connection for a given destination configuration',
      operationId: 'executeDestinationCheckConnection',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckConnectionReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationCoreConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/oauth_params/create',
    describeRoute({
      tags: ['source_oauth'],
      summary:
        "Sets instancewide variables to be used for the oauth flow when creating this source. When set, these variables will be injected into a connector's configuration before any interaction with the connector image itself. This enables running oauth flows with consistent variables e.g: the company's Google Ads developer_token, client_id, and client_secret without the user having to know about these variables.\n",
      operationId: 'setInstancewideSourceOauthParams',
      responses: {
        '200': { description: 'Successful' },
        '400': ExceptionResponseResponse,
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SetInstancewideSourceOauthParamsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/get_consent_url',
    describeRoute({
      tags: ['source_oauth'],
      summary:
        'Given a source connector definition ID, return the URL to the consent screen where to redirect the user to.',
      operationId: 'getSourceOAuthConsent',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthConsentReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceOauthConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/get_embedded_consent_url',
    describeRoute({
      tags: ['source_oauth'],
      summary:
        'Given a source connector definition ID, return the URL to the consent screen where to redirect the user to. This endpoint is specific for the embedded widget, and does not allow configuring the oAuthInputConfiguration for security purposes.',
      operationId: 'getEmbeddedSourceOAuthConsent',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthConsentReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EmbeddedSourceOauthConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/get_oauth_consent_url',
    describeRoute({
      tags: ['connector_builder_project'],
      summary:
        'Given a connector builder project ID, return the URL to the consent screen where to redirect the user to.',
      operationId: 'getConnectorBuilderProjectOAuthConsent',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthConsentReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BuilderProjectOauthConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/complete_oauth',
    describeRoute({
      tags: ['source_oauth'],
      summary: 'Given a source def ID generate an access/refresh token etc.',
      operationId: 'completeSourceOAuth',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompleteOAuthResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CompleteSourceOauthRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_builder_projects/complete_oauth',
    describeRoute({
      tags: ['connector_builder_project'],
      summary: 'Given a builder project Id generate an access/refresh token etc.',
      operationId: 'completeConnectorBuilderProjectOauth',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompleteOAuthResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CompleteConnectorBuilderProjectOauthRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/revoke',
    describeRoute({
      tags: ['source_oauth'],
      summary: 'Given a source definition ID and workspace ID revoke access/refresh token etc.',
      operationId: 'revokeSourceOAuthTokens',
      responses: {
        '200': { description: 'Successful operation' },
        '400': ExceptionResponseResponse,
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(RevokeSourceOauthTokensRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/source_oauths/get_scopes',
    describeRoute({
      tags: ['source_oauth'],
      summary: 'Given a source connector definition ID, return the default OAuth scopes.',
      operationId: 'getSourceOAuthScopes',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceOAuthScopesReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SourceOAuthScopesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/get_consent_url',
    describeRoute({
      tags: ['destination_oauth'],
      summary:
        'Given a destination connector definition ID, return the URL to the consent screen where to redirect the user to.',
      operationId: 'getDestinationOAuthConsent',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthConsentReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DestinationOauthConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/complete_oauth',
    describeRoute({
      tags: ['destination_oauth'],
      summary: 'Given a destination def ID generate an access/refresh token etc.',
      operationId: 'completeDestinationOAuth',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompleteOAuthResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CompleteDestinationOAuthRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/destination_oauths/oauth_params/create',
    describeRoute({
      tags: ['destination_oauth'],
      summary:
        "Sets instancewide variables to be used for the oauth flow when creating this destination. When set, these variables will be injected into a connector's configuration before any interaction with the connector image itself. This enables running oauth flows with consistent variables e.g: the company's Google Ads developer_token, client_id, and client_secret without the user having to know about these variables.\n",
      operationId: 'setInstancewideDestinationOauthParams',
      responses: {
        '200': { description: 'Successful' },
        '400': ExceptionResponseResponse,
        '404': NotFoundResponseResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(SetInstancewideDestinationOauthParamsRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/check_updates',
    describeRoute({
      tags: ['web_backend'],
      summary: 'Returns a summary of source and destination definitions that could be updated.',
      operationId: 'webBackendCheckUpdates',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebBackendCheckUpdatesReadSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/mappers/validate',
    describeRoute({
      tags: ['web_backend'],
      summary: "Validates a draft set of mappers against a connection's configured streams",
      operationId: 'webBackendValidateMappers',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebBackendValidateMappersResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebBackendValidateMappersRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/list',
    describeRoute({
      tags: ['web_backend'],
      summary: 'Returns all non-deleted connections for a workspace.',
      operationId: 'webBackendListConnectionsForWorkspace',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebBackendConnectionReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebBackendConnectionListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/status_counts',
    describeRoute({
      tags: ['web_backend'],
      summary: 'Returns aggregated connection status counts for a workspace.',
      operationId: 'webBackendGetConnectionStatusCounts',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebBackendConnectionStatusCountsSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/get',
    describeRoute({
      tags: ['web_backend'],
      summary: 'Get a connection',
      operationId: 'webBackendGetConnection',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebBackendConnectionReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebBackendConnectionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/create',
    describeRoute({
      tags: ['web_backend'],
      summary: 'Create a connection',
      operationId: 'webBackendCreateConnection',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebBackendConnectionReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebBackendConnectionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/connections/update',
    describeRoute({
      tags: ['web_backend'],
      summary: 'Update a connection',
      description:
        "Apply a patch-style update to a connection. Only fields present on the update request body will be updated.\nAny operations that lack an ID will be created. Then, the newly created operationId will be applied to the\nconnection along with the rest of the operationIds in the request body.\nApply a patch-style update to a connection. Only fields present on the update request body will be updated.\nNote that if a catalog is present in the request body, the connection's entire catalog will be replaced\nwith the catalog from the request. This means that to modify a single stream, the entire new catalog\ncontaining the updated stream needs to be sent.\n",
      operationId: 'webBackendUpdateConnection',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebBackendConnectionReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebBackendConnectionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/describe_cron_expression',
    describeRoute({
      tags: ['web_backend'],
      summary: 'Returns a human-readable description of a CronTrigger expression',
      description:
        'Pass a Quartz CronTrigger expression to be validated and turned into a human-readable description.',
      operationId: 'webBackendDescribeCronExpression',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WebBackendCronExpressionDescriptionSchema),
              ),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebBackendDescribeCronExpressionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/state/get_type',
    describeRoute({
      tags: ['web_backend'],
      summary: 'Fetch the current state type for a connection.',
      operationId: 'getStateType',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionStateTypeSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/web_backend/workspace/state',
    describeRoute({
      tags: ['web_backend'],
      summary: 'Returns the current state of a workspace',
      operationId: 'webBackendGetWorkspaceState',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebBackendWorkspaceStateResultSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebBackendWorkspaceStateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/web_backend/config',
    describeRoute({
      summary: 'Fetch webapp configuration',
      tags: ['web_backend'],
      operationId: 'getWebappConfig',
      security: [],
      responses: {
        '200': {
          description: 'Successfully returned webapp configuration.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebappConfigResponseSchema)),
            },
          },
        },
        '401': { description: 'Webapp configuration failed.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/create',
    describeRoute({
      tags: ['jobs', 'internal'],
      summary:
        'Creates a new job for a given connection. If the connection already has a non-terminal job, that job is returned and no new job is created.',
      operationId: 'createJob',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobInfoReadSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(JobCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/job_success_with_attempt_number',
    describeRoute({
      tags: ['jobs', 'attempt', 'internal'],
      summary: 'For worker to mark an attempt as successful.',
      operationId: 'jobSuccessWithAttemptNumber',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalOperationResultSchema)),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['jobs'],
      summary:
        'Returns recent jobs for a connection. Jobs are returned in descending order by createdAt.',
      operationId: 'listJobsFor',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobReadListSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(JobListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/list_for_workspaces',
    describeRoute({
      tags: ['jobs'],
      summary:
        'Returns recent jobs for a connection. Jobs are returned in descending order by createdAt.',
      operationId: 'listJobsForWorkspaces',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobReadListSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(JobListForWorkspacesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get',
    describeRoute({
      tags: ['jobs'],
      summary: 'Get information about a job',
      operationId: 'getJobInfo',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobInfoReadSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_last_replication_job',
    describeRoute({
      tags: ['jobs'],
      summary: 'Get the latest job not including the cancel jobs.',
      operationId: 'getLastReplicationJob',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JobOptionalReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_last_replication_job_with_cancel',
    describeRoute({
      tags: ['jobs', 'internal'],
      summary:
        "Get the latest job including the cancel jobs. This is used for scheduling in order to make sure that we don't immediately start a new job after a cancel.",
      operationId: 'getLastReplicationJobWithCancel',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JobOptionalReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_without_logs',
    describeRoute({
      tags: ['jobs'],
      summary: 'Get information about a job excluding logs',
      operationId: 'getJobInfoWithoutLogs',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobInfoReadSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_light',
    describeRoute({
      tags: ['jobs'],
      summary: 'Get information about a job excluding attempt info and logs',
      operationId: 'getJobInfoLight',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JobInfoLightReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/cancel',
    describeRoute({
      tags: ['jobs'],
      summary: 'Cancels a job',
      operationId: 'cancelJob',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobInfoReadSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_debug_info',
    describeRoute({
      tags: ['jobs'],
      summary: 'Gets all information needed to debug this job',
      operationId: 'getJobDebugInfo',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JobDebugInfoReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/get_input',
    describeRoute({
      tags: ['jobs', 'internal'],
      summary: 'Get the job input in order to be able to start a synchronization.',
      operationId: 'getJobInput',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SyncJobInputReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SyncInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/fail_non_terminal',
    describeRoute({
      tags: ['jobs', 'internal'],
      summary: 'Fails all non-terminal jobs for a connection',
      operationId: 'failNonTerminalJobs',
      responses: { '204': { description: 'Successful operation' } },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/reportJobStart',
    describeRoute({
      tags: ['jobs', 'internal'],
      summary: 'For worker to report when a job starts.',
      operationId: 'reportJobStart',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalOperationResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: JobIdSchema, connectionId: ConnectionIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/setJobQueued',
    describeRoute({
      tags: ['jobs', 'internal'],
      summary: 'Set a job status to QUEUED when waiting for Data Worker capacity.',
      operationId: 'setJobQueued',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalOperationResultSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ jobId: JobIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/cancelQueuedJob',
    describeRoute({
      tags: ['jobs', 'internal'],
      summary: 'Cancel a job that is still queued while waiting for capacity.',
      operationId: 'cancelQueuedJob',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalOperationResultSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ jobId: JobIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/checkDataWorkerCapacity',
    describeRoute({
      tags: ['jobs', 'internal'],
      summary: 'Check and reserve Data Worker capacity for a queued job.',
      operationId: 'checkDataWorkerCapacity',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckDataWorkerCapacityReadSchema)),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['jobs', 'internal'],
      summary: 'Get a webhook config for a job.',
      operationId: 'getWebhookConfig',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.String }))),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['jobs', 'internal'],
      summary: 'Marks a job as failed',
      operationId: 'jobFailure',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalOperationResultSchema)),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['jobs', 'internal'],
      summary: 'Deletes all stream reset records for the specified job',
      operationId: 'deleteStreamResetRecordsForJob',
      responses: { '204': { description: 'Successfully delete stream reset records for job' } },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: ConnectionIdSchema, jobId: JobIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/explain',
    describeRoute({
      tags: ['jobs', 'internal'],
      summary: 'Returns a LLM generated description of the result of a given job',
      operationId: 'explainJob',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JobExplainReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/evaluate_outlier',
    describeRoute({
      tags: ['jobs', 'internal'],
      summary: 'evaluate if a job is an outlier',
      operationId: 'evaluateOutlier',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalOperationResultSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/finalize',
    describeRoute({
      tags: ['jobs', 'internal'],
      summary: 'finalizes a job',
      operationId: 'finalizeJob',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalOperationResultSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/get',
    describeRoute({
      tags: ['user'],
      summary: 'Find Airbyte user by internal user ID',
      operationId: 'getUser',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserReadSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/get_by_auth_id',
    describeRoute({
      tags: ['user'],
      summary: 'Find Airbyte user by auth id',
      operationId: 'getUserByAuthId',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserReadSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserAuthIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/get_by_email',
    describeRoute({
      tags: ['user'],
      summary: 'Find Airbyte user by email',
      operationId: 'getUserByEmail',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserReadSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserEmailRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/get_or_create_by_auth_id',
    describeRoute({
      tags: ['user'],
      summary: 'Find Airbyte user by auth id. If not existed, will create a user.',
      operationId: 'getOrCreateUserByAuthId',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserGetOrCreateByAuthIdResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserAuthIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/update',
    describeRoute({
      tags: ['user'],
      summary: 'Update user state',
      operationId: 'updateUser',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserReadSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/delete',
    describeRoute({
      tags: ['user'],
      summary: 'Deletes a user',
      operationId: 'deleteUser',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/list_access_info_by_workspace_id',
    describeRoute({
      tags: ['user'],
      summary: 'List user access info for a particular workspace.',
      operationId: 'listAccessInfoByWorkspaceId',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceUserAccessInfoReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/list_by_organization_id',
    describeRoute({
      summary: 'List all users with permissions of the given org',
      tags: ['user'],
      operationId: 'listUsersInOrganization',
      responses: {
        '200': {
          description: 'Successfully retrieved users under the given org id.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationUserReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/list_instance_admin',
    describeRoute({
      summary:
        'List all users with instance admin permissions. Only instance admin has permission to call this.',
      tags: ['user'],
      operationId: 'listInstanceAdminUsers',
      responses: {
        '200': {
          description: 'List all instance admin users.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserWithPermissionInfoReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/permissions/create',
    describeRoute({
      tags: ['permission'],
      summary: 'Creates a permission resource',
      operationId: 'createPermission',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PermissionReadSchema)),
            },
          },
        },
        '422': ExceptionResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PermissionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/permissions/get',
    describeRoute({
      tags: ['permission'],
      summary: 'Find a permission by ID',
      operationId: 'getPermission',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PermissionReadSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PermissionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/permissions/check',
    describeRoute({
      tags: ['permission'],
      summary: 'Check permissions for user',
      operationId: 'checkPermissions',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PermissionCheckReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PermissionCheckRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/permissions/check_multiple_workspaces',
    describeRoute({
      tags: ['permission'],
      summary: 'Check permissions for user across workspaces',
      operationId: 'checkPermissionsAcrossMultipleWorkspaces',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PermissionCheckReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PermissionsCheckMultipleWorkspacesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/permissions/update',
    describeRoute({
      tags: ['permission'],
      summary: 'Updates a permission resource',
      operationId: 'updatePermission',
      responses: {
        '204': { description: 'Successful operation' },
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PermissionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secrets_persistence_config/get',
    describeRoute({
      tags: ['secrets_persistence_config'],
      summary: 'Get secrets persistence config',
      operationId: 'getSecretsPersistenceConfig',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SecretPersistenceConfigSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SecretPersistenceConfigGetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secrets_persistence_config/create_or_update',
    describeRoute({
      tags: ['secrets_persistence_config'],
      summary: 'Create or update secrets persistence config',
      operationId: 'createOrUpdateSecretsPersistenceConfig',
      responses: {
        '200': { description: 'Successful operation' },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(CreateOrUpdateSecretsPersistenceConfigRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secret_storage/create',
    describeRoute({
      tags: ['secret_storage'],
      summary: 'Create secret storage',
      operationId: 'createSecretStorage',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SecretStorageReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SecretStorageCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secret_storage/list',
    describeRoute({
      tags: ['secret_storage'],
      summary: 'List all secret storages for a given scope',
      operationId: 'listSecretStorage',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SecretStorageReadListSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SecretStorageListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secret_storage/delete',
    describeRoute({
      tags: ['secret_storage'],
      summary: 'Delete secret storage by its id',
      operationId: 'deleteSecretStorage',
      responses: {
        '204': { description: 'Successful operation' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SecretStorageIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secret_storage/get',
    describeRoute({
      tags: ['secret_storage'],
      summary: 'Get secret storage by its id',
      operationId: 'getSecretStorage',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SecretStorageReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SecretStorageIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/secret_storage/migrate',
    describeRoute({
      tags: ['secret_storage'],
      summary: 'Migrate from one secret storage to another',
      operationId: 'migrateSecretStorage',
      responses: {
        '204': { description: 'Successful operation' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MigrateSecretStorageRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/permissions/delete',
    describeRoute({
      tags: ['permission'],
      summary: 'Deletes a permission resource',
      operationId: 'deletePermission',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PermissionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/permissions/delete_user_from_workspace',
    describeRoute({
      tags: ['permission'],
      summary: 'Deletes all workspace-level permissions for a particular user and workspace',
      operationId: 'deleteUserFromWorkspace',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(PermissionDeleteUserFromWorkspaceRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/permissions/list_by_user',
    describeRoute({
      tags: ['permission'],
      summary: 'List permissions a user has access to',
      operationId: 'listPermissionsByUser',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PermissionReadListSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/health',
    describeRoute({
      tags: ['health'],
      summary: 'Health Check',
      operationId: 'getHealthCheck',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HealthCheckReadSchema)),
            },
          },
        },
      },
      security: [],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/openapi',
    describeRoute({
      tags: ['openapi'],
      summary: 'Returns the openapi specification',
      operationId: 'getOpenApiSpec',
      responses: {
        '200': {
          description: 'Returns the openapi specification file',
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/create_new_attempt_number',
    describeRoute({
      tags: ['attempt', 'internal'],
      summary: 'For worker to create a new attempt number.',
      operationId: 'createNewAttemptNumber',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ attemptNumber: AttemptNumberSchema })),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ jobId: JobIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/save_stream_metadata',
    describeRoute({
      tags: ['attempt', 'internal'],
      summary: 'Save stream level attempt information',
      operationId: 'saveStreamMetadata',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalOperationResultSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SaveStreamAttemptMetadataRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/save_stats',
    describeRoute({
      tags: ['attempt', 'internal'],
      summary: 'For worker to set sync stats of a running attempt.',
      operationId: 'saveStats',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalOperationResultSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SaveStatsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/save_sync_config',
    describeRoute({
      tags: ['attempt', 'internal'],
      summary: 'For worker to save the AttemptSyncConfig for an attempt.',
      operationId: 'saveSyncConfig',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalOperationResultSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SaveAttemptSyncConfigRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/fail',
    describeRoute({
      tags: ['attempt', 'internal'],
      summary: 'Fails an attempt with a failure summary and if provided a sync output.',
      operationId: 'failAttempt',
      responses: { '204': { description: 'Successfully failed attempt' } },
    }),
    validator(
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
    describeRoute({
      tags: ['attempt', 'internal'],
      summary: 'For retrieving combined stats for a single attempt',
      operationId: 'getAttemptCombinedStats',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AttemptStatsSchema)) },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GetAttemptStatsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/attempt/get_for_job',
    describeRoute({
      tags: ['attempt', 'internal'],
      summary: 'Retrieves an attempt with logs for a job and attempt number.',
      operationId: 'getAttemptForJob',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttemptInfoReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GetAttemptStatsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream_statuses/list',
    describeRoute({
      summary: 'Gets a list of stream statuses filtered by parameters (with AND semantics).',
      tags: ['stream_statuses', 'streams'],
      operationId: 'getStreamStatuses',
      responses: {
        '200': {
          description: 'Successfully queried stream statuses.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StreamStatusReadListSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(StreamStatusListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream_statuses/latest_per_run_state',
    describeRoute({
      summary:
        'Gets a list of the latest stream status for each stream and run state for a connection.',
      tags: ['stream_statuses', 'streams'],
      operationId: 'getStreamStatusesByRunState',
      responses: {
        '200': {
          description: 'Successfully queried stream statuses.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StreamStatusReadListSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream_statuses/create',
    describeRoute({
      summary: 'Creates a stream status.',
      tags: ['stream_statuses', 'streams'],
      operationId: 'createStreamStatus',
      responses: {
        '201': {
          description: 'Successfully created stream status.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StreamStatusReadSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(StreamStatusCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stream_statuses/update',
    describeRoute({
      summary: 'Updates a stream status.',
      tags: ['stream_statuses', 'streams'],
      operationId: 'updateStreamStatus',
      responses: {
        '200': {
          description: 'Successfully updated stream status.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StreamStatusReadSchema)),
            },
          },
        },
        '201': {
          description: 'Successfully created stream status.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StreamStatusReadSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(StreamStatusUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/instance_configuration',
    describeRoute({
      tags: ['instance_configuration'],
      summary: 'Get instance configuration',
      operationId: 'getInstanceConfiguration',
      responses: {
        '200': {
          description: 'Successfully returned instance configuration.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InstanceConfigurationResponseSchema)),
            },
          },
        },
        '401': { description: 'Fetching instance configuration failed.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/instance_configuration/setup',
    describeRoute({
      summary: 'Setup an instance with user and organization information.',
      tags: ['instance_configuration'],
      operationId: 'setupInstanceConfiguration',
      responses: {
        '200': {
          description: 'Successfully setup instance.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InstanceConfigurationResponseSchema)),
            },
          },
        },
        '401': { description: 'Instance setup failed.' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(InstanceConfigurationSetupRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/retry_states/create_or_update',
    describeRoute({
      summary: 'Creates or updates a retry state for a job.',
      tags: ['job_retry_states'],
      operationId: 'createOrUpdate',
      responses: { '204': { description: 'Successfully put retry state.' } },
    }),
    validator('json', Schema.toStandardSchemaV1(JobRetryStateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/retry_states/get',
    describeRoute({
      summary: 'Gets a retry state.',
      tags: ['job_retry_states'],
      operationId: 'get',
      responses: {
        '200': {
          description: 'Successfully retrieved retry state for a job.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetryStateReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(JobIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/did_previous_job_succeed',
    describeRoute({
      tags: ['jobs', 'internal'],
      summary: 'Returns whether the job preceding the specified job succeeded',
      operationId: 'didPreviousJobSucceed',
      responses: {
        '200': {
          description: 'Successful Operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BooleanReadSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectionJobRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs/persist_cancellation',
    describeRoute({
      summary:
        'Persists the cancellation of a job and kicks off any post processing (e.g notifications).',
      tags: ['jobs', 'internal'],
      operationId: 'persistJobCancellation',
      responses: { '204': { description: 'Successfully persisted the job cancellation.' } },
    }),
    validator('json', Schema.toStandardSchemaV1(PersistCancelJobRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/customer_portal',
    describeRoute({
      summary: 'Get a link to the customer portal',
      tags: ['billing', 'cloud-only'],
      operationId: 'getCustomerPortalLink',
      responses: {
        '200': {
          description: 'Successfully got customer portal session',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerPortalReadSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CustomerPortalRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/backfill_usage',
    describeRoute({
      summary: 'Backfill usage',
      tags: ['billing', 'cloud-only'],
      operationId: 'backfillUsage',
      responses: { '200': { description: 'Successfully backfilled data' } },
    }),
    validator('json', Schema.toStandardSchemaV1(BillingBackfillUsageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/handle_webhook',
    describeRoute({
      summary:
        'Handle an external billing event (ie a webhook from an external payment provider service)',
      tags: ['billing', 'cloud-only'],
      operationId: 'handleWebhook',
      responses: {
        '200': { description: 'Successful operation' },
        '400': { description: 'Invalid payload' },
        '401': { description: 'Invalid signature' },
      },
      security: [],
    }),
    validator('json', Schema.toStandardSchemaV1(BillingEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/list_invoices',
    describeRoute({
      summary: 'Get a list of past invoices of the customer',
      tags: ['billing', 'cloud-only'],
      operationId: 'listPastInvoices',
      responses: {
        '200': {
          description: 'Successfully retrieved list of invoices',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListInvoicesReadSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/payment_information',
    describeRoute({
      summary: 'Get a summary of payment information for a specific organization',
      tags: ['billing', 'cloud-only'],
      operationId: 'getPaymentInformation',
      responses: {
        '200': {
          description: "Successfully got organization's payment information",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentInformationReadSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscription_info',
    describeRoute({
      summary: "Get the current information about the organization's subscription",
      tags: ['billing', 'cloud-only'],
      operationId: 'getSubscriptionInfo',
      responses: {
        '200': {
          description: 'Successfully got organization subscription info',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationSubscriptionInfoReadSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/trial_status',
    describeRoute({
      summary: 'Get the current trial status of an organization',
      tags: ['billing', 'cloud-only'],
      operationId: 'getOrganizationTrialStatus',
      responses: {
        '200': {
          description: 'Successfully retrieved the trial status',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationTrialStatusReadSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/cancel_subscription',
    describeRoute({
      summary: 'Schedule canceling the subscription of an organization',
      tags: ['billing', 'cloud-only'],
      operationId: 'cancelSubscription',
      responses: {
        '200': {
          description: 'Successfully scheduled cancelation of the subscription',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CancelSubscriptionReadSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/unschedule_cancel_subscription',
    describeRoute({
      summary: 'Unschedule a scheduled cancelation of the subscription of an organization',
      tags: ['billing', 'cloud-only'],
      operationId: 'unscheduleCancelSubscription',
      responses: {
        '204': { description: 'Successfully unscheduled cancelation of the subscription' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/unschedule_plan_change',
    describeRoute({
      summary: 'Unschedule a scheduled plan change of the subscription of an organization',
      tags: ['billing', 'cloud-only'],
      operationId: 'unschedulePlanChange',
      responses: {
        '204': { description: 'Successfully unscheduled the plan change of the subscription' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/disable_delinquent_workspaces',
    describeRoute({
      summary: 'Disable connections in workspaces that are delinquent in payment',
      tags: ['billing', 'cloud-only'],
      operationId: 'disableDelinquentWorkspaces',
      responses: { '200': { description: 'Success' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/notification_settings/get',
    describeRoute({
      summary: 'Get the billing notification settings for an organization',
      tags: ['billing_notification_settings', 'billing', 'cloud-only'],
      operationId: 'getBillingNotificationSettings',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BillingNotificationSettingsReadSchema)),
            },
          },
        },
        '400': { description: 'The organization id is missing or malformed' },
        '403': { description: 'The caller is not an admin of the organization' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/notification_settings/update',
    describeRoute({
      summary: 'Create or update the billing notification settings for an organization',
      tags: ['billing_notification_settings', 'billing', 'cloud-only'],
      operationId: 'updateBillingNotificationSettings',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BillingNotificationSettingsReadSchema)),
            },
          },
        },
        '400': {
          description:
            'A required field is missing, a threshold is below zero, or the recipient email is malformed or longer than 256 characters',
        },
        '403': { description: 'The caller is not an admin of the organization' },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(BillingNotificationSettingsUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organization_payment_config/:organizationId',
    describeRoute({
      summary: 'Get an organization payment config',
      tags: ['organization_payment_config', 'billing', 'cloud-only', 'admin-api'],
      operationId: 'getOrganizationPaymentConfig',
      responses: {
        '200': {
          description: 'Successfully retrieved the organization payment config',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationPaymentConfigReadSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organization_payment_config',
    describeRoute({
      summary: 'Create or update an organization payment config',
      tags: ['organization_payment_config', 'billing', 'cloud-only', 'admin-api'],
      operationId: 'updateOrganizationPaymentConfig',
      responses: {
        '200': {
          description: 'Updated the organization payment config',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationPaymentConfigReadSchema)),
            },
          },
        },
        '404': { description: "Couldn't find the organization id" },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationPaymentConfigUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organization_payment_config/:organizationId/end_grace_period',
    describeRoute({
      summary: 'End a grace period for an organization',
      tags: ['organization_payment_config', 'billing', 'cloud-only', 'admin-api'],
      operationId: 'endGracePeriod',
      responses: {
        '204': { description: 'Successful operation' },
        '404': { description: "Couldn't find the organization id" },
        '409': { description: 'The organization is not in a valid state to end the grace period' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/get',
    describeRoute({
      summary: 'Get an organization info',
      tags: ['organization'],
      operationId: 'getOrganization',
      responses: {
        '200': {
          description: 'Successfully retrieved organization info.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/get_semantic_search_enablement',
    describeRoute({
      summary: 'Get organization semantic search enablement',
      description:
        'Read the saved semantic search setting. Requires access to the organization or one of its workspaces.',
      tags: ['organization_semantic_search', 'cloud-only'],
      operationId: 'getOrganizationSemanticSearchEnablement',
      responses: {
        '200': {
          description: 'The saved semantic search setting, including false when disabled.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OrganizationSemanticSearchEnablementReadSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Required request fields are missing or null, or organizationId is invalid.',
        },
        '401': { description: 'Authentication required.' },
        '403': { description: 'The caller cannot access this organization.' },
        '404': { description: 'The organization does not exist or has been deleted.' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/update_semantic_search_enablement',
    describeRoute({
      summary: 'Update organization semantic search enablement',
      description:
        'Organization admins only. Stores the setting without accepting terms, enforcing search access, or deleting indexes.',
      tags: ['organization_semantic_search', 'cloud-only'],
      operationId: 'updateOrganizationSemanticSearchEnablement',
      responses: {
        '200': {
          description: 'The updated semantic search setting.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OrganizationSemanticSearchEnablementReadSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Required request fields are missing or null, or organizationId is invalid.',
        },
        '401': { description: 'Authentication required.' },
        '403': { description: 'Organization admin permission required.' },
        '404': { description: 'The organization does not exist or has been deleted.' },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(OrganizationSemanticSearchEnablementUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/onboarding/update',
    describeRoute({
      summary: 'Update the onboarding status of an organization',
      description: 'Requires the organization editor role.',
      tags: ['organization', 'cloud-only'],
      operationId: 'updateOrganizationOnboardingStatus',
      responses: {
        '200': {
          description: 'The updated onboarding status.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationOnboardingStatusReadSchema)),
            },
          },
        },
        '400': {
          description:
            'Required request fields are missing or null, organizationId is invalid, or status is not a known value.',
        },
        '401': { description: 'Authentication required.' },
        '403': { description: 'The caller does not have the organization editor role.' },
        '404': { description: 'The organization does not exist or has been deleted.' },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(OrganizationOnboardingStatusUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/onboarding/send_mobile_handoff_email',
    describeRoute({
      summary: 'Email the current user a link to continue onboarding on a computer',
      description: 'Requires the organization editor role. Sends on every call.',
      tags: ['organization', 'cloud-only'],
      operationId: 'sendOnboardingMobileHandoffEmail',
      responses: {
        '204': { description: 'The email was accepted by the email provider.' },
        '400': { description: 'Required request fields are missing or null, or an id is invalid.' },
        '401': { description: 'Authentication required.' },
        '403': { description: 'The caller does not have the organization editor role.' },
        '404': { description: 'The organization does not exist or has been deleted.' },
        '500': { description: 'The email provider rejected the email or could not be reached.' },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(OrganizationOnboardingMobileHandoffEmailRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/create',
    describeRoute({
      summary: 'Create an organization',
      tags: ['organization'],
      operationId: 'createOrganization',
      responses: {
        '201': {
          description: 'Successfully created organization.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationReadSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/update',
    describeRoute({
      summary: 'Update an organization info',
      tags: ['organization'],
      operationId: 'updateOrganization',
      responses: {
        '200': {
          description: 'Successfully updated organization info.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/agentic_status',
    describeRoute({
      summary: 'Set whether an organization is agentic',
      tags: ['organization', 'cloud-only', 'admin-api'],
      operationId: 'setOrganizationAgenticStatus',
      responses: {
        '200': {
          description: 'Successfully updated organization agentic status.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationAgenticStatusUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/delete',
    describeRoute({
      summary: 'Delete an organization',
      tags: ['organization'],
      operationId: 'deleteOrganization',
      responses: {
        '204': { description: 'Successfully deleted organization.' },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/list_by_user_id',
    describeRoute({
      summary:
        'List organizations by a given user id. The function also supports searching by keyword and pagination.',
      tags: ['organization'],
      operationId: 'listOrganizationsByUser',
      responses: {
        '200': {
          description: 'Successfully retrieved organizations by given user id.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ListOrganizationsByUserRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/get_usage',
    describeRoute({
      tags: ['organization', 'cloud-only'],
      summary: 'Get usage for an organization',
      operationId: 'getOrganizationUsage',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationUsageReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationUsageRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/get_data_worker_usage',
    describeRoute({
      summary: 'Get data worker usage for an organization',
      tags: ['organization'],
      operationId: 'getOrganizationDataWorkerUsage',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationDataWorkerUsageReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationDataWorkerUsageRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/list_summaries',
    describeRoute({
      tags: ['organization'],
      summary:
        'Retrieve a paginated list of organizations with an optional filter, containing a summary of various org data',
      operationId: 'listOrganizationSummaries',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListOrganizationSummariesResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ListOrganizationSummariesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/get_organization_info',
    describeRoute({
      tags: ['organization'],
      summary:
        "Retrieve an organization's basic organization info that is accessible for all organization members.",
      operationId: 'getOrgInfo',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationInfoReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/groups/list',
    describeRoute({
      summary: 'List groups in an organization',
      tags: ['group'],
      operationId: 'listGroups',
      responses: {
        '200': {
          description: 'Successfully retrieved groups.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupReadListSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/groups/get',
    describeRoute({
      summary: 'Get a group',
      tags: ['group'],
      operationId: 'getGroup',
      responses: {
        '200': {
          description: 'Successfully retrieved group.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupReadSchema)) },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GroupIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/groups/create',
    describeRoute({
      summary: 'Create a group',
      tags: ['group'],
      operationId: 'createGroup',
      responses: {
        '200': {
          description: 'Successfully created group.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupReadSchema)) },
          },
        },
        '400': { description: 'The group name or description failed validation.' },
        '403': ForbiddenResponseResponse,
        '409': { description: 'A group with the same name already exists in the organization.' },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GroupCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/groups/update',
    describeRoute({
      summary: 'Update a group',
      description:
        'Replaces the mutable fields of the group. Send the whole object: an omitted description is treated as an explicit null and clears the stored description.',
      tags: ['group'],
      operationId: 'updateGroup',
      responses: {
        '200': {
          description: 'Successfully updated group.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupReadSchema)) },
          },
        },
        '400': { description: 'The group name or description failed validation.' },
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '409': { description: 'The name is already taken, or SCIM manages the group.' },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GroupUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/groups/delete',
    describeRoute({
      summary: 'Delete a group',
      tags: ['group'],
      operationId: 'deleteGroup',
      responses: {
        '204': { description: 'Successfully deleted group.' },
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '409': { description: 'SCIM manages the group.' },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GroupIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/groups/list_members',
    describeRoute({
      summary: 'List group members',
      tags: ['group'],
      operationId: 'listGroupMembers',
      responses: {
        '200': {
          description: 'Successfully retrieved group members.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupMemberReadListSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GroupIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/groups/add_member',
    describeRoute({
      summary: 'Add a member to a group',
      tags: ['group'],
      operationId: 'addGroupMember',
      responses: {
        '200': {
          description: 'Successfully added group member.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupMemberReadSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '409': {
          description: 'The user is already a member, is inactive, or SCIM manages the group.',
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GroupMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/groups/remove_member',
    describeRoute({
      summary: 'Remove a member from a group',
      tags: ['group'],
      operationId: 'removeGroupMember',
      responses: {
        '204': { description: 'Successfully removed group member.' },
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '409': { description: 'SCIM manages the group.' },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GroupMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/group_permissions/list',
    describeRoute({
      summary: 'List group permissions',
      tags: ['group_permission'],
      operationId: 'listGroupPermissions',
      responses: {
        '200': {
          description: 'Successfully retrieved group permissions.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupPermissionReadListSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GroupIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/group_permissions/create',
    describeRoute({
      summary: 'Create a group permission',
      tags: ['group_permission'],
      operationId: 'createGroupPermission',
      responses: {
        '200': {
          description: 'Successfully created group permission.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupPermissionReadSchema)),
            },
          },
        },
        '400': { description: 'The scope is invalid, cross-organization, or missing.' },
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '409': { description: 'An equivalent group permission already exists.' },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GroupPermissionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/group_permissions/delete',
    describeRoute({
      summary: 'Delete a group permission',
      tags: ['group_permission'],
      operationId: 'deleteGroupPermission',
      responses: {
        '204': { description: 'Successfully deleted group permission.' },
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GroupPermissionIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/list_pending',
    describeRoute({
      tags: ['domain_verifications', 'internal'],
      summary: 'Get all pending domain verifications',
      description:
        'Internal endpoint to fetch all pending domain verifications for cron processing.',
      operationId: 'listPendingDomainVerifications',
      responses: {
        '200': {
          description: 'List of pending domain verifications.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DomainVerificationListResponseSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/check',
    describeRoute({
      tags: ['domain_verifications', 'internal'],
      summary: 'Check domain verification',
      description: 'Perform DNS lookup and update verification status.',
      operationId: 'checkDomainVerification',
      responses: {
        '200': {
          description: 'Domain verification check completed.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DomainVerificationResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DomainVerificationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/deployment/metadata',
    describeRoute({
      summary: 'Provides the Airbyte deployment metadata.',
      tags: ['deployment_metadata'],
      operationId: 'getDeploymentMetadata',
      responses: {
        '200': {
          description: 'The Airbyte deployment metadata.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeploymentMetadataReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/applications/list',
    describeRoute({
      tags: ['applications'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationReadListSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      operationId: 'listApplications',
      summary: 'Returns all Applications for a User.',
      description: 'List Applications for a User.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/applications/delete',
    describeRoute({
      tags: ['applications'],
      responses: {
        '200': { description: 'Successful operation' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      operationId: 'deleteApplication',
      summary: 'Deletes an Application.',
      description: 'Deletes an Application.',
    }),
    validator('json', Schema.toStandardSchemaV1(ApplicationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/applications/create',
    describeRoute({
      tags: ['applications'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationReadSchema)),
            },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      operationId: 'createApplication',
      summary: 'Creates a new Application.',
      description: 'Creates a new Application.',
    }),
    validator('json', Schema.toStandardSchemaV1(ApplicationCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/applications/token',
    describeRoute({
      tags: ['applications'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccessTokenSchema)) },
          },
          description: 'Successful operation',
        },
        '422': InvalidInputResponseResponse,
      },
      operationId: 'applicationTokenRequest',
      summary: 'Grant an Access Token for an Application.',
      description:
        'Takes the client_id and client_secret for an application and returns an Access Token.',
    }),
    validator('json', Schema.toStandardSchemaV1(ApplicationTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/list',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScopedConfigurationListResponseSchema)),
            },
          },
          description: 'An array of scoped configurations',
        },
        '422': InvalidInputResponseResponse,
      },
      operationId: 'getScopedConfigurationsList',
      summary: 'Get all scoped configurations with a given key',
      tags: ['scoped_configuration'],
    }),
    validator('json', Schema.toStandardSchemaV1(ScopedConfigurationListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/get_context',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScopedConfigurationContextResponseSchema)),
            },
          },
          description: 'An array of scoped configurations',
        },
        '422': InvalidInputResponseResponse,
      },
      operationId: 'getScopedConfigurationContext',
      summary: 'Get related configurations for a given scope',
      tags: ['scoped_configuration'],
    }),
    validator('json', Schema.toStandardSchemaV1(ScopedConfigurationContextRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/create',
    describeRoute({
      responses: {
        '200': {
          description: 'Newly created scoped configuration',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScopedConfigurationCreateResponseSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
      operationId: 'createScopedConfiguration',
      summary: 'Create a new scoped configuration',
      tags: ['scoped_configuration'],
    }),
    validator('json', Schema.toStandardSchemaV1(ScopedConfigurationCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/get',
    describeRoute({
      responses: {
        '200': {
          description: 'A Scoped configuration',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScopedConfigurationReadResponseSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Get a scoped configuration by ID',
      operationId: 'getScopedConfigurationById',
      tags: ['scoped_configuration'],
    }),
    validator('json', Schema.toStandardSchemaV1(ScopedConfigurationReadRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/update',
    describeRoute({
      responses: {
        '200': {
          description: 'Updated scoped configuration object',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScopedConfigurationUpdateResponseSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Update a scoped configuration by ID',
      operationId: 'updateScopedConfiguration',
      tags: ['scoped_configuration'],
    }),
    validator('json', Schema.toStandardSchemaV1(ScopedConfigurationUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scoped_configuration/delete',
    describeRoute({
      responses: {
        '200': {
          description: 'Deleted scoped configuration object',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScopedConfigurationDeleteResponseSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
      summary: 'Delete a scoped configuration by ID',
      operationId: 'deleteScopedConfiguration',
      tags: ['scoped_configuration'],
    }),
    validator('json', Schema.toStandardSchemaV1(ScopedConfigurationDeleteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/list',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorRolloutListResponseSchema)),
            },
          },
          description: 'An array of connector rollouts',
        },
        '422': InvalidInputResponseResponse,
      },
      operationId: 'getConnectorRolloutsList',
      summary:
        'Get all connector rollouts matching the provided actor definition ID & docker image version',
      tags: ['connector_rollout'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorRolloutListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/list_by_actor_definition_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorRolloutListResponseSchema)),
            },
          },
          description: 'An array of connector rollouts',
        },
        '422': InvalidInputResponseResponse,
      },
      operationId: 'getConnectorRolloutsListByActorDefinitionId',
      summary: 'Get all connector rollouts matching the provided actor definition ID',
      tags: ['connector_rollout'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(ConnectorRolloutListByActorDefinitionIdRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/list_all',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorRolloutListResponseSchema)),
            },
          },
          description: 'An array of connector rollouts',
        },
        '422': InvalidInputResponseResponse,
      },
      operationId: 'getConnectorRolloutsListAll',
      summary: 'Get all connector rollouts',
      tags: ['connector_rollout'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/get',
    describeRoute({
      responses: {
        '200': {
          description: 'A connector rollout',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorRolloutReadResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Get a connector rollout by actor definition ID and version',
      operationId: 'getConnectorRolloutById',
      tags: ['connector_rollout'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorRolloutReadRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/get_actor_sync_info',
    describeRoute({
      responses: {
        '200': {
          description:
            'A list of actors pinned to the release candidate, and information about their syncs',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConnectorRolloutActorSyncInfoResponseSchema),
              ),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary:
        'Get a list of actors pinned to a release candidate, and information about their syncs',
      operationId: 'getConnectorRolloutActorSyncInfo',
      tags: ['connector_rollout'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorRolloutGetActorSyncInfoRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/start',
    describeRoute({
      responses: {
        '200': {
          description: 'Started connector rollout object',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorRolloutStartResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary:
        'Start a connector rollout by ID. This will update the state of the rollout from INITIALIZED to WORKFLOW_STARTED, and add the Temporal run ID of the workflow to the rollout entry.',
      operationId: 'startConnectorRollout',
      tags: ['connector_rollout'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorRolloutStartRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/rollout',
    describeRoute({
      responses: {
        '200': {
          description: 'Updated connector rollout object',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorRolloutResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary:
        'Roll out a release candidate. This will pin the actors to the release candidate version ID.',
      operationId: 'doConnectorRollout',
      tags: ['connector_rollout'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorRolloutRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/update_state',
    describeRoute({
      responses: {
        '200': {
          description: 'Updated connector rollout object',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorRolloutResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Update rollout state',
      operationId: 'updateConnectorRolloutState',
      tags: ['connector_rollout'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorRolloutUpdateStateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/finalize',
    describeRoute({
      responses: {
        '200': {
          description: 'Finalized connector rollout object',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorRolloutFinalizeResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary:
        'Finalize a connector rollout by ID. This will unpin all actors that have been pinned to the release candidate version.',
      operationId: 'finalizeConnectorRollout',
      tags: ['connector_rollout'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorRolloutFinalizeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/manual_start',
    describeRoute({
      responses: {
        '200': {
          description: 'Updated connector rollout object',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorRolloutStartResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary:
        'Manually start a connector rollout workflow. This will update the state of the rollout from INITIALIZED to WORKFLOW_STARTED, and add the Temporal run ID of the workflow to the rollout entry.',
      operationId: 'manualStartConnectorRollout',
      tags: ['connector_rollout'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorRolloutManualStartRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/manual_rollout',
    describeRoute({
      responses: {
        '200': {
          description: 'Updated connector rollout object',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConnectorRolloutManualRolloutResponseSchema),
              ),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary:
        'Manually roll out a release candidate. This will pin the actors to the release candidate version ID.',
      operationId: 'manualDoConnectorRollout',
      tags: ['connector_rollout'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorRolloutManualRolloutRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/manual_finalize',
    describeRoute({
      responses: {
        '200': {
          description: 'Finalized connector rollout object',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConnectorRolloutManualFinalizeResponseSchema),
              ),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary:
        'Manually finalize a connector rollout by ID. This will unpin all actors that have been pinned to the release candidate version.',
      operationId: 'manualFinalizeConnectorRollout',
      tags: ['connector_rollout'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorRolloutManualFinalizeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connector_rollout/manual_pause',
    describeRoute({
      responses: {
        '200': {
          description: 'Updated connector rollout object',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorRolloutResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Update rollout state to paused',
      operationId: 'manualPauseConnectorRollout',
      tags: ['connector_rollout'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorRolloutUpdateStateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/entitlements/is_entitled',
    describeRoute({
      responses: {
        '200': {
          description: 'Whether the organization is entitled to the specified resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationIsEntitledResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Determine whether the organization is entitled to the specified resource',
      operationId: 'checkEntitlement',
      tags: ['entitlements'],
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIsEntitledRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/entitlements/get_entitlements',
    describeRoute({
      responses: {
        '200': {
          description: 'A list of entitlements for the organization',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetEntitlementsByOrganizationIdResponseSchema),
              ),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Gets a list of entitlements for the organization',
      operationId: 'getEntitlements',
      tags: ['entitlements'],
    }),
    validator('json', Schema.toStandardSchemaV1(GetEntitlementsByOrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/entitlements/list_plans',
    describeRoute({
      responses: {
        '200': {
          description: 'A list of all available entitlement plans',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListAllEntitlementPlansResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
      summary: 'List of all available entitlement plans',
      operationId: 'listAllEntitlementPlans',
      tags: ['entitlements'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/entitlements/update_plan',
    describeRoute({
      responses: {
        '200': {
          description: 'Organization plan updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateOrganizationEntitlementPlanResponseSchema),
              ),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: "Update an organization's entitlement plan",
      operationId: 'updateOrganizationEntitlementPlan',
      tags: ['entitlements'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(UpdateOrganizationEntitlementPlanRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user_invitations/create',
    describeRoute({
      summary: 'Create a user invitation',
      tags: ['user_invitation'],
      operationId: 'createUserInvitation',
      responses: {
        '201': {
          description: 'Successfully processed user invitation create request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserInvitationCreateResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserInvitationCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user_invitations/by_code/:inviteCode',
    describeRoute({
      summary: 'Get a user invitation by its unique code (not primary key ID)',
      tags: ['user_invitation'],
      operationId: 'getUserInvitation',
      responses: {
        '200': {
          description: 'Successfully retrieved user invitation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserInvitationReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inviteCode: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user_invitations/list_pending',
    describeRoute({
      summary: 'List pending invitations',
      tags: ['user_invitation'],
      operationId: 'listPendingInvitations',
      responses: {
        '200': {
          description:
            'A list of pending user invitations, or an empty list if no invitations are found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UserInvitationAdminReadSchema)),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserInvitationListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user_invitations/accept',
    describeRoute({
      summary: 'Accept a user invitation',
      tags: ['user_invitation'],
      operationId: 'acceptUserInvitation',
      responses: {
        '201': {
          description: 'Successfully accepted user invitation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserInvitationReadSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(InviteCodeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user_invitations/decline',
    describeRoute({
      summary: 'Decline a user invitation',
      tags: ['user_invitation'],
      operationId: 'declineUserInvitation',
      responses: {
        '201': {
          description: 'Successfully declined user invitation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserInvitationReadSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(InviteCodeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user_invitations/cancel',
    describeRoute({
      summary: 'Cancel a user invitation',
      tags: ['user_invitation'],
      operationId: 'cancelUserInvitation',
      responses: {
        '201': {
          description: 'Successfully cancelled user invitation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserInvitationAdminReadSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserInvitationCancelRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags/list',
    describeRoute({
      summary: 'List tags in a workspace',
      tags: ['tag'],
      operationId: 'listTags',
      responses: {
        '200': {
          description: 'Successfully retrieved list of tags.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TagSchema))),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TagListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags/update',
    describeRoute({
      summary: 'Update a tag',
      tags: ['tag'],
      operationId: 'updateTag',
      responses: {
        '200': {
          description: 'Successfully updated tag.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TagSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TagUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags/delete',
    describeRoute({
      summary: 'Delete a tag',
      tags: ['tag'],
      operationId: 'deleteTag',
      responses: {
        '200': {
          description: 'Successfully deleted tag.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TagSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TagDeleteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags/create',
    describeRoute({
      summary: 'Create a tag',
      tags: ['tag'],
      operationId: 'createTag',
      responses: {
        '200': {
          description: 'Successfully created tag.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TagSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TagCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/diagnostic_tool/generate_report',
    describeRoute({
      summary: 'Generate a diagnostic report',
      tags: ['diagnostic_tool'],
      operationId: 'generateDiagnosticReport',
      responses: {
        '200': {
          description: 'Successfully generated diagnostic report',
          content: {
            'application/zip': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DiagnosticReportRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signal',
    describeRoute({
      tags: ['signal'],
      summary: 'Signal that an operation is terminal',
      operationId: 'signal',
      responses: {
        '204': { description: 'Successful operation' },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SignalInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/catalogs/diff',
    describeRoute({
      tags: ['catalog'],
      summary: 'Compute the diff between two catalogs',
      operationId: 'diffCatalogs',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    catalog_diff: CatalogDiffSchema,
                    schema_change: SchemaChangeSchema,
                    merged_catalog: Schema.optionalKey(
                      AirbyteCatalogSchema.annotate({
                        description:
                          "The new catalog merged with the connection's configuration. Only included when connection_id is provided in the request.",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Run a Check command for a Connector',
      description:
        'Expected input is an id and either an actor_id to run a check for an existing actor or an actor_definition_id, a workspace_id and a config to validate a config for a given actor definition.\n',
      tags: ['command', 'internal'],
      operationId: 'runCheckCommand',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Run a Discover command for a Connector',
      tags: ['command', 'internal'],
      operationId: 'runDiscoverCommand',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Run a Connect command for a host and port',
      description:
        "Tests whether a TCP connection can be opened from the workspace's data plane to the given host and port.\n",
      tags: ['command'],
      operationId: 'runConnectCommand',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Run a Replicate command for a Connection',
      tags: ['command', 'internal'],
      operationId: 'runReplicateCommand',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Run a Spec command for a Connector',
      description:
        'Expected input is an id and either a docker_image and docker_image_tag to run spec for a custom connector or an actor_definition_id and docker_image_tag to run spec for a registered actor definition.\n',
      tags: ['command', 'internal'],
      operationId: 'runSpecCommand',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get the status of a check command',
      tags: ['command'],
      operationId: 'getCheckCommandOutput',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String,
                    status: Schema.optionalKey(Schema.Literals(['succeeded', 'failed'])),
                    connectorConfigurationUpdated: Schema.optionalKey(Schema.Boolean),
                    message: Schema.optionalKey(Schema.String),
                    failureReason: Schema.optionalKey(FailureReasonSchema),
                    logs: Schema.optionalKey(JobLogsSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get the result of a connect command',
      description: 'Responds with a conflict problem while the command is still running.',
      tags: ['command'],
      operationId: 'getConnectCommandOutput',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String,
                    reachable: Schema.Boolean,
                    error_code: Schema.Literals([
                      'none',
                      'dns_failed',
                      'connection_refused',
                      'timeout',
                      'unknown',
                    ]),
                    message: Schema.String,
                    resolved_addresses: Schema.Array(Schema.String),
                    connect_latency_ms: Schema.Union([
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
                    failure_reason: Schema.optionalKey(
                      FailureReasonSchema.annotate({
                        description:
                          'Only set when the command failed for platform reasons rather than producing a probe result.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/output/discover',
    describeRoute({
      summary: 'Get the status of a discover command',
      tags: ['command'],
      operationId: 'getDiscoverCommandOutput',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String,
                    status: Schema.optionalKey(Schema.Literals(['succeeded', 'failed'])),
                    catalog: Schema.optionalKey(AirbyteCatalogSchema),
                    catalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                    destinationCatalog: Schema.optionalKey(DestinationCatalogSchema),
                    catalogDiff: Schema.optionalKey(CatalogDiffSchema),
                    failureReason: Schema.optionalKey(FailureReasonSchema),
                    logs: Schema.optionalKey(JobLogsSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get the status of a replicate command',
      tags: ['command'],
      operationId: 'getReplicateCommandOutput',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String,
                    attempt_summary: Schema.optionalKey(Schema.Struct({})),
                    failures: Schema.optionalKey(Schema.Array(FailureReasonSchema)),
                    catalog: Schema.optionalKey(AirbyteCatalogSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/output/spec',
    describeRoute({
      summary: 'Get the output of a spec command',
      tags: ['command'],
      operationId: 'getSpecCommandOutput',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String,
                    status: Schema.optionalKey(Schema.Literals(['succeeded', 'failed'])),
                    spec: Schema.optionalKey(Schema.Struct({})),
                    failureReason: Schema.optionalKey(FailureReasonSchema),
                    logs: Schema.optionalKey(JobLogsSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get the status of command',
      tags: ['command'],
      operationId: 'getCommandStatus',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String,
                    status: Schema.optionalKey(
                      Schema.Literals(['pending', 'running', 'completed', 'cancelled']),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/get',
    describeRoute({
      summary: 'Get the a command record',
      tags: ['command', 'internal'],
      operationId: 'getCommand',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String,
                    workload_id: Schema.String,
                    command_type: Schema.String,
                    command_input: Schema.String,
                    workspace_id: Schema.String.check(Schema.isUUID()),
                    organization_id: Schema.String.check(Schema.isUUID()),
                    created_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    updated_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/cancel',
    describeRoute({
      summary: 'Get the status of command',
      tags: ['command'],
      operationId: 'cancelCommand',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workload_output/write',
    describeRoute({
      summary: 'Write the output of a workload',
      tags: ['workload_output'],
      operationId: 'writeWorkloadOutput',
      responses: { '204': { description: 'Successfully wrote output' } },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workloadId: Schema.String, output: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane_group/create',
    describeRoute({
      summary: 'Create a dataplane group',
      tags: ['dataplane_group'],
      operationId: 'createDataplaneGroup',
      responses: {
        '200': {
          description: 'Successfully created dataplane group',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataplaneGroupReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DataplaneGroupCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane_group/update',
    describeRoute({
      summary: 'Update a dataplane group',
      tags: ['dataplane_group'],
      operationId: 'updateDataplaneGroup',
      responses: {
        '200': {
          description: 'Successfully updated dataplane group',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataplaneGroupReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DataplaneGroupUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane_group/delete',
    describeRoute({
      summary: 'Delete a dataplane group',
      tags: ['dataplane_group'],
      operationId: 'deleteDataplaneGroup',
      responses: {
        '200': {
          description: 'Successfully deleted dataplane group',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataplaneGroupReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DataplaneGroupDeleteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane_group/list',
    describeRoute({
      summary: 'List dataplane groups for the organization',
      tags: ['dataplane_group'],
      operationId: 'listDataplaneGroups',
      responses: {
        '200': {
          description: 'List of dataplane groups for the organization',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataplaneGroupListResponseSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DataplaneGroupListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/list',
    describeRoute({
      summary: 'List the Data Worker capacity an organization holds in each region',
      tags: ['data_worker_allocation'],
      operationId: 'listDataWorkerAllocations',
      responses: {
        '200': {
          description: "The organization's capacity per region, and the total across them",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataWorkerAllocationListResponseSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DataWorkerAllocationListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/get',
    describeRoute({
      summary: 'Get the Data Worker capacity an organization holds in one region',
      tags: ['data_worker_allocation'],
      operationId: 'getDataWorkerAllocation',
      responses: {
        '200': {
          description: "The organization's capacity in the requested region",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataWorkerAllocationReadSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DataWorkerAllocationGetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/reallocate',
    describeRoute({
      summary: "Reallocate Data Worker capacity from one of an organization's regions to another",
      tags: ['data_worker_allocation'],
      operationId: 'reallocateDataWorkerCapacity',
      responses: {
        '200': {
          description: "The organization's capacity per region after the move",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataWorkerAllocationListResponseSchema)),
            },
          },
        },
        '400': { description: 'Same region, invalid amount, unknown or unusable region' },
        '403': ForbiddenResponseResponse,
        '409': { description: 'The source region holds less than the requested amount' },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DataWorkerReallocateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/add_capacity',
    describeRoute({
      summary:
        'Grant an organization additional Data Worker capacity in a region, or the default region if none is given',
      tags: ['data_worker_allocation'],
      operationId: 'addDataWorkerCapacity',
      responses: {
        '200': {
          description: "The organization's capacity per region after the grant",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataWorkerAllocationListResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid amount, or the region is unknown, deleted, or not usable by the organization',
        },
        '403': ForbiddenResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DataWorkerAddCapacityRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data_worker_allocation/remove_capacity',
    describeRoute({
      summary: "Take Data Worker capacity away from one of an organization's regions",
      tags: ['data_worker_allocation'],
      operationId: 'removeDataWorkerCapacity',
      responses: {
        '200': {
          description: "The organization's capacity per region after the removal",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataWorkerAllocationListResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid amount, unknown region, or the region holds less than the requested amount',
        },
        '403': ForbiddenResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DataWorkerRemoveCapacityRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/create',
    describeRoute({
      summary: 'Create a dataplane',
      tags: ['dataplane'],
      operationId: 'createDataplane',
      responses: {
        '200': {
          description: 'Successfully created dataplane',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataplaneCreateResponseSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DataplaneCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/update',
    describeRoute({
      summary: 'Update a dataplane',
      tags: ['dataplane'],
      operationId: 'updateDataplane',
      responses: {
        '200': {
          description: 'Successfully updated dataplane',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataplaneReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DataplaneUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/delete',
    describeRoute({
      summary: 'Delete a dataplane',
      tags: ['dataplane'],
      operationId: 'deleteDataplane',
      responses: {
        '200': {
          description: 'Successfully deleted dataplane',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataplaneReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DataplaneDeleteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/list',
    describeRoute({
      summary: 'List dataplanes for the dataplane group',
      tags: ['dataplane'],
      operationId: 'listDataplanes',
      responses: {
        '200': {
          description: 'List of dataplanes for the dataplane group',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataplaneListResponseSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DataplaneListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/token',
    describeRoute({
      summary: 'Get a token for dataplane requests',
      tags: ['dataplane'],
      operationId: 'getDataplaneToken',
      responses: {
        '200': {
          description: 'Successfully retrieved dataplane token',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccessTokenSchema)) },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-airbyte-diagnostics-dataplane-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DataplaneTokenRequestBodySchema)),
    validator('form', Schema.toStandardSchemaV1(DataplaneTokenRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/heartbeat',
    describeRoute({
      summary: 'For a dataplane to signal it is still alive',
      tags: ['dataplane'],
      operationId: 'heartbeatDataplane',
      responses: {
        '200': {
          description: 'Successfully retrieved dataplane heartbeat information',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataplaneHeartbeatResponseSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-airbyte-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DataplaneHeartbeatRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/secret_storages/list',
    describeRoute({
      summary: 'For a dataplane to get the secret storages its workloads use',
      tags: ['dataplane'],
      operationId: 'listDataplaneSecretStorages',
      responses: {
        '200': {
          description:
            "The distinct secret storages used by the workspaces in the dataplane's region",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataplaneSecretStoragesResponseSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DataplaneSecretStoragesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/health',
    describeRoute({
      summary: 'Get health status for dataplanes',
      tags: ['dataplanes'],
      operationId: 'listDataplaneHealth',
      responses: {
        '200': {
          description: 'Successfully retrieved dataplane health statuses',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataplaneHealthListResponseSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplanes/initialize',
    describeRoute({
      summary:
        'Returns information needed for dataplane startup and initialization (groups, queues, AuthN identify, etc.)',
      tags: ['dataplane'],
      operationId: 'initializeDataplane',
      responses: {
        '200': {
          description: 'Successfully retrieved dataplane initialization information',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataplaneInitResponseSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-airbyte-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DataplaneInitRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sso_config/get',
    describeRoute({
      summary: 'Retrieve the sso config for an organization',
      tags: ['sso_config'],
      operationId: 'getSsoConfig',
      responses: {
        '200': {
          description: 'SSO config retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SSOConfigReadSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GetSSOConfigRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sso_config/create',
    describeRoute({
      summary: 'Onboard a cloud customer to SSO',
      tags: ['sso_config'],
      operationId: 'createSsoConfig',
      responses: {
        '204': { description: 'Org successfully onboarded to sso' },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateSSOConfigRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sso_config/delete',
    describeRoute({
      summary: 'Remove an SSO config',
      tags: ['sso_config'],
      operationId: 'deleteSsoConfig',
      responses: {
        '204': { description: 'SSO config successfully deleted' },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DeleteSSOConfigRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sso_config/update_credentials',
    describeRoute({
      summary: 'Update a client id and client secret for an SSO IDP',
      tags: ['sso_config'],
      operationId: 'updateSsoCredentials',
      responses: {
        '204': { description: 'SSO credentials successfully updates' },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateSSOCredentialsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sso_config/activate',
    describeRoute({
      summary: 'Activate a draft SSO config',
      tags: ['sso_config'],
      operationId: 'activateSsoConfig',
      responses: {
        '204': { description: 'SSO config successfully activated' },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ActivateSSOConfigRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sso_config/validate_token',
    describeRoute({
      summary: "Validate an access token against an organization's SSO realm",
      tags: ['sso_config'],
      operationId: 'validateSsoToken',
      responses: {
        '204': { description: 'Token is valid' },
        '401': { description: 'Token is invalid or validation failed' },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ValidateSSOTokenRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scim_config/get',
    describeRoute({
      summary: 'Retrieve the SCIM configuration for an organization',
      tags: ['scim_config'],
      operationId: 'getScimConfig',
      responses: {
        '200': {
          description: 'SCIM configuration retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScimConfigResponseSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scim_config/enable',
    describeRoute({
      summary: 'Enable SCIM for an organization',
      description:
        'The bearer token is returned only for the initial enable. Clients must not automatically retry this operation.',
      tags: ['scim_config'],
      operationId: 'enableScim',
      responses: {
        '200': {
          description: 'SCIM enabled or already enabled with the requested provider',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScimConfigResponseSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '409': {
          description: 'SCIM configuration state conflicts with the requested enable operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KnownExceptionInfoSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EnableScimRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scim_config/rotate_token',
    describeRoute({
      summary: 'Rotate the SCIM bearer token for an organization',
      description:
        'The previous token is invalidated and the replacement token is returned only once. Clients must not automatically retry this operation.',
      tags: ['scim_config'],
      operationId: 'rotateScimToken',
      responses: {
        '200': {
          description: 'SCIM bearer token rotated successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScimConfigResponseSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '409': {
          description: 'SCIM must be enabled before its token can be rotated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KnownExceptionInfoSchema)),
            },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scim_config/disable',
    describeRoute({
      summary: 'Disable SCIM for an organization',
      tags: ['scim_config'],
      operationId: 'disableScim',
      responses: {
        '204': { description: 'SCIM disabled or already absent or disabled' },
        '403': ForbiddenResponseResponse,
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audit_logs/list',
    describeRoute({
      summary: 'List audit log entries for an organization',
      description:
        "Returns audit log entries for the caller's organization, newest first. Requires the organization admin role and the feature-audit-logging entitlement. The organizationId in the request body must match the organization resolved from the authenticated request context; only that organization's entries are ever returned.",
      tags: ['audit_logs'],
      operationId: 'listAuditLogs',
      responses: {
        '200': {
          description: 'Audit log entries retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuditLogReadListSchema)),
            },
          },
        },
        '400': ExceptionResponseResponse,
        '403': ForbiddenResponseResponse,
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AuditLogListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/service_accounts/token',
    describeRoute({
      summary: 'Get an access token for a service account.',
      tags: ['service_accounts'],
      operationId: 'getServiceAccountToken',
      responses: {
        '200': {
          description: 'Successfully retrieved access token',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccessTokenSchema)) },
          },
        },
        '422': InvalidInputResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ServiceAccountTokenRequestBodySchema)),
    validator('form', Schema.toStandardSchemaV1(ServiceAccountTokenRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/create',
    describeRoute({
      responses: {
        '200': {
          description: 'Successfully created domain verification',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DomainVerificationResponseSchema)),
            },
          },
        },
        '400': InvalidInputResponseResponse,
        '403': ForbiddenResponseResponse,
      },
      tags: ['domain_verifications'],
      summary: 'Create a new domain verification request for given org',
      operationId: 'createDomainVerification',
    }),
    validator('json', Schema.toStandardSchemaV1(DomainVerificationCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/list',
    describeRoute({
      responses: {
        '200': {
          description: 'Successfully retrieved domain verifications for given org',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DomainVerificationListResponseSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
      },
      tags: ['domain_verifications'],
      summary: 'List all domain verifications for an organization',
      operationId: 'listDomainVerifications',
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/delete',
    describeRoute({
      responses: {
        '204': { description: 'Domain verification successfully deleted' },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Delete a domain verification',
      tags: ['domain_verifications'],
      operationId: 'deleteDomainVerification',
    }),
    validator('json', Schema.toStandardSchemaV1(DomainVerificationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain_verifications/reset',
    describeRoute({
      responses: {
        '200': {
          description: 'Domain verification reset successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DomainVerificationResponseSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '422': InvalidInputResponseResponse,
      },
      summary: 'Reset a failed or expired domain verification',
      tags: ['domain_verifications'],
      operationId: 'resetDomainVerification',
    }),
    validator('json', Schema.toStandardSchemaV1(DomainVerificationIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/airbyte_releases/create',
    describeRoute({
      tags: ['airbyte_releases', 'cloud-only'],
      summary: 'Create a published Airbyte release',
      description:
        'Instance admin endpoint called after both Helm charts publish. Only Airbyte Cloud stores releases; other editions return 501. Each version is created once and never changes. Creating the same version and source commit again is safe to retry and returns the stored release with its original publication time; a different source commit for a stored version is a conflict.',
      operationId: 'createAirbyteRelease',
      responses: {
        '200': {
          description: 'The stored release.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AirbyteReleaseReadSchema)),
            },
          },
        },
        '400': { description: 'Invalid version or source commit' },
        '403': ForbiddenResponseResponse,
        '409': { description: 'The version is already recorded with a different source commit' },
        '501': { description: 'Not implemented outside Airbyte Cloud' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AirbyteReleaseCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/create',
    describeRoute({
      tags: ['private_link', 'cloud-only'],
      summary: 'Create a private link for a workspace',
      operationId: 'createPrivateLink',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrivateLinkReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PrivateLinkCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/list',
    describeRoute({
      tags: ['private_link', 'cloud-only'],
      summary: 'List private links for a workspace',
      operationId: 'listPrivateLinksForWorkspace',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrivateLinkReadListSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PrivateLinkListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/delete',
    describeRoute({
      tags: ['private_link', 'cloud-only'],
      summary: 'Delete a private link',
      operationId: 'deletePrivateLink',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PrivateLinkIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/get',
    describeRoute({
      tags: ['private_link', 'cloud-only', 'internal'],
      summary: 'Get a private link by id (internal — admin only)',
      operationId: 'getPrivateLink',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrivateLinkReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PrivateLinkInternalIdRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/update',
    describeRoute({
      tags: ['private_link', 'cloud-only', 'internal'],
      summary: 'Partially update a private link (internal — admin only)',
      operationId: 'updatePrivateLink',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrivateLinkReadSchema)),
            },
          },
        },
        '404': NotFoundResponseResponse,
        '409': { description: 'Private link status cannot move backward' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PrivateLinkUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private_link/list_by_status',
    describeRoute({
      tags: ['private_link', 'cloud-only', 'internal'],
      summary: 'List private links by status (internal — admin only)',
      operationId: 'listPrivateLinksByStatus',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrivateLinkReadListSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PrivateLinkListByStatusRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/tool_calls/usage',
    describeRoute({
      tags: ['fusion_usage', 'cloud-only'],
      summary: 'Get organization Fusion tool-call usage',
      description:
        'Read UTC calendar day and month enforcement counters. Requires organization membership or access to a workspace in the organization.',
      operationId: 'getFusionUsage',
      responses: {
        '200': {
          description: 'Current usage and resolved allowances',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FusionUsageReadSchema)),
            },
          },
        },
        '401': { description: 'Authentication required' },
        '403': { description: 'Organization access required' },
        '409': { description: 'No active workspace exists for the organization' },
        '502': { description: 'Invalid upstream response' },
        '503': { description: 'Usage service unavailable' },
        '504': { description: 'Usage service timed out' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
