import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccessTokenSchema,
  ActivateSSOConfigRequestBodySchema,
  ActorCatalogWithUpdatedAtSchema,
  ActorDefinitionFinishRequestSchema,
  ActorDefinitionIdWithScopeSchema,
  ActorDefinitionRequestBodySchema,
  ActorDefinitionSpecSchema,
  ActorDefinitionVersionReadSchema,
  ActorListCursorPaginatedRequestBodySchema,
  ActorTypeSchema,
  AirbyteCatalogSchema,
  AirbyteReleaseCreateRequestBodySchema,
  AirbyteReleaseReadSchema,
  ApplicationCreateSchema,
  ApplicationIdRequestBodySchema,
  ApplicationReadListSchema,
  ApplicationReadSchema,
  ApplicationTokenRequestSchema,
  AssistV1ProcessRequestBodySchema,
  AssistV1ProcessSchema,
  AttemptInfoReadSchema,
  AttemptNumberSchema,
  AttemptStatsSchema,
  AuditLogListRequestBodySchema,
  AuditLogReadListSchema,
  BillingBackfillUsageRequestSchema,
  BillingEventSchema,
  BillingNotificationSettingsReadSchema,
  BillingNotificationSettingsUpdateRequestBodySchema,
  BooleanReadSchema,
  BuilderProjectForDefinitionRequestBodySchema,
  BuilderProjectForDefinitionResponseSchema,
  BuilderProjectOauthConsentRequestSchema,
  CancelSubscriptionReadSchema,
  CatalogDiffSchema,
  CheckConnectionReadSchema,
  CheckContributionReadSchema,
  CheckContributionRequestBodySchema,
  CheckDataWorkerCapacityReadSchema,
  CheckOperationReadSchema,
  CompleteConnectorBuilderProjectOauthRequestSchema,
  CompleteDestinationOAuthRequestSchema,
  CompleteOAuthResponseSchema,
  CompleteSourceOauthRequestSchema,
  ConnectionAndJobIdRequestBodySchema,
  ConnectionAutoPropagateResultSchema,
  ConnectionAutoPropagateSchemaChangeSchema,
  ConnectionContextReadSchema,
  ConnectionCreateSchema,
  ConnectionDataHistoryRequestBodySchema,
  ConnectionEventIdRequestBodySchema,
  ConnectionEventListMinimalSchema,
  ConnectionEventListSchema,
  ConnectionEventWithDetailsSchema,
  ConnectionEventsBackfillRequestBodySchema,
  ConnectionEventsListMinimalRequestBodySchema,
  ConnectionEventsRequestBodySchema,
  ConnectionIdRequestBodySchema,
  ConnectionIdSchema,
  ConnectionJobRequestBodySchema,
  ConnectionLastJobPerStreamReadSchema,
  ConnectionLastJobPerStreamRequestBodySchema,
  ConnectionReadListSchema,
  ConnectionReadSchema,
  ConnectionSearchSchema,
  ConnectionStateCreateOrUpdateSchema,
  ConnectionStateSchema,
  ConnectionStateTypeSchema,
  ConnectionStatusesReadSchema,
  ConnectionStatusesRequestBodySchema,
  ConnectionStreamHistoryReadSchema,
  ConnectionStreamHistoryRequestBodySchema,
  ConnectionStreamRefreshRequestBodySchema,
  ConnectionStreamRequestBodySchema,
  ConnectionSyncProgressReadSchema,
  ConnectionUpdateSchema,
  ConnectionUpdateWithReasonSchema,
  ConnectionUptimeHistoryReadSchema,
  ConnectionUptimeHistoryRequestBodySchema,
  ConnectorBuilderCapabilitiesSchema,
  ConnectorBuilderProjectForkRequestBodySchema,
  ConnectorBuilderProjectFullResolveRequestBodySchema,
  ConnectorBuilderProjectIdWithWorkspaceIdSchema,
  ConnectorBuilderProjectReadListSchema,
  ConnectorBuilderProjectReadSchema,
  ConnectorBuilderProjectResolveRequestBodySchema,
  ConnectorBuilderProjectStreamReadRequestBodySchema,
  ConnectorBuilderProjectStreamReadSchema,
  ConnectorBuilderProjectTestingValuesSchema,
  ConnectorBuilderProjectTestingValuesUpdateSchema,
  ConnectorBuilderProjectWithWorkspaceIdSchema,
  ConnectorBuilderPublishRequestBodySchema,
  ConnectorBuilderResolvedManifestSchema,
  ConnectorDocumentationReadSchema,
  ConnectorDocumentationRequestBodySchema,
  ConnectorRolloutActorSyncInfoResponseSchema,
  ConnectorRolloutFinalizeRequestBodySchema,
  ConnectorRolloutFinalizeResponseSchema,
  ConnectorRolloutGetActorSyncInfoRequestBodySchema,
  ConnectorRolloutListByActorDefinitionIdRequestBodySchema,
  ConnectorRolloutListRequestBodySchema,
  ConnectorRolloutListResponseSchema,
  ConnectorRolloutManualFinalizeRequestBodySchema,
  ConnectorRolloutManualFinalizeResponseSchema,
  ConnectorRolloutManualRolloutRequestBodySchema,
  ConnectorRolloutManualRolloutResponseSchema,
  ConnectorRolloutManualStartRequestBodySchema,
  ConnectorRolloutReadRequestBodySchema,
  ConnectorRolloutReadResponseSchema,
  ConnectorRolloutRequestBodySchema,
  ConnectorRolloutResponseSchema,
  ConnectorRolloutStartRequestBodySchema,
  ConnectorRolloutStartResponseSchema,
  ConnectorRolloutUpdateStateRequestBodySchema,
  CreateOrUpdateSecretsPersistenceConfigRequestBodySchema,
  CreateSSOConfigRequestBodySchema,
  CustomDestinationDefinitionCreateSchema,
  CustomSourceDefinitionCreateSchema,
  CustomerPortalReadSchema,
  CustomerPortalRequestBodySchema,
  DataWorkerAddCapacityRequestBodySchema,
  DataWorkerAllocationGetRequestBodySchema,
  DataWorkerAllocationListRequestBodySchema,
  DataWorkerAllocationListResponseSchema,
  DataWorkerAllocationReadSchema,
  DataWorkerReallocateRequestBodySchema,
  DataWorkerRemoveCapacityRequestBodySchema,
  DataplaneCreateRequestBodySchema,
  DataplaneCreateResponseSchema,
  DataplaneDeleteRequestBodySchema,
  DataplaneGroupCreateRequestBodySchema,
  DataplaneGroupDeleteRequestBodySchema,
  DataplaneGroupListRequestBodySchema,
  DataplaneGroupListResponseSchema,
  DataplaneGroupReadSchema,
  DataplaneGroupUpdateRequestBodySchema,
  DataplaneHealthListResponseSchema,
  DataplaneHeartbeatRequestBodySchema,
  DataplaneHeartbeatResponseSchema,
  DataplaneInitRequestBodySchema,
  DataplaneInitResponseSchema,
  DataplaneListRequestBodySchema,
  DataplaneListResponseSchema,
  DataplaneReadSchema,
  DataplaneSecretStoragesRequestBodySchema,
  DataplaneSecretStoragesResponseSchema,
  DataplaneTokenRequestBodySchema,
  DataplaneUpdateRequestBodySchema,
  DeclarativeManifestBaseImageReadSchema,
  DeclarativeManifestRequestBodySchema,
  DeclarativeManifestsReadListSchema,
  DeclarativeSourceDefinitionCreateManifestRequestBodySchema,
  DeleteSSOConfigRequestBodySchema,
  DeploymentMetadataReadSchema,
  DestinationCatalogSchema,
  DestinationCoreConfigSchema,
  DestinationCreateSchema,
  DestinationDefinitionIdRequestBodySchema,
  DestinationDefinitionIdWithWorkspaceIdSchema,
  DestinationDefinitionReadListSchema,
  DestinationDefinitionReadSchema,
  DestinationDefinitionSpecificationReadSchema,
  DestinationDefinitionUpdateSchema,
  DestinationDiscoverReadSchema,
  DestinationDiscoverSchemaRequestBodySchema,
  DestinationDiscoverSchemaWriteRequestBodySchema,
  DestinationExecuteParamsSchema,
  DestinationExecuteResponseSchema,
  DestinationIdRequestBodySchema,
  DestinationOauthConsentRequestSchema,
  DestinationReadListSchema,
  DestinationReadSchema,
  DestinationSearchSchema,
  DestinationUpdateSchema,
  DiagnosticReportRequestBodySchema,
  DiscoverCatalogResultSchema,
  DomainVerificationCreateRequestBodySchema,
  DomainVerificationIdRequestBodySchema,
  DomainVerificationListResponseSchema,
  DomainVerificationResponseSchema,
  EmbeddedSourceOauthConsentRequestSchema,
  EnableScimRequestBodySchema,
  EnterpriseConnectorStubsReadListSchema,
  ExistingConnectorBuilderProjectWithWorkspaceIdSchema,
  FailureReasonSchema,
  FusionConnectionBackfillResponseSchema,
  FusionConnectionEnablementReadSchema,
  FusionConnectionEnablementStateSchema,
  FusionDestinationEnablementReadSchema,
  FusionDestinationEnablementStateSchema,
  FusionEnablementResolveRequestSchema,
  FusionEnablementResolveResponseSchema,
  FusionSearchResponseSchema,
  FusionSearchStatusResponseSchema,
  FusionSearchStreamSelectorSchema,
  FusionSourceEnablementReadSchema,
  FusionSourceEnablementStateSchema,
  FusionUsageReadSchema,
  GenerateContributionRequestBodySchema,
  GenerateContributionResponseSchema,
  GetActorDefinitionVersionDefaultRequestBodySchema,
  GetAttemptStatsRequestBodySchema,
  GetEntitlementsByOrganizationIdRequestBodySchema,
  GetEntitlementsByOrganizationIdResponseSchema,
  GetSSOConfigRequestBodySchema,
  GroupCreateSchema,
  GroupIdRequestBodySchema,
  GroupMemberReadListSchema,
  GroupMemberReadSchema,
  GroupMemberRequestBodySchema,
  GroupPermissionCreateSchema,
  GroupPermissionIdRequestBodySchema,
  GroupPermissionReadListSchema,
  GroupPermissionReadSchema,
  GroupReadListSchema,
  GroupReadSchema,
  GroupUpdateSchema,
  HealthCheckReadSchema,
  InstanceConfigurationResponseSchema,
  InstanceConfigurationSetupRequestBodySchema,
  InternalOperationResultSchema,
  InviteCodeRequestBodySchema,
  JobCreateSchema,
  JobDebugInfoReadSchema,
  JobExplainReadSchema,
  JobIdRequestBodySchema,
  JobIdSchema,
  JobInfoLightReadSchema,
  JobInfoReadSchema,
  JobListForWorkspacesRequestBodySchema,
  JobListRequestBodySchema,
  JobLogsSchema,
  JobOptionalReadSchema,
  JobReadListSchema,
  JobReadResponseSchema,
  JobRetryStateRequestBodySchema,
  ListAllEntitlementPlansResponseSchema,
  ListConnectionsForWorkspacesRequestBodySchema,
  ListDeclarativeManifestsRequestBodySchema,
  ListInvoicesReadSchema,
  ListOrganizationSummariesRequestBodySchema,
  ListOrganizationSummariesResponseSchema,
  ListOrganizationsByUserRequestBodySchema,
  ListResourcesForWorkspacesRequestBodySchema,
  ListWorkspacesByUserRequestBodySchema,
  ListWorkspacesInOrganizationRequestBodySchema,
  MigrateSecretStorageRequestBodySchema,
  NotificationReadSchema,
  NotificationSchema,
  NotificationWebhookConfigValidationRequestBodySchema,
  OAuthConsentReadSchema,
  OperationCreateSchema,
  OperationIdRequestBodySchema,
  OperationReadListSchema,
  OperationReadSchema,
  OperationUpdateSchema,
  OperatorConfigurationSchema,
  OrganizationAgenticStatusUpdateRequestBodySchema,
  OrganizationCreateRequestBodySchema,
  OrganizationDataWorkerUsageReadSchema,
  OrganizationDataWorkerUsageRequestBodySchema,
  OrganizationIdRequestBodySchema,
  OrganizationIdSchema,
  OrganizationInfoReadSchema,
  OrganizationIsEntitledRequestBodySchema,
  OrganizationIsEntitledResponseSchema,
  OrganizationOnboardingMobileHandoffEmailRequestBodySchema,
  OrganizationOnboardingStatusReadSchema,
  OrganizationOnboardingStatusUpdateRequestBodySchema,
  OrganizationPaymentConfigReadSchema,
  OrganizationPaymentConfigUpdateRequestBodySchema,
  OrganizationReadListSchema,
  OrganizationReadSchema,
  OrganizationSemanticSearchEnablementReadSchema,
  OrganizationSemanticSearchEnablementUpdateRequestBodySchema,
  OrganizationSubscriptionInfoReadSchema,
  OrganizationTrialStatusReadSchema,
  OrganizationUpdateRequestBodySchema,
  OrganizationUsageReadSchema,
  OrganizationUsageRequestBodySchema,
  OrganizationUserReadListSchema,
  PartialDestinationUpdateSchema,
  PartialSourceUpdateSchema,
  PaymentInformationReadSchema,
  PermissionCheckReadSchema,
  PermissionCheckRequestSchema,
  PermissionCreateSchema,
  PermissionDeleteUserFromWorkspaceRequestBodySchema,
  PermissionIdRequestBodySchema,
  PermissionReadListSchema,
  PermissionReadSchema,
  PermissionUpdateSchema,
  PermissionsCheckMultipleWorkspacesRequestSchema,
  PersistCancelJobRequestBodySchema,
  PostprocessDiscoveredCatalogRequestBodySchema,
  PostprocessDiscoveredCatalogResultSchema,
  PrivateDestinationDefinitionReadListSchema,
  PrivateDestinationDefinitionReadSchema,
  PrivateLinkCreateRequestBodySchema,
  PrivateLinkIdRequestBodySchema,
  PrivateLinkInternalIdRequestBodySchema,
  PrivateLinkListByStatusRequestBodySchema,
  PrivateLinkListRequestBodySchema,
  PrivateLinkReadListSchema,
  PrivateLinkReadSchema,
  PrivateLinkUpdateRequestBodySchema,
  PrivateSourceDefinitionReadListSchema,
  PrivateSourceDefinitionReadSchema,
  ResolveActorDefinitionVersionRequestBodySchema,
  ResolveActorDefinitionVersionResponseSchema,
  RetryStateReadSchema,
  RevokeSourceOauthTokensRequestSchema,
  SSOConfigReadSchema,
  SaveAttemptSyncConfigRequestBodySchema,
  SaveStatsRequestBodySchema,
  SaveStreamAttemptMetadataRequestBodySchema,
  SchemaChangeSchema,
  ScimConfigResponseSchema,
  ScopeIdSchema,
  ScopeTypeSchema,
  ScopedConfigurationContextRequestBodySchema,
  ScopedConfigurationContextResponseSchema,
  ScopedConfigurationCreateRequestBodySchema,
  ScopedConfigurationCreateResponseSchema,
  ScopedConfigurationDeleteRequestBodySchema,
  ScopedConfigurationDeleteResponseSchema,
  ScopedConfigurationListRequestBodySchema,
  ScopedConfigurationListResponseSchema,
  ScopedConfigurationReadRequestBodySchema,
  ScopedConfigurationReadResponseSchema,
  ScopedConfigurationUpdateRequestBodySchema,
  ScopedConfigurationUpdateResponseSchema,
  ScopedResourceRequirementsSchema,
  SecretPersistenceConfigGetRequestBodySchema,
  SecretPersistenceConfigSchema,
  SecretStorageCreateRequestBodySchema,
  SecretStorageIdRequestBodySchema,
  SecretStorageListRequestBodySchema,
  SecretStorageReadListSchema,
  SecretStorageReadSchema,
  ServiceAccountTokenRequestBodySchema,
  SetInstancewideDestinationOauthParamsRequestBodySchema,
  SetInstancewideSourceOauthParamsRequestBodySchema,
  SignalInputSchema,
  SkillDocsResponseSchema,
  SlugRequestBodySchema,
  SourceAutoPropagateChangeSchema,
  SourceCoreConfigSchema,
  SourceCreateSchema,
  SourceDefinitionIdBodySchema,
  SourceDefinitionIdRequestBodySchema,
  SourceDefinitionIdWithWorkspaceIdSchema,
  SourceDefinitionReadListSchema,
  SourceDefinitionReadSchema,
  SourceDefinitionSpecificationReadSchema,
  SourceDefinitionUpdateSchema,
  SourceDiscoverSchemaReadSchema,
  SourceDiscoverSchemaRequestBodySchema,
  SourceDiscoverSchemaWriteRequestBodySchema,
  SourceExecuteParamsSchema,
  SourceExecuteResponseSchema,
  SourceIdRequestBodySchema,
  SourceIdWithSecretCoordinatesRequestBodySchema,
  SourceOAuthScopesReadSchema,
  SourceOAuthScopesRequestSchema,
  SourceOauthConsentRequestSchema,
  SourceReadListSchema,
  SourceReadSchema,
  SourceReadWithMetadataSchema,
  SourceSearchSchema,
  SourceUpdateSchema,
  StreamStatusCreateRequestBodySchema,
  StreamStatusListRequestBodySchema,
  StreamStatusReadListSchema,
  StreamStatusReadSchema,
  StreamStatusUpdateRequestBodySchema,
  SyncInputSchema,
  SyncJobInputReadSchema,
  TagCreateRequestBodySchema,
  TagDeleteRequestBodySchema,
  TagListRequestBodySchema,
  TagSchema,
  TagUpdateRequestBodySchema,
  UpdateActiveManifestRequestBodySchema,
  UpdateOrganizationEntitlementPlanRequestBodySchema,
  UpdateOrganizationEntitlementPlanResponseSchema,
  UpdateSSOCredentialsRequestBodySchema,
  UserAuthIdRequestBodySchema,
  UserEmailRequestBodySchema,
  UserGetOrCreateByAuthIdResponseSchema,
  UserIdRequestBodySchema,
  UserInvitationAdminReadSchema,
  UserInvitationCancelRequestBodySchema,
  UserInvitationCreateRequestBodySchema,
  UserInvitationCreateResponseSchema,
  UserInvitationListRequestBodySchema,
  UserInvitationReadSchema,
  UserReadSchema,
  UserUpdateSchema,
  UserWithPermissionInfoReadListSchema,
  ValidateSSOTokenRequestBodySchema,
  WebBackendCheckUpdatesReadSchema,
  WebBackendConnectionCreateSchema,
  WebBackendConnectionListRequestBodySchema,
  WebBackendConnectionReadListSchema,
  WebBackendConnectionReadSchema,
  WebBackendConnectionRequestBodySchema,
  WebBackendConnectionStatusCountsSchema,
  WebBackendConnectionUpdateSchema,
  WebBackendCronExpressionDescriptionSchema,
  WebBackendDescribeCronExpressionRequestBodySchema,
  WebBackendValidateMappersRequestBodySchema,
  WebBackendValidateMappersResponseSchema,
  WebBackendWorkspaceStateResultSchema,
  WebBackendWorkspaceStateSchema,
  WebappConfigResponseSchema,
  WorkspaceCreateSchema,
  WorkspaceCreateWithIdSchema,
  WorkspaceDataWorkerAvailabilityReadSchema,
  WorkspaceDataWorkerAvailabilityRequestBodySchema,
  WorkspaceGetDbtJobsRequestSchema,
  WorkspaceGetDbtJobsResponseSchema,
  WorkspaceGiveFeedbackSchema,
  WorkspaceIdActorDefinitionRequestBodySchema,
  WorkspaceIdRequestBodySchema,
  WorkspaceIdSchema,
  WorkspaceReadListSchema,
  WorkspaceReadSchema,
  WorkspaceUpdateNameSchema,
  WorkspaceUpdateOrganizationSchema,
  WorkspaceUpdateSchema,
  WorkspaceUsageReadSchema,
  WorkspaceUsageRequestBodySchema,
  WorkspaceUserAccessInfoReadListSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1SourcesSourceIdSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceId: Schema.String.check(Schema.isUUID()),
          type: Schema.Literals(['keyword', 'semantic', 'hybrid']),
          prompt: Schema.String.check(
            Schema.isPattern(/\S/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          max_context_chars: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(32768),
              ),
            ),
          ),
          min_similarity: Schema.NullOr(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0.25))),
          max_similarity_diff: Schema.NullOr(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(2)),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0.15))),
          lookback_s: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(316224000),
              ),
            ),
          ),
          streams: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(FusionSearchStreamSelectorSchema).check(Schema.isMaxLength(64)),
            ).annotate({
              description: 'Null or omission searches all eligible streams; empty searches none.',
            }),
          ),
          destination_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FusionSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsDestinationIdSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destinationId: Schema.String.check(Schema.isUUID()),
          type: Schema.Literals(['keyword', 'semantic', 'hybrid']),
          prompt: Schema.String.check(
            Schema.isPattern(/\S/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          max_context_chars: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(32768),
              ),
            ),
          ),
          min_similarity: Schema.NullOr(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0.25))),
          max_similarity_diff: Schema.NullOr(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(2)),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0.15))),
          lookback_s: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(316224000),
              ),
            ),
          ),
          streams: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(FusionSearchStreamSelectorSchema).check(Schema.isMaxLength(64)),
            ).annotate({
              description: 'Null or omission searches all eligible streams; empty searches none.',
            }),
          ),
          destination_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FusionSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesSourceIdSearchStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(FusionSearchStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DestinationsDestinationIdSearchStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FusionSearchStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesSourceIdEnablement: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(FusionSourceEnablementReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SourcesSourceIdEnablement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceId: Schema.String.check(Schema.isUUID()),
          enable_agent_access: Schema.Boolean,
          enable_indexing: Schema.Boolean,
          expectedState: FusionSourceEnablementStateSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FusionSourceEnablementReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesSourceIdEnablement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceId: Schema.String.check(Schema.isUUID()),
          enable_agent_access: Schema.Boolean,
          enable_indexing: Schema.Boolean,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FusionSourceEnablementReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SourcesSourceIdEnablement: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(FusionSourceEnablementReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DestinationsDestinationIdEnablement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FusionDestinationEnablementReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DestinationsDestinationIdEnablement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destinationId: Schema.String.check(Schema.isUUID()),
          enable_agent_access: Schema.Boolean,
          enable_indexing: Schema.Boolean,
          enable_backfill: Schema.Boolean,
          backfill_start_time: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
            }),
          ),
          expectedState: FusionDestinationEnablementStateSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FusionDestinationEnablementReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsDestinationIdEnablement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destinationId: Schema.String.check(Schema.isUUID()),
          enable_agent_access: Schema.Boolean,
          enable_indexing: Schema.Boolean,
          enable_backfill: Schema.Boolean,
          backfill_start_time: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FusionDestinationEnablementReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DestinationsDestinationIdEnablement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FusionDestinationEnablementReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectionsConnectionIdEnablement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FusionConnectionEnablementReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConnectionsConnectionIdEnablement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.String.check(Schema.isUUID()),
          enable_indexing: Schema.Boolean,
          expectedState: FusionConnectionEnablementStateSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FusionConnectionEnablementReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsConnectionIdEnablement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.String.check(Schema.isUUID()),
          enable_indexing: Schema.Boolean,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FusionConnectionEnablementReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectionsConnectionIdEnablement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FusionConnectionEnablementReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsResolveEnablementForSync: t.procedure
    .input(Schema.toStandardSchemaV1(FusionEnablementResolveRequestSchema))
    .output(Schema.toStandardSchemaV1(FusionEnablementResolveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsConnectionIdBackfill: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.String.check(Schema.isUUID()),
          streams: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            )
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  "Distinct stream names to backfill, one run each. Omitted means every stream the connection's catalog selects.",
              }),
          ),
          start_time: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Backfill only rows whose cursor field (a top-level timestamp or date) is at or after this time; streams without such a cursor are backfilled in full. Omitted or null, the whole history. Regular syncs index all data regardless.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FusionConnectionBackfillResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesCreate: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceCreateSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesCreateIfNotExist: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceCreateWithIdSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesDelete: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesListPaginated: t.procedure
    .input(Schema.toStandardSchemaV1(ListResourcesForWorkspacesRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesListByOrganizationId: t.procedure
    .input(Schema.toStandardSchemaV1(ListWorkspacesInOrganizationRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesListByUserId: t.procedure
    .input(Schema.toStandardSchemaV1(ListWorkspacesByUserRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetAvailableDbtJobs: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceGetDbtJobsRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceGetDbtJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGet: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetBySlug: t.procedure
    .input(Schema.toStandardSchemaV1(SlugRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetByConnectionId: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetByConnectionIdWithTombstone: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetOrganizationInfo: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceUpdateSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesUpdateName: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceUpdateNameSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesUpdateOrganization: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceUpdateOrganizationSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetUsage: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceUsageRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WorkspaceUsageReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetDataWorkerAvailability: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceDataWorkerAvailabilityRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WorkspaceDataWorkerAvailabilityReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesTagFeedbackStatusAsDone: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceGiveFeedbackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsTry: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationSchema))
    .output(Schema.toStandardSchemaV1(NotificationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsTryWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationWebhookConfigValidationRequestBodySchema))
    .output(Schema.toStandardSchemaV1(NotificationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(SourceDefinitionUpdateSchema))
    .output(Schema.toStandardSchemaV1(SourceDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsList: t.procedure
    .output(Schema.toStandardSchemaV1(SourceDefinitionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsListLatest: t.procedure
    .output(Schema.toStandardSchemaV1(SourceDefinitionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(SourceDefinitionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SourceDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(SourceDefinitionIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsListPrivate: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(PrivateSourceDefinitionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsListForWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdActorDefinitionRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SourceDefinitionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsListEnterpriseSourceStubs: t.procedure
    .output(Schema.toStandardSchemaV1(EnterpriseConnectorStubsReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsListEnterpriseStubsForWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(EnterpriseConnectorStubsReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsCreateCustom: t.procedure
    .input(Schema.toStandardSchemaV1(CustomSourceDefinitionCreateSchema))
    .output(Schema.toStandardSchemaV1(SourceDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsGetForWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema))
    .output(Schema.toStandardSchemaV1(SourceDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsGetForScope: t.procedure
    .input(Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema))
    .output(Schema.toStandardSchemaV1(SourceDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsGrantDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema))
    .output(Schema.toStandardSchemaV1(PrivateSourceDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsRevokeDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActorDefinitionVersionsGetForSource: t.procedure
    .input(Schema.toStandardSchemaV1(SourceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ActorDefinitionVersionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionSpecificationsGet: t.procedure
    .input(Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema))
    .output(Schema.toStandardSchemaV1(SourceDefinitionSpecificationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionSpecificationsGetForSource: t.procedure
    .input(Schema.toStandardSchemaV1(SourceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SourceDefinitionSpecificationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActorDefinitionVersionsResolve: t.procedure
    .input(Schema.toStandardSchemaV1(ResolveActorDefinitionVersionRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ResolveActorDefinitionVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActorDefinitionVersionsGetDefault: t.procedure
    .input(Schema.toStandardSchemaV1(GetActorDefinitionVersionDefaultRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ActorDefinitionVersionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActorDefinitionsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.optionalKey(WorkspaceIdSchema),
          scopeId: Schema.optionalKey(ScopeIdSchema),
          scopeType: Schema.optionalKey(ScopeTypeSchema),
          actorType: ActorTypeSchema,
          actorDefinition: ActorDefinitionSpecSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.String.annotate({
            description: 'Unique identifier for the async actor definition creation request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActorDefinitionsUpdate: t.procedure
    .input(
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
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.String.annotate({
            description: 'Unique identifier for the async actor definition update request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActorDefinitionsFinish: t.procedure
    .input(Schema.toStandardSchemaV1(ActorDefinitionFinishRequestSchema))
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActorDefinitionsResult: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.String.annotate({
            description: 'The request ID returned from the create or update operation',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['pending', 'running', 'succeeded', 'failed']).annotate({
            description: 'The status of the operation',
          }),
          actorDefinitionId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The ID of the actor definition (only present when status is succeeded and operation was create)',
            }),
          ),
          failureReason: Schema.optionalKey(FailureReasonSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeclarativeSourceDefinitionsCreateManifest: t.procedure
    .input(Schema.toStandardSchemaV1(DeclarativeSourceDefinitionCreateManifestRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeclarativeSourceDefinitionsUpdateActiveManifest: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateActiveManifestRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeclarativeSourceDefinitionsListManifests: t.procedure
    .input(Schema.toStandardSchemaV1(ListDeclarativeManifestsRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DeclarativeManifestsReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorBuilderProjectWithWorkspaceIdSchema))
    .output(Schema.toStandardSchemaV1(ConnectorBuilderProjectIdWithWorkspaceIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsPublish: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorBuilderPublishRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SourceDefinitionIdBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsGetBaseImage: t.procedure
    .input(Schema.toStandardSchemaV1(DeclarativeManifestRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DeclarativeManifestBaseImageReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(ExistingConnectorBuilderProjectWithWorkspaceIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorBuilderProjectIdWithWorkspaceIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsList: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorBuilderProjectReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsGetWithManifest: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorBuilderProjectIdWithWorkspaceIdSchema))
    .output(Schema.toStandardSchemaV1(ConnectorBuilderProjectReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsGetForDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(BuilderProjectForDefinitionRequestBodySchema))
    .output(Schema.toStandardSchemaV1(BuilderProjectForDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsUpdateTestingValues: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorBuilderProjectTestingValuesUpdateSchema))
    .output(Schema.toStandardSchemaV1(ConnectorBuilderProjectTestingValuesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsReadStream: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorBuilderProjectStreamReadRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorBuilderProjectStreamReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsFullResolve: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorBuilderProjectFullResolveRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorBuilderResolvedManifestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsResolve: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorBuilderProjectResolveRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorBuilderResolvedManifestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsCapabilities: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorBuilderCapabilitiesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsFork: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorBuilderProjectForkRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorBuilderProjectIdWithWorkspaceIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsContributeCheck: t.procedure
    .input(Schema.toStandardSchemaV1(CheckContributionRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CheckContributionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsContributeGenerate: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateContributionRequestBodySchema))
    .output(Schema.toStandardSchemaV1(GenerateContributionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderAssistProcess: t.procedure
    .input(Schema.toStandardSchemaV1(AssistV1ProcessRequestBodySchema))
    .output(Schema.toStandardSchemaV1(AssistV1ProcessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderAssistWarm: t.procedure
    .input(Schema.toStandardSchemaV1(AssistV1ProcessRequestBodySchema))
    .output(Schema.toStandardSchemaV1(AssistV1ProcessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorDocumentationGet: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorDocumentationRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorDocumentationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesCreate: t.procedure
    .input(Schema.toStandardSchemaV1(SourceCreateSchema))
    .output(Schema.toStandardSchemaV1(SourceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(SourceUpdateSchema))
    .output(Schema.toStandardSchemaV1(SourceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesPartialUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(PartialSourceUpdateSchema))
    .output(Schema.toStandardSchemaV1(SourceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesUpgradeVersion: t.procedure
    .input(Schema.toStandardSchemaV1(SourceIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesList: t.procedure
    .input(Schema.toStandardSchemaV1(ActorListCursorPaginatedRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SourceReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesListPaginated: t.procedure
    .input(Schema.toStandardSchemaV1(ListResourcesForWorkspacesRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SourceReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesGet: t.procedure
    .input(Schema.toStandardSchemaV1(SourceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SourceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesGetWithMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(SourceIdWithSecretCoordinatesRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SourceReadWithMetadataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesMostRecentSourceActorCatalog: t.procedure
    .input(Schema.toStandardSchemaV1(SourceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ActorCatalogWithUpdatedAtSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SourceSearchSchema))
    .output(Schema.toStandardSchemaV1(SourceReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesDelete: t.procedure
    .input(Schema.toStandardSchemaV1(SourceIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspacesWorkspaceIdSkillsDocs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          id: Schema.String,
          section: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SkillDocsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsDestinationIdExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destinationId: Schema.String.check(Schema.isUUID()),
          entity: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          action: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Read-only destination action, such as sql_select.' }),
          params: Schema.optionalKey(DestinationExecuteParamsSchema),
          select_fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Dot-path field allowlist. Takes precedence over exclude_fields.',
            }),
          ),
          exclude_fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Dot-path fields to omit when select_fields is not provided.',
            }),
          ),
          skip_truncation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Disable truncation of long text fields in query results.' }),
          intent: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 512, {
                  expected: 'a string of at most 512 characters',
                }),
              ),
            ).annotate({
              description: 'Caller-provided purpose recorded with execution auditing.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationExecuteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesSourceIdExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceId: Schema.String.check(Schema.isUUID()),
          entity: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          action: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'Direct read action, such as get, list or api_search, when supported by the connector.',
          }),
          params: Schema.optionalKey(SourceExecuteParamsSchema),
          select_fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Dot-path field allowlist. Takes precedence over exclude_fields.',
            }),
          ),
          exclude_fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Dot-path fields to omit when select_fields is not provided.',
            }),
          ),
          skip_truncation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Disable truncation of long text fields in list and api_search responses.',
          }),
          intent: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 512, {
                  expected: 'a string of at most 512 characters',
                }),
              ),
            ).annotate({
              description: 'Caller-provided purpose recorded with execution auditing.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceExecuteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesCheckConnection: t.procedure
    .input(Schema.toStandardSchemaV1(SourceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CheckConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesCheckConnectionForUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(SourceUpdateSchema))
    .output(Schema.toStandardSchemaV1(CheckConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesDiscoverSchema: t.procedure
    .input(Schema.toStandardSchemaV1(SourceDiscoverSchemaRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SourceDiscoverSchemaReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesApplySchemaChanges: t.procedure
    .input(Schema.toStandardSchemaV1(SourceAutoPropagateChangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesWriteDiscoverCatalogResult: t.procedure
    .input(Schema.toStandardSchemaV1(SourceDiscoverSchemaWriteRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DiscoverCatalogResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsWriteDiscoverCatalogResult: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationDiscoverSchemaWriteRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DiscoverCatalogResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationDefinitionUpdateSchema))
    .output(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsList: t.procedure
    .output(Schema.toStandardSchemaV1(DestinationDefinitionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsListLatest: t.procedure
    .output(Schema.toStandardSchemaV1(DestinationDefinitionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationDefinitionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationDefinitionIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsListPrivate: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(PrivateDestinationDefinitionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsListForWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdActorDefinitionRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DestinationDefinitionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsListEnterpriseStubsForWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(EnterpriseConnectorStubsReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsCreateCustom: t.procedure
    .input(Schema.toStandardSchemaV1(CustomDestinationDefinitionCreateSchema))
    .output(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsGetForWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema))
    .output(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsGetForScope: t.procedure
    .input(Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema))
    .output(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsGrantDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema))
    .output(Schema.toStandardSchemaV1(PrivateDestinationDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsRevokeDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(ActorDefinitionIdWithScopeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActorDefinitionVersionsGetForDestination: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ActorDefinitionVersionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionSpecificationsGet: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema))
    .output(Schema.toStandardSchemaV1(DestinationDefinitionSpecificationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionSpecificationsGetForDestination: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DestinationDefinitionSpecificationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationCreateSchema))
    .output(Schema.toStandardSchemaV1(DestinationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationUpdateSchema))
    .output(Schema.toStandardSchemaV1(DestinationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsPartialUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(PartialDestinationUpdateSchema))
    .output(Schema.toStandardSchemaV1(DestinationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsUpgradeVersion: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsList: t.procedure
    .input(Schema.toStandardSchemaV1(ActorListCursorPaginatedRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DestinationReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsListPaginated: t.procedure
    .input(Schema.toStandardSchemaV1(ListResourcesForWorkspacesRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DestinationReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsGet: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DestinationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsDiscoverSchema: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationDiscoverSchemaRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DestinationDiscoverReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsGetCatalogForConnection: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DestinationDiscoverReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationSearchSchema))
    .output(Schema.toStandardSchemaV1(DestinationReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsCheckConnection: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CheckConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsCheckConnectionForUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationUpdateSchema))
    .output(Schema.toStandardSchemaV1(CheckConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionCreateSchema))
    .output(Schema.toStandardSchemaV1(ConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionUpdateSchema))
    .output(Schema.toStandardSchemaV1(ConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsUpdateWithReason: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionUpdateWithReasonSchema))
    .output(Schema.toStandardSchemaV1(ConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsList: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsListPaginated: t.procedure
    .input(Schema.toStandardSchemaV1(ListConnectionsForWorkspacesRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsListAll: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsStatus: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionStatusesRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionStatusesReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsSyncProgress: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionSyncProgressReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsHistoryUptime: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionUptimeHistoryRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionUptimeHistoryReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsHistoryData: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionDataHistoryRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionUptimeHistoryReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsStreamHistory: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionStreamHistoryRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionStreamHistoryReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsEventsGet: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionEventIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionEventWithDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsEventsList: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionEventsRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionEventListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsEventsListMinimal: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionEventsListMinimalRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionEventListMinimalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsEventsBackfill: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionEventsBackfillRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsEventsListForJob: t.procedure
    .input(Schema.toStandardSchemaV1(JobIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionEventListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsLastJobPerStream: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionLastJobPerStreamRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionLastJobPerStreamReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsGetForJob: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionAndJobIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsListByActorDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(ActorDefinitionRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsApplySchemaChanges: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionAutoPropagateSchemaChangeSchema))
    .output(Schema.toStandardSchemaV1(ConnectionAutoPropagateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsPostprocessDiscoveredCatalog: t.procedure
    .input(Schema.toStandardSchemaV1(PostprocessDiscoveredCatalogRequestBodySchema))
    .output(Schema.toStandardSchemaV1(PostprocessDiscoveredCatalogResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsGetContext: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionContextReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StateGet: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionStateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StateCreateOrUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionStateCreateOrUpdateSchema))
    .output(Schema.toStandardSchemaV1(ConnectionStateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StateCreateOrUpdateSafe: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionStateCreateOrUpdateSchema))
    .output(Schema.toStandardSchemaV1(ConnectionStateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionSearchSchema))
    .output(Schema.toStandardSchemaV1(ConnectionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsSync: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsReset: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsClear: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsAutoDisable: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(InternalOperationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsClearStream: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionStreamRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsResetStream: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionStreamRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionStreamRefreshRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobReadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsCheck: t.procedure
    .input(Schema.toStandardSchemaV1(OperatorConfigurationSchema))
    .output(Schema.toStandardSchemaV1(CheckOperationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(OperationCreateSchema))
    .output(Schema.toStandardSchemaV1(OperationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(OperationUpdateSchema))
    .output(Schema.toStandardSchemaV1(OperationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsList: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OperationReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsGet: t.procedure
    .input(Schema.toStandardSchemaV1(OperationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OperationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(OperationIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SchedulerSourcesCheckConnection: t.procedure
    .input(Schema.toStandardSchemaV1(SourceCoreConfigSchema))
    .output(Schema.toStandardSchemaV1(CheckConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SchedulerSourcesDiscoverSchema: t.procedure
    .input(Schema.toStandardSchemaV1(SourceCoreConfigSchema))
    .output(Schema.toStandardSchemaV1(SourceDiscoverSchemaReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SchedulerDestinationsCheckConnection: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationCoreConfigSchema))
    .output(Schema.toStandardSchemaV1(CheckConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsOauthParamsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(SetInstancewideSourceOauthParamsRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsGetConsentUrl: t.procedure
    .input(Schema.toStandardSchemaV1(SourceOauthConsentRequestSchema))
    .output(Schema.toStandardSchemaV1(OAuthConsentReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsGetEmbeddedConsentUrl: t.procedure
    .input(Schema.toStandardSchemaV1(EmbeddedSourceOauthConsentRequestSchema))
    .output(Schema.toStandardSchemaV1(OAuthConsentReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsGetOauthConsentUrl: t.procedure
    .input(Schema.toStandardSchemaV1(BuilderProjectOauthConsentRequestSchema))
    .output(Schema.toStandardSchemaV1(OAuthConsentReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsCompleteOauth: t.procedure
    .input(Schema.toStandardSchemaV1(CompleteSourceOauthRequestSchema))
    .output(Schema.toStandardSchemaV1(CompleteOAuthResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsCompleteOauth: t.procedure
    .input(Schema.toStandardSchemaV1(CompleteConnectorBuilderProjectOauthRequestSchema))
    .output(Schema.toStandardSchemaV1(CompleteOAuthResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsRevoke: t.procedure
    .input(Schema.toStandardSchemaV1(RevokeSourceOauthTokensRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsGetScopes: t.procedure
    .input(Schema.toStandardSchemaV1(SourceOAuthScopesRequestSchema))
    .output(Schema.toStandardSchemaV1(SourceOAuthScopesReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationOauthsGetConsentUrl: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationOauthConsentRequestSchema))
    .output(Schema.toStandardSchemaV1(OAuthConsentReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationOauthsCompleteOauth: t.procedure
    .input(Schema.toStandardSchemaV1(CompleteDestinationOAuthRequestSchema))
    .output(Schema.toStandardSchemaV1(CompleteOAuthResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationOauthsOauthParamsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(SetInstancewideDestinationOauthParamsRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendCheckUpdates: t.procedure
    .output(Schema.toStandardSchemaV1(WebBackendCheckUpdatesReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendMappersValidate: t.procedure
    .input(Schema.toStandardSchemaV1(WebBackendValidateMappersRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WebBackendValidateMappersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsList: t.procedure
    .input(Schema.toStandardSchemaV1(WebBackendConnectionListRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WebBackendConnectionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsStatusCounts: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WebBackendConnectionStatusCountsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(WebBackendConnectionRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WebBackendConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(WebBackendConnectionCreateSchema))
    .output(Schema.toStandardSchemaV1(WebBackendConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(WebBackendConnectionUpdateSchema))
    .output(Schema.toStandardSchemaV1(WebBackendConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendDescribeCronExpression: t.procedure
    .input(Schema.toStandardSchemaV1(WebBackendDescribeCronExpressionRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WebBackendCronExpressionDescriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendStateGetType: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionStateTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendWorkspaceState: t.procedure
    .input(Schema.toStandardSchemaV1(WebBackendWorkspaceStateSchema))
    .output(Schema.toStandardSchemaV1(WebBackendWorkspaceStateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WebBackendConfig: t.procedure
    .output(Schema.toStandardSchemaV1(WebappConfigResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(JobCreateSchema))
    .output(Schema.toStandardSchemaV1(JobInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsJobSuccessWithAttemptNumber: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(InternalOperationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsList: t.procedure
    .input(Schema.toStandardSchemaV1(JobListRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsListForWorkspaces: t.procedure
    .input(Schema.toStandardSchemaV1(JobListForWorkspacesRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGet: t.procedure
    .input(Schema.toStandardSchemaV1(JobIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetLastReplicationJob: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobOptionalReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetLastReplicationJobWithCancel: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobOptionalReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetWithoutLogs: t.procedure
    .input(Schema.toStandardSchemaV1(JobIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetLight: t.procedure
    .input(Schema.toStandardSchemaV1(JobIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobInfoLightReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsCancel: t.procedure
    .input(Schema.toStandardSchemaV1(JobIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetDebugInfo: t.procedure
    .input(Schema.toStandardSchemaV1(JobIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobDebugInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetInput: t.procedure
    .input(Schema.toStandardSchemaV1(SyncInputSchema))
    .output(Schema.toStandardSchemaV1(SyncJobInputReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsFailNonTerminal: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsReportJobStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: JobIdSchema, connectionId: ConnectionIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InternalOperationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsSetJobQueued: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: JobIdSchema })))
    .output(Schema.toStandardSchemaV1(InternalOperationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsCancelQueuedJob: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: JobIdSchema })))
    .output(Schema.toStandardSchemaV1(InternalOperationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsCheckDataWorkerCapacity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: JobIdSchema,
          connectionId: ConnectionIdSchema,
          organizationId: OrganizationIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckDataWorkerCapacityReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetWebhookConfig: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsJobFailure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: JobIdSchema,
          attemptNumber: AttemptNumberSchema,
          connectionId: ConnectionIdSchema,
          reason: Schema.String.annotate({ description: 'Reason of the failure' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InternalOperationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsDeleteStreamResetRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: ConnectionIdSchema, jobId: JobIdSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsExplain: t.procedure
    .input(Schema.toStandardSchemaV1(JobIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobExplainReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsEvaluateOutlier: t.procedure
    .input(Schema.toStandardSchemaV1(JobIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(InternalOperationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsFinalize: t.procedure
    .input(Schema.toStandardSchemaV1(JobIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(InternalOperationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersGet: t.procedure
    .input(Schema.toStandardSchemaV1(UserIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UserReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersGetByAuthId: t.procedure
    .input(Schema.toStandardSchemaV1(UserAuthIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UserReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersGetByEmail: t.procedure
    .input(Schema.toStandardSchemaV1(UserEmailRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UserReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersGetOrCreateByAuthId: t.procedure
    .input(Schema.toStandardSchemaV1(UserAuthIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UserGetOrCreateByAuthIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(UserUpdateSchema))
    .output(Schema.toStandardSchemaV1(UserReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersDelete: t.procedure
    .input(Schema.toStandardSchemaV1(UserIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersListAccessInfoByWorkspaceId: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WorkspaceUserAccessInfoReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersListByOrganizationId: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationUserReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersListInstanceAdmin: t.procedure
    .output(Schema.toStandardSchemaV1(UserWithPermissionInfoReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PermissionsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(PermissionCreateSchema))
    .output(Schema.toStandardSchemaV1(PermissionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PermissionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(PermissionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(PermissionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PermissionsCheck: t.procedure
    .input(Schema.toStandardSchemaV1(PermissionCheckRequestSchema))
    .output(Schema.toStandardSchemaV1(PermissionCheckReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PermissionsCheckMultipleWorkspaces: t.procedure
    .input(Schema.toStandardSchemaV1(PermissionsCheckMultipleWorkspacesRequestSchema))
    .output(Schema.toStandardSchemaV1(PermissionCheckReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PermissionsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(PermissionUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SecretsPersistenceConfigGet: t.procedure
    .input(Schema.toStandardSchemaV1(SecretPersistenceConfigGetRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SecretPersistenceConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SecretsPersistenceConfigCreateOrUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOrUpdateSecretsPersistenceConfigRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SecretStorageCreate: t.procedure
    .input(Schema.toStandardSchemaV1(SecretStorageCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SecretStorageReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SecretStorageList: t.procedure
    .input(Schema.toStandardSchemaV1(SecretStorageListRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SecretStorageReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SecretStorageDelete: t.procedure
    .input(Schema.toStandardSchemaV1(SecretStorageIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SecretStorageGet: t.procedure
    .input(Schema.toStandardSchemaV1(SecretStorageIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SecretStorageReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SecretStorageMigrate: t.procedure
    .input(Schema.toStandardSchemaV1(MigrateSecretStorageRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PermissionsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(PermissionIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PermissionsDeleteUserFromWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(PermissionDeleteUserFromWorkspaceRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PermissionsListByUser: t.procedure
    .input(Schema.toStandardSchemaV1(UserIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(PermissionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Health: t.procedure.output(Schema.toStandardSchemaV1(HealthCheckReadSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Openapi: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AttemptCreateNewAttemptNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: JobIdSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ attemptNumber: AttemptNumberSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AttemptSaveStreamMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(SaveStreamAttemptMetadataRequestBodySchema))
    .output(Schema.toStandardSchemaV1(InternalOperationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AttemptSaveStats: t.procedure
    .input(Schema.toStandardSchemaV1(SaveStatsRequestBodySchema))
    .output(Schema.toStandardSchemaV1(InternalOperationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AttemptSaveSyncConfig: t.procedure
    .input(Schema.toStandardSchemaV1(SaveAttemptSyncConfigRequestBodySchema))
    .output(Schema.toStandardSchemaV1(InternalOperationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AttemptFail: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AttemptGetCombinedStats: t.procedure
    .input(Schema.toStandardSchemaV1(GetAttemptStatsRequestBodySchema))
    .output(Schema.toStandardSchemaV1(AttemptStatsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AttemptGetForJob: t.procedure
    .input(Schema.toStandardSchemaV1(GetAttemptStatsRequestBodySchema))
    .output(Schema.toStandardSchemaV1(AttemptInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StreamStatusesList: t.procedure
    .input(Schema.toStandardSchemaV1(StreamStatusListRequestBodySchema))
    .output(Schema.toStandardSchemaV1(StreamStatusReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StreamStatusesLatestPerRunState: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(StreamStatusReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StreamStatusesCreate: t.procedure
    .input(Schema.toStandardSchemaV1(StreamStatusCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(StreamStatusReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StreamStatusesUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(StreamStatusUpdateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(StreamStatusReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstanceConfiguration: t.procedure
    .output(Schema.toStandardSchemaV1(InstanceConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InstanceConfigurationSetup: t.procedure
    .input(Schema.toStandardSchemaV1(InstanceConfigurationSetupRequestBodySchema))
    .output(Schema.toStandardSchemaV1(InstanceConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsRetryStatesCreateOrUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(JobRetryStateRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsRetryStatesGet: t.procedure
    .input(Schema.toStandardSchemaV1(JobIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(RetryStateReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsDidPreviousJobSucceed: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionJobRequestBodySchema))
    .output(Schema.toStandardSchemaV1(BooleanReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsPersistCancellation: t.procedure
    .input(Schema.toStandardSchemaV1(PersistCancelJobRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingCustomerPortal: t.procedure
    .input(Schema.toStandardSchemaV1(CustomerPortalRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CustomerPortalReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingBackfillUsage: t.procedure
    .input(Schema.toStandardSchemaV1(BillingBackfillUsageRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingHandleWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(BillingEventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingListInvoices: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ListInvoicesReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPaymentInformation: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(PaymentInformationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionInfo: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationSubscriptionInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingTrialStatus: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationTrialStatusReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingCancelSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CancelSubscriptionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingUnscheduleCancelSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingUnschedulePlanChange: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingDisableDelinquentWorkspaces: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1BillingNotificationSettingsGet: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(BillingNotificationSettingsReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingNotificationSettingsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(BillingNotificationSettingsUpdateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(BillingNotificationSettingsReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationPaymentConfigOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationPaymentConfigReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationPaymentConfig: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationPaymentConfigUpdateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationPaymentConfigReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationPaymentConfigOrganizationIdEndGracePeriod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsGet: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsGetSemanticSearchEnablement: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationSemanticSearchEnablementReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsUpdateSemanticSearchEnablement: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationSemanticSearchEnablementUpdateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationSemanticSearchEnablementReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOnboardingUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationOnboardingStatusUpdateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationOnboardingStatusReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOnboardingSendMobileHandoffEmail: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationOnboardingMobileHandoffEmailRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationUpdateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsAgenticStatus: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationAgenticStatusUpdateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsListByUserId: t.procedure
    .input(Schema.toStandardSchemaV1(ListOrganizationsByUserRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsGetUsage: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationUsageRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationUsageReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsGetDataWorkerUsage: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationDataWorkerUsageRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationDataWorkerUsageReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsListSummaries: t.procedure
    .input(Schema.toStandardSchemaV1(ListOrganizationSummariesRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ListOrganizationSummariesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsGetOrganizationInfo: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupsList: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(GroupReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupsGet: t.procedure
    .input(Schema.toStandardSchemaV1(GroupIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(GroupReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(GroupCreateSchema))
    .output(Schema.toStandardSchemaV1(GroupReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(GroupUpdateSchema))
    .output(Schema.toStandardSchemaV1(GroupReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(GroupIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupsListMembers: t.procedure
    .input(Schema.toStandardSchemaV1(GroupIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(GroupMemberReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupsAddMember: t.procedure
    .input(Schema.toStandardSchemaV1(GroupMemberRequestBodySchema))
    .output(Schema.toStandardSchemaV1(GroupMemberReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupsRemoveMember: t.procedure
    .input(Schema.toStandardSchemaV1(GroupMemberRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupPermissionsList: t.procedure
    .input(Schema.toStandardSchemaV1(GroupIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(GroupPermissionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupPermissionsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(GroupPermissionCreateSchema))
    .output(Schema.toStandardSchemaV1(GroupPermissionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupPermissionsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(GroupPermissionIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainVerificationsListPending: t.procedure
    .output(Schema.toStandardSchemaV1(DomainVerificationListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainVerificationsCheck: t.procedure
    .input(Schema.toStandardSchemaV1(DomainVerificationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DomainVerificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeploymentMetadata: t.procedure
    .output(Schema.toStandardSchemaV1(DeploymentMetadataReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApplicationsList: t.procedure
    .output(Schema.toStandardSchemaV1(ApplicationReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApplicationsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(ApplicationIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApplicationsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ApplicationCreateSchema))
    .output(Schema.toStandardSchemaV1(ApplicationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApplicationsToken: t.procedure
    .input(Schema.toStandardSchemaV1(ApplicationTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScopedConfigurationList: t.procedure
    .input(Schema.toStandardSchemaV1(ScopedConfigurationListRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ScopedConfigurationListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScopedConfigurationGetContext: t.procedure
    .input(Schema.toStandardSchemaV1(ScopedConfigurationContextRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ScopedConfigurationContextResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScopedConfigurationCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ScopedConfigurationCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ScopedConfigurationCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScopedConfigurationGet: t.procedure
    .input(Schema.toStandardSchemaV1(ScopedConfigurationReadRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ScopedConfigurationReadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScopedConfigurationUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(ScopedConfigurationUpdateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ScopedConfigurationUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScopedConfigurationDelete: t.procedure
    .input(Schema.toStandardSchemaV1(ScopedConfigurationDeleteRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ScopedConfigurationDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutList: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorRolloutListRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorRolloutListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutListByActorDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorRolloutListByActorDefinitionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorRolloutListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutListAll: t.procedure
    .output(Schema.toStandardSchemaV1(ConnectorRolloutListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutGet: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorRolloutReadRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorRolloutReadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutGetActorSyncInfo: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorRolloutGetActorSyncInfoRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorRolloutActorSyncInfoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutStart: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorRolloutStartRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorRolloutStartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutRollout: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorRolloutRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorRolloutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutUpdateState: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorRolloutUpdateStateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorRolloutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutFinalize: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorRolloutFinalizeRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorRolloutFinalizeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutManualStart: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorRolloutManualStartRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorRolloutStartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutManualRollout: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorRolloutManualRolloutRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorRolloutManualRolloutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutManualFinalize: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorRolloutManualFinalizeRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorRolloutManualFinalizeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutManualPause: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorRolloutUpdateStateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectorRolloutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EntitlementsIsEntitled: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIsEntitledRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OrganizationIsEntitledResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EntitlementsGetEntitlements: t.procedure
    .input(Schema.toStandardSchemaV1(GetEntitlementsByOrganizationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(GetEntitlementsByOrganizationIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EntitlementsListPlans: t.procedure
    .output(Schema.toStandardSchemaV1(ListAllEntitlementPlansResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EntitlementsUpdatePlan: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateOrganizationEntitlementPlanRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UpdateOrganizationEntitlementPlanResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserInvitationsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(UserInvitationCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UserInvitationCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserInvitationsByCodeInviteCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inviteCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserInvitationReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserInvitationsListPending: t.procedure
    .input(Schema.toStandardSchemaV1(UserInvitationListRequestBodySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(UserInvitationAdminReadSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserInvitationsAccept: t.procedure
    .input(Schema.toStandardSchemaV1(InviteCodeRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UserInvitationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserInvitationsDecline: t.procedure
    .input(Schema.toStandardSchemaV1(InviteCodeRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UserInvitationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserInvitationsCancel: t.procedure
    .input(Schema.toStandardSchemaV1(UserInvitationCancelRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UserInvitationAdminReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagsList: t.procedure
    .input(Schema.toStandardSchemaV1(TagListRequestBodySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(TagSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(TagUpdateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(TagDeleteRequestBodySchema))
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(TagCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DiagnosticToolGenerateReport: t.procedure
    .input(Schema.toStandardSchemaV1(DiagnosticReportRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Signal: t.procedure.input(Schema.toStandardSchemaV1(SignalInputSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CatalogsDiff: t.procedure
    .input(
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsRunCheck: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsRunDiscover: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsRunConnect: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsRunReplicate: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsRunSpec: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsOutputCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          with_logs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsOutputConnect: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsOutputDiscover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          with_logs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsOutputReplicate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          attempt_summary: Schema.optionalKey(Schema.Struct({})),
          failures: Schema.optionalKey(Schema.Array(FailureReasonSchema)),
          catalog: Schema.optionalKey(AirbyteCatalogSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsOutputSpec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          with_logs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          status: Schema.optionalKey(Schema.Literals(['succeeded', 'failed'])),
          spec: Schema.optionalKey(Schema.Struct({})),
          failureReason: Schema.optionalKey(FailureReasonSchema),
          logs: Schema.optionalKey(JobLogsSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'running', 'completed', 'cancelled']),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsGet: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkloadOutputWrite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workloadId: Schema.String, output: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplaneGroupCreate: t.procedure
    .input(Schema.toStandardSchemaV1(DataplaneGroupCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataplaneGroupReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplaneGroupUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(DataplaneGroupUpdateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataplaneGroupReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplaneGroupDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DataplaneGroupDeleteRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataplaneGroupReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplaneGroupList: t.procedure
    .input(Schema.toStandardSchemaV1(DataplaneGroupListRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataplaneGroupListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataWorkerAllocationList: t.procedure
    .input(Schema.toStandardSchemaV1(DataWorkerAllocationListRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataWorkerAllocationListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataWorkerAllocationGet: t.procedure
    .input(Schema.toStandardSchemaV1(DataWorkerAllocationGetRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataWorkerAllocationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataWorkerAllocationReallocate: t.procedure
    .input(Schema.toStandardSchemaV1(DataWorkerReallocateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataWorkerAllocationListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataWorkerAllocationAddCapacity: t.procedure
    .input(Schema.toStandardSchemaV1(DataWorkerAddCapacityRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataWorkerAllocationListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataWorkerAllocationRemoveCapacity: t.procedure
    .input(Schema.toStandardSchemaV1(DataWorkerRemoveCapacityRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataWorkerAllocationListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesCreate: t.procedure
    .input(Schema.toStandardSchemaV1(DataplaneCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataplaneCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(DataplaneUpdateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataplaneReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DataplaneDeleteRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataplaneReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesList: t.procedure
    .input(Schema.toStandardSchemaV1(DataplaneListRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataplaneListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesToken: t.procedure
    .input(Schema.toStandardSchemaV1(DataplaneTokenRequestBodySchema))
    .output(Schema.toStandardSchemaV1(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesHeartbeat: t.procedure
    .input(Schema.toStandardSchemaV1(DataplaneHeartbeatRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataplaneHeartbeatResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesSecretStoragesList: t.procedure
    .input(Schema.toStandardSchemaV1(DataplaneSecretStoragesRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataplaneSecretStoragesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesHealth: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataplaneHealthListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesInitialize: t.procedure
    .input(Schema.toStandardSchemaV1(DataplaneInitRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DataplaneInitResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SsoConfigGet: t.procedure
    .input(Schema.toStandardSchemaV1(GetSSOConfigRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SSOConfigReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SsoConfigCreate: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSSOConfigRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SsoConfigDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSSOConfigRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SsoConfigUpdateCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSSOCredentialsRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SsoConfigActivate: t.procedure
    .input(Schema.toStandardSchemaV1(ActivateSSOConfigRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SsoConfigValidateToken: t.procedure
    .input(Schema.toStandardSchemaV1(ValidateSSOTokenRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScimConfigGet: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ScimConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScimConfigEnable: t.procedure
    .input(Schema.toStandardSchemaV1(EnableScimRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ScimConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScimConfigRotateToken: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ScimConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScimConfigDisable: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuditLogsList: t.procedure
    .input(Schema.toStandardSchemaV1(AuditLogListRequestBodySchema))
    .output(Schema.toStandardSchemaV1(AuditLogReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServiceAccountsToken: t.procedure
    .input(Schema.toStandardSchemaV1(ServiceAccountTokenRequestBodySchema))
    .output(Schema.toStandardSchemaV1(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainVerificationsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(DomainVerificationCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DomainVerificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainVerificationsList: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DomainVerificationListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainVerificationsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DomainVerificationIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainVerificationsReset: t.procedure
    .input(Schema.toStandardSchemaV1(DomainVerificationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DomainVerificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AirbyteReleasesCreate: t.procedure
    .input(Schema.toStandardSchemaV1(AirbyteReleaseCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(AirbyteReleaseReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLinkCreate: t.procedure
    .input(Schema.toStandardSchemaV1(PrivateLinkCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(PrivateLinkReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLinkList: t.procedure
    .input(Schema.toStandardSchemaV1(PrivateLinkListRequestBodySchema))
    .output(Schema.toStandardSchemaV1(PrivateLinkReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLinkDelete: t.procedure
    .input(Schema.toStandardSchemaV1(PrivateLinkIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLinkGet: t.procedure
    .input(Schema.toStandardSchemaV1(PrivateLinkInternalIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(PrivateLinkReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLinkUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(PrivateLinkUpdateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(PrivateLinkReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLinkListByStatus: t.procedure
    .input(Schema.toStandardSchemaV1(PrivateLinkListByStatusRequestBodySchema))
    .output(Schema.toStandardSchemaV1(PrivateLinkReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdToolCallsUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FusionUsageReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
