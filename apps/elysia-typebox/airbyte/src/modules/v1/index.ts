import { Elysia, t } from 'elysia'
import {
  AccessTokenSchema,
  ActivateSSOConfigRequestBodySchema,
  ActorCatalogWithUpdatedAtSchema,
  ActorDefinitionBreakingChangeSchema,
  ActorDefinitionFinishRequestSchema,
  ActorDefinitionIdSchema,
  ActorDefinitionIdWithScopeSchema,
  ActorDefinitionMetadataSchema,
  ActorDefinitionRequestBodySchema,
  ActorDefinitionSpecSchema,
  ActorDefinitionVersionBreakingChangesSchema,
  ActorDefinitionVersionIdSchema,
  ActorDefinitionVersionReadSchema,
  ActorIdSchema,
  ActorListCursorPaginatedRequestBodySchema,
  ActorListFiltersSchema,
  ActorListSortKeySchema,
  ActorStatusSchema,
  ActorTypeSchema,
  ActorUpdateRequestSchema,
  AddressReadSchema,
  AdvancedAuthSchema,
  AirbyteCatalogSchema,
  AirbyteReleaseCreateRequestBodySchema,
  AirbyteReleaseReadSchema,
  AirbyteStreamSchema,
  AirbyteStreamAndConfigurationSchema,
  AirbyteStreamConfigurationSchema,
  ApplicationCreateSchema,
  ApplicationIdSchema,
  ApplicationIdRequestBodySchema,
  ApplicationReadSchema,
  ApplicationReadListSchema,
  ApplicationTokenRequestSchema,
  AssistV1ProcessSchema,
  AssistV1ProcessRequestBodySchema,
  AttemptFailureSummarySchema,
  AttemptInfoReadSchema,
  AttemptNumberSchema,
  AttemptReadSchema,
  AttemptStatsSchema,
  AttemptStatusSchema,
  AttemptStreamStatsSchema,
  AttemptSyncConfigSchema,
  AuditLogActorSchema,
  AuditLogDetailsSchema,
  AuditLogListRequestBodySchema,
  AuditLogReadSchema,
  AuditLogReadListSchema,
  AuthConfigurationSchema,
  AuthProviderSchema,
  BaseActorDefinitionVersionInfoSchema,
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
  ConfiguredStreamMapperSchema,
  ConnectionAndJobIdRequestBodySchema,
  ConnectionAutoPropagateResultSchema,
  ConnectionAutoPropagateSchemaChangeSchema,
  ConnectionContextReadSchema,
  ConnectionCreateSchema,
  ConnectionDataHistoryRequestBodySchema,
  ConnectionEventSchema,
  ConnectionEventIdSchema,
  ConnectionEventIdRequestBodySchema,
  ConnectionEventListSchema,
  ConnectionEventListMinimalSchema,
  ConnectionEventMinimalSchema,
  ConnectionEventTypeSchema,
  ConnectionEventWithDetailsSchema,
  ConnectionEventsBackfillRequestBodySchema,
  ConnectionEventsListMinimalRequestBodySchema,
  ConnectionEventsRequestBodySchema,
  ConnectionIdSchema,
  ConnectionIdRequestBodySchema,
  ConnectionJobRequestBodySchema,
  ConnectionLastJobPerStreamReadSchema,
  ConnectionLastJobPerStreamReadItemSchema,
  ConnectionLastJobPerStreamRequestBodySchema,
  ConnectionReadSchema,
  ConnectionReadListSchema,
  ConnectionScheduleSchema,
  ConnectionScheduleDataSchema,
  ConnectionScheduleTypeSchema,
  ConnectionSearchSchema,
  ConnectionStateSchema,
  ConnectionStateCreateOrUpdateSchema,
  ConnectionStateTypeSchema,
  ConnectionStatusSchema,
  ConnectionStatusReadSchema,
  ConnectionStatusesReadSchema,
  ConnectionStatusesRequestBodySchema,
  ConnectionStreamSchema,
  ConnectionStreamHistoryReadSchema,
  ConnectionStreamHistoryReadItemSchema,
  ConnectionStreamHistoryRequestBodySchema,
  ConnectionStreamRefreshRequestBodySchema,
  ConnectionStreamRequestBodySchema,
  ConnectionSyncProgressReadSchema,
  ConnectionSyncResultReadSchema,
  ConnectionSyncStatusSchema,
  ConnectionUpdateSchema,
  ConnectionUpdateWithReasonSchema,
  ConnectionUptimeHistoryReadSchema,
  ConnectionUptimeHistoryRequestBodySchema,
  ConnectionUsageReadSchema,
  ConnectorBuilderAuxiliaryRequestSchema,
  ConnectorBuilderCapabilitiesSchema,
  ConnectorBuilderHttpRequestSchema,
  ConnectorBuilderHttpResponseSchema,
  ConnectorBuilderProjectDetailsSchema,
  ConnectorBuilderProjectDetailsReadSchema,
  ConnectorBuilderProjectForkRequestBodySchema,
  ConnectorBuilderProjectFullResolveRequestBodySchema,
  ConnectorBuilderProjectIdSchema,
  ConnectorBuilderProjectIdWithWorkspaceIdSchema,
  ConnectorBuilderProjectReadSchema,
  ConnectorBuilderProjectReadListSchema,
  ConnectorBuilderProjectResolveRequestBodySchema,
  ConnectorBuilderProjectStreamReadSchema,
  ConnectorBuilderProjectStreamReadRequestBodySchema,
  ConnectorBuilderProjectTestingValuesSchema,
  ConnectorBuilderProjectTestingValuesUpdateSchema,
  ConnectorBuilderProjectWithWorkspaceIdSchema,
  ConnectorBuilderPublishRequestBodySchema,
  ConnectorBuilderResolvedManifestSchema,
  ConnectorDocumentationReadSchema,
  ConnectorDocumentationRequestBodySchema,
  ConnectorIPCOptionsSchema,
  ConnectorRolloutActorSelectionInfoSchema,
  ConnectorRolloutActorSyncInfoSchema,
  ConnectorRolloutActorSyncInfoResponseSchema,
  ConnectorRolloutFiltersSchema,
  ConnectorRolloutFinalizeRequestBodySchema,
  ConnectorRolloutFinalizeResponseSchema,
  ConnectorRolloutGetActorSyncInfoRequestBodySchema,
  ConnectorRolloutJobBypassFilterSchema,
  ConnectorRolloutListByActorDefinitionIdRequestBodySchema,
  ConnectorRolloutListRequestBodySchema,
  ConnectorRolloutListResponseSchema,
  ConnectorRolloutManualFinalizeRequestBodySchema,
  ConnectorRolloutManualFinalizeResponseSchema,
  ConnectorRolloutManualRolloutRequestBodySchema,
  ConnectorRolloutManualRolloutResponseSchema,
  ConnectorRolloutManualStartRequestBodySchema,
  ConnectorRolloutReadSchema,
  ConnectorRolloutReadRequestBodySchema,
  ConnectorRolloutReadResponseSchema,
  ConnectorRolloutRequestBodySchema,
  ConnectorRolloutResponseSchema,
  ConnectorRolloutStartRequestBodySchema,
  ConnectorRolloutStartResponseSchema,
  ConnectorRolloutStateSchema,
  ConnectorRolloutStateTerminalSchema,
  ConnectorRolloutStrategySchema,
  ConnectorRolloutTierFilterSchema,
  ConnectorRolloutUpdateStateRequestBodySchema,
  ConsumptionTimeWindowSchema,
  ContributionInfoSchema,
  CreateOrUpdateSecretsPersistenceConfigRequestBodySchema,
  CreateSSOConfigRequestBodySchema,
  CreditBlockReadSchema,
  CustomDestinationDefinitionCreateSchema,
  CustomSourceDefinitionCreateSchema,
  CustomerIdSchema,
  CustomerPortalReadSchema,
  CustomerPortalRequestBodySchema,
  CustomerTierSchema,
  CustomerioNotificationConfigurationSchema,
  DataWorkerAddCapacityRequestBodySchema,
  DataWorkerAllocationGetRequestBodySchema,
  DataWorkerAllocationListRequestBodySchema,
  DataWorkerAllocationListResponseSchema,
  DataWorkerAllocationReadSchema,
  DataWorkerReallocateRequestBodySchema,
  DataWorkerRemoveCapacityRequestBodySchema,
  DataWorkerUsageSchema,
  DataplaneCreateRequestBodySchema,
  DataplaneCreateResponseSchema,
  DataplaneDeleteRequestBodySchema,
  DataplaneDiagnosticKindSchema,
  DataplaneDiagnosticReadSchema,
  DataplaneDiagnosticResultSchema,
  DataplaneDiagnosticStatusSchema,
  DataplaneGroupCreateRequestBodySchema,
  DataplaneGroupDeleteRequestBodySchema,
  DataplaneGroupListRequestBodySchema,
  DataplaneGroupListResponseSchema,
  DataplaneGroupReadSchema,
  DataplaneGroupUpdateRequestBodySchema,
  DataplaneHealthHistoryBucketSchema,
  DataplaneHealthListResponseSchema,
  DataplaneHealthReadSchema,
  DataplaneHeartbeatRequestBodySchema,
  DataplaneHeartbeatResponseSchema,
  DataplaneInitRequestBodySchema,
  DataplaneInitResponseSchema,
  DataplaneListRequestBodySchema,
  DataplaneListResponseSchema,
  DataplaneReadSchema,
  DataplaneSecretStorageSchema,
  DataplaneSecretStoragesRequestBodySchema,
  DataplaneSecretStoragesResponseSchema,
  DataplaneTokenRequestBodySchema,
  DataplaneUpdateRequestBodySchema,
  DataplaneVersionSupportSchema,
  DbtCloudJobInfoSchema,
  DeadlineActionSchema,
  DeclarativeManifestSchema,
  DeclarativeManifestBaseImageReadSchema,
  DeclarativeManifestReadSchema,
  DeclarativeManifestRequestBodySchema,
  DeclarativeManifestVersionReadSchema,
  DeclarativeManifestsReadListSchema,
  DeclarativeSourceDefinitionCreateManifestRequestBodySchema,
  DeclarativeSourceManifestSchema,
  DeleteSSOConfigRequestBodySchema,
  DeploymentMetadataReadSchema,
  DestinationCatalogSchema,
  DestinationConfigurationSchema,
  DestinationCoreConfigSchema,
  DestinationCreateSchema,
  DestinationDefinitionCreateSchema,
  DestinationDefinitionIdSchema,
  DestinationDefinitionIdRequestBodySchema,
  DestinationDefinitionIdWithWorkspaceIdSchema,
  DestinationDefinitionReadSchema,
  DestinationDefinitionReadListSchema,
  DestinationDefinitionSpecificationSchema,
  DestinationDefinitionSpecificationReadSchema,
  DestinationDefinitionUpdateSchema,
  DestinationDiscoverReadSchema,
  DestinationDiscoverSchemaRequestBodySchema,
  DestinationDiscoverSchemaWriteRequestBodySchema,
  DestinationExecuteDataSchema,
  DestinationExecuteMetaSchema,
  DestinationExecuteParamsSchema,
  DestinationExecuteRequestSchema,
  DestinationExecuteResponseSchema,
  DestinationIdSchema,
  DestinationIdRequestBodySchema,
  DestinationOauthConsentRequestSchema,
  DestinationOperationSchema,
  DestinationReadSchema,
  DestinationReadListSchema,
  DestinationSearchSchema,
  DestinationSnippetReadSchema,
  DestinationSyncModeSchema,
  DestinationUpdateSchema,
  DiagnosticReportRequestBodySchema,
  DiscoverCatalogResultSchema,
  DomainVerificationCreateRequestBodySchema,
  DomainVerificationIdRequestBodySchema,
  DomainVerificationListResponseSchema,
  DomainVerificationResponseSchema,
  EmailNotificationConfigSchema,
  EmbeddedSourceOauthConsentRequestSchema,
  EnableScimRequestBodySchema,
  EncryptionMapperAESConfigurationSchema,
  EncryptionMapperAlgorithmSchema,
  EncryptionMapperConfigurationSchema,
  EncryptionMapperRSAConfigurationSchema,
  EndpointPrivateLinkServiceConfigSchema,
  EnterpriseConnectorStubSchema,
  EnterpriseConnectorStubsReadListSchema,
  EntitlementPlanInfoSchema,
  EntitlementPlanResponseSchema,
  ExistingConnectorBuilderProjectWithWorkspaceIdSchema,
  FailureOriginSchema,
  FailureReasonSchema,
  FailureTypeSchema,
  FieldAddSchema,
  FieldFilteringMapperConfigurationSchema,
  FieldNameSchema,
  FieldRemoveSchema,
  FieldRenamingMapperConfigurationSchema,
  FieldSchemaSchema,
  FieldSchemaUpdateSchema,
  FieldSpecSchema,
  FieldTransformSchema,
  FusionConnectionBackfillRequestSchema,
  FusionConnectionBackfillResponseSchema,
  FusionConnectionBackfillRunSchema,
  FusionConnectionBackfillStreamOutcomeSchema,
  FusionConnectionEnablementCreateSchema,
  FusionConnectionEnablementReadSchema,
  FusionConnectionEnablementStateSchema,
  FusionConnectionEnablementUpdateSchema,
  FusionDestinationEnablementCreateSchema,
  FusionDestinationEnablementReadSchema,
  FusionDestinationEnablementStateSchema,
  FusionDestinationEnablementUpdateSchema,
  FusionEnablementResolveRequestSchema,
  FusionEnablementResolveResponseSchema,
  FusionSearchHitSchema,
  FusionSearchIndexMetadataSchema,
  FusionSearchRequestSchema,
  FusionSearchResponseSchema,
  FusionSearchSegmentVersionSchema,
  FusionSearchStatusBackfillSchema,
  FusionSearchStatusDestinationSchema,
  FusionSearchStatusGapsSchema,
  FusionSearchStatusIndexSchema,
  FusionSearchStatusPublicationHoldSchema,
  FusionSearchStatusResponseSchema,
  FusionSearchStatusSourceSchema,
  FusionSearchStatusStreamSchema,
  FusionSearchStreamSelectorSchema,
  FusionSourceEnablementCreateSchema,
  FusionSourceEnablementReadSchema,
  FusionSourceEnablementStateSchema,
  FusionSourceEnablementUpdateSchema,
  FusionUsageReadSchema,
  FusionUsageWindowSchema,
  GenerateContributionRequestBodySchema,
  GenerateContributionResponseSchema,
  GetActorDefinitionVersionDefaultRequestBodySchema,
  GetAttemptStatsRequestBodySchema,
  GetEntitlementsByOrganizationIdRequestBodySchema,
  GetEntitlementsByOrganizationIdResponseSchema,
  GetSSOConfigRequestBodySchema,
  GlobalStateSchema,
  GroupCreateSchema,
  GroupIdRequestBodySchema,
  GroupMemberReadSchema,
  GroupMemberReadListSchema,
  GroupMemberRequestBodySchema,
  GroupPermissionCreateSchema,
  GroupPermissionIdRequestBodySchema,
  GroupPermissionReadSchema,
  GroupPermissionReadListSchema,
  GroupReadSchema,
  GroupReadListSchema,
  GroupUpdateSchema,
  HashingMapperConfigurationSchema,
  HealthCheckReadSchema,
  HeartbeatRecordSchema,
  ISO8601DateTimeSchema,
  IndividualWorkspaceUsageReadSchema,
  InstanceConfigurationResponseSchema,
  InstanceConfigurationSetupRequestBodySchema,
  InternalOperationResultSchema,
  InvalidInputExceptionInfoSchema,
  InvalidInputPropertySchema,
  InviteCodeRequestBodySchema,
  InvoiceReadSchema,
  JobAggregatedStatsSchema,
  JobConfigTypeSchema,
  JobCreateSchema,
  JobCreatedAtSchema,
  JobDebugInfoReadSchema,
  JobDebugReadSchema,
  JobExplainReadSchema,
  JobIdSchema,
  JobIdRequestBodySchema,
  JobInfoLightReadSchema,
  JobInfoReadSchema,
  JobListForWorkspacesRequestBodySchema,
  JobListRequestBodySchema,
  JobLogsSchema,
  JobOptionalReadSchema,
  JobReadSchema,
  JobReadListSchema,
  JobReadResponseSchema,
  JobRefreshConfigSchema,
  JobRetryStateRequestBodySchema,
  JobStatusSchema,
  JobSyncResultReadSchema,
  JobTypeSchema,
  JobTypeResourceLimitSchema,
  JobWithAttemptsReadSchema,
  KnownExceptionInfoSchema,
  LimitSchema,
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
  LocalDateSchema,
  LogCallerSchema,
  LogEventSchema,
  LogEventsSchema,
  LogFormatTypeSchema,
  LogLevelSchema,
  LogReadSchema,
  LogSourceSchema,
  ManifestVersionSchema,
  MapperConfigurationSchema,
  MapperValidationErrorSchema,
  MapperValidationErrorTypeSchema,
  MapperValidationResultSchema,
  MigrateSecretStorageRequestBodySchema,
  NamespaceDefinitionTypeSchema,
  NonBreakingChangesPreferenceSchema,
  NotFoundKnownExceptionInfoSchema,
  NotificationSchema,
  NotificationConfigSchema,
  NotificationItemSchema,
  NotificationReadSchema,
  NotificationSettingsSchema,
  NotificationTriggerSchema,
  NotificationTypeSchema,
  NotificationWebhookConfigValidationRequestBodySchema,
  NotificationsConfigSchema,
  NullableActorDefinitionVersionIdSchema,
  OAuthConfigSpecificationSchema,
  OAuthConfigurationSchema,
  OAuthConsentReadSchema,
  OAuthInputConfigurationSchema,
  OAuthScopeItemSchema,
  OperationCreateSchema,
  OperationIdSchema,
  OperationIdRequestBodySchema,
  OperationReadSchema,
  OperationReadListSchema,
  OperationUpdateSchema,
  OperatorConfigurationSchema,
  OperatorTypeSchema,
  OperatorWebhookSchema,
  OrganizationAgenticStatusUpdateRequestBodySchema,
  OrganizationCreateRequestBodySchema,
  OrganizationDataWorkerUsageReadSchema,
  OrganizationDataWorkerUsageRequestBodySchema,
  OrganizationIdSchema,
  OrganizationIdRequestBodySchema,
  OrganizationInfoReadSchema,
  OrganizationIsEntitledRequestBodySchema,
  OrganizationIsEntitledResponseSchema,
  OrganizationLimitsSchema,
  OrganizationOnboardingMobileHandoffEmailRequestBodySchema,
  OrganizationOnboardingStatusSchema,
  OrganizationOnboardingStatusReadSchema,
  OrganizationOnboardingStatusUpdateRequestBodySchema,
  OrganizationPaymentConfigReadSchema,
  OrganizationPaymentConfigUpdateRequestBodySchema,
  OrganizationReadSchema,
  OrganizationReadListSchema,
  OrganizationSemanticSearchEnablementReadSchema,
  OrganizationSemanticSearchEnablementUpdateRequestBodySchema,
  OrganizationSubscriptionInfoReadSchema,
  OrganizationSummarySchema,
  OrganizationTrialStatusReadSchema,
  OrganizationUpdateRequestBodySchema,
  OrganizationUsageReadSchema,
  OrganizationUsageRequestBodySchema,
  OrganizationUserReadSchema,
  OrganizationUserReadListSchema,
  PaginationSchema,
  PartialDestinationUpdateSchema,
  PartialSourceUpdateSchema,
  PaymentInformationReadSchema,
  PaymentMethodReadSchema,
  PermissionCheckReadSchema,
  PermissionCheckRequestSchema,
  PermissionCreateSchema,
  PermissionDeleteUserFromWorkspaceRequestBodySchema,
  PermissionIdRequestBodySchema,
  PermissionReadSchema,
  PermissionReadListSchema,
  PermissionTypeSchema,
  PermissionUpdateSchema,
  PermissionsCheckMultipleWorkspacesRequestSchema,
  PersistCancelJobRequestBodySchema,
  PostprocessDiscoveredCatalogRequestBodySchema,
  PostprocessDiscoveredCatalogResultSchema,
  PrivateDestinationDefinitionReadSchema,
  PrivateDestinationDefinitionReadListSchema,
  PrivateLinkCreateRequestBodySchema,
  PrivateLinkIdRequestBodySchema,
  PrivateLinkInternalIdRequestBodySchema,
  PrivateLinkListByStatusRequestBodySchema,
  PrivateLinkListRequestBodySchema,
  PrivateLinkReadSchema,
  PrivateLinkReadListSchema,
  PrivateLinkServiceConfigSchema,
  PrivateLinkStatusSchema,
  PrivateLinkUpdateRequestBodySchema,
  PrivateSourceDefinitionReadSchema,
  PrivateSourceDefinitionReadListSchema,
  PublicPermissionTypeSchema,
  RefreshModeSchema,
  RegionDataWorkerUsageSchema,
  ReleaseStageSchema,
  ResetConfigSchema,
  ResolveActorDefinitionVersionRequestBodySchema,
  ResolveActorDefinitionVersionResponseSchema,
  ResourceRequirementsSchema,
  RetryStateReadSchema,
  RevokeSourceOauthTokensRequestSchema,
  RowFilteringMapperConfigurationSchema,
  RowFilteringOperationSchema,
  RowFilteringOperationEqualSchema,
  RowFilteringOperationNotSchema,
  RowFilteringOperationTypeSchema,
  SSOConfigDefaultRoleSchema,
  SSOConfigReadSchema,
  SSOConfigStatusSchema,
  SaveAttemptSyncConfigRequestBodySchema,
  SaveStatsRequestBodySchema,
  SaveStreamAttemptMetadataRequestBodySchema,
  SchemaChangeSchema,
  SchemaChangeBackfillPreferenceSchema,
  ScimConfigResponseSchema,
  ScimConfigStatusSchema,
  ScimIdpProviderSchema,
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
  ScopedConfigurationReadSchema,
  ScopedConfigurationReadRequestBodySchema,
  ScopedConfigurationReadResponseSchema,
  ScopedConfigurationUpdateRequestBodySchema,
  ScopedConfigurationUpdateResponseSchema,
  ScopedResourceRequirementsSchema,
  SecretPersistenceConfigSchema,
  SecretPersistenceConfigGetRequestBodySchema,
  SecretPersistenceConfigurationJsonSchema,
  SecretPersistenceTypeSchema,
  SecretStorageCreateRequestBodySchema,
  SecretStorageIdSchema,
  SecretStorageIdRequestBodySchema,
  SecretStorageListRequestBodySchema,
  SecretStorageReadSchema,
  SecretStorageReadListSchema,
  SecretStorageTypeSchema,
  SelectedFieldInfoSchema,
  SelectedFieldsSchema,
  ServiceAccountTokenRequestBodySchema,
  SetInstancewideDestinationOauthParamsRequestBodySchema,
  SetInstancewideSourceOauthParamsRequestBodySchema,
  SignalInputSchema,
  SkillDocsResponseSchema,
  SlackNotificationConfigurationSchema,
  SlugRequestBodySchema,
  SourceAutoPropagateChangeSchema,
  SourceConfigurationSchema,
  SourceCoreConfigSchema,
  SourceCreateSchema,
  SourceDefinitionCreateSchema,
  SourceDefinitionIdSchema,
  SourceDefinitionIdBodySchema,
  SourceDefinitionIdRequestBodySchema,
  SourceDefinitionIdWithWorkspaceIdSchema,
  SourceDefinitionReadSchema,
  SourceDefinitionReadListSchema,
  SourceDefinitionSpecificationSchema,
  SourceDefinitionSpecificationReadSchema,
  SourceDefinitionUpdateSchema,
  SourceDiscoverSchemaReadSchema,
  SourceDiscoverSchemaRequestBodySchema,
  SourceDiscoverSchemaWriteRequestBodySchema,
  SourceExecuteDataSchema,
  SourceExecuteMetaSchema,
  SourceExecuteParamsSchema,
  SourceExecuteProblemSchema,
  SourceExecuteRequestSchema,
  SourceExecuteResponseSchema,
  SourceIdSchema,
  SourceIdRequestBodySchema,
  SourceIdWithSecretCoordinatesRequestBodySchema,
  SourceMetadataSchema,
  SourceOAuthScopesReadSchema,
  SourceOAuthScopesRequestSchema,
  SourceOauthConsentRequestSchema,
  SourceReadSchema,
  SourceReadListSchema,
  SourceReadWithMetadataSchema,
  SourceSearchSchema,
  SourceSnippetReadSchema,
  SourceUpdateSchema,
  StateBlobSchema,
  StoragePrivateLinkServiceConfigSchema,
  StreamAggregatedStatsSchema,
  StreamAttemptMetadataSchema,
  StreamAttributePrimaryKeyUpdateSchema,
  StreamAttributeTransformSchema,
  StreamDescriptorSchema,
  StreamJsonSchemaSchema,
  StreamMapperTypeSchema,
  StreamStateSchema,
  StreamStatsSchema,
  StreamStatusCreateRequestBodySchema,
  StreamStatusIdSchema,
  StreamStatusIncompleteRunCauseSchema,
  StreamStatusJobTypeSchema,
  StreamStatusListRequestBodySchema,
  StreamStatusRateLimitedMetadataSchema,
  StreamStatusReadSchema,
  StreamStatusReadListSchema,
  StreamStatusRunStateSchema,
  StreamStatusUpdateRequestBodySchema,
  StreamSyncProgressReadItemSchema,
  StreamTransformSchema,
  SupportLevelSchema,
  SupportStateSchema,
  SyncInputSchema,
  SyncJobInputReadSchema,
  SyncModeSchema,
  SynchronousJobReadSchema,
  TagSchema,
  TagCreateRequestBodySchema,
  TagDeleteRequestBodySchema,
  TagIdSchema,
  TagListRequestBodySchema,
  TagUpdateRequestBodySchema,
  TimeframeUsageSchema,
  UpdateActiveManifestRequestBodySchema,
  UpdateOrganizationEntitlementPlanRequestBodySchema,
  UpdateOrganizationEntitlementPlanResponseSchema,
  UpdateSSOCredentialsRequestBodySchema,
  UsageBucketSchema,
  UserAuthIdRequestBodySchema,
  UserEmailRequestBodySchema,
  UserGetOrCreateByAuthIdResponseSchema,
  UserIdSchema,
  UserIdRequestBodySchema,
  UserInvitationAdminReadSchema,
  UserInvitationCancelRequestBodySchema,
  UserInvitationCreateRequestBodySchema,
  UserInvitationCreateResponseSchema,
  UserInvitationListRequestBodySchema,
  UserInvitationReadSchema,
  UserInvitationStatusSchema,
  UserReadSchema,
  UserReadInConnectionEventSchema,
  UserStatusSchema,
  UserUpdateSchema,
  UserWithPermissionInfoReadSchema,
  UserWithPermissionInfoReadListSchema,
  ValidateSSOTokenRequestBodySchema,
  WebBackendCheckUpdatesReadSchema,
  WebBackendConnectionCreateSchema,
  WebBackendConnectionListFiltersSchema,
  WebBackendConnectionListItemSchema,
  WebBackendConnectionListRequestBodySchema,
  WebBackendConnectionListSortKeySchema,
  WebBackendConnectionReadSchema,
  WebBackendConnectionReadListSchema,
  WebBackendConnectionRequestBodySchema,
  WebBackendConnectionStatusCountsSchema,
  WebBackendConnectionUpdateSchema,
  WebBackendCronExpressionDescriptionSchema,
  WebBackendDescribeCronExpressionRequestBodySchema,
  WebBackendOperationCreateOrUpdateSchema,
  WebBackendValidateMappersRequestBodySchema,
  WebBackendValidateMappersResponseSchema,
  WebBackendWorkspaceStateSchema,
  WebBackendWorkspaceStateResultSchema,
  WebappConfigResponseSchema,
  WebhookConfigReadSchema,
  WebhookConfigWriteSchema,
  WebhookNotificationConfigSchema,
  WorkflowStateReadSchema,
  WorkloadPrioritySchema,
  WorkspaceCreateSchema,
  WorkspaceCreateWithIdSchema,
  WorkspaceDataWorkerAvailabilityReadSchema,
  WorkspaceDataWorkerAvailabilityRequestBodySchema,
  WorkspaceDataWorkerUsageSchema,
  WorkspaceGetDbtJobsRequestSchema,
  WorkspaceGetDbtJobsResponseSchema,
  WorkspaceGiveFeedbackSchema,
  WorkspaceIdSchema,
  WorkspaceIdActorDefinitionRequestBodySchema,
  WorkspaceIdRequestBodySchema,
  WorkspaceLimitsSchema,
  WorkspaceReadSchema,
  WorkspaceReadListSchema,
  WorkspaceUpdateSchema,
  WorkspaceUpdateNameSchema,
  WorkspaceUpdateOrganizationSchema,
  WorkspaceUsageReadSchema,
  WorkspaceUsageRequestBodySchema,
  WorkspaceUserAccessInfoReadSchema,
  WorkspaceUserAccessInfoReadListSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AccessToken: AccessTokenSchema,
    ActivateSSOConfigRequestBody: ActivateSSOConfigRequestBodySchema,
    ActorCatalogWithUpdatedAt: ActorCatalogWithUpdatedAtSchema,
    ActorDefinitionBreakingChange: ActorDefinitionBreakingChangeSchema,
    ActorDefinitionFinishRequest: ActorDefinitionFinishRequestSchema,
    ActorDefinitionId: ActorDefinitionIdSchema,
    ActorDefinitionIdWithScope: ActorDefinitionIdWithScopeSchema,
    ActorDefinitionMetadata: ActorDefinitionMetadataSchema,
    ActorDefinitionRequestBody: ActorDefinitionRequestBodySchema,
    ActorDefinitionSpec: ActorDefinitionSpecSchema,
    ActorDefinitionVersionBreakingChanges: ActorDefinitionVersionBreakingChangesSchema,
    ActorDefinitionVersionId: ActorDefinitionVersionIdSchema,
    ActorDefinitionVersionRead: ActorDefinitionVersionReadSchema,
    ActorId: ActorIdSchema,
    ActorListCursorPaginatedRequestBody: ActorListCursorPaginatedRequestBodySchema,
    ActorListFilters: ActorListFiltersSchema,
    ActorListSortKey: ActorListSortKeySchema,
    ActorStatus: ActorStatusSchema,
    ActorType: ActorTypeSchema,
    ActorUpdateRequest: ActorUpdateRequestSchema,
    AddressRead: AddressReadSchema,
    AdvancedAuth: AdvancedAuthSchema,
    AirbyteCatalog: AirbyteCatalogSchema,
    AirbyteReleaseCreateRequestBody: AirbyteReleaseCreateRequestBodySchema,
    AirbyteReleaseRead: AirbyteReleaseReadSchema,
    AirbyteStream: AirbyteStreamSchema,
    AirbyteStreamAndConfiguration: AirbyteStreamAndConfigurationSchema,
    AirbyteStreamConfiguration: AirbyteStreamConfigurationSchema,
    ApplicationCreate: ApplicationCreateSchema,
    ApplicationId: ApplicationIdSchema,
    ApplicationIdRequestBody: ApplicationIdRequestBodySchema,
    ApplicationRead: ApplicationReadSchema,
    ApplicationReadList: ApplicationReadListSchema,
    ApplicationTokenRequest: ApplicationTokenRequestSchema,
    AssistV1Process: AssistV1ProcessSchema,
    AssistV1ProcessRequestBody: AssistV1ProcessRequestBodySchema,
    AttemptFailureSummary: AttemptFailureSummarySchema,
    AttemptInfoRead: AttemptInfoReadSchema,
    AttemptNumber: AttemptNumberSchema,
    AttemptRead: AttemptReadSchema,
    AttemptStats: AttemptStatsSchema,
    AttemptStatus: AttemptStatusSchema,
    AttemptStreamStats: AttemptStreamStatsSchema,
    AttemptSyncConfig: AttemptSyncConfigSchema,
    AuditLogActor: AuditLogActorSchema,
    AuditLogDetails: AuditLogDetailsSchema,
    AuditLogListRequestBody: AuditLogListRequestBodySchema,
    AuditLogRead: AuditLogReadSchema,
    AuditLogReadList: AuditLogReadListSchema,
    AuthConfiguration: AuthConfigurationSchema,
    AuthProvider: AuthProviderSchema,
    BaseActorDefinitionVersionInfo: BaseActorDefinitionVersionInfoSchema,
    BillingBackfillUsageRequest: BillingBackfillUsageRequestSchema,
    BillingEvent: BillingEventSchema,
    BillingNotificationSettingsRead: BillingNotificationSettingsReadSchema,
    BillingNotificationSettingsUpdateRequestBody:
      BillingNotificationSettingsUpdateRequestBodySchema,
    BooleanRead: BooleanReadSchema,
    BuilderProjectForDefinitionRequestBody: BuilderProjectForDefinitionRequestBodySchema,
    BuilderProjectForDefinitionResponse: BuilderProjectForDefinitionResponseSchema,
    BuilderProjectOauthConsentRequest: BuilderProjectOauthConsentRequestSchema,
    CancelSubscriptionRead: CancelSubscriptionReadSchema,
    CatalogDiff: CatalogDiffSchema,
    CheckConnectionRead: CheckConnectionReadSchema,
    CheckContributionRead: CheckContributionReadSchema,
    CheckContributionRequestBody: CheckContributionRequestBodySchema,
    CheckDataWorkerCapacityRead: CheckDataWorkerCapacityReadSchema,
    CheckOperationRead: CheckOperationReadSchema,
    CompleteConnectorBuilderProjectOauthRequest: CompleteConnectorBuilderProjectOauthRequestSchema,
    CompleteDestinationOAuthRequest: CompleteDestinationOAuthRequestSchema,
    CompleteOAuthResponse: CompleteOAuthResponseSchema,
    CompleteSourceOauthRequest: CompleteSourceOauthRequestSchema,
    ConfiguredStreamMapper: ConfiguredStreamMapperSchema,
    ConnectionAndJobIdRequestBody: ConnectionAndJobIdRequestBodySchema,
    ConnectionAutoPropagateResult: ConnectionAutoPropagateResultSchema,
    ConnectionAutoPropagateSchemaChange: ConnectionAutoPropagateSchemaChangeSchema,
    ConnectionContextRead: ConnectionContextReadSchema,
    ConnectionCreate: ConnectionCreateSchema,
    ConnectionDataHistoryRequestBody: ConnectionDataHistoryRequestBodySchema,
    ConnectionEvent: ConnectionEventSchema,
    ConnectionEventId: ConnectionEventIdSchema,
    ConnectionEventIdRequestBody: ConnectionEventIdRequestBodySchema,
    ConnectionEventList: ConnectionEventListSchema,
    ConnectionEventListMinimal: ConnectionEventListMinimalSchema,
    ConnectionEventMinimal: ConnectionEventMinimalSchema,
    ConnectionEventType: ConnectionEventTypeSchema,
    ConnectionEventWithDetails: ConnectionEventWithDetailsSchema,
    ConnectionEventsBackfillRequestBody: ConnectionEventsBackfillRequestBodySchema,
    ConnectionEventsListMinimalRequestBody: ConnectionEventsListMinimalRequestBodySchema,
    ConnectionEventsRequestBody: ConnectionEventsRequestBodySchema,
    ConnectionId: ConnectionIdSchema,
    ConnectionIdRequestBody: ConnectionIdRequestBodySchema,
    ConnectionJobRequestBody: ConnectionJobRequestBodySchema,
    ConnectionLastJobPerStreamRead: ConnectionLastJobPerStreamReadSchema,
    ConnectionLastJobPerStreamReadItem: ConnectionLastJobPerStreamReadItemSchema,
    ConnectionLastJobPerStreamRequestBody: ConnectionLastJobPerStreamRequestBodySchema,
    ConnectionRead: ConnectionReadSchema,
    ConnectionReadList: ConnectionReadListSchema,
    ConnectionSchedule: ConnectionScheduleSchema,
    ConnectionScheduleData: ConnectionScheduleDataSchema,
    ConnectionScheduleType: ConnectionScheduleTypeSchema,
    ConnectionSearch: ConnectionSearchSchema,
    ConnectionState: ConnectionStateSchema,
    ConnectionStateCreateOrUpdate: ConnectionStateCreateOrUpdateSchema,
    ConnectionStateType: ConnectionStateTypeSchema,
    ConnectionStatus: ConnectionStatusSchema,
    ConnectionStatusRead: ConnectionStatusReadSchema,
    ConnectionStatusesRead: ConnectionStatusesReadSchema,
    ConnectionStatusesRequestBody: ConnectionStatusesRequestBodySchema,
    ConnectionStream: ConnectionStreamSchema,
    ConnectionStreamHistoryRead: ConnectionStreamHistoryReadSchema,
    ConnectionStreamHistoryReadItem: ConnectionStreamHistoryReadItemSchema,
    ConnectionStreamHistoryRequestBody: ConnectionStreamHistoryRequestBodySchema,
    ConnectionStreamRefreshRequestBody: ConnectionStreamRefreshRequestBodySchema,
    ConnectionStreamRequestBody: ConnectionStreamRequestBodySchema,
    ConnectionSyncProgressRead: ConnectionSyncProgressReadSchema,
    ConnectionSyncResultRead: ConnectionSyncResultReadSchema,
    ConnectionSyncStatus: ConnectionSyncStatusSchema,
    ConnectionUpdate: ConnectionUpdateSchema,
    ConnectionUpdateWithReason: ConnectionUpdateWithReasonSchema,
    ConnectionUptimeHistoryRead: ConnectionUptimeHistoryReadSchema,
    ConnectionUptimeHistoryRequestBody: ConnectionUptimeHistoryRequestBodySchema,
    ConnectionUsageRead: ConnectionUsageReadSchema,
    ConnectorBuilderAuxiliaryRequest: ConnectorBuilderAuxiliaryRequestSchema,
    ConnectorBuilderCapabilities: ConnectorBuilderCapabilitiesSchema,
    ConnectorBuilderHttpRequest: ConnectorBuilderHttpRequestSchema,
    ConnectorBuilderHttpResponse: ConnectorBuilderHttpResponseSchema,
    ConnectorBuilderProjectDetails: ConnectorBuilderProjectDetailsSchema,
    ConnectorBuilderProjectDetailsRead: ConnectorBuilderProjectDetailsReadSchema,
    ConnectorBuilderProjectForkRequestBody: ConnectorBuilderProjectForkRequestBodySchema,
    ConnectorBuilderProjectFullResolveRequestBody:
      ConnectorBuilderProjectFullResolveRequestBodySchema,
    ConnectorBuilderProjectId: ConnectorBuilderProjectIdSchema,
    ConnectorBuilderProjectIdWithWorkspaceId: ConnectorBuilderProjectIdWithWorkspaceIdSchema,
    ConnectorBuilderProjectRead: ConnectorBuilderProjectReadSchema,
    ConnectorBuilderProjectReadList: ConnectorBuilderProjectReadListSchema,
    ConnectorBuilderProjectResolveRequestBody: ConnectorBuilderProjectResolveRequestBodySchema,
    ConnectorBuilderProjectStreamRead: ConnectorBuilderProjectStreamReadSchema,
    ConnectorBuilderProjectStreamReadRequestBody:
      ConnectorBuilderProjectStreamReadRequestBodySchema,
    ConnectorBuilderProjectTestingValues: ConnectorBuilderProjectTestingValuesSchema,
    ConnectorBuilderProjectTestingValuesUpdate: ConnectorBuilderProjectTestingValuesUpdateSchema,
    ConnectorBuilderProjectWithWorkspaceId: ConnectorBuilderProjectWithWorkspaceIdSchema,
    ConnectorBuilderPublishRequestBody: ConnectorBuilderPublishRequestBodySchema,
    ConnectorBuilderResolvedManifest: ConnectorBuilderResolvedManifestSchema,
    ConnectorDocumentationRead: ConnectorDocumentationReadSchema,
    ConnectorDocumentationRequestBody: ConnectorDocumentationRequestBodySchema,
    ConnectorIPCOptions: ConnectorIPCOptionsSchema,
    ConnectorRolloutActorSelectionInfo: ConnectorRolloutActorSelectionInfoSchema,
    ConnectorRolloutActorSyncInfo: ConnectorRolloutActorSyncInfoSchema,
    ConnectorRolloutActorSyncInfoResponse: ConnectorRolloutActorSyncInfoResponseSchema,
    ConnectorRolloutFilters: ConnectorRolloutFiltersSchema,
    ConnectorRolloutFinalizeRequestBody: ConnectorRolloutFinalizeRequestBodySchema,
    ConnectorRolloutFinalizeResponse: ConnectorRolloutFinalizeResponseSchema,
    ConnectorRolloutGetActorSyncInfoRequestBody: ConnectorRolloutGetActorSyncInfoRequestBodySchema,
    ConnectorRolloutJobBypassFilter: ConnectorRolloutJobBypassFilterSchema,
    ConnectorRolloutListByActorDefinitionIdRequestBody:
      ConnectorRolloutListByActorDefinitionIdRequestBodySchema,
    ConnectorRolloutListRequestBody: ConnectorRolloutListRequestBodySchema,
    ConnectorRolloutListResponse: ConnectorRolloutListResponseSchema,
    ConnectorRolloutManualFinalizeRequestBody: ConnectorRolloutManualFinalizeRequestBodySchema,
    ConnectorRolloutManualFinalizeResponse: ConnectorRolloutManualFinalizeResponseSchema,
    ConnectorRolloutManualRolloutRequestBody: ConnectorRolloutManualRolloutRequestBodySchema,
    ConnectorRolloutManualRolloutResponse: ConnectorRolloutManualRolloutResponseSchema,
    ConnectorRolloutManualStartRequestBody: ConnectorRolloutManualStartRequestBodySchema,
    ConnectorRolloutRead: ConnectorRolloutReadSchema,
    ConnectorRolloutReadRequestBody: ConnectorRolloutReadRequestBodySchema,
    ConnectorRolloutReadResponse: ConnectorRolloutReadResponseSchema,
    ConnectorRolloutRequestBody: ConnectorRolloutRequestBodySchema,
    ConnectorRolloutResponse: ConnectorRolloutResponseSchema,
    ConnectorRolloutStartRequestBody: ConnectorRolloutStartRequestBodySchema,
    ConnectorRolloutStartResponse: ConnectorRolloutStartResponseSchema,
    ConnectorRolloutState: ConnectorRolloutStateSchema,
    ConnectorRolloutStateTerminal: ConnectorRolloutStateTerminalSchema,
    ConnectorRolloutStrategy: ConnectorRolloutStrategySchema,
    ConnectorRolloutTierFilter: ConnectorRolloutTierFilterSchema,
    ConnectorRolloutUpdateStateRequestBody: ConnectorRolloutUpdateStateRequestBodySchema,
    ConsumptionTimeWindow: ConsumptionTimeWindowSchema,
    ContributionInfo: ContributionInfoSchema,
    CreateOrUpdateSecretsPersistenceConfigRequestBody:
      CreateOrUpdateSecretsPersistenceConfigRequestBodySchema,
    CreateSSOConfigRequestBody: CreateSSOConfigRequestBodySchema,
    CreditBlockRead: CreditBlockReadSchema,
    CustomDestinationDefinitionCreate: CustomDestinationDefinitionCreateSchema,
    CustomSourceDefinitionCreate: CustomSourceDefinitionCreateSchema,
    CustomerId: CustomerIdSchema,
    CustomerPortalRead: CustomerPortalReadSchema,
    CustomerPortalRequestBody: CustomerPortalRequestBodySchema,
    CustomerTier: CustomerTierSchema,
    CustomerioNotificationConfiguration: CustomerioNotificationConfigurationSchema,
    DataWorkerAddCapacityRequestBody: DataWorkerAddCapacityRequestBodySchema,
    DataWorkerAllocationGetRequestBody: DataWorkerAllocationGetRequestBodySchema,
    DataWorkerAllocationListRequestBody: DataWorkerAllocationListRequestBodySchema,
    DataWorkerAllocationListResponse: DataWorkerAllocationListResponseSchema,
    DataWorkerAllocationRead: DataWorkerAllocationReadSchema,
    DataWorkerReallocateRequestBody: DataWorkerReallocateRequestBodySchema,
    DataWorkerRemoveCapacityRequestBody: DataWorkerRemoveCapacityRequestBodySchema,
    DataWorkerUsage: DataWorkerUsageSchema,
    DataplaneCreateRequestBody: DataplaneCreateRequestBodySchema,
    DataplaneCreateResponse: DataplaneCreateResponseSchema,
    DataplaneDeleteRequestBody: DataplaneDeleteRequestBodySchema,
    DataplaneDiagnosticKind: DataplaneDiagnosticKindSchema,
    DataplaneDiagnosticRead: DataplaneDiagnosticReadSchema,
    DataplaneDiagnosticResult: DataplaneDiagnosticResultSchema,
    DataplaneDiagnosticStatus: DataplaneDiagnosticStatusSchema,
    DataplaneGroupCreateRequestBody: DataplaneGroupCreateRequestBodySchema,
    DataplaneGroupDeleteRequestBody: DataplaneGroupDeleteRequestBodySchema,
    DataplaneGroupListRequestBody: DataplaneGroupListRequestBodySchema,
    DataplaneGroupListResponse: DataplaneGroupListResponseSchema,
    DataplaneGroupRead: DataplaneGroupReadSchema,
    DataplaneGroupUpdateRequestBody: DataplaneGroupUpdateRequestBodySchema,
    DataplaneHealthHistoryBucket: DataplaneHealthHistoryBucketSchema,
    DataplaneHealthListResponse: DataplaneHealthListResponseSchema,
    DataplaneHealthRead: DataplaneHealthReadSchema,
    DataplaneHeartbeatRequestBody: DataplaneHeartbeatRequestBodySchema,
    DataplaneHeartbeatResponse: DataplaneHeartbeatResponseSchema,
    DataplaneInitRequestBody: DataplaneInitRequestBodySchema,
    DataplaneInitResponse: DataplaneInitResponseSchema,
    DataplaneListRequestBody: DataplaneListRequestBodySchema,
    DataplaneListResponse: DataplaneListResponseSchema,
    DataplaneRead: DataplaneReadSchema,
    DataplaneSecretStorage: DataplaneSecretStorageSchema,
    DataplaneSecretStoragesRequestBody: DataplaneSecretStoragesRequestBodySchema,
    DataplaneSecretStoragesResponse: DataplaneSecretStoragesResponseSchema,
    DataplaneTokenRequestBody: DataplaneTokenRequestBodySchema,
    DataplaneUpdateRequestBody: DataplaneUpdateRequestBodySchema,
    DataplaneVersionSupport: DataplaneVersionSupportSchema,
    DbtCloudJobInfo: DbtCloudJobInfoSchema,
    DeadlineAction: DeadlineActionSchema,
    DeclarativeManifest: DeclarativeManifestSchema,
    DeclarativeManifestBaseImageRead: DeclarativeManifestBaseImageReadSchema,
    DeclarativeManifestRead: DeclarativeManifestReadSchema,
    DeclarativeManifestRequestBody: DeclarativeManifestRequestBodySchema,
    DeclarativeManifestVersionRead: DeclarativeManifestVersionReadSchema,
    DeclarativeManifestsReadList: DeclarativeManifestsReadListSchema,
    DeclarativeSourceDefinitionCreateManifestRequestBody:
      DeclarativeSourceDefinitionCreateManifestRequestBodySchema,
    DeclarativeSourceManifest: DeclarativeSourceManifestSchema,
    DeleteSSOConfigRequestBody: DeleteSSOConfigRequestBodySchema,
    DeploymentMetadataRead: DeploymentMetadataReadSchema,
    DestinationCatalog: DestinationCatalogSchema,
    DestinationConfiguration: DestinationConfigurationSchema,
    DestinationCoreConfig: DestinationCoreConfigSchema,
    DestinationCreate: DestinationCreateSchema,
    DestinationDefinitionCreate: DestinationDefinitionCreateSchema,
    DestinationDefinitionId: DestinationDefinitionIdSchema,
    DestinationDefinitionIdRequestBody: DestinationDefinitionIdRequestBodySchema,
    DestinationDefinitionIdWithWorkspaceId: DestinationDefinitionIdWithWorkspaceIdSchema,
    DestinationDefinitionRead: DestinationDefinitionReadSchema,
    DestinationDefinitionReadList: DestinationDefinitionReadListSchema,
    DestinationDefinitionSpecification: DestinationDefinitionSpecificationSchema,
    DestinationDefinitionSpecificationRead: DestinationDefinitionSpecificationReadSchema,
    DestinationDefinitionUpdate: DestinationDefinitionUpdateSchema,
    DestinationDiscoverRead: DestinationDiscoverReadSchema,
    DestinationDiscoverSchemaRequestBody: DestinationDiscoverSchemaRequestBodySchema,
    DestinationDiscoverSchemaWriteRequestBody: DestinationDiscoverSchemaWriteRequestBodySchema,
    DestinationExecuteData: DestinationExecuteDataSchema,
    DestinationExecuteMeta: DestinationExecuteMetaSchema,
    DestinationExecuteParams: DestinationExecuteParamsSchema,
    DestinationExecuteRequest: DestinationExecuteRequestSchema,
    DestinationExecuteResponse: DestinationExecuteResponseSchema,
    DestinationId: DestinationIdSchema,
    DestinationIdRequestBody: DestinationIdRequestBodySchema,
    DestinationOauthConsentRequest: DestinationOauthConsentRequestSchema,
    DestinationOperation: DestinationOperationSchema,
    DestinationRead: DestinationReadSchema,
    DestinationReadList: DestinationReadListSchema,
    DestinationSearch: DestinationSearchSchema,
    DestinationSnippetRead: DestinationSnippetReadSchema,
    DestinationSyncMode: DestinationSyncModeSchema,
    DestinationUpdate: DestinationUpdateSchema,
    DiagnosticReportRequestBody: DiagnosticReportRequestBodySchema,
    DiscoverCatalogResult: DiscoverCatalogResultSchema,
    DomainVerificationCreateRequestBody: DomainVerificationCreateRequestBodySchema,
    DomainVerificationIdRequestBody: DomainVerificationIdRequestBodySchema,
    DomainVerificationListResponse: DomainVerificationListResponseSchema,
    DomainVerificationResponse: DomainVerificationResponseSchema,
    EmailNotificationConfig: EmailNotificationConfigSchema,
    EmbeddedSourceOauthConsentRequest: EmbeddedSourceOauthConsentRequestSchema,
    EnableScimRequestBody: EnableScimRequestBodySchema,
    EncryptionMapperAESConfiguration: EncryptionMapperAESConfigurationSchema,
    EncryptionMapperAlgorithm: EncryptionMapperAlgorithmSchema,
    EncryptionMapperConfiguration: EncryptionMapperConfigurationSchema,
    EncryptionMapperRSAConfiguration: EncryptionMapperRSAConfigurationSchema,
    EndpointPrivateLinkServiceConfig: EndpointPrivateLinkServiceConfigSchema,
    EnterpriseConnectorStub: EnterpriseConnectorStubSchema,
    EnterpriseConnectorStubsReadList: EnterpriseConnectorStubsReadListSchema,
    EntitlementPlanInfo: EntitlementPlanInfoSchema,
    EntitlementPlanResponse: EntitlementPlanResponseSchema,
    ExistingConnectorBuilderProjectWithWorkspaceId:
      ExistingConnectorBuilderProjectWithWorkspaceIdSchema,
    FailureOrigin: FailureOriginSchema,
    FailureReason: FailureReasonSchema,
    FailureType: FailureTypeSchema,
    FieldAdd: FieldAddSchema,
    FieldFilteringMapperConfiguration: FieldFilteringMapperConfigurationSchema,
    FieldName: FieldNameSchema,
    FieldRemove: FieldRemoveSchema,
    FieldRenamingMapperConfiguration: FieldRenamingMapperConfigurationSchema,
    FieldSchema: FieldSchemaSchema,
    FieldSchemaUpdate: FieldSchemaUpdateSchema,
    FieldSpec: FieldSpecSchema,
    FieldTransform: FieldTransformSchema,
    FusionConnectionBackfillRequest: FusionConnectionBackfillRequestSchema,
    FusionConnectionBackfillResponse: FusionConnectionBackfillResponseSchema,
    FusionConnectionBackfillRun: FusionConnectionBackfillRunSchema,
    FusionConnectionBackfillStreamOutcome: FusionConnectionBackfillStreamOutcomeSchema,
    FusionConnectionEnablementCreate: FusionConnectionEnablementCreateSchema,
    FusionConnectionEnablementRead: FusionConnectionEnablementReadSchema,
    FusionConnectionEnablementState: FusionConnectionEnablementStateSchema,
    FusionConnectionEnablementUpdate: FusionConnectionEnablementUpdateSchema,
    FusionDestinationEnablementCreate: FusionDestinationEnablementCreateSchema,
    FusionDestinationEnablementRead: FusionDestinationEnablementReadSchema,
    FusionDestinationEnablementState: FusionDestinationEnablementStateSchema,
    FusionDestinationEnablementUpdate: FusionDestinationEnablementUpdateSchema,
    FusionEnablementResolveRequest: FusionEnablementResolveRequestSchema,
    FusionEnablementResolveResponse: FusionEnablementResolveResponseSchema,
    FusionSearchHit: FusionSearchHitSchema,
    FusionSearchIndexMetadata: FusionSearchIndexMetadataSchema,
    FusionSearchRequest: FusionSearchRequestSchema,
    FusionSearchResponse: FusionSearchResponseSchema,
    FusionSearchSegmentVersion: FusionSearchSegmentVersionSchema,
    FusionSearchStatusBackfill: FusionSearchStatusBackfillSchema,
    FusionSearchStatusDestination: FusionSearchStatusDestinationSchema,
    FusionSearchStatusGaps: FusionSearchStatusGapsSchema,
    FusionSearchStatusIndex: FusionSearchStatusIndexSchema,
    FusionSearchStatusPublicationHold: FusionSearchStatusPublicationHoldSchema,
    FusionSearchStatusResponse: FusionSearchStatusResponseSchema,
    FusionSearchStatusSource: FusionSearchStatusSourceSchema,
    FusionSearchStatusStream: FusionSearchStatusStreamSchema,
    FusionSearchStreamSelector: FusionSearchStreamSelectorSchema,
    FusionSourceEnablementCreate: FusionSourceEnablementCreateSchema,
    FusionSourceEnablementRead: FusionSourceEnablementReadSchema,
    FusionSourceEnablementState: FusionSourceEnablementStateSchema,
    FusionSourceEnablementUpdate: FusionSourceEnablementUpdateSchema,
    FusionUsageRead: FusionUsageReadSchema,
    FusionUsageWindow: FusionUsageWindowSchema,
    GenerateContributionRequestBody: GenerateContributionRequestBodySchema,
    GenerateContributionResponse: GenerateContributionResponseSchema,
    GetActorDefinitionVersionDefaultRequestBody: GetActorDefinitionVersionDefaultRequestBodySchema,
    GetAttemptStatsRequestBody: GetAttemptStatsRequestBodySchema,
    GetEntitlementsByOrganizationIdRequestBody: GetEntitlementsByOrganizationIdRequestBodySchema,
    GetEntitlementsByOrganizationIdResponse: GetEntitlementsByOrganizationIdResponseSchema,
    GetSSOConfigRequestBody: GetSSOConfigRequestBodySchema,
    GlobalState: GlobalStateSchema,
    GroupCreate: GroupCreateSchema,
    GroupIdRequestBody: GroupIdRequestBodySchema,
    GroupMemberRead: GroupMemberReadSchema,
    GroupMemberReadList: GroupMemberReadListSchema,
    GroupMemberRequestBody: GroupMemberRequestBodySchema,
    GroupPermissionCreate: GroupPermissionCreateSchema,
    GroupPermissionIdRequestBody: GroupPermissionIdRequestBodySchema,
    GroupPermissionRead: GroupPermissionReadSchema,
    GroupPermissionReadList: GroupPermissionReadListSchema,
    GroupRead: GroupReadSchema,
    GroupReadList: GroupReadListSchema,
    GroupUpdate: GroupUpdateSchema,
    HashingMapperConfiguration: HashingMapperConfigurationSchema,
    HealthCheckRead: HealthCheckReadSchema,
    HeartbeatRecord: HeartbeatRecordSchema,
    ISO8601DateTime: ISO8601DateTimeSchema,
    IndividualWorkspaceUsageRead: IndividualWorkspaceUsageReadSchema,
    InstanceConfigurationResponse: InstanceConfigurationResponseSchema,
    InstanceConfigurationSetupRequestBody: InstanceConfigurationSetupRequestBodySchema,
    InternalOperationResult: InternalOperationResultSchema,
    InvalidInputExceptionInfo: InvalidInputExceptionInfoSchema,
    InvalidInputProperty: InvalidInputPropertySchema,
    InviteCodeRequestBody: InviteCodeRequestBodySchema,
    InvoiceRead: InvoiceReadSchema,
    JobAggregatedStats: JobAggregatedStatsSchema,
    JobConfigType: JobConfigTypeSchema,
    JobCreate: JobCreateSchema,
    JobCreatedAt: JobCreatedAtSchema,
    JobDebugInfoRead: JobDebugInfoReadSchema,
    JobDebugRead: JobDebugReadSchema,
    JobExplainRead: JobExplainReadSchema,
    JobId: JobIdSchema,
    JobIdRequestBody: JobIdRequestBodySchema,
    JobInfoLightRead: JobInfoLightReadSchema,
    JobInfoRead: JobInfoReadSchema,
    JobListForWorkspacesRequestBody: JobListForWorkspacesRequestBodySchema,
    JobListRequestBody: JobListRequestBodySchema,
    JobLogs: JobLogsSchema,
    JobOptionalRead: JobOptionalReadSchema,
    JobRead: JobReadSchema,
    JobReadList: JobReadListSchema,
    JobReadResponse: JobReadResponseSchema,
    JobRefreshConfig: JobRefreshConfigSchema,
    JobRetryStateRequestBody: JobRetryStateRequestBodySchema,
    JobStatus: JobStatusSchema,
    JobSyncResultRead: JobSyncResultReadSchema,
    JobType: JobTypeSchema,
    JobTypeResourceLimit: JobTypeResourceLimitSchema,
    JobWithAttemptsRead: JobWithAttemptsReadSchema,
    KnownExceptionInfo: KnownExceptionInfoSchema,
    Limit: LimitSchema,
    ListAllEntitlementPlansResponse: ListAllEntitlementPlansResponseSchema,
    ListConnectionsForWorkspacesRequestBody: ListConnectionsForWorkspacesRequestBodySchema,
    ListDeclarativeManifestsRequestBody: ListDeclarativeManifestsRequestBodySchema,
    ListInvoicesRead: ListInvoicesReadSchema,
    ListOrganizationSummariesRequestBody: ListOrganizationSummariesRequestBodySchema,
    ListOrganizationSummariesResponse: ListOrganizationSummariesResponseSchema,
    ListOrganizationsByUserRequestBody: ListOrganizationsByUserRequestBodySchema,
    ListResourcesForWorkspacesRequestBody: ListResourcesForWorkspacesRequestBodySchema,
    ListWorkspacesByUserRequestBody: ListWorkspacesByUserRequestBodySchema,
    ListWorkspacesInOrganizationRequestBody: ListWorkspacesInOrganizationRequestBodySchema,
    LocalDate: LocalDateSchema,
    LogCaller: LogCallerSchema,
    LogEvent: LogEventSchema,
    LogEvents: LogEventsSchema,
    LogFormatType: LogFormatTypeSchema,
    LogLevel: LogLevelSchema,
    LogRead: LogReadSchema,
    LogSource: LogSourceSchema,
    ManifestVersion: ManifestVersionSchema,
    MapperConfiguration: MapperConfigurationSchema,
    MapperValidationError: MapperValidationErrorSchema,
    MapperValidationErrorType: MapperValidationErrorTypeSchema,
    MapperValidationResult: MapperValidationResultSchema,
    MigrateSecretStorageRequestBody: MigrateSecretStorageRequestBodySchema,
    NamespaceDefinitionType: NamespaceDefinitionTypeSchema,
    NonBreakingChangesPreference: NonBreakingChangesPreferenceSchema,
    NotFoundKnownExceptionInfo: NotFoundKnownExceptionInfoSchema,
    Notification: NotificationSchema,
    NotificationConfig: NotificationConfigSchema,
    NotificationItem: NotificationItemSchema,
    NotificationRead: NotificationReadSchema,
    NotificationSettings: NotificationSettingsSchema,
    NotificationTrigger: NotificationTriggerSchema,
    NotificationType: NotificationTypeSchema,
    NotificationWebhookConfigValidationRequestBody:
      NotificationWebhookConfigValidationRequestBodySchema,
    NotificationsConfig: NotificationsConfigSchema,
    NullableActorDefinitionVersionId: NullableActorDefinitionVersionIdSchema,
    OAuthConfigSpecification: OAuthConfigSpecificationSchema,
    OAuthConfiguration: OAuthConfigurationSchema,
    OAuthConsentRead: OAuthConsentReadSchema,
    OAuthInputConfiguration: OAuthInputConfigurationSchema,
    OAuthScopeItem: OAuthScopeItemSchema,
    OperationCreate: OperationCreateSchema,
    OperationId: OperationIdSchema,
    OperationIdRequestBody: OperationIdRequestBodySchema,
    OperationRead: OperationReadSchema,
    OperationReadList: OperationReadListSchema,
    OperationUpdate: OperationUpdateSchema,
    OperatorConfiguration: OperatorConfigurationSchema,
    OperatorType: OperatorTypeSchema,
    OperatorWebhook: OperatorWebhookSchema,
    OrganizationAgenticStatusUpdateRequestBody: OrganizationAgenticStatusUpdateRequestBodySchema,
    OrganizationCreateRequestBody: OrganizationCreateRequestBodySchema,
    OrganizationDataWorkerUsageRead: OrganizationDataWorkerUsageReadSchema,
    OrganizationDataWorkerUsageRequestBody: OrganizationDataWorkerUsageRequestBodySchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationIdRequestBody: OrganizationIdRequestBodySchema,
    OrganizationInfoRead: OrganizationInfoReadSchema,
    OrganizationIsEntitledRequestBody: OrganizationIsEntitledRequestBodySchema,
    OrganizationIsEntitledResponse: OrganizationIsEntitledResponseSchema,
    OrganizationLimits: OrganizationLimitsSchema,
    OrganizationOnboardingMobileHandoffEmailRequestBody:
      OrganizationOnboardingMobileHandoffEmailRequestBodySchema,
    OrganizationOnboardingStatus: OrganizationOnboardingStatusSchema,
    OrganizationOnboardingStatusRead: OrganizationOnboardingStatusReadSchema,
    OrganizationOnboardingStatusUpdateRequestBody:
      OrganizationOnboardingStatusUpdateRequestBodySchema,
    OrganizationPaymentConfigRead: OrganizationPaymentConfigReadSchema,
    OrganizationPaymentConfigUpdateRequestBody: OrganizationPaymentConfigUpdateRequestBodySchema,
    OrganizationRead: OrganizationReadSchema,
    OrganizationReadList: OrganizationReadListSchema,
    OrganizationSemanticSearchEnablementRead: OrganizationSemanticSearchEnablementReadSchema,
    OrganizationSemanticSearchEnablementUpdateRequestBody:
      OrganizationSemanticSearchEnablementUpdateRequestBodySchema,
    OrganizationSubscriptionInfoRead: OrganizationSubscriptionInfoReadSchema,
    OrganizationSummary: OrganizationSummarySchema,
    OrganizationTrialStatusRead: OrganizationTrialStatusReadSchema,
    OrganizationUpdateRequestBody: OrganizationUpdateRequestBodySchema,
    OrganizationUsageRead: OrganizationUsageReadSchema,
    OrganizationUsageRequestBody: OrganizationUsageRequestBodySchema,
    OrganizationUserRead: OrganizationUserReadSchema,
    OrganizationUserReadList: OrganizationUserReadListSchema,
    Pagination: PaginationSchema,
    PartialDestinationUpdate: PartialDestinationUpdateSchema,
    PartialSourceUpdate: PartialSourceUpdateSchema,
    PaymentInformationRead: PaymentInformationReadSchema,
    PaymentMethodRead: PaymentMethodReadSchema,
    PermissionCheckRead: PermissionCheckReadSchema,
    PermissionCheckRequest: PermissionCheckRequestSchema,
    PermissionCreate: PermissionCreateSchema,
    PermissionDeleteUserFromWorkspaceRequestBody:
      PermissionDeleteUserFromWorkspaceRequestBodySchema,
    PermissionIdRequestBody: PermissionIdRequestBodySchema,
    PermissionRead: PermissionReadSchema,
    PermissionReadList: PermissionReadListSchema,
    PermissionType: PermissionTypeSchema,
    PermissionUpdate: PermissionUpdateSchema,
    PermissionsCheckMultipleWorkspacesRequest: PermissionsCheckMultipleWorkspacesRequestSchema,
    PersistCancelJobRequestBody: PersistCancelJobRequestBodySchema,
    PostprocessDiscoveredCatalogRequestBody: PostprocessDiscoveredCatalogRequestBodySchema,
    PostprocessDiscoveredCatalogResult: PostprocessDiscoveredCatalogResultSchema,
    PrivateDestinationDefinitionRead: PrivateDestinationDefinitionReadSchema,
    PrivateDestinationDefinitionReadList: PrivateDestinationDefinitionReadListSchema,
    PrivateLinkCreateRequestBody: PrivateLinkCreateRequestBodySchema,
    PrivateLinkIdRequestBody: PrivateLinkIdRequestBodySchema,
    PrivateLinkInternalIdRequestBody: PrivateLinkInternalIdRequestBodySchema,
    PrivateLinkListByStatusRequestBody: PrivateLinkListByStatusRequestBodySchema,
    PrivateLinkListRequestBody: PrivateLinkListRequestBodySchema,
    PrivateLinkRead: PrivateLinkReadSchema,
    PrivateLinkReadList: PrivateLinkReadListSchema,
    PrivateLinkServiceConfig: PrivateLinkServiceConfigSchema,
    PrivateLinkStatus: PrivateLinkStatusSchema,
    PrivateLinkUpdateRequestBody: PrivateLinkUpdateRequestBodySchema,
    PrivateSourceDefinitionRead: PrivateSourceDefinitionReadSchema,
    PrivateSourceDefinitionReadList: PrivateSourceDefinitionReadListSchema,
    PublicPermissionType: PublicPermissionTypeSchema,
    RefreshMode: RefreshModeSchema,
    RegionDataWorkerUsage: RegionDataWorkerUsageSchema,
    ReleaseStage: ReleaseStageSchema,
    ResetConfig: ResetConfigSchema,
    ResolveActorDefinitionVersionRequestBody: ResolveActorDefinitionVersionRequestBodySchema,
    ResolveActorDefinitionVersionResponse: ResolveActorDefinitionVersionResponseSchema,
    ResourceRequirements: ResourceRequirementsSchema,
    RetryStateRead: RetryStateReadSchema,
    RevokeSourceOauthTokensRequest: RevokeSourceOauthTokensRequestSchema,
    RowFilteringMapperConfiguration: RowFilteringMapperConfigurationSchema,
    RowFilteringOperation: RowFilteringOperationSchema,
    RowFilteringOperationEqual: RowFilteringOperationEqualSchema,
    RowFilteringOperationNot: RowFilteringOperationNotSchema,
    RowFilteringOperationType: RowFilteringOperationTypeSchema,
    SSOConfigDefaultRole: SSOConfigDefaultRoleSchema,
    SSOConfigRead: SSOConfigReadSchema,
    SSOConfigStatus: SSOConfigStatusSchema,
    SaveAttemptSyncConfigRequestBody: SaveAttemptSyncConfigRequestBodySchema,
    SaveStatsRequestBody: SaveStatsRequestBodySchema,
    SaveStreamAttemptMetadataRequestBody: SaveStreamAttemptMetadataRequestBodySchema,
    SchemaChange: SchemaChangeSchema,
    SchemaChangeBackfillPreference: SchemaChangeBackfillPreferenceSchema,
    ScimConfigResponse: ScimConfigResponseSchema,
    ScimConfigStatus: ScimConfigStatusSchema,
    ScimIdpProvider: ScimIdpProviderSchema,
    ScopeId: ScopeIdSchema,
    ScopeType: ScopeTypeSchema,
    ScopedConfigurationContextRequestBody: ScopedConfigurationContextRequestBodySchema,
    ScopedConfigurationContextResponse: ScopedConfigurationContextResponseSchema,
    ScopedConfigurationCreateRequestBody: ScopedConfigurationCreateRequestBodySchema,
    ScopedConfigurationCreateResponse: ScopedConfigurationCreateResponseSchema,
    ScopedConfigurationDeleteRequestBody: ScopedConfigurationDeleteRequestBodySchema,
    ScopedConfigurationDeleteResponse: ScopedConfigurationDeleteResponseSchema,
    ScopedConfigurationListRequestBody: ScopedConfigurationListRequestBodySchema,
    ScopedConfigurationListResponse: ScopedConfigurationListResponseSchema,
    ScopedConfigurationRead: ScopedConfigurationReadSchema,
    ScopedConfigurationReadRequestBody: ScopedConfigurationReadRequestBodySchema,
    ScopedConfigurationReadResponse: ScopedConfigurationReadResponseSchema,
    ScopedConfigurationUpdateRequestBody: ScopedConfigurationUpdateRequestBodySchema,
    ScopedConfigurationUpdateResponse: ScopedConfigurationUpdateResponseSchema,
    ScopedResourceRequirements: ScopedResourceRequirementsSchema,
    SecretPersistenceConfig: SecretPersistenceConfigSchema,
    SecretPersistenceConfigGetRequestBody: SecretPersistenceConfigGetRequestBodySchema,
    SecretPersistenceConfigurationJson: SecretPersistenceConfigurationJsonSchema,
    SecretPersistenceType: SecretPersistenceTypeSchema,
    SecretStorageCreateRequestBody: SecretStorageCreateRequestBodySchema,
    SecretStorageId: SecretStorageIdSchema,
    SecretStorageIdRequestBody: SecretStorageIdRequestBodySchema,
    SecretStorageListRequestBody: SecretStorageListRequestBodySchema,
    SecretStorageRead: SecretStorageReadSchema,
    SecretStorageReadList: SecretStorageReadListSchema,
    SecretStorageType: SecretStorageTypeSchema,
    SelectedFieldInfo: SelectedFieldInfoSchema,
    SelectedFields: SelectedFieldsSchema,
    ServiceAccountTokenRequestBody: ServiceAccountTokenRequestBodySchema,
    SetInstancewideDestinationOauthParamsRequestBody:
      SetInstancewideDestinationOauthParamsRequestBodySchema,
    SetInstancewideSourceOauthParamsRequestBody: SetInstancewideSourceOauthParamsRequestBodySchema,
    SignalInput: SignalInputSchema,
    SkillDocsResponse: SkillDocsResponseSchema,
    SlackNotificationConfiguration: SlackNotificationConfigurationSchema,
    SlugRequestBody: SlugRequestBodySchema,
    SourceAutoPropagateChange: SourceAutoPropagateChangeSchema,
    SourceConfiguration: SourceConfigurationSchema,
    SourceCoreConfig: SourceCoreConfigSchema,
    SourceCreate: SourceCreateSchema,
    SourceDefinitionCreate: SourceDefinitionCreateSchema,
    SourceDefinitionId: SourceDefinitionIdSchema,
    SourceDefinitionIdBody: SourceDefinitionIdBodySchema,
    SourceDefinitionIdRequestBody: SourceDefinitionIdRequestBodySchema,
    SourceDefinitionIdWithWorkspaceId: SourceDefinitionIdWithWorkspaceIdSchema,
    SourceDefinitionRead: SourceDefinitionReadSchema,
    SourceDefinitionReadList: SourceDefinitionReadListSchema,
    SourceDefinitionSpecification: SourceDefinitionSpecificationSchema,
    SourceDefinitionSpecificationRead: SourceDefinitionSpecificationReadSchema,
    SourceDefinitionUpdate: SourceDefinitionUpdateSchema,
    SourceDiscoverSchemaRead: SourceDiscoverSchemaReadSchema,
    SourceDiscoverSchemaRequestBody: SourceDiscoverSchemaRequestBodySchema,
    SourceDiscoverSchemaWriteRequestBody: SourceDiscoverSchemaWriteRequestBodySchema,
    SourceExecuteData: SourceExecuteDataSchema,
    SourceExecuteMeta: SourceExecuteMetaSchema,
    SourceExecuteParams: SourceExecuteParamsSchema,
    SourceExecuteProblem: SourceExecuteProblemSchema,
    SourceExecuteRequest: SourceExecuteRequestSchema,
    SourceExecuteResponse: SourceExecuteResponseSchema,
    SourceId: SourceIdSchema,
    SourceIdRequestBody: SourceIdRequestBodySchema,
    SourceIdWithSecretCoordinatesRequestBody: SourceIdWithSecretCoordinatesRequestBodySchema,
    SourceMetadata: SourceMetadataSchema,
    SourceOAuthScopesRead: SourceOAuthScopesReadSchema,
    SourceOAuthScopesRequest: SourceOAuthScopesRequestSchema,
    SourceOauthConsentRequest: SourceOauthConsentRequestSchema,
    SourceRead: SourceReadSchema,
    SourceReadList: SourceReadListSchema,
    SourceReadWithMetadata: SourceReadWithMetadataSchema,
    SourceSearch: SourceSearchSchema,
    SourceSnippetRead: SourceSnippetReadSchema,
    SourceUpdate: SourceUpdateSchema,
    StateBlob: StateBlobSchema,
    StoragePrivateLinkServiceConfig: StoragePrivateLinkServiceConfigSchema,
    StreamAggregatedStats: StreamAggregatedStatsSchema,
    StreamAttemptMetadata: StreamAttemptMetadataSchema,
    StreamAttributePrimaryKeyUpdate: StreamAttributePrimaryKeyUpdateSchema,
    StreamAttributeTransform: StreamAttributeTransformSchema,
    StreamDescriptor: StreamDescriptorSchema,
    StreamJsonSchema: StreamJsonSchemaSchema,
    StreamMapperType: StreamMapperTypeSchema,
    StreamState: StreamStateSchema,
    StreamStats: StreamStatsSchema,
    StreamStatusCreateRequestBody: StreamStatusCreateRequestBodySchema,
    StreamStatusId: StreamStatusIdSchema,
    StreamStatusIncompleteRunCause: StreamStatusIncompleteRunCauseSchema,
    StreamStatusJobType: StreamStatusJobTypeSchema,
    StreamStatusListRequestBody: StreamStatusListRequestBodySchema,
    StreamStatusRateLimitedMetadata: StreamStatusRateLimitedMetadataSchema,
    StreamStatusRead: StreamStatusReadSchema,
    StreamStatusReadList: StreamStatusReadListSchema,
    StreamStatusRunState: StreamStatusRunStateSchema,
    StreamStatusUpdateRequestBody: StreamStatusUpdateRequestBodySchema,
    StreamSyncProgressReadItem: StreamSyncProgressReadItemSchema,
    StreamTransform: StreamTransformSchema,
    SupportLevel: SupportLevelSchema,
    SupportState: SupportStateSchema,
    SyncInput: SyncInputSchema,
    SyncJobInputRead: SyncJobInputReadSchema,
    SyncMode: SyncModeSchema,
    SynchronousJobRead: SynchronousJobReadSchema,
    Tag: TagSchema,
    TagCreateRequestBody: TagCreateRequestBodySchema,
    TagDeleteRequestBody: TagDeleteRequestBodySchema,
    TagId: TagIdSchema,
    TagListRequestBody: TagListRequestBodySchema,
    TagUpdateRequestBody: TagUpdateRequestBodySchema,
    TimeframeUsage: TimeframeUsageSchema,
    UpdateActiveManifestRequestBody: UpdateActiveManifestRequestBodySchema,
    UpdateOrganizationEntitlementPlanRequestBody:
      UpdateOrganizationEntitlementPlanRequestBodySchema,
    UpdateOrganizationEntitlementPlanResponse: UpdateOrganizationEntitlementPlanResponseSchema,
    UpdateSSOCredentialsRequestBody: UpdateSSOCredentialsRequestBodySchema,
    UsageBucket: UsageBucketSchema,
    UserAuthIdRequestBody: UserAuthIdRequestBodySchema,
    UserEmailRequestBody: UserEmailRequestBodySchema,
    UserGetOrCreateByAuthIdResponse: UserGetOrCreateByAuthIdResponseSchema,
    UserId: UserIdSchema,
    UserIdRequestBody: UserIdRequestBodySchema,
    UserInvitationAdminRead: UserInvitationAdminReadSchema,
    UserInvitationCancelRequestBody: UserInvitationCancelRequestBodySchema,
    UserInvitationCreateRequestBody: UserInvitationCreateRequestBodySchema,
    UserInvitationCreateResponse: UserInvitationCreateResponseSchema,
    UserInvitationListRequestBody: UserInvitationListRequestBodySchema,
    UserInvitationRead: UserInvitationReadSchema,
    UserInvitationStatus: UserInvitationStatusSchema,
    UserRead: UserReadSchema,
    UserReadInConnectionEvent: UserReadInConnectionEventSchema,
    UserStatus: UserStatusSchema,
    UserUpdate: UserUpdateSchema,
    UserWithPermissionInfoRead: UserWithPermissionInfoReadSchema,
    UserWithPermissionInfoReadList: UserWithPermissionInfoReadListSchema,
    ValidateSSOTokenRequestBody: ValidateSSOTokenRequestBodySchema,
    WebBackendCheckUpdatesRead: WebBackendCheckUpdatesReadSchema,
    WebBackendConnectionCreate: WebBackendConnectionCreateSchema,
    WebBackendConnectionListFilters: WebBackendConnectionListFiltersSchema,
    WebBackendConnectionListItem: WebBackendConnectionListItemSchema,
    WebBackendConnectionListRequestBody: WebBackendConnectionListRequestBodySchema,
    WebBackendConnectionListSortKey: WebBackendConnectionListSortKeySchema,
    WebBackendConnectionRead: WebBackendConnectionReadSchema,
    WebBackendConnectionReadList: WebBackendConnectionReadListSchema,
    WebBackendConnectionRequestBody: WebBackendConnectionRequestBodySchema,
    WebBackendConnectionStatusCounts: WebBackendConnectionStatusCountsSchema,
    WebBackendConnectionUpdate: WebBackendConnectionUpdateSchema,
    WebBackendCronExpressionDescription: WebBackendCronExpressionDescriptionSchema,
    WebBackendDescribeCronExpressionRequestBody: WebBackendDescribeCronExpressionRequestBodySchema,
    WebBackendOperationCreateOrUpdate: WebBackendOperationCreateOrUpdateSchema,
    WebBackendValidateMappersRequestBody: WebBackendValidateMappersRequestBodySchema,
    WebBackendValidateMappersResponse: WebBackendValidateMappersResponseSchema,
    WebBackendWorkspaceState: WebBackendWorkspaceStateSchema,
    WebBackendWorkspaceStateResult: WebBackendWorkspaceStateResultSchema,
    WebappConfigResponse: WebappConfigResponseSchema,
    WebhookConfigRead: WebhookConfigReadSchema,
    WebhookConfigWrite: WebhookConfigWriteSchema,
    WebhookNotificationConfig: WebhookNotificationConfigSchema,
    WorkflowStateRead: WorkflowStateReadSchema,
    WorkloadPriority: WorkloadPrioritySchema,
    WorkspaceCreate: WorkspaceCreateSchema,
    WorkspaceCreateWithId: WorkspaceCreateWithIdSchema,
    WorkspaceDataWorkerAvailabilityRead: WorkspaceDataWorkerAvailabilityReadSchema,
    WorkspaceDataWorkerAvailabilityRequestBody: WorkspaceDataWorkerAvailabilityRequestBodySchema,
    WorkspaceDataWorkerUsage: WorkspaceDataWorkerUsageSchema,
    WorkspaceGetDbtJobsRequest: WorkspaceGetDbtJobsRequestSchema,
    WorkspaceGetDbtJobsResponse: WorkspaceGetDbtJobsResponseSchema,
    WorkspaceGiveFeedback: WorkspaceGiveFeedbackSchema,
    WorkspaceId: WorkspaceIdSchema,
    WorkspaceIdActorDefinitionRequestBody: WorkspaceIdActorDefinitionRequestBodySchema,
    WorkspaceIdRequestBody: WorkspaceIdRequestBodySchema,
    WorkspaceLimits: WorkspaceLimitsSchema,
    WorkspaceRead: WorkspaceReadSchema,
    WorkspaceReadList: WorkspaceReadListSchema,
    WorkspaceUpdate: WorkspaceUpdateSchema,
    WorkspaceUpdateName: WorkspaceUpdateNameSchema,
    WorkspaceUpdateOrganization: WorkspaceUpdateOrganizationSchema,
    WorkspaceUsageRead: WorkspaceUsageReadSchema,
    WorkspaceUsageRequestBody: WorkspaceUsageRequestBodySchema,
    WorkspaceUserAccessInfoRead: WorkspaceUserAccessInfoReadSchema,
    WorkspaceUserAccessInfoReadList: WorkspaceUserAccessInfoReadListSchema,
  })
  .post('/v1/sources/:sourceId/search', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.searchFusionSourceParams,
    body: 'FusionSearchRequest',
    response: {
      200: 'FusionSearchResponse',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      413: t.Void(),
      422: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['fusion_search'],
      summary: 'Search indexed source records (Cloud only)',
      operationId: 'searchFusionSource',
    },
  })
  .post('/v1/destinations/:destinationId/search', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.searchFusionDestinationParams,
    body: 'FusionSearchRequest',
    response: {
      200: 'FusionSearchResponse',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      413: t.Void(),
      422: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['fusion_search'],
      summary: 'Search indexed destination records (Cloud only)',
      operationId: 'searchFusionDestination',
    },
  })
  .get('/v1/sources/:sourceId/search-status', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFusionSourceSearchStatusParams,
    response: {
      200: 'FusionSearchStatusResponse',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['fusion_search'],
      summary: 'Get source search indexing status (Cloud only)',
      operationId: 'getFusionSourceSearchStatus',
    },
  })
  .get('/v1/destinations/:destinationId/search-status', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFusionDestinationSearchStatusParams,
    response: {
      200: 'FusionSearchStatusResponse',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['fusion_search'],
      summary: 'Get destination search indexing status (Cloud only)',
      operationId: 'getFusionDestinationSearchStatus',
    },
  })
  .get('/v1/sources/:sourceId/enablement', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFusionSourceEnablementParams,
    response: {
      200: 'FusionSourceEnablementRead',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['fusion_source_enablement'],
      summary: 'Get source enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing requires enable_agent_access. Sources cannot configure enable_backfill or backfill start timestamp. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
      operationId: 'getFusionSourceEnablement',
    },
  })
  .put('/v1/sources/:sourceId/enablement', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateFusionSourceEnablementParams,
    body: 'FusionSourceEnablementUpdate',
    response: {
      200: 'FusionSourceEnablementRead',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['fusion_source_enablement'],
      summary: 'Update source enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing requires enable_agent_access. Sources cannot configure enable_backfill or backfill start timestamp. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
      operationId: 'updateFusionSourceEnablement',
    },
  })
  .post('/v1/sources/:sourceId/enablement', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createFusionSourceEnablementParams,
    body: 'FusionSourceEnablementCreate',
    response: {
      200: 'FusionSourceEnablementRead',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['fusion_source_enablement'],
      summary: 'Create source enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing requires enable_agent_access. Sources cannot configure enable_backfill or backfill start timestamp. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
      operationId: 'createFusionSourceEnablement',
    },
  })
  .delete('/v1/sources/:sourceId/enablement', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteFusionSourceEnablementParams,
    response: {
      200: 'FusionSourceEnablementRead',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['fusion_source_enablement'],
      summary: 'Delete source enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing requires enable_agent_access. Sources cannot configure enable_backfill or backfill start timestamp. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
      operationId: 'deleteFusionSourceEnablement',
    },
  })
  .get('/v1/destinations/:destinationId/enablement', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFusionDestinationEnablementParams,
    response: {
      200: 'FusionDestinationEnablementRead',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['fusion_destination_enablement'],
      summary: 'Get destination enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing and enable_backfill independently require enable_agent_access. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
      operationId: 'getFusionDestinationEnablement',
    },
  })
  .put('/v1/destinations/:destinationId/enablement', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateFusionDestinationEnablementParams,
    body: 'FusionDestinationEnablementUpdate',
    response: {
      200: 'FusionDestinationEnablementRead',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['fusion_destination_enablement'],
      summary: 'Update destination enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing and enable_backfill independently require enable_agent_access. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
      operationId: 'updateFusionDestinationEnablement',
    },
  })
  .post('/v1/destinations/:destinationId/enablement', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createFusionDestinationEnablementParams,
    body: 'FusionDestinationEnablementCreate',
    response: {
      200: 'FusionDestinationEnablementRead',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['fusion_destination_enablement'],
      summary: 'Create destination enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing and enable_backfill independently require enable_agent_access. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
      operationId: 'createFusionDestinationEnablement',
    },
  })
  .delete('/v1/destinations/:destinationId/enablement', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteFusionDestinationEnablementParams,
    response: {
      200: 'FusionDestinationEnablementRead',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['fusion_destination_enablement'],
      summary: 'Delete destination enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing and enable_backfill independently require enable_agent_access. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
      operationId: 'deleteFusionDestinationEnablement',
    },
  })
  .get('/v1/connections/:connectionId/enablement', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFusionConnectionEnablementParams,
    response: {
      200: 'FusionConnectionEnablementRead',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['fusion_connection_enablement'],
      summary: 'Get connection enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags, returning 409 on stale state. DELETE clears all flags without deleting the connection.',
      operationId: 'getFusionConnectionEnablement',
    },
  })
  .put('/v1/connections/:connectionId/enablement', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateFusionConnectionEnablementParams,
    body: 'FusionConnectionEnablementUpdate',
    response: {
      200: 'FusionConnectionEnablementRead',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['fusion_connection_enablement'],
      summary: 'Update connection enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags, returning 409 on stale state. DELETE clears all flags without deleting the connection.',
      operationId: 'updateFusionConnectionEnablement',
    },
  })
  .post('/v1/connections/:connectionId/enablement', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createFusionConnectionEnablementParams,
    body: 'FusionConnectionEnablementCreate',
    response: {
      200: 'FusionConnectionEnablementRead',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['fusion_connection_enablement'],
      summary: 'Create connection enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags, returning 409 on stale state. DELETE clears all flags without deleting the connection.',
      operationId: 'createFusionConnectionEnablement',
    },
  })
  .delete('/v1/connections/:connectionId/enablement', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteFusionConnectionEnablementParams,
    response: {
      200: 'FusionConnectionEnablementRead',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['fusion_connection_enablement'],
      summary: 'Delete connection enablements (Cloud only)',
      description:
        'Internal Config API only. POST initializes all-false flags or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags, returning 409 on stale state. DELETE clears all flags without deleting the connection.',
      operationId: 'deleteFusionConnectionEnablement',
    },
  })
  .post('/v1/connections/resolve_enablement_for_sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FusionEnablementResolveRequest',
    response: {
      200: 'FusionEnablementResolveResponse',
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['fusion_enablement_resolver'],
      summary: 'Resolve trusted destination runtime settings for an assigned sync (Cloud only)',
      description:
        'Requires a dataplane service account assigned to the persisted workload. All identity assertions and the actual connector image are verified against platform metadata. No secret values are returned. Rollout is disabled by default.',
      operationId: 'resolveFusionEnablementForSync',
    },
  })
  .post('/v1/connections/:connectionId/backfill', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.requestFusionConnectionBackfillParams,
    body: 'FusionConnectionBackfillRequest',
    response: {
      200: 'FusionConnectionBackfillResponse',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['fusion_connection_backfill'],
      summary: 'Request a Fusion backfill for a connection (Cloud only)',
      description:
        "Forwards to Agents, which queues one backfill run per named stream, or one all-streams run when streams is omitted, and reports each stream's outcome. A stream whose current run is still queued or running keeps it and comes back as running, so retrying is safe. Requires the connection to be enabled for Fusion indexing.",
      operationId: 'requestFusionConnectionBackfill',
    },
  })
  .post('/v1/workspaces/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceCreate',
    response: { 200: 'WorkspaceRead', 422: 'InvalidInputExceptionInfo' },
    detail: { tags: ['workspace'], summary: 'Creates a workspace', operationId: 'createWorkspace' },
  })
  .post('/v1/workspaces/create_if_not_exist', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceCreateWithId',
    response: { 200: 'WorkspaceRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['workspace', 'internal'],
      summary:
        'Creates a workspace with an explicit workspace ID. This should be use in acceptance tests only.',
      operationId: 'createWorkspaceIfNotExist',
    },
  })
  .post('/v1/workspaces/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['workspace'], summary: 'Deletes a workspace', operationId: 'deleteWorkspace' },
  })
  .post('/v1/workspaces/list_paginated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ListResourcesForWorkspacesRequestBody',
    response: { 200: 'WorkspaceReadList' },
    detail: {
      tags: ['workspace'],
      summary:
        'List workspaces by given workspace IDs registered in the current Airbyte deployment. This function also supports pagination.',
      operationId: 'listWorkspacesPaginated',
    },
  })
  .post('/v1/workspaces/list_by_organization_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ListWorkspacesInOrganizationRequestBody',
    response: { 200: 'WorkspaceReadList', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['workspace'],
      summary:
        'List workspaces under the given org id. This function also supports searching by keyword and pagination.',
      operationId: 'listWorkspacesInOrganization',
    },
  })
  .post('/v1/workspaces/list_by_user_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ListWorkspacesByUserRequestBody',
    response: { 200: 'WorkspaceReadList', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['workspace'],
      summary:
        'List workspaces by a given user id. The function also supports searching by keyword and pagination.',
      operationId: 'listWorkspacesByUser',
    },
  })
  .post('/v1/workspaces/get_available_dbt_jobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceGetDbtJobsRequest',
    response: { 200: 'WorkspaceGetDbtJobsResponse' },
    detail: {
      tags: ['workspace'],
      summary:
        'Calls the dbt Cloud `List Accounts` and `List jobs` APIs to get the list of available jobs for the dbt auth token associated with the requested workspace config.',
      operationId: 'getAvailableDbtJobsForWorkspace',
    },
  })
  .post('/v1/workspaces/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: {
      200: 'WorkspaceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['workspace'], summary: 'Find workspace by ID', operationId: 'getWorkspace' },
  })
  .post('/v1/workspaces/get_by_slug', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SlugRequestBody',
    response: {
      200: 'WorkspaceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['workspace'],
      summary: 'Find workspace by slug',
      operationId: 'getWorkspaceBySlug',
    },
  })
  .post('/v1/workspaces/get_by_connection_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'WorkspaceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['workspace'],
      summary: 'Find workspace by connection id',
      operationId: 'getWorkspaceByConnectionId',
    },
  })
  .post('/v1/workspaces/get_by_connection_id_with_tombstone', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'WorkspaceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['workspace'],
      summary: 'Find workspace by connection id including the tombstone ones',
      operationId: 'getWorkspaceByConnectionIdWithTombstone',
    },
  })
  .post('/v1/workspaces/get_organization_info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: {
      200: 'OrganizationInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['workspace'],
      summary:
        "Retrieve a workspace's basic organization info that is accessible for all workspace members, regardless of organization membership.",
      operationId: 'getOrganizationInfo',
    },
  })
  .post('/v1/workspaces/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceUpdate',
    response: {
      200: 'WorkspaceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['workspace'],
      summary: 'Update workspace state',
      operationId: 'updateWorkspace',
    },
  })
  .post('/v1/workspaces/update_name', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceUpdateName',
    response: {
      200: 'WorkspaceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['workspace'],
      summary: 'Update workspace name',
      operationId: 'updateWorkspaceName',
    },
  })
  .post('/v1/workspaces/update_organization', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceUpdateOrganization',
    response: {
      200: 'WorkspaceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['workspace'],
      summary: 'Update workspace organization',
      operationId: 'updateWorkspaceOrganization',
    },
  })
  .post('/v1/workspaces/get_usage', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceUsageRequestBody',
    response: {
      200: 'WorkspaceUsageRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['workspace', 'cloud-only'],
      summary: 'Get usage for a workspace',
      operationId: 'getWorkspaceUsage',
    },
  })
  .post('/v1/workspaces/get_data_worker_availability', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceDataWorkerAvailabilityRequestBody',
    response: {
      200: 'WorkspaceDataWorkerAvailabilityRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['workspace', 'cloud-only'],
      summary: 'Get Data Worker availability for a workspace',
      operationId: 'getWorkspaceDataWorkerAvailability',
    },
  })
  .post('/v1/workspaces/tag_feedback_status_as_done', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceGiveFeedback',
    response: { 204: t.Void(), 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['workspace'],
      summary: 'Update workspace feedback state',
      operationId: 'updateWorkspaceFeedback',
    },
  })
  .post('/v1/notifications/try', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Notification',
    response: {
      200: 'NotificationRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['notifications'],
      summary: 'Try sending a notifications; to be deprecated',
      operationId: 'tryNotificationConfig',
    },
  })
  .post('/v1/notifications/try_webhook', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationWebhookConfigValidationRequestBody',
    response: {
      200: 'NotificationRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['notifications'],
      summary: 'Try sending a notifications to webhook',
      operationId: 'tryNotificationWebhookConfig',
    },
  })
  .post('/v1/source_definitions/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceDefinitionUpdate',
    response: {
      200: 'SourceDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_definition'],
      summary: 'Update a sourceDefinition',
      operationId: 'updateSourceDefinition',
    },
  })
  .post('/v1/source_definitions/list', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SourceDefinitionReadList' },
    detail: {
      tags: ['source_definition'],
      summary: 'List all the sourceDefinitions the current Airbyte deployment is configured to use',
      operationId: 'listSourceDefinitions',
    },
  })
  .post('/v1/source_definitions/list_latest', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SourceDefinitionReadList' },
    detail: {
      tags: ['source_definition'],
      summary: 'List the latest sourceDefinitions Airbyte supports',
      description: 'Guaranteed to retrieve the latest information on supported sources.',
      operationId: 'listLatestSourceDefinitions',
    },
  })
  .post('/v1/source_definitions/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceDefinitionIdRequestBody',
    response: {
      200: 'SourceDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_definition'],
      summary: 'Get source',
      operationId: 'getSourceDefinition',
    },
  })
  .post('/v1/source_definitions/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceDefinitionIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_definition'],
      summary: 'Delete a source definition',
      operationId: 'deleteSourceDefinition',
    },
  })
  .post('/v1/source_definitions/list_private', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: { 200: 'PrivateSourceDefinitionReadList' },
    detail: {
      tags: ['source_definition'],
      summary:
        "List all private, non-custom sourceDefinitions, and for each indicate whether the given workspace has a grant for using the definition. Used by admins to view and modify a given workspace's grants.",
      operationId: 'listPrivateSourceDefinitions',
    },
  })
  .post('/v1/source_definitions/list_for_workspace', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdActorDefinitionRequestBody',
    response: { 200: 'SourceDefinitionReadList' },
    detail: {
      tags: ['source_definition'],
      summary: 'List all the sourceDefinitions the given workspace is configured to use',
      operationId: 'listSourceDefinitionsForWorkspace',
    },
  })
  .post('/v1/source_definitions/list_enterprise_source_stubs', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EnterpriseConnectorStubsReadList' },
    detail: {
      tags: ['source_definition'],
      summary: 'List all enterprise source connector stubs from a specified GCS bucket.',
      operationId: 'listEnterpriseSourceStubs',
    },
  })
  .post('/v1/source_definitions/list_enterprise_stubs_for_workspace', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: { 200: 'EnterpriseConnectorStubsReadList' },
    detail: {
      tags: ['source_definition'],
      summary: 'List all enterprise source connector stubs for a specified workspace.',
      operationId: 'listEnterpriseSourceStubsForWorkspace',
    },
  })
  .post('/v1/source_definitions/create_custom', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomSourceDefinitionCreate',
    response: { 200: 'SourceDefinitionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['source_definition'],
      summary: 'Creates a custom sourceDefinition for the given workspace or organization',
      operationId: 'createCustomSourceDefinition',
    },
  })
  .post('/v1/source_definitions/get_for_workspace', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceDefinitionIdWithWorkspaceId',
    response: {
      200: 'SourceDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_definition'],
      summary: 'Get a sourceDefinition that is configured for the given workspace',
      operationId: 'getSourceDefinitionForWorkspace',
    },
  })
  .post('/v1/source_definitions/get_for_scope', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActorDefinitionIdWithScope',
    response: {
      200: 'SourceDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_definition'],
      summary: 'Get a sourceDefinition that is configured for the given workspace or organization',
      operationId: 'getSourceDefinitionForScope',
    },
  })
  .post('/v1/source_definitions/grant_definition', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActorDefinitionIdWithScope',
    response: {
      200: 'PrivateSourceDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_definition'],
      summary: 'grant a private, non-custom sourceDefinition to a given workspace or organization',
      operationId: 'grantSourceDefinition',
    },
  })
  .post('/v1/source_definitions/revoke_definition', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActorDefinitionIdWithScope',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_definition'],
      summary:
        'revoke a grant to a private, non-custom sourceDefinition from a given workspace or organization',
      operationId: 'revokeSourceDefinition',
    },
  })
  .post('/v1/actor_definition_versions/get_for_source', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceIdRequestBody',
    response: { 200: 'ActorDefinitionVersionRead', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['actor_definition_version'],
      summary: 'Get actor definition version for a source.',
      operationId: 'getActorDefinitionVersionForSourceId',
    },
  })
  .post('/v1/source_definition_specifications/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceDefinitionIdWithWorkspaceId',
    response: {
      200: 'SourceDefinitionSpecificationRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_definition_specification'],
      summary: 'Get specification for a SourceDefinition.',
      operationId: 'getSourceDefinitionSpecification',
    },
  })
  .post('/v1/source_definition_specifications/get_for_source', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceIdRequestBody',
    response: {
      200: 'SourceDefinitionSpecificationRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_definition_specification'],
      summary: 'Get specification for a source.',
      operationId: 'getSpecificationForSourceId',
    },
  })
  .post('/v1/actor_definition_versions/resolve', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ResolveActorDefinitionVersionRequestBody',
    response: { 200: 'ResolveActorDefinitionVersionResponse', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['actor_definition_version'],
      summary: 'Resolve an actor definition version by version tag.',
      operationId: 'resolveActorDefinitionVersionByTag',
    },
  })
  .post('/v1/actor_definition_versions/get_default', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetActorDefinitionVersionDefaultRequestBody',
    response: { 200: 'ActorDefinitionVersionRead', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['actor_definition_version'],
      summary: 'Get the default actor definition version for the actor.',
      operationId: 'getActorDefinitionVersionDefault',
    },
  })
  .post('/v1/actor_definitions/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createActorDefinitionBody,
    response: { 200: V1Model.createActorDefinitionResponse200, 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['actor_definition', 'internal'],
      summary:
        'Creates an actor definition (source or destination) for the given workspace or organization',
      operationId: 'createActorDefinition',
    },
  })
  .post('/v1/actor_definitions/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.updateActorDefinitionBody,
    response: {
      200: V1Model.updateActorDefinitionResponse200,
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['actor_definition', 'internal'],
      summary: 'Updates an actor definition (source or destination)',
      operationId: 'updateActorDefinition',
    },
  })
  .post('/v1/actor_definitions/finish', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActorDefinitionFinishRequest',
    response: {
      200: V1Model.finishActorDefinitionUpdateResponse200,
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['actor_definition', 'internal'],
      summary: 'Finishes processing an actor definition create or update operation',
      operationId: 'finishActorDefinitionUpdate',
    },
  })
  .post('/v1/actor_definitions/result', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getActorDefinitionResultBody,
    response: {
      200: V1Model.getActorDefinitionResultResponse200,
      404: 'NotFoundKnownExceptionInfo',
    },
    detail: {
      tags: ['actor_definition', 'internal'],
      summary: 'Get the result of an actor definition create or update operation',
      operationId: 'getActorDefinitionResult',
    },
  })
  .post('/v1/declarative_source_definitions/create_manifest', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeclarativeSourceDefinitionCreateManifestRequestBody',
    response: { 201: t.Void(), 400: t.Void(), 404: 'NotFoundKnownExceptionInfo', 409: t.Void() },
    detail: {
      tags: ['declarative_source_definitions'],
      summary: 'Create a declarative manifest to be used by the specified source definition',
      operationId: 'createDeclarativeSourceDefinitionManifest',
    },
  })
  .post('/v1/declarative_source_definitions/update_active_manifest', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateActiveManifestRequestBody',
    response: { 204: t.Void(), 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['declarative_source_definitions'],
      summary: 'Update the declarative manifest version for a source',
      operationId: 'updateDeclarativeManifestVersion',
    },
  })
  .post('/v1/declarative_source_definitions/list_manifests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ListDeclarativeManifestsRequestBody',
    response: {
      200: 'DeclarativeManifestsReadList',
      400: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
    },
    detail: {
      tags: ['declarative_source_definitions'],
      summary:
        'List all available declarative manifest versions of a declarative source definition',
      operationId: 'listDeclarativeManifests',
    },
  })
  .post('/v1/connector_builder_projects/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorBuilderProjectWithWorkspaceId',
    response: { 201: 'ConnectorBuilderProjectIdWithWorkspaceId' },
    detail: {
      tags: ['connector_builder_project'],
      summary: 'Create new connector builder project',
      operationId: 'createConnectorBuilderProject',
    },
  })
  .post('/v1/connector_builder_projects/publish', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorBuilderPublishRequestBody',
    response: { 200: 'SourceDefinitionIdBody' },
    detail: {
      tags: ['connector_builder_project'],
      summary: 'Publish a connector to the workspace',
      operationId: 'publishConnectorBuilderProject',
    },
  })
  .post('/v1/connector_builder_projects/get_base_image', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeclarativeManifestRequestBody',
    response: { 200: 'DeclarativeManifestBaseImageRead', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['connector_builder_project'],
      summary: 'Get the base image for the declarative manifest',
      operationId: 'getDeclarativeManifestBaseImage',
    },
  })
  .post('/v1/connector_builder_projects/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExistingConnectorBuilderProjectWithWorkspaceId',
    response: { 204: t.Void() },
    detail: {
      tags: ['connector_builder_project'],
      summary: 'Update connector builder project',
      operationId: 'updateConnectorBuilderProject',
    },
  })
  .post('/v1/connector_builder_projects/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorBuilderProjectIdWithWorkspaceId',
    response: { 204: t.Void() },
    detail: {
      tags: ['connector_builder_project'],
      summary: 'Deletes connector builder project',
      operationId: 'deleteConnectorBuilderProject',
    },
  })
  .post('/v1/connector_builder_projects/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: { 200: 'ConnectorBuilderProjectReadList' },
    detail: {
      tags: ['connector_builder_project'],
      summary: 'List connector builder projects for workspace',
      operationId: 'listConnectorBuilderProjects',
    },
  })
  .post('/v1/connector_builder_projects/get_with_manifest', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorBuilderProjectIdWithWorkspaceId',
    response: { 200: 'ConnectorBuilderProjectRead' },
    detail: {
      tags: ['connector_builder_project'],
      summary: 'Get a connector builder project with draft manifest',
      operationId: 'getConnectorBuilderProject',
    },
  })
  .post('/v1/connector_builder_projects/get_for_definition_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BuilderProjectForDefinitionRequestBody',
    response: { 200: 'BuilderProjectForDefinitionResponse' },
    detail: {
      tags: ['connector_builder_project'],
      summary: 'Get a connector builder project by source definition ID',
      operationId: 'getConnectorBuilderProjectIdForDefinitionId',
    },
  })
  .post('/v1/connector_builder_projects/update_testing_values', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorBuilderProjectTestingValuesUpdate',
    response: { 200: 'ConnectorBuilderProjectTestingValues' },
    detail: {
      tags: ['connector_builder_project'],
      summary: 'Submit a set of testing values to persist for a connector builder project',
      operationId: 'updateConnectorBuilderProjectTestingValues',
    },
  })
  .post('/v1/connector_builder_projects/read_stream', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorBuilderProjectStreamReadRequestBody',
    response: { 200: 'ConnectorBuilderProjectStreamRead' },
    detail: {
      tags: ['connector_builder_project'],
      summary:
        'Reads the target stream of the connector builder project using the persisted testing values',
      operationId: 'readConnectorBuilderProjectStream',
    },
  })
  .post('/v1/connector_builder_projects/full_resolve', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorBuilderProjectFullResolveRequestBody',
    response: {
      200: 'ConnectorBuilderResolvedManifest',
      400: 'KnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_builder_project'],
      summary:
        'Given a JSON manifest, returns a JSON manifest with all dynamic streams and all of the $refs and $parameters resolved and flattened',
      operationId: 'fullResolveManifestBuilderProject',
    },
  })
  .post('/v1/connector_builder_projects/resolve', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorBuilderProjectResolveRequestBody',
    response: {
      200: 'ConnectorBuilderResolvedManifest',
      400: 'KnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_builder_project'],
      summary:
        'Given a JSON manifest, returns a JSON manifest with all of the $refs and $parameters resolved and flattened',
      operationId: 'resolveManifestBuilderProject',
    },
  })
  .post('/v1/connector_builder_projects/capabilities', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: { 200: 'ConnectorBuilderCapabilities' },
    detail: {
      tags: ['connector_builder_project'],
      summary: 'Get connector builder capabilities',
      operationId: 'getConnectorBuilderCapabilities',
    },
  })
  .post('/v1/connector_builder_projects/fork', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorBuilderProjectForkRequestBody',
    response: { 201: 'ConnectorBuilderProjectIdWithWorkspaceId' },
    detail: {
      tags: ['connector_builder_project'],
      summary: 'Creates a new builder project that is a fork of an existing source definition',
      operationId: 'createForkedConnectorBuilderProject',
    },
  })
  .post('/v1/connector_builder_projects/contribute/check', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CheckContributionRequestBody',
    response: {
      200: 'CheckContributionRead',
      400: 'KnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_builder_project'],
      summary: 'Checks if a connector being contributed already exists',
      operationId: 'checkContribution',
    },
  })
  .post('/v1/connector_builder_projects/contribute/generate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GenerateContributionRequestBody',
    response: {
      200: 'GenerateContributionResponse',
      400: 'KnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_builder_project'],
      summary: 'Generates a connector module and pushes it to Github as a PR',
      operationId: 'generateContribution',
    },
  })
  .post('/v1/connector_builder_assist/process', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssistV1ProcessRequestBody',
    response: {
      200: 'AssistV1Process',
      400: 'KnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_builder_assist'],
      summary: 'Assist server access point',
      operationId: 'assistV1Process',
    },
  })
  .post('/v1/connector_builder_assist/warm', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssistV1ProcessRequestBody',
    response: {
      200: 'AssistV1Process',
      400: 'KnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_builder_assist'],
      summary: 'Assist server warming access point',
      operationId: 'assistV1Warm',
    },
  })
  .post('/v1/connector_documentation/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorDocumentationRequestBody',
    response: {
      200: 'ConnectorDocumentationRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_documentation'],
      summary: 'Get the documentation for a connector',
      operationId: 'getConnectorDocumentation',
    },
  })
  .post('/v1/sources/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceCreate',
    response: { 200: 'SourceRead', 422: 'InvalidInputExceptionInfo' },
    detail: { tags: ['source'], summary: 'Create a source', operationId: 'createSource' },
  })
  .post('/v1/sources/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceUpdate',
    response: {
      200: 'SourceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['source'], summary: 'Update a source', operationId: 'updateSource' },
  })
  .post('/v1/sources/partial_update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PartialSourceUpdate',
    response: {
      200: 'SourceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source'],
      summary: 'Partially update a source',
      operationId: 'partialUpdateSource',
    },
  })
  .post('/v1/sources/upgrade_version', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceIdRequestBody',
    response: { 204: t.Void(), 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['source'],
      summary: 'Upgrade a source to the latest version',
      operationId: 'upgradeSourceVersion',
    },
  })
  .post('/v1/sources/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActorListCursorPaginatedRequestBody',
    response: {
      200: 'SourceReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source'],
      summary: 'List sources for workspace',
      description: 'List sources for workspace. Does not return deleted sources.',
      operationId: 'listSourcesForWorkspace',
    },
  })
  .post('/v1/sources/list_paginated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ListResourcesForWorkspacesRequestBody',
    response: {
      200: 'SourceReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source'],
      summary: 'List sources for workspace',
      description: 'List sources for workspace. Does not return deleted sources. Paginated.',
      operationId: 'listSourcesForWorkspacePaginated',
    },
  })
  .post('/v1/sources/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceIdRequestBody',
    response: {
      200: 'SourceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['source'], summary: 'Get source', operationId: 'getSource' },
  })
  .post('/v1/sources/get_with_metadata', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceIdWithSecretCoordinatesRequestBody',
    response: {
      200: 'SourceReadWithMetadata',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source'],
      summary: 'Get source with metadata',
      operationId: 'getSourceWithMetadata',
    },
  })
  .post('/v1/sources/most_recent_source_actor_catalog', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceIdRequestBody',
    response: {
      200: 'ActorCatalogWithUpdatedAt',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source'],
      summary: 'Get most recent ActorCatalog for source',
      operationId: 'getMostRecentSourceActorCatalog',
    },
  })
  .post('/v1/sources/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceSearch',
    response: { 200: 'SourceReadList', 422: 'InvalidInputExceptionInfo' },
    detail: { tags: ['source'], summary: 'Search sources', operationId: 'searchSources' },
  })
  .post('/v1/sources/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['source'], summary: 'Delete a source', operationId: 'deleteSource' },
  })
  .get('/v1/workspaces/:workspaceId/skills/docs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getWorkspaceSkillDocsParams,
    query: V1Model.getWorkspaceSkillDocsQuery,
    response: {
      200: 'SkillDocsResponse',
      401: 'SourceExecuteProblem',
      403: 'SourceExecuteProblem',
      404: 'SourceExecuteProblem',
      422: 'SourceExecuteProblem',
      502: 'SourceExecuteProblem',
      503: 'SourceExecuteProblem',
      504: 'SourceExecuteProblem',
    },
    detail: {
      tags: ['workspace'],
      summary: 'Read connector skill documentation',
      description:
        'Cloud-only connector documentation. Requires workspace reader access and enabled agent access.',
      operationId: 'getWorkspaceSkillDocs',
    },
  })
  .post('/v1/destinations/:destinationId/execute', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.executeDestinationParams,
    body: 'DestinationExecuteRequest',
    response: {
      200: 'DestinationExecuteResponse',
      401: 'SourceExecuteProblem',
      403: 'SourceExecuteProblem',
      404: 'SourceExecuteProblem',
      405: 'SourceExecuteProblem',
      413: 'SourceExecuteProblem',
      422: 'SourceExecuteProblem',
      502: 'SourceExecuteProblem',
      503: 'SourceExecuteProblem',
      504: 'SourceExecuteProblem',
    },
    detail: {
      tags: ['destination_execution'],
      summary: 'Execute a read-only destination SQL query',
      description:
        'Cloud-only sql_select execution for an enabled destination. Requires workspace reader access.',
      operationId: 'executeDestination',
    },
  })
  .post('/v1/sources/:sourceId/execute', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.executeSourceParams,
    body: 'SourceExecuteRequest',
    response: {
      200: 'SourceExecuteResponse',
      401: 'SourceExecuteProblem',
      403: 'SourceExecuteProblem',
      404: 'SourceExecuteProblem',
      413: 'SourceExecuteProblem',
      422: 'SourceExecuteProblem',
      502: 'SourceExecuteProblem',
      503: 'SourceExecuteProblem',
      504: 'SourceExecuteProblem',
    },
    detail: {
      tags: ['source_execution'],
      summary: 'Execute a read-only source action',
      description:
        'Executes a supported JSON-only direct read for an explicitly enabled Cloud source. Available entities, actions and parameters depend on the source connector. Describe, writes, downloads, streaming and Context Store operations are not supported. Controlled Cloud-only availability; this operation is unavailable (503) until the execution backend is configured. This route is not exposed in non-Cloud deployments. Requires reader access to the source workspace. An organization administrator must enable the Context layer for the organization and workspace, and the source must be enabled for agent access. Semantic-search indexing is not required. Requests are limited to 64 KiB and responses to 1 MiB. Production activation is coordinated separately.',
      operationId: 'executeSource',
    },
  })
  .post('/v1/sources/check_connection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceIdRequestBody',
    response: {
      200: 'CheckConnectionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source'],
      summary: 'Check connection to the source',
      operationId: 'checkConnectionToSource',
    },
  })
  .post('/v1/sources/check_connection_for_update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceUpdate',
    response: {
      200: 'CheckConnectionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source'],
      summary: 'Check connection for a proposed update to a source',
      operationId: 'checkConnectionToSourceForUpdate',
    },
  })
  .post('/v1/sources/discover_schema', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceDiscoverSchemaRequestBody',
    response: {
      200: 'SourceDiscoverSchemaRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source'],
      summary: 'Discover the schema catalog of the source',
      operationId: 'discoverSchemaForSource',
    },
  })
  .post('/v1/sources/apply_schema_changes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceAutoPropagateChange',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source'],
      summary:
        'Auto propagate the change on a catalog to a catalog saved in the DB. It will fetch all the connections linked to a source id and apply the provided diff to their catalog.',
      operationId: 'applySchemaChangeForSource',
    },
  })
  .post('/v1/sources/write_discover_catalog_result', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceDiscoverSchemaWriteRequestBody',
    response: { 200: 'DiscoverCatalogResult' },
    detail: {
      tags: ['source', 'internal'],
      summary:
        'Should only be called from job pods, to write result from discover activity back to DB.',
      operationId: 'writeDiscoverCatalogResult',
    },
  })
  .post('/v1/destinations/write_discover_catalog_result', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationDiscoverSchemaWriteRequestBody',
    response: { 200: 'DiscoverCatalogResult' },
    detail: {
      tags: ['destination', 'internal'],
      summary:
        'Should only be called from job pods, to write result from destination discover activity back to DB.',
      operationId: 'writeDestinationDiscoverCatalogResult',
    },
  })
  .post('/v1/destination_definitions/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationDefinitionUpdate',
    response: {
      200: 'DestinationDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_definition'],
      summary: 'Update destinationDefinition',
      operationId: 'updateDestinationDefinition',
    },
  })
  .post('/v1/destination_definitions/list', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DestinationDefinitionReadList' },
    detail: {
      tags: ['destination_definition'],
      summary:
        'List all the destinationDefinitions the current Airbyte deployment is configured to use',
      operationId: 'listDestinationDefinitions',
    },
  })
  .post('/v1/destination_definitions/list_latest', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DestinationDefinitionReadList' },
    detail: {
      tags: ['destination_definition'],
      summary: 'List the latest destinationDefinitions Airbyte supports',
      description: 'Guaranteed to retrieve the latest information on supported destinations.',
      operationId: 'listLatestDestinationDefinitions',
    },
  })
  .post('/v1/destination_definitions/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationDefinitionIdRequestBody',
    response: {
      200: 'DestinationDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_definition'],
      summary: 'Get destinationDefinition',
      operationId: 'getDestinationDefinition',
    },
  })
  .post('/v1/destination_definitions/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationDefinitionIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_definition'],
      summary: 'Delete a destination definition',
      operationId: 'deleteDestinationDefinition',
    },
  })
  .post('/v1/destination_definitions/list_private', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: { 200: 'PrivateDestinationDefinitionReadList' },
    detail: {
      tags: ['destination_definition'],
      summary:
        "List all private, non-custom destinationDefinitions, and for each indicate whether the given workspace has a grant for using the definition. Used by admins to view and modify a given workspace's grants.",
      operationId: 'listPrivateDestinationDefinitions',
    },
  })
  .post('/v1/destination_definitions/list_for_workspace', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdActorDefinitionRequestBody',
    response: { 200: 'DestinationDefinitionReadList' },
    detail: {
      tags: ['destination_definition'],
      summary: 'List all the destinationDefinitions the given workspace is configured to use',
      operationId: 'listDestinationDefinitionsForWorkspace',
    },
  })
  .post('/v1/destination_definitions/list_enterprise_stubs_for_workspace', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: { 200: 'EnterpriseConnectorStubsReadList' },
    detail: {
      tags: ['destination_definition'],
      summary: 'List all enterprise destination connector stubs for a specified workspace.',
      operationId: 'listEnterpriseDestinationStubsForWorkspace',
    },
  })
  .post('/v1/destination_definitions/create_custom', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomDestinationDefinitionCreate',
    response: { 200: 'DestinationDefinitionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['destination_definition'],
      summary: 'Creates a custom destinationDefinition for the given workspace',
      operationId: 'createCustomDestinationDefinition',
    },
  })
  .post('/v1/destination_definitions/get_for_workspace', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationDefinitionIdWithWorkspaceId',
    response: {
      200: 'DestinationDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_definition'],
      summary: 'Get a destinationDefinition that is configured for the given workspace',
      operationId: 'getDestinationDefinitionForWorkspace',
    },
  })
  .post('/v1/destination_definitions/get_for_scope', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActorDefinitionIdWithScope',
    response: {
      200: 'DestinationDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_definition'],
      summary: 'Get a destinationDefinition that is configured for the given scope',
      operationId: 'getDestinationDefinitionForScope',
    },
  })
  .post('/v1/destination_definitions/grant_definition', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActorDefinitionIdWithScope',
    response: {
      200: 'PrivateDestinationDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_definition'],
      summary:
        'grant a private, non-custom destinationDefinition to a given workspace or organization',
      operationId: 'grantDestinationDefinition',
    },
  })
  .post('/v1/destination_definitions/revoke_definition', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActorDefinitionIdWithScope',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_definition'],
      summary:
        'revoke a grant to a private, non-custom destinationDefinition from a given workspace or organization',
      operationId: 'revokeDestinationDefinition',
    },
  })
  .post('/v1/actor_definition_versions/get_for_destination', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationIdRequestBody',
    response: { 200: 'ActorDefinitionVersionRead', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['actor_definition_version'],
      summary: 'Get actor definition version for a destination.',
      operationId: 'getActorDefinitionVersionForDestinationId',
    },
  })
  .post('/v1/destination_definition_specifications/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationDefinitionIdWithWorkspaceId',
    response: {
      200: 'DestinationDefinitionSpecificationRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_definition_specification'],
      summary: 'Get specification for a destinationDefinition',
      operationId: 'getDestinationDefinitionSpecification',
    },
  })
  .post('/v1/destination_definition_specifications/get_for_destination', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationIdRequestBody',
    response: {
      200: 'DestinationDefinitionSpecificationRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_definition_specification'],
      summary: 'Get specification for a destination',
      operationId: 'getSpecificationForDestinationId',
    },
  })
  .post('/v1/destinations/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationCreate',
    response: { 200: 'DestinationRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['destination'],
      summary: 'Create a destination',
      operationId: 'createDestination',
    },
  })
  .post('/v1/destinations/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationUpdate',
    response: { 200: 'DestinationRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['destination'],
      summary: 'Update a destination',
      operationId: 'updateDestination',
    },
  })
  .post('/v1/destinations/partial_update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PartialDestinationUpdate',
    response: { 200: 'DestinationRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['destination'],
      summary: 'Update a destination partially',
      operationId: 'partialUpdateDestination',
    },
  })
  .post('/v1/destinations/upgrade_version', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationIdRequestBody',
    response: { 204: t.Void(), 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['destination'],
      summary: 'Upgrade a destination to the latest version',
      operationId: 'upgradeDestinationVersion',
    },
  })
  .post('/v1/destinations/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActorListCursorPaginatedRequestBody',
    response: {
      200: 'DestinationReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination'],
      summary: 'List configured destinations for a workspace',
      operationId: 'listDestinationsForWorkspace',
    },
  })
  .post('/v1/destinations/list_paginated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ListResourcesForWorkspacesRequestBody',
    response: {
      200: 'DestinationReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination'],
      summary: 'List configured destinations for a workspace. Pginated',
      operationId: 'listDestinationsForWorkspacesPaginated',
    },
  })
  .post('/v1/destinations/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationIdRequestBody',
    response: {
      200: 'DestinationRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination'],
      summary: 'Get configured destination',
      operationId: 'getDestination',
    },
  })
  .post('/v1/destinations/discover_schema', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationDiscoverSchemaRequestBody',
    response: {
      200: 'DestinationDiscoverRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination'],
      summary: 'Discover the catalog for a destination',
      operationId: 'discoverCatalogForDestination',
    },
  })
  .post('/v1/destinations/get_catalog_for_connection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'DestinationDiscoverRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination'],
      summary: 'Get the destination catalog for a connection',
      operationId: 'getCatalogForConnection',
    },
  })
  .post('/v1/destinations/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationSearch',
    response: { 200: 'DestinationReadList', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['destination'],
      summary: 'Search destinations',
      operationId: 'searchDestinations',
    },
  })
  .post('/v1/destinations/check_connection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationIdRequestBody',
    response: {
      200: 'CheckConnectionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination'],
      summary: 'Check connection to the destination',
      operationId: 'checkConnectionToDestination',
    },
  })
  .post('/v1/destinations/check_connection_for_update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationUpdate',
    response: {
      200: 'CheckConnectionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination'],
      summary: 'Check connection for a proposed update to a destination',
      operationId: 'checkConnectionToDestinationForUpdate',
    },
  })
  .post('/v1/destinations/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination'],
      summary: 'Delete the destination',
      operationId: 'deleteDestination',
    },
  })
  .post('/v1/connections/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionCreate',
    response: { 200: 'ConnectionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['connection'],
      summary: 'Create a connection between a source and a destination',
      operationId: 'createConnection',
    },
  })
  .post('/v1/connections/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionUpdate',
    response: { 200: 'ConnectionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['connection'],
      summary: 'Update a connection',
      description:
        "Apply a patch-style update to a connection. Only fields present on the update request body will be updated.\nNote that if a catalog is present in the request body, the connection's entire catalog will be replaced\nwith the catalog from the request. This means that to modify a single stream, the entire new catalog\ncontaining the updated stream needs to be sent.\n",
      operationId: 'updateConnection',
    },
  })
  .post('/v1/connections/update_with_reason', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionUpdateWithReason',
    response: { 200: 'ConnectionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['connection'],
      summary: 'Update a connection with reason',
      operationId: 'updateConnectionWithReason',
    },
  })
  .post('/v1/connections/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: {
      200: 'ConnectionReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Returns all connections for a workspace.',
      description: 'List connections for workspace. Does not return deleted connections.',
      operationId: 'listConnectionsForWorkspace',
    },
  })
  .post('/v1/connections/list_paginated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ListConnectionsForWorkspacesRequestBody',
    response: {
      200: 'ConnectionReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Returns all connections for a workspace. Paginated.',
      description:
        'List connections for workspace. Does not return deleted connections. Paginated.',
      operationId: 'listConnectionsForWorkspacesPaginated',
    },
  })
  .post('/v1/connections/list_all', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: {
      200: 'ConnectionReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Returns all connections for a workspace, including deleted connections.',
      description: 'List connections for workspace, including deleted connections.',
      operationId: 'listAllConnectionsForWorkspace',
    },
  })
  .post('/v1/connections/status', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionStatusesRequestBody',
    response: {
      200: 'ConnectionStatusesRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Get the status of multiple connections',
      operationId: 'getConnectionStatuses',
    },
  })
  .post('/v1/connections/sync_progress', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'ConnectionSyncProgressRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Get progress information of the current sync of a connection',
      operationId: 'getConnectionSyncProgress',
    },
  })
  .post('/v1/connections/history/uptime', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionUptimeHistoryRequestBody',
    response: {
      200: 'ConnectionUptimeHistoryRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Get the uptime history of a connection',
      operationId: 'getConnectionUptimeHistory',
    },
  })
  .post('/v1/connections/history/data', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionDataHistoryRequestBody',
    response: {
      200: 'ConnectionUptimeHistoryRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Get the data history of a connection',
      operationId: 'getConnectionDataHistory',
    },
  })
  .post('/v1/connections/stream_history', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionStreamHistoryRequestBody',
    response: {
      200: 'ConnectionStreamHistoryRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Get the history of a connection',
      operationId: 'getConnectionStreamHistory',
    },
  })
  .post('/v1/connections/events/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionEventIdRequestBody',
    response: {
      200: 'ConnectionEventWithDetails',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Get a single event (including details) in a connection by given event ID',
      operationId: 'getConnectionEvent',
    },
  })
  .post('/v1/connections/events/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionEventsRequestBody',
    response: {
      200: 'ConnectionEventList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'List most recent events in a connection (optional filters may apply)',
      operationId: 'listConnectionEvents',
    },
  })
  .post('/v1/connections/events/list_minimal', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionEventsListMinimalRequestBody',
    response: {
      200: 'ConnectionEventListMinimal',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'List all events in a given time span in a minimal representation',
      operationId: 'listConnectionEventsMinimal',
    },
  })
  .post('/v1/connections/events/backfill', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionEventsBackfillRequestBody',
    response: {
      200: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Backfill events for a connection',
      operationId: 'backfillConnectionEvents',
    },
  })
  .post('/v1/connections/events/list_for_job', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobIdRequestBody',
    response: {
      200: 'ConnectionEventList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'List all connection events for a given job',
      operationId: 'listConnectionEventsForJob',
    },
  })
  .post('/v1/connections/last_job_per_stream', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionLastJobPerStreamRequestBody',
    response: {
      200: 'ConnectionLastJobPerStreamRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary:
        'Get a summary of the last completed job for each indicated stream in the connection.',
      operationId: 'getConnectionLastJobPerStream',
    },
  })
  .post('/v1/connections/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'ConnectionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['connection'], summary: 'Get a connection', operationId: 'getConnection' },
  })
  .post('/v1/connections/getForJob', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionAndJobIdRequestBody',
    response: {
      200: 'ConnectionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Get a connection for a given jobId',
      operationId: 'getConnectionForJob',
    },
  })
  .post('/v1/connections/list_by_actor_definition', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActorDefinitionRequestBody',
    response: {
      200: 'ConnectionReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'List all connections that use the provided actor definition',
      operationId: 'listConnectionsByActorDefinition',
    },
  })
  .post('/v1/connections/apply_schema_changes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionAutoPropagateSchemaChange',
    response: {
      204: 'ConnectionAutoPropagateResult',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary:
        'Auto propagate the change on a catalog to a catalog saved in the DB for the given connection.',
      operationId: 'applySchemaChangeForConnection',
    },
  })
  .post('/v1/connections/postprocess_discovered_catalog', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PostprocessDiscoveredCatalogRequestBody',
    response: {
      200: 'PostprocessDiscoveredCatalogResult',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary:
        'Generate the diff between stored catalog for the connection and catalog provided and postprocess as necessary',
      operationId: 'postprocessDiscoveredCatalogForConnection',
    },
  })
  .post('/v1/connections/get_context', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'ConnectionContextRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Retrieves the domain ids for all objects related to a connection.',
      operationId: 'getConnectionContext',
    },
  })
  .post('/v1/state/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'ConnectionState',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['state'],
      summary: 'Fetch the current state for a connection.',
      operationId: 'getState',
    },
  })
  .post('/v1/state/create_or_update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionStateCreateOrUpdate',
    response: {
      200: 'ConnectionState',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['state', 'internal'],
      summary: 'Create or update the state for a connection.',
      operationId: 'createOrUpdateState',
    },
  })
  .post('/v1/state/create_or_update_safe', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionStateCreateOrUpdate',
    response: {
      200: 'ConnectionState',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
      423: 'KnownExceptionInfo',
    },
    detail: {
      tags: ['state'],
      summary:
        'Create or update the state for a connection. Throws error if a sync is currently running when this is called.',
      operationId: 'createOrUpdateStateSafe',
    },
  })
  .post('/v1/connections/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionSearch',
    response: { 200: 'ConnectionReadList', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['connection'],
      summary: 'Search connections',
      operationId: 'searchConnections',
    },
  })
  .post('/v1/connections/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Delete a connection',
      operationId: 'deleteConnection',
    },
  })
  .post('/v1/connections/sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'JobInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Trigger a manual sync of the connection',
      operationId: 'syncConnection',
    },
  })
  .post('/v1/connections/reset', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'JobInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary:
        'Reset the data for the connection. Deletes data generated by the connection in the destination. Resets any cursors back to initial state.',
      operationId: 'resetConnection',
    },
  })
  .post('/v1/connections/clear', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'JobInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary:
        'Clear the data for the connection. Deletes data generated by the connection in the destination. Clear any cursors back to initial state.',
      operationId: 'clearConnection',
    },
  })
  .post('/v1/connections/auto_disable', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: { 200: 'InternalOperationResult', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['connection', 'internal'],
      summary:
        'Sets connection to inactive if it has met any of the auto-disable conditions (i.e. it hits the max number of consecutive job failures or if it hits the max number of days with only failed jobs). Additionally, notifications will be sent if a connection is disabled or warned if it has reached halfway to disable limits. This endpoint is only able to inactivate connections with more than one non-cancelled job.\n',
      operationId: 'autoDisableConnection',
    },
  })
  .post('/v1/connections/clear/stream', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionStreamRequestBody',
    response: {
      200: 'JobInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary:
        'Clear the data for a specific stream in the connection. Deletes data generated by the stream in the destination. Clear any cursors back to initial state.',
      operationId: 'clearConnectionStream',
    },
  })
  .post('/v1/connections/reset/stream', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionStreamRequestBody',
    response: {
      200: 'JobInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary:
        'Reset the data for a specific stream in the connection. Deletes data generated by the stream in the destination. Resets any cursors back to initial state.',
      operationId: 'resetConnectionStream',
    },
  })
  .post('/v1/connections/refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionStreamRefreshRequestBody',
    response: {
      200: 'JobReadResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary:
        'refresh the data for specific streams in the connection. If no stream is specify or the list of stream is empy, all the streams will be refreshed. Resets any cursors back to initial state.',
      operationId: 'refreshConnectionStream',
    },
  })
  .post('/v1/operations/check', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OperatorConfiguration',
    response: { 200: 'CheckOperationRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['operation'],
      summary: 'Check if an operation to be created is valid',
      operationId: 'checkOperation',
    },
  })
  .post('/v1/operations/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OperationCreate',
    response: { 200: 'OperationRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['operation'],
      summary: 'Create an operation to be applied as part of a connection pipeline',
      operationId: 'createOperation',
    },
  })
  .post('/v1/operations/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OperationUpdate',
    response: { 200: 'OperationRead', 422: 'InvalidInputExceptionInfo' },
    detail: { tags: ['operation'], summary: 'Update an operation', operationId: 'updateOperation' },
  })
  .post('/v1/operations/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'OperationReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['operation'],
      summary: 'Returns all operations for a connection.',
      description: 'List operations for connection.',
      operationId: 'listOperationsForConnection',
    },
  })
  .post('/v1/operations/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OperationIdRequestBody',
    response: {
      200: 'OperationRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['operation'], summary: 'Returns an operation', operationId: 'getOperation' },
  })
  .post('/v1/operations/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OperationIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['operation'], summary: 'Delete an operation', operationId: 'deleteOperation' },
  })
  .post('/v1/scheduler/sources/check_connection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceCoreConfig',
    response: { 200: 'CheckConnectionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['scheduler'],
      summary: 'Run check connection for a given source configuration',
      operationId: 'executeSourceCheckConnection',
    },
  })
  .post('/v1/scheduler/sources/discover_schema', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceCoreConfig',
    response: { 200: 'SourceDiscoverSchemaRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['scheduler'],
      summary: 'Run discover schema for a saved source using its configuration',
      description:
        'The sourceId must identify a saved source because the discovery result is written back for that source.',
      operationId: 'executeSourceDiscoverSchema',
    },
  })
  .post('/v1/scheduler/destinations/check_connection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationCoreConfig',
    response: { 200: 'CheckConnectionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['scheduler'],
      summary: 'Run check connection for a given destination configuration',
      operationId: 'executeDestinationCheckConnection',
    },
  })
  .post('/v1/source_oauths/oauth_params/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetInstancewideSourceOauthParamsRequestBody',
    response: { 200: t.Void(), 400: 'KnownExceptionInfo', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['source_oauth'],
      summary:
        "Sets instancewide variables to be used for the oauth flow when creating this source. When set, these variables will be injected into a connector's configuration before any interaction with the connector image itself. This enables running oauth flows with consistent variables e.g: the company's Google Ads developer_token, client_id, and client_secret without the user having to know about these variables.\n",
      operationId: 'setInstancewideSourceOauthParams',
    },
  })
  .post('/v1/source_oauths/get_consent_url', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceOauthConsentRequest',
    response: {
      200: 'OAuthConsentRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_oauth'],
      summary:
        'Given a source connector definition ID, return the URL to the consent screen where to redirect the user to.',
      operationId: 'getSourceOAuthConsent',
    },
  })
  .post('/v1/source_oauths/get_embedded_consent_url', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmbeddedSourceOauthConsentRequest',
    response: {
      200: 'OAuthConsentRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_oauth'],
      summary:
        'Given a source connector definition ID, return the URL to the consent screen where to redirect the user to. This endpoint is specific for the embedded widget, and does not allow configuring the oAuthInputConfiguration for security purposes.',
      operationId: 'getEmbeddedSourceOAuthConsent',
    },
  })
  .post('/v1/connector_builder_projects/get_oauth_consent_url', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BuilderProjectOauthConsentRequest',
    response: {
      200: 'OAuthConsentRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_builder_project'],
      summary:
        'Given a connector builder project ID, return the URL to the consent screen where to redirect the user to.',
      operationId: 'getConnectorBuilderProjectOAuthConsent',
    },
  })
  .post('/v1/source_oauths/complete_oauth', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompleteSourceOauthRequest',
    response: {
      200: 'CompleteOAuthResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_oauth'],
      summary: 'Given a source def ID generate an access/refresh token etc.',
      operationId: 'completeSourceOAuth',
    },
  })
  .post('/v1/connector_builder_projects/complete_oauth', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompleteConnectorBuilderProjectOauthRequest',
    response: {
      200: 'CompleteOAuthResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_builder_project'],
      summary: 'Given a builder project Id generate an access/refresh token etc.',
      operationId: 'completeConnectorBuilderProjectOauth',
    },
  })
  .post('/v1/source_oauths/revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RevokeSourceOauthTokensRequest',
    response: { 200: t.Void(), 400: 'KnownExceptionInfo', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['source_oauth'],
      summary: 'Given a source definition ID and workspace ID revoke access/refresh token etc.',
      operationId: 'revokeSourceOAuthTokens',
    },
  })
  .post('/v1/source_oauths/get_scopes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceOAuthScopesRequest',
    response: {
      200: 'SourceOAuthScopesRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_oauth'],
      summary: 'Given a source connector definition ID, return the default OAuth scopes.',
      operationId: 'getSourceOAuthScopes',
    },
  })
  .post('/v1/destination_oauths/get_consent_url', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationOauthConsentRequest',
    response: {
      200: 'OAuthConsentRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_oauth'],
      summary:
        'Given a destination connector definition ID, return the URL to the consent screen where to redirect the user to.',
      operationId: 'getDestinationOAuthConsent',
    },
  })
  .post('/v1/destination_oauths/complete_oauth', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompleteDestinationOAuthRequest',
    response: {
      200: 'CompleteOAuthResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_oauth'],
      summary: 'Given a destination def ID generate an access/refresh token etc.',
      operationId: 'completeDestinationOAuth',
    },
  })
  .post('/v1/destination_oauths/oauth_params/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetInstancewideDestinationOauthParamsRequestBody',
    response: { 200: t.Void(), 400: 'KnownExceptionInfo', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['destination_oauth'],
      summary:
        "Sets instancewide variables to be used for the oauth flow when creating this destination. When set, these variables will be injected into a connector's configuration before any interaction with the connector image itself. This enables running oauth flows with consistent variables e.g: the company's Google Ads developer_token, client_id, and client_secret without the user having to know about these variables.\n",
      operationId: 'setInstancewideDestinationOauthParams',
    },
  })
  .post('/v1/web_backend/check_updates', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WebBackendCheckUpdatesRead' },
    detail: {
      tags: ['web_backend'],
      summary: 'Returns a summary of source and destination definitions that could be updated.',
      operationId: 'webBackendCheckUpdates',
    },
  })
  .post('/v1/web_backend/mappers/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebBackendValidateMappersRequestBody',
    response: { 200: 'WebBackendValidateMappersResponse' },
    detail: {
      tags: ['web_backend'],
      summary: "Validates a draft set of mappers against a connection's configured streams",
      operationId: 'webBackendValidateMappers',
    },
  })
  .post('/v1/web_backend/connections/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebBackendConnectionListRequestBody',
    response: {
      200: 'WebBackendConnectionReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['web_backend'],
      summary: 'Returns all non-deleted connections for a workspace.',
      operationId: 'webBackendListConnectionsForWorkspace',
    },
  })
  .post('/v1/web_backend/connections/status_counts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: {
      200: 'WebBackendConnectionStatusCounts',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['web_backend'],
      summary: 'Returns aggregated connection status counts for a workspace.',
      operationId: 'webBackendGetConnectionStatusCounts',
    },
  })
  .post('/v1/web_backend/connections/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebBackendConnectionRequestBody',
    response: {
      200: 'WebBackendConnectionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['web_backend'],
      summary: 'Get a connection',
      operationId: 'webBackendGetConnection',
    },
  })
  .post('/v1/web_backend/connections/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebBackendConnectionCreate',
    response: { 200: 'WebBackendConnectionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['web_backend'],
      summary: 'Create a connection',
      operationId: 'webBackendCreateConnection',
    },
  })
  .post('/v1/web_backend/connections/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebBackendConnectionUpdate',
    response: { 200: 'WebBackendConnectionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['web_backend'],
      summary: 'Update a connection',
      description:
        "Apply a patch-style update to a connection. Only fields present on the update request body will be updated.\nAny operations that lack an ID will be created. Then, the newly created operationId will be applied to the\nconnection along with the rest of the operationIds in the request body.\nApply a patch-style update to a connection. Only fields present on the update request body will be updated.\nNote that if a catalog is present in the request body, the connection's entire catalog will be replaced\nwith the catalog from the request. This means that to modify a single stream, the entire new catalog\ncontaining the updated stream needs to be sent.\n",
      operationId: 'webBackendUpdateConnection',
    },
  })
  .post('/v1/web_backend/describe_cron_expression', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebBackendDescribeCronExpressionRequestBody',
    response: { 200: 'WebBackendCronExpressionDescription', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['web_backend'],
      summary: 'Returns a human-readable description of a CronTrigger expression',
      description:
        'Pass a Quartz CronTrigger expression to be validated and turned into a human-readable description.',
      operationId: 'webBackendDescribeCronExpression',
    },
  })
  .post('/v1/web_backend/state/get_type', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'ConnectionStateType',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['web_backend'],
      summary: 'Fetch the current state type for a connection.',
      operationId: 'getStateType',
    },
  })
  .post('/v1/web_backend/workspace/state', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebBackendWorkspaceState',
    response: {
      200: 'WebBackendWorkspaceStateResult',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['web_backend'],
      summary: 'Returns the current state of a workspace',
      operationId: 'webBackendGetWorkspaceState',
    },
  })
  .get('/v1/web_backend/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WebappConfigResponse', 401: t.Void() },
    detail: {
      tags: ['web_backend'],
      summary: 'Fetch webapp configuration',
      operationId: 'getWebappConfig',
    },
  })
  .post('/v1/jobs/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobCreate',
    response: {
      200: 'JobInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['jobs', 'internal'],
      summary:
        'Creates a new job for a given connection. If the connection already has a non-terminal job, that job is returned and no new job is created.',
      operationId: 'createJob',
    },
  })
  .post('/v1/jobs/job_success_with_attempt_number', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.jobSuccessWithAttemptNumberBody,
    response: { 200: 'InternalOperationResult' },
    detail: {
      tags: ['jobs', 'attempt', 'internal'],
      summary: 'For worker to mark an attempt as successful.',
      operationId: 'jobSuccessWithAttemptNumber',
    },
  })
  .post('/v1/jobs/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobListRequestBody',
    response: {
      200: 'JobReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['jobs'],
      summary:
        'Returns recent jobs for a connection. Jobs are returned in descending order by createdAt.',
      operationId: 'listJobsFor',
    },
  })
  .post('/v1/jobs/list_for_workspaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobListForWorkspacesRequestBody',
    response: {
      200: 'JobReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['jobs'],
      summary:
        'Returns recent jobs for a connection. Jobs are returned in descending order by createdAt.',
      operationId: 'listJobsForWorkspaces',
    },
  })
  .post('/v1/jobs/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobIdRequestBody',
    response: {
      200: 'JobInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['jobs'], summary: 'Get information about a job', operationId: 'getJobInfo' },
  })
  .post('/v1/jobs/get_last_replication_job', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'JobOptionalRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['jobs'],
      summary: 'Get the latest job not including the cancel jobs.',
      operationId: 'getLastReplicationJob',
    },
  })
  .post('/v1/jobs/get_last_replication_job_with_cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'JobOptionalRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['jobs', 'internal'],
      summary:
        "Get the latest job including the cancel jobs. This is used for scheduling in order to make sure that we don't immediately start a new job after a cancel.",
      operationId: 'getLastReplicationJobWithCancel',
    },
  })
  .post('/v1/jobs/get_without_logs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobIdRequestBody',
    response: {
      200: 'JobInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['jobs'],
      summary: 'Get information about a job excluding logs',
      operationId: 'getJobInfoWithoutLogs',
    },
  })
  .post('/v1/jobs/get_light', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobIdRequestBody',
    response: {
      200: 'JobInfoLightRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['jobs'],
      summary: 'Get information about a job excluding attempt info and logs',
      operationId: 'getJobInfoLight',
    },
  })
  .post('/v1/jobs/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobIdRequestBody',
    response: {
      200: 'JobInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['jobs'], summary: 'Cancels a job', operationId: 'cancelJob' },
  })
  .post('/v1/jobs/get_debug_info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobIdRequestBody',
    response: {
      200: 'JobDebugInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['jobs'],
      summary: 'Gets all information needed to debug this job',
      operationId: 'getJobDebugInfo',
    },
  })
  .post('/v1/jobs/get_input', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SyncInput',
    response: { 200: 'SyncJobInputRead', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['jobs', 'internal'],
      summary: 'Get the job input in order to be able to start a synchronization.',
      operationId: 'getJobInput',
    },
  })
  .post('/v1/jobs/fail_non_terminal', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: { 204: t.Void() },
    detail: {
      tags: ['jobs', 'internal'],
      summary: 'Fails all non-terminal jobs for a connection',
      operationId: 'failNonTerminalJobs',
    },
  })
  .post('/v1/jobs/reportJobStart', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.reportJobStartBody,
    response: { 200: 'InternalOperationResult' },
    detail: {
      tags: ['jobs', 'internal'],
      summary: 'For worker to report when a job starts.',
      operationId: 'reportJobStart',
    },
  })
  .post('/v1/jobs/setJobQueued', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.setJobQueuedBody,
    response: { 200: 'InternalOperationResult' },
    detail: {
      tags: ['jobs', 'internal'],
      summary: 'Set a job status to QUEUED when waiting for Data Worker capacity.',
      operationId: 'setJobQueued',
    },
  })
  .post('/v1/jobs/cancelQueuedJob', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.cancelQueuedJobBody,
    response: { 200: 'InternalOperationResult' },
    detail: {
      tags: ['jobs', 'internal'],
      summary: 'Cancel a job that is still queued while waiting for capacity.',
      operationId: 'cancelQueuedJob',
    },
  })
  .post('/v1/jobs/checkDataWorkerCapacity', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.checkDataWorkerCapacityBody,
    response: { 200: 'CheckDataWorkerCapacityRead' },
    detail: {
      tags: ['jobs', 'internal'],
      summary: 'Check and reserve Data Worker capacity for a queued job.',
      operationId: 'checkDataWorkerCapacity',
    },
  })
  .post('/v1/jobs/getWebhookConfig', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getWebhookConfigBody,
    response: { 200: V1Model.getWebhookConfigResponse200 },
    detail: {
      tags: ['jobs', 'internal'],
      summary: 'Get a webhook config for a job.',
      operationId: 'getWebhookConfig',
    },
  })
  .post('/v1/jobs/job_failure', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.jobFailureBody,
    response: { 200: 'InternalOperationResult' },
    detail: {
      tags: ['jobs', 'internal'],
      summary: 'Marks a job as failed',
      operationId: 'jobFailure',
    },
  })
  .post('/v1/jobs/delete_stream_reset_records', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.deleteStreamResetRecordsForJobBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['jobs', 'internal'],
      summary: 'Deletes all stream reset records for the specified job',
      operationId: 'deleteStreamResetRecordsForJob',
    },
  })
  .post('/v1/jobs/explain', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobIdRequestBody',
    response: {
      200: 'JobExplainRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['jobs', 'internal'],
      summary: 'Returns a LLM generated description of the result of a given job',
      operationId: 'explainJob',
    },
  })
  .post('/v1/jobs/evaluate_outlier', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobIdRequestBody',
    response: { 200: 'InternalOperationResult' },
    detail: {
      tags: ['jobs', 'internal'],
      summary: 'evaluate if a job is an outlier',
      operationId: 'evaluateOutlier',
    },
  })
  .post('/v1/jobs/finalize', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobIdRequestBody',
    response: { 200: 'InternalOperationResult' },
    detail: { tags: ['jobs', 'internal'], summary: 'finalizes a job', operationId: 'finalizeJob' },
  })
  .post('/v1/users/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserIdRequestBody',
    response: {
      200: 'UserRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['user'],
      summary: 'Find Airbyte user by internal user ID',
      operationId: 'getUser',
    },
  })
  .post('/v1/users/get_by_auth_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserAuthIdRequestBody',
    response: {
      200: 'UserRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['user'],
      summary: 'Find Airbyte user by auth id',
      operationId: 'getUserByAuthId',
    },
  })
  .post('/v1/users/get_by_email', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserEmailRequestBody',
    response: {
      200: 'UserRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['user'],
      summary: 'Find Airbyte user by email',
      operationId: 'getUserByEmail',
    },
  })
  .post('/v1/users/get_or_create_by_auth_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserAuthIdRequestBody',
    response: {
      200: 'UserGetOrCreateByAuthIdResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['user'],
      summary: 'Find Airbyte user by auth id. If not existed, will create a user.',
      operationId: 'getOrCreateUserByAuthId',
    },
  })
  .post('/v1/users/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserUpdate',
    response: {
      200: 'UserRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['user'], summary: 'Update user state', operationId: 'updateUser' },
  })
  .post('/v1/users/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['user'], summary: 'Deletes a user', operationId: 'deleteUser' },
  })
  .post('/v1/users/list_access_info_by_workspace_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: {
      200: 'WorkspaceUserAccessInfoReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['user'],
      summary: 'List user access info for a particular workspace.',
      operationId: 'listAccessInfoByWorkspaceId',
    },
  })
  .post('/v1/users/list_by_organization_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: { 200: 'OrganizationUserReadList', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['user'],
      summary: 'List all users with permissions of the given org',
      operationId: 'listUsersInOrganization',
    },
  })
  .post('/v1/users/list_instance_admin', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserWithPermissionInfoReadList', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['user'],
      summary:
        'List all users with instance admin permissions. Only instance admin has permission to call this.',
      operationId: 'listInstanceAdminUsers',
    },
  })
  .post('/v1/permissions/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PermissionCreate',
    response: { 200: 'PermissionRead', 422: 'KnownExceptionInfo' },
    detail: {
      tags: ['permission'],
      summary: 'Creates a permission resource',
      operationId: 'createPermission',
    },
  })
  .post('/v1/permissions/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PermissionIdRequestBody',
    response: {
      200: 'PermissionRead',
      403: 'KnownExceptionInfo',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['permission'],
      summary: 'Find a permission by ID',
      operationId: 'getPermission',
    },
  })
  .post('/v1/permissions/check', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PermissionCheckRequest',
    response: {
      200: 'PermissionCheckRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['permission'],
      summary: 'Check permissions for user',
      operationId: 'checkPermissions',
    },
  })
  .post('/v1/permissions/check_multiple_workspaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PermissionsCheckMultipleWorkspacesRequest',
    response: {
      200: 'PermissionCheckRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['permission'],
      summary: 'Check permissions for user across workspaces',
      operationId: 'checkPermissionsAcrossMultipleWorkspaces',
    },
  })
  .post('/v1/permissions/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PermissionUpdate',
    response: {
      204: t.Void(),
      403: 'KnownExceptionInfo',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['permission'],
      summary: 'Updates a permission resource',
      operationId: 'updatePermission',
    },
  })
  .post('/v1/secrets_persistence_config/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SecretPersistenceConfigGetRequestBody',
    response: { 200: 'SecretPersistenceConfig', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['secrets_persistence_config'],
      summary: 'Get secrets persistence config',
      operationId: 'getSecretsPersistenceConfig',
    },
  })
  .post('/v1/secrets_persistence_config/create_or_update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateOrUpdateSecretsPersistenceConfigRequestBody',
    response: { 200: t.Void(), 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['secrets_persistence_config'],
      summary: 'Create or update secrets persistence config',
      operationId: 'createOrUpdateSecretsPersistenceConfig',
    },
  })
  .post('/v1/secret_storage/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SecretStorageCreateRequestBody',
    response: { 200: 'SecretStorageRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['secret_storage'],
      summary: 'Create secret storage',
      operationId: 'createSecretStorage',
    },
  })
  .post('/v1/secret_storage/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SecretStorageListRequestBody',
    response: { 200: 'SecretStorageReadList', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['secret_storage'],
      summary: 'List all secret storages for a given scope',
      operationId: 'listSecretStorage',
    },
  })
  .post('/v1/secret_storage/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SecretStorageIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['secret_storage'],
      summary: 'Delete secret storage by its id',
      operationId: 'deleteSecretStorage',
    },
  })
  .post('/v1/secret_storage/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SecretStorageIdRequestBody',
    response: {
      200: 'SecretStorageRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['secret_storage'],
      summary: 'Get secret storage by its id',
      operationId: 'getSecretStorage',
    },
  })
  .post('/v1/secret_storage/migrate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MigrateSecretStorageRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['secret_storage'],
      summary: 'Migrate from one secret storage to another',
      operationId: 'migrateSecretStorage',
    },
  })
  .post('/v1/permissions/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PermissionIdRequestBody',
    response: {
      204: t.Void(),
      403: 'KnownExceptionInfo',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['permission'],
      summary: 'Deletes a permission resource',
      operationId: 'deletePermission',
    },
  })
  .post('/v1/permissions/delete_user_from_workspace', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PermissionDeleteUserFromWorkspaceRequestBody',
    response: {
      204: t.Void(),
      403: 'KnownExceptionInfo',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['permission'],
      summary: 'Deletes all workspace-level permissions for a particular user and workspace',
      operationId: 'deleteUserFromWorkspace',
    },
  })
  .post('/v1/permissions/list_by_user', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserIdRequestBody',
    response: { 200: 'PermissionReadList', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['permission'],
      summary: 'List permissions a user has access to',
      operationId: 'listPermissionsByUser',
    },
  })
  .get('/v1/health', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthCheckRead' },
    detail: { tags: ['health'], summary: 'Health Check', operationId: 'getHealthCheck' },
  })
  .get('/v1/openapi', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['openapi'],
      summary: 'Returns the openapi specification',
      operationId: 'getOpenApiSpec',
    },
  })
  .post('/v1/attempt/create_new_attempt_number', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createNewAttemptNumberBody,
    response: { 200: V1Model.createNewAttemptNumberResponse200 },
    detail: {
      tags: ['attempt', 'internal'],
      summary: 'For worker to create a new attempt number.',
      operationId: 'createNewAttemptNumber',
    },
  })
  .post('/v1/attempt/save_stream_metadata', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SaveStreamAttemptMetadataRequestBody',
    response: { 200: 'InternalOperationResult' },
    detail: {
      tags: ['attempt', 'internal'],
      summary: 'Save stream level attempt information',
      operationId: 'saveStreamMetadata',
    },
  })
  .post('/v1/attempt/save_stats', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SaveStatsRequestBody',
    response: { 200: 'InternalOperationResult' },
    detail: {
      tags: ['attempt', 'internal'],
      summary: 'For worker to set sync stats of a running attempt.',
      operationId: 'saveStats',
    },
  })
  .post('/v1/attempt/save_sync_config', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SaveAttemptSyncConfigRequestBody',
    response: { 200: 'InternalOperationResult' },
    detail: {
      tags: ['attempt', 'internal'],
      summary: 'For worker to save the AttemptSyncConfig for an attempt.',
      operationId: 'saveSyncConfig',
    },
  })
  .post('/v1/attempt/fail', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.failAttemptBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['attempt', 'internal'],
      summary: 'Fails an attempt with a failure summary and if provided a sync output.',
      operationId: 'failAttempt',
    },
  })
  .post('/v1/attempt/get_combined_stats', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetAttemptStatsRequestBody',
    response: { 200: 'AttemptStats', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['attempt', 'internal'],
      summary: 'For retrieving combined stats for a single attempt',
      operationId: 'getAttemptCombinedStats',
    },
  })
  .post('/v1/attempt/get_for_job', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetAttemptStatsRequestBody',
    response: { 200: 'AttemptInfoRead', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['attempt', 'internal'],
      summary: 'Retrieves an attempt with logs for a job and attempt number.',
      operationId: 'getAttemptForJob',
    },
  })
  .post('/v1/stream_statuses/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StreamStatusListRequestBody',
    response: { 200: 'StreamStatusReadList' },
    detail: {
      tags: ['stream_statuses', 'streams'],
      summary: 'Gets a list of stream statuses filtered by parameters (with AND semantics).',
      operationId: 'getStreamStatuses',
    },
  })
  .post('/v1/stream_statuses/latest_per_run_state', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: { 200: 'StreamStatusReadList' },
    detail: {
      tags: ['stream_statuses', 'streams'],
      summary:
        'Gets a list of the latest stream status for each stream and run state for a connection.',
      operationId: 'getStreamStatusesByRunState',
    },
  })
  .post('/v1/stream_statuses/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StreamStatusCreateRequestBody',
    response: { 201: 'StreamStatusRead' },
    detail: {
      tags: ['stream_statuses', 'streams'],
      summary: 'Creates a stream status.',
      operationId: 'createStreamStatus',
    },
  })
  .post('/v1/stream_statuses/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StreamStatusUpdateRequestBody',
    response: { 200: 'StreamStatusRead', 201: 'StreamStatusRead' },
    detail: {
      tags: ['stream_statuses', 'streams'],
      summary: 'Updates a stream status.',
      operationId: 'updateStreamStatus',
    },
  })
  .get('/v1/instance_configuration', () => { throw new Error('Not implemented') }, {
    response: { 200: 'InstanceConfigurationResponse', 401: t.Void() },
    detail: {
      tags: ['instance_configuration'],
      summary: 'Get instance configuration',
      operationId: 'getInstanceConfiguration',
    },
  })
  .post('/v1/instance_configuration/setup', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InstanceConfigurationSetupRequestBody',
    response: { 200: 'InstanceConfigurationResponse', 401: t.Void() },
    detail: {
      tags: ['instance_configuration'],
      summary: 'Setup an instance with user and organization information.',
      operationId: 'setupInstanceConfiguration',
    },
  })
  .post('/v1/jobs/retry_states/create_or_update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobRetryStateRequestBody',
    response: { 204: t.Void() },
    detail: {
      tags: ['job_retry_states'],
      summary: 'Creates or updates a retry state for a job.',
      operationId: 'createOrUpdate',
    },
  })
  .post('/v1/jobs/retry_states/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobIdRequestBody',
    response: { 200: 'RetryStateRead', 404: 'NotFoundKnownExceptionInfo' },
    detail: { tags: ['job_retry_states'], summary: 'Gets a retry state.', operationId: 'get' },
  })
  .post('/v1/jobs/did_previous_job_succeed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionJobRequestBody',
    response: { 200: 'BooleanRead' },
    detail: {
      tags: ['jobs', 'internal'],
      summary: 'Returns whether the job preceding the specified job succeeded',
      operationId: 'didPreviousJobSucceed',
    },
  })
  .post('/v1/jobs/persist_cancellation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PersistCancelJobRequestBody',
    response: { 204: t.Void() },
    detail: {
      tags: ['jobs', 'internal'],
      summary:
        'Persists the cancellation of a job and kicks off any post processing (e.g notifications).',
      operationId: 'persistJobCancellation',
    },
  })
  .post('/v1/billing/customer_portal', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomerPortalRequestBody',
    response: { 200: 'CustomerPortalRead' },
    detail: {
      tags: ['billing', 'cloud-only'],
      summary: 'Get a link to the customer portal',
      operationId: 'getCustomerPortalLink',
    },
  })
  .post('/v1/billing/backfill_usage', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BillingBackfillUsageRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['billing', 'cloud-only'],
      summary: 'Backfill usage',
      operationId: 'backfillUsage',
    },
  })
  .post('/v1/billing/handle_webhook', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BillingEvent',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['billing', 'cloud-only'],
      summary:
        'Handle an external billing event (ie a webhook from an external payment provider service)',
      operationId: 'handleWebhook',
    },
  })
  .post('/v1/billing/list_invoices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: { 200: 'ListInvoicesRead' },
    detail: {
      tags: ['billing', 'cloud-only'],
      summary: 'Get a list of past invoices of the customer',
      operationId: 'listPastInvoices',
    },
  })
  .post('/v1/billing/payment_information', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: { 200: 'PaymentInformationRead' },
    detail: {
      tags: ['billing', 'cloud-only'],
      summary: 'Get a summary of payment information for a specific organization',
      operationId: 'getPaymentInformation',
    },
  })
  .post('/v1/billing/subscription_info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: { 200: 'OrganizationSubscriptionInfoRead' },
    detail: {
      tags: ['billing', 'cloud-only'],
      summary: "Get the current information about the organization's subscription",
      operationId: 'getSubscriptionInfo',
    },
  })
  .post('/v1/billing/trial_status', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: { 200: 'OrganizationTrialStatusRead' },
    detail: {
      tags: ['billing', 'cloud-only'],
      summary: 'Get the current trial status of an organization',
      operationId: 'getOrganizationTrialStatus',
    },
  })
  .post('/v1/billing/cancel_subscription', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: { 200: 'CancelSubscriptionRead' },
    detail: {
      tags: ['billing', 'cloud-only'],
      summary: 'Schedule canceling the subscription of an organization',
      operationId: 'cancelSubscription',
    },
  })
  .post('/v1/billing/unschedule_cancel_subscription', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: { 204: t.Void() },
    detail: {
      tags: ['billing', 'cloud-only'],
      summary: 'Unschedule a scheduled cancelation of the subscription of an organization',
      operationId: 'unscheduleCancelSubscription',
    },
  })
  .post('/v1/billing/unschedule_plan_change', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: { 204: t.Void() },
    detail: {
      tags: ['billing', 'cloud-only'],
      summary: 'Unschedule a scheduled plan change of the subscription of an organization',
      operationId: 'unschedulePlanChange',
    },
  })
  .post('/v1/billing/disable_delinquent_workspaces', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['billing', 'cloud-only'],
      summary: 'Disable connections in workspaces that are delinquent in payment',
      operationId: 'disableDelinquentWorkspaces',
    },
  })
  .post('/v1/billing/notification_settings/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: { 200: 'BillingNotificationSettingsRead', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['billing_notification_settings', 'billing', 'cloud-only'],
      summary: 'Get the billing notification settings for an organization',
      operationId: 'getBillingNotificationSettings',
    },
  })
  .post('/v1/billing/notification_settings/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BillingNotificationSettingsUpdateRequestBody',
    response: { 200: 'BillingNotificationSettingsRead', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['billing_notification_settings', 'billing', 'cloud-only'],
      summary: 'Create or update the billing notification settings for an organization',
      operationId: 'updateBillingNotificationSettings',
    },
  })
  .get('/v1/organization_payment_config/:organizationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOrganizationPaymentConfigParams,
    response: { 200: 'OrganizationPaymentConfigRead' },
    detail: {
      tags: ['organization_payment_config', 'billing', 'cloud-only', 'admin-api'],
      summary: 'Get an organization payment config',
      operationId: 'getOrganizationPaymentConfig',
    },
  })
  .post('/v1/organization_payment_config', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationPaymentConfigUpdateRequestBody',
    response: { 200: 'OrganizationPaymentConfigRead', 404: t.Void() },
    detail: {
      tags: ['organization_payment_config', 'billing', 'cloud-only', 'admin-api'],
      summary: 'Create or update an organization payment config',
      operationId: 'updateOrganizationPaymentConfig',
    },
  })
  .post('/v1/organization_payment_config/:organizationId/end_grace_period', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.endGracePeriodParams,
    response: { 204: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['organization_payment_config', 'billing', 'cloud-only', 'admin-api'],
      summary: 'End a grace period for an organization',
      operationId: 'endGracePeriod',
    },
  })
  .post('/v1/organizations/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: { 200: 'OrganizationRead', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['organization'],
      summary: 'Get an organization info',
      operationId: 'getOrganization',
    },
  })
  .post('/v1/organizations/get_semantic_search_enablement', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: {
      200: 'OrganizationSemanticSearchEnablementRead',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['organization_semantic_search', 'cloud-only'],
      summary: 'Get organization semantic search enablement',
      description:
        'Read the saved semantic search setting. Requires access to the organization or one of its workspaces.',
      operationId: 'getOrganizationSemanticSearchEnablement',
    },
  })
  .post('/v1/organizations/update_semantic_search_enablement', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationSemanticSearchEnablementUpdateRequestBody',
    response: {
      200: 'OrganizationSemanticSearchEnablementRead',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['organization_semantic_search', 'cloud-only'],
      summary: 'Update organization semantic search enablement',
      description:
        'Organization admins only. Stores the setting without accepting terms, enforcing search access, or deleting indexes.',
      operationId: 'updateOrganizationSemanticSearchEnablement',
    },
  })
  .post('/v1/organizations/onboarding/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationOnboardingStatusUpdateRequestBody',
    response: {
      200: 'OrganizationOnboardingStatusRead',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['organization', 'cloud-only'],
      summary: 'Update the onboarding status of an organization',
      description: 'Requires the organization editor role.',
      operationId: 'updateOrganizationOnboardingStatus',
    },
  })
  .post('/v1/organizations/onboarding/send_mobile_handoff_email', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationOnboardingMobileHandoffEmailRequestBody',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['organization', 'cloud-only'],
      summary: 'Email the current user a link to continue onboarding on a computer',
      description: 'Requires the organization editor role. Sends on every call.',
      operationId: 'sendOnboardingMobileHandoffEmail',
    },
  })
  .post('/v1/organizations/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationCreateRequestBody',
    response: { 201: 'OrganizationRead' },
    detail: {
      tags: ['organization'],
      summary: 'Create an organization',
      operationId: 'createOrganization',
    },
  })
  .post('/v1/organizations/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationUpdateRequestBody',
    response: { 200: 'OrganizationRead', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['organization'],
      summary: 'Update an organization info',
      operationId: 'updateOrganization',
    },
  })
  .post('/v1/organizations/agentic_status', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationAgenticStatusUpdateRequestBody',
    response: { 200: 'OrganizationRead', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['organization', 'cloud-only', 'admin-api'],
      summary: 'Set whether an organization is agentic',
      operationId: 'setOrganizationAgenticStatus',
    },
  })
  .post('/v1/organizations/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: { 204: t.Void(), 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['organization'],
      summary: 'Delete an organization',
      operationId: 'deleteOrganization',
    },
  })
  .post('/v1/organizations/list_by_user_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ListOrganizationsByUserRequestBody',
    response: { 200: 'OrganizationReadList', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['organization'],
      summary:
        'List organizations by a given user id. The function also supports searching by keyword and pagination.',
      operationId: 'listOrganizationsByUser',
    },
  })
  .post('/v1/organizations/get_usage', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationUsageRequestBody',
    response: { 200: 'OrganizationUsageRead', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['organization', 'cloud-only'],
      summary: 'Get usage for an organization',
      operationId: 'getOrganizationUsage',
    },
  })
  .post('/v1/organizations/get_data_worker_usage', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationDataWorkerUsageRequestBody',
    response: { 200: 'OrganizationDataWorkerUsageRead', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['organization'],
      summary: 'Get data worker usage for an organization',
      operationId: 'getOrganizationDataWorkerUsage',
    },
  })
  .post('/v1/organizations/list_summaries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ListOrganizationSummariesRequestBody',
    response: {
      200: 'ListOrganizationSummariesResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['organization'],
      summary:
        'Retrieve a paginated list of organizations with an optional filter, containing a summary of various org data',
      operationId: 'listOrganizationSummaries',
    },
  })
  .post('/v1/organizations/get_organization_info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: {
      200: 'OrganizationInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['organization'],
      summary:
        "Retrieve an organization's basic organization info that is accessible for all organization members.",
      operationId: 'getOrgInfo',
    },
  })
  .post('/v1/groups/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: { 200: 'GroupReadList', 403: 'KnownExceptionInfo', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['group'],
      summary: 'List groups in an organization',
      operationId: 'listGroups',
    },
  })
  .post('/v1/groups/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupIdRequestBody',
    response: {
      200: 'GroupRead',
      403: 'KnownExceptionInfo',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['group'], summary: 'Get a group', operationId: 'getGroup' },
  })
  .post('/v1/groups/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupCreate',
    response: {
      200: 'GroupRead',
      400: t.Void(),
      403: 'KnownExceptionInfo',
      409: t.Void(),
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['group'], summary: 'Create a group', operationId: 'createGroup' },
  })
  .post('/v1/groups/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupUpdate',
    response: {
      200: 'GroupRead',
      400: t.Void(),
      403: 'KnownExceptionInfo',
      404: 'NotFoundKnownExceptionInfo',
      409: t.Void(),
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['group'],
      summary: 'Update a group',
      description:
        'Replaces the mutable fields of the group. Send the whole object: an omitted description is treated as an explicit null and clears the stored description.',
      operationId: 'updateGroup',
    },
  })
  .post('/v1/groups/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupIdRequestBody',
    response: {
      204: t.Void(),
      403: 'KnownExceptionInfo',
      404: 'NotFoundKnownExceptionInfo',
      409: t.Void(),
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['group'], summary: 'Delete a group', operationId: 'deleteGroup' },
  })
  .post('/v1/groups/list_members', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupIdRequestBody',
    response: {
      200: 'GroupMemberReadList',
      403: 'KnownExceptionInfo',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['group'], summary: 'List group members', operationId: 'listGroupMembers' },
  })
  .post('/v1/groups/add_member', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupMemberRequestBody',
    response: {
      200: 'GroupMemberRead',
      403: 'KnownExceptionInfo',
      404: 'NotFoundKnownExceptionInfo',
      409: t.Void(),
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['group'], summary: 'Add a member to a group', operationId: 'addGroupMember' },
  })
  .post('/v1/groups/remove_member', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupMemberRequestBody',
    response: {
      204: t.Void(),
      403: 'KnownExceptionInfo',
      404: 'NotFoundKnownExceptionInfo',
      409: t.Void(),
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['group'],
      summary: 'Remove a member from a group',
      operationId: 'removeGroupMember',
    },
  })
  .post('/v1/group_permissions/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupIdRequestBody',
    response: {
      200: 'GroupPermissionReadList',
      403: 'KnownExceptionInfo',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['group_permission'],
      summary: 'List group permissions',
      operationId: 'listGroupPermissions',
    },
  })
  .post('/v1/group_permissions/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupPermissionCreate',
    response: {
      200: 'GroupPermissionRead',
      400: t.Void(),
      403: 'KnownExceptionInfo',
      404: 'NotFoundKnownExceptionInfo',
      409: t.Void(),
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['group_permission'],
      summary: 'Create a group permission',
      operationId: 'createGroupPermission',
    },
  })
  .post('/v1/group_permissions/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupPermissionIdRequestBody',
    response: {
      204: t.Void(),
      403: 'KnownExceptionInfo',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['group_permission'],
      summary: 'Delete a group permission',
      operationId: 'deleteGroupPermission',
    },
  })
  .post('/v1/domain_verifications/list_pending', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DomainVerificationListResponse', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['domain_verifications', 'internal'],
      summary: 'Get all pending domain verifications',
      description:
        'Internal endpoint to fetch all pending domain verifications for cron processing.',
      operationId: 'listPendingDomainVerifications',
    },
  })
  .post('/v1/domain_verifications/check', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DomainVerificationIdRequestBody',
    response: {
      200: 'DomainVerificationResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['domain_verifications', 'internal'],
      summary: 'Check domain verification',
      description: 'Perform DNS lookup and update verification status.',
      operationId: 'checkDomainVerification',
    },
  })
  .post('/v1/deployment/metadata', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DeploymentMetadataRead', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['deployment_metadata'],
      summary: 'Provides the Airbyte deployment metadata.',
      operationId: 'getDeploymentMetadata',
    },
  })
  .post('/v1/applications/list', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ApplicationReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['applications'],
      summary: 'Returns all Applications for a User.',
      description: 'List Applications for a User.',
      operationId: 'listApplications',
    },
  })
  .post('/v1/applications/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApplicationIdRequestBody',
    response: {
      200: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['applications'],
      summary: 'Deletes an Application.',
      description: 'Deletes an Application.',
      operationId: 'deleteApplication',
    },
  })
  .post('/v1/applications/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApplicationCreate',
    response: { 200: 'ApplicationRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['applications'],
      summary: 'Creates a new Application.',
      description: 'Creates a new Application.',
      operationId: 'createApplication',
    },
  })
  .post('/v1/applications/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApplicationTokenRequest',
    response: { 200: 'AccessToken', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['applications'],
      summary: 'Grant an Access Token for an Application.',
      description:
        'Takes the client_id and client_secret for an application and returns an Access Token.',
      operationId: 'applicationTokenRequest',
    },
  })
  .post('/v1/scoped_configuration/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScopedConfigurationListRequestBody',
    response: { 200: 'ScopedConfigurationListResponse', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['scoped_configuration'],
      summary: 'Get all scoped configurations with a given key',
      operationId: 'getScopedConfigurationsList',
    },
  })
  .post('/v1/scoped_configuration/get_context', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScopedConfigurationContextRequestBody',
    response: { 200: 'ScopedConfigurationContextResponse', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['scoped_configuration'],
      summary: 'Get related configurations for a given scope',
      operationId: 'getScopedConfigurationContext',
    },
  })
  .post('/v1/scoped_configuration/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScopedConfigurationCreateRequestBody',
    response: { 200: 'ScopedConfigurationCreateResponse', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['scoped_configuration'],
      summary: 'Create a new scoped configuration',
      operationId: 'createScopedConfiguration',
    },
  })
  .post('/v1/scoped_configuration/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScopedConfigurationReadRequestBody',
    response: { 200: 'ScopedConfigurationReadResponse', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['scoped_configuration'],
      summary: 'Get a scoped configuration by ID',
      operationId: 'getScopedConfigurationById',
    },
  })
  .post('/v1/scoped_configuration/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScopedConfigurationUpdateRequestBody',
    response: { 200: 'ScopedConfigurationUpdateResponse', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['scoped_configuration'],
      summary: 'Update a scoped configuration by ID',
      operationId: 'updateScopedConfiguration',
    },
  })
  .post('/v1/scoped_configuration/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScopedConfigurationDeleteRequestBody',
    response: { 200: 'ScopedConfigurationDeleteResponse', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['scoped_configuration'],
      summary: 'Delete a scoped configuration by ID',
      operationId: 'deleteScopedConfiguration',
    },
  })
  .post('/v1/connector_rollout/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorRolloutListRequestBody',
    response: { 200: 'ConnectorRolloutListResponse', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['connector_rollout'],
      summary:
        'Get all connector rollouts matching the provided actor definition ID & docker image version',
      operationId: 'getConnectorRolloutsList',
    },
  })
  .post('/v1/connector_rollout/list_by_actor_definition_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorRolloutListByActorDefinitionIdRequestBody',
    response: { 200: 'ConnectorRolloutListResponse', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['connector_rollout'],
      summary: 'Get all connector rollouts matching the provided actor definition ID',
      operationId: 'getConnectorRolloutsListByActorDefinitionId',
    },
  })
  .post('/v1/connector_rollout/list_all', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ConnectorRolloutListResponse', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['connector_rollout'],
      summary: 'Get all connector rollouts',
      operationId: 'getConnectorRolloutsListAll',
    },
  })
  .post('/v1/connector_rollout/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorRolloutReadRequestBody',
    response: {
      200: 'ConnectorRolloutReadResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_rollout'],
      summary: 'Get a connector rollout by actor definition ID and version',
      operationId: 'getConnectorRolloutById',
    },
  })
  .post('/v1/connector_rollout/get_actor_sync_info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorRolloutGetActorSyncInfoRequestBody',
    response: {
      200: 'ConnectorRolloutActorSyncInfoResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_rollout'],
      summary:
        'Get a list of actors pinned to a release candidate, and information about their syncs',
      operationId: 'getConnectorRolloutActorSyncInfo',
    },
  })
  .post('/v1/connector_rollout/start', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorRolloutStartRequestBody',
    response: {
      200: 'ConnectorRolloutStartResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_rollout'],
      summary:
        'Start a connector rollout by ID. This will update the state of the rollout from INITIALIZED to WORKFLOW_STARTED, and add the Temporal run ID of the workflow to the rollout entry.',
      operationId: 'startConnectorRollout',
    },
  })
  .post('/v1/connector_rollout/rollout', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorRolloutRequestBody',
    response: {
      200: 'ConnectorRolloutResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_rollout'],
      summary:
        'Roll out a release candidate. This will pin the actors to the release candidate version ID.',
      operationId: 'doConnectorRollout',
    },
  })
  .post('/v1/connector_rollout/update_state', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorRolloutUpdateStateRequestBody',
    response: {
      200: 'ConnectorRolloutResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_rollout'],
      summary: 'Update rollout state',
      operationId: 'updateConnectorRolloutState',
    },
  })
  .post('/v1/connector_rollout/finalize', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorRolloutFinalizeRequestBody',
    response: {
      200: 'ConnectorRolloutFinalizeResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_rollout'],
      summary:
        'Finalize a connector rollout by ID. This will unpin all actors that have been pinned to the release candidate version.',
      operationId: 'finalizeConnectorRollout',
    },
  })
  .post('/v1/connector_rollout/manual_start', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorRolloutManualStartRequestBody',
    response: {
      200: 'ConnectorRolloutStartResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_rollout'],
      summary:
        'Manually start a connector rollout workflow. This will update the state of the rollout from INITIALIZED to WORKFLOW_STARTED, and add the Temporal run ID of the workflow to the rollout entry.',
      operationId: 'manualStartConnectorRollout',
    },
  })
  .post('/v1/connector_rollout/manual_rollout', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorRolloutManualRolloutRequestBody',
    response: {
      200: 'ConnectorRolloutManualRolloutResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_rollout'],
      summary:
        'Manually roll out a release candidate. This will pin the actors to the release candidate version ID.',
      operationId: 'manualDoConnectorRollout',
    },
  })
  .post('/v1/connector_rollout/manual_finalize', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorRolloutManualFinalizeRequestBody',
    response: {
      200: 'ConnectorRolloutManualFinalizeResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_rollout'],
      summary:
        'Manually finalize a connector rollout by ID. This will unpin all actors that have been pinned to the release candidate version.',
      operationId: 'manualFinalizeConnectorRollout',
    },
  })
  .post('/v1/connector_rollout/manual_pause', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorRolloutUpdateStateRequestBody',
    response: {
      200: 'ConnectorRolloutResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connector_rollout'],
      summary: 'Update rollout state to paused',
      operationId: 'manualPauseConnectorRollout',
    },
  })
  .post('/v1/entitlements/is_entitled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIsEntitledRequestBody',
    response: {
      200: 'OrganizationIsEntitledResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['entitlements'],
      summary: 'Determine whether the organization is entitled to the specified resource',
      operationId: 'checkEntitlement',
    },
  })
  .post('/v1/entitlements/get_entitlements', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetEntitlementsByOrganizationIdRequestBody',
    response: {
      200: 'GetEntitlementsByOrganizationIdResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['entitlements'],
      summary: 'Gets a list of entitlements for the organization',
      operationId: 'getEntitlements',
    },
  })
  .post('/v1/entitlements/list_plans', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListAllEntitlementPlansResponse', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['entitlements'],
      summary: 'List of all available entitlement plans',
      operationId: 'listAllEntitlementPlans',
    },
  })
  .post('/v1/entitlements/update_plan', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateOrganizationEntitlementPlanRequestBody',
    response: {
      200: 'UpdateOrganizationEntitlementPlanResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['entitlements'],
      summary: "Update an organization's entitlement plan",
      operationId: 'updateOrganizationEntitlementPlan',
    },
  })
  .post('/v1/user_invitations/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserInvitationCreateRequestBody',
    response: { 201: 'UserInvitationCreateResponse' },
    detail: {
      tags: ['user_invitation'],
      summary: 'Create a user invitation',
      operationId: 'createUserInvitation',
    },
  })
  .get('/v1/user_invitations/by_code/:inviteCode', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getUserInvitationParams,
    response: { 200: 'UserInvitationRead', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['user_invitation'],
      summary: 'Get a user invitation by its unique code (not primary key ID)',
      operationId: 'getUserInvitation',
    },
  })
  .post('/v1/user_invitations/list_pending', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserInvitationListRequestBody',
    response: { 200: V1Model.listPendingInvitationsResponse200 },
    detail: {
      tags: ['user_invitation'],
      summary: 'List pending invitations',
      operationId: 'listPendingInvitations',
    },
  })
  .post('/v1/user_invitations/accept', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InviteCodeRequestBody',
    response: { 201: 'UserInvitationRead' },
    detail: {
      tags: ['user_invitation'],
      summary: 'Accept a user invitation',
      operationId: 'acceptUserInvitation',
    },
  })
  .post('/v1/user_invitations/decline', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InviteCodeRequestBody',
    response: { 201: 'UserInvitationRead' },
    detail: {
      tags: ['user_invitation'],
      summary: 'Decline a user invitation',
      operationId: 'declineUserInvitation',
    },
  })
  .post('/v1/user_invitations/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserInvitationCancelRequestBody',
    response: { 201: 'UserInvitationAdminRead' },
    detail: {
      tags: ['user_invitation'],
      summary: 'Cancel a user invitation',
      operationId: 'cancelUserInvitation',
    },
  })
  .post('/v1/tags/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagListRequestBody',
    response: { 200: V1Model.listTagsResponse200 },
    detail: { tags: ['tag'], summary: 'List tags in a workspace', operationId: 'listTags' },
  })
  .post('/v1/tags/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagUpdateRequestBody',
    response: { 200: 'Tag' },
    detail: { tags: ['tag'], summary: 'Update a tag', operationId: 'updateTag' },
  })
  .post('/v1/tags/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagDeleteRequestBody',
    response: { 200: 'Tag' },
    detail: { tags: ['tag'], summary: 'Delete a tag', operationId: 'deleteTag' },
  })
  .post('/v1/tags/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagCreateRequestBody',
    response: { 200: 'Tag' },
    detail: { tags: ['tag'], summary: 'Create a tag', operationId: 'createTag' },
  })
  .post('/v1/diagnostic_tool/generate_report', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DiagnosticReportRequestBody',
    response: { 200: t.Void(), 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['diagnostic_tool'],
      summary: 'Generate a diagnostic report',
      operationId: 'generateDiagnosticReport',
    },
  })
  .post('/v1/signal', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SignalInput',
    response: { 204: t.Void(), 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['signal'],
      summary: 'Signal that an operation is terminal',
      operationId: 'signal',
    },
  })
  .post('/v1/catalogs/diff', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.diffCatalogsBody,
    response: {
      200: V1Model.diffCatalogsResponse200,
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['catalog'],
      summary: 'Compute the diff between two catalogs',
      operationId: 'diffCatalogs',
    },
  })
  .post('/v1/commands/run/check', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.runCheckCommandBody,
    response: { 200: V1Model.runCheckCommandResponse200 },
    detail: {
      tags: ['command', 'internal'],
      summary: 'Run a Check command for a Connector',
      description:
        'Expected input is an id and either an actor_id to run a check for an existing actor or an actor_definition_id, a workspace_id and a config to validate a config for a given actor definition.\n',
      operationId: 'runCheckCommand',
    },
  })
  .post('/v1/commands/run/discover', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.runDiscoverCommandBody,
    response: { 200: V1Model.runDiscoverCommandResponse200 },
    detail: {
      tags: ['command', 'internal'],
      summary: 'Run a Discover command for a Connector',
      operationId: 'runDiscoverCommand',
    },
  })
  .post('/v1/commands/run/connect', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.runConnectCommandBody,
    response: { 200: V1Model.runConnectCommandResponse200 },
    detail: {
      tags: ['command'],
      summary: 'Run a Connect command for a host and port',
      description:
        "Tests whether a TCP connection can be opened from the workspace's data plane to the given host and port.\n",
      operationId: 'runConnectCommand',
    },
  })
  .post('/v1/commands/run/replicate', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.runReplicateCommandBody,
    response: { 200: V1Model.runReplicateCommandResponse200 },
    detail: {
      tags: ['command', 'internal'],
      summary: 'Run a Replicate command for a Connection',
      operationId: 'runReplicateCommand',
    },
  })
  .post('/v1/commands/run/spec', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.runSpecCommandBody,
    response: { 200: V1Model.runSpecCommandResponse200 },
    detail: {
      tags: ['command', 'internal'],
      summary: 'Run a Spec command for a Connector',
      description:
        'Expected input is an id and either a docker_image and docker_image_tag to run spec for a custom connector or an actor_definition_id and docker_image_tag to run spec for a registered actor definition.\n',
      operationId: 'runSpecCommand',
    },
  })
  .post('/v1/commands/output/check', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getCheckCommandOutputBody,
    response: { 200: V1Model.getCheckCommandOutputResponse200 },
    detail: {
      tags: ['command'],
      summary: 'Get the status of a check command',
      operationId: 'getCheckCommandOutput',
    },
  })
  .post('/v1/commands/output/connect', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getConnectCommandOutputBody,
    response: { 200: V1Model.getConnectCommandOutputResponse200 },
    detail: {
      tags: ['command'],
      summary: 'Get the result of a connect command',
      description: 'Responds with a conflict problem while the command is still running.',
      operationId: 'getConnectCommandOutput',
    },
  })
  .post('/v1/commands/output/discover', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getDiscoverCommandOutputBody,
    response: { 200: V1Model.getDiscoverCommandOutputResponse200 },
    detail: {
      tags: ['command'],
      summary: 'Get the status of a discover command',
      operationId: 'getDiscoverCommandOutput',
    },
  })
  .post('/v1/commands/output/replicate', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getReplicateCommandOutputBody,
    response: { 200: V1Model.getReplicateCommandOutputResponse200 },
    detail: {
      tags: ['command'],
      summary: 'Get the status of a replicate command',
      operationId: 'getReplicateCommandOutput',
    },
  })
  .post('/v1/commands/output/spec', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getSpecCommandOutputBody,
    response: { 200: V1Model.getSpecCommandOutputResponse200 },
    detail: {
      tags: ['command'],
      summary: 'Get the output of a spec command',
      operationId: 'getSpecCommandOutput',
    },
  })
  .post('/v1/commands/status', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getCommandStatusBody,
    response: { 200: V1Model.getCommandStatusResponse200 },
    detail: {
      tags: ['command'],
      summary: 'Get the status of command',
      operationId: 'getCommandStatus',
    },
  })
  .post('/v1/commands/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getCommandBody,
    response: { 200: V1Model.getCommandResponse200 },
    detail: {
      tags: ['command', 'internal'],
      summary: 'Get the a command record',
      operationId: 'getCommand',
    },
  })
  .post('/v1/commands/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.cancelCommandBody,
    response: { 200: V1Model.cancelCommandResponse200 },
    detail: {
      tags: ['command'],
      summary: 'Get the status of command',
      operationId: 'cancelCommand',
    },
  })
  .post('/v1/workload_output/write', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.writeWorkloadOutputBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['workload_output'],
      summary: 'Write the output of a workload',
      operationId: 'writeWorkloadOutput',
    },
  })
  .post('/v1/dataplane_group/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataplaneGroupCreateRequestBody',
    response: { 200: 'DataplaneGroupRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['dataplane_group'],
      summary: 'Create a dataplane group',
      operationId: 'createDataplaneGroup',
    },
  })
  .post('/v1/dataplane_group/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataplaneGroupUpdateRequestBody',
    response: { 200: 'DataplaneGroupRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['dataplane_group'],
      summary: 'Update a dataplane group',
      operationId: 'updateDataplaneGroup',
    },
  })
  .post('/v1/dataplane_group/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataplaneGroupDeleteRequestBody',
    response: { 200: 'DataplaneGroupRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['dataplane_group'],
      summary: 'Delete a dataplane group',
      operationId: 'deleteDataplaneGroup',
    },
  })
  .post('/v1/dataplane_group/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataplaneGroupListRequestBody',
    response: { 200: 'DataplaneGroupListResponse', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['dataplane_group'],
      summary: 'List dataplane groups for the organization',
      operationId: 'listDataplaneGroups',
    },
  })
  .post('/v1/data_worker_allocation/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataWorkerAllocationListRequestBody',
    response: {
      200: 'DataWorkerAllocationListResponse',
      403: 'KnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['data_worker_allocation'],
      summary: 'List the Data Worker capacity an organization holds in each region',
      operationId: 'listDataWorkerAllocations',
    },
  })
  .post('/v1/data_worker_allocation/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataWorkerAllocationGetRequestBody',
    response: {
      200: 'DataWorkerAllocationRead',
      403: 'KnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['data_worker_allocation'],
      summary: 'Get the Data Worker capacity an organization holds in one region',
      operationId: 'getDataWorkerAllocation',
    },
  })
  .post('/v1/data_worker_allocation/reallocate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataWorkerReallocateRequestBody',
    response: {
      200: 'DataWorkerAllocationListResponse',
      400: t.Void(),
      403: 'KnownExceptionInfo',
      409: t.Void(),
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['data_worker_allocation'],
      summary: "Reallocate Data Worker capacity from one of an organization's regions to another",
      operationId: 'reallocateDataWorkerCapacity',
    },
  })
  .post('/v1/data_worker_allocation/add_capacity', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataWorkerAddCapacityRequestBody',
    response: {
      200: 'DataWorkerAllocationListResponse',
      400: t.Void(),
      403: 'KnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['data_worker_allocation'],
      summary:
        'Grant an organization additional Data Worker capacity in a region, or the default region if none is given',
      operationId: 'addDataWorkerCapacity',
    },
  })
  .post('/v1/data_worker_allocation/remove_capacity', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataWorkerRemoveCapacityRequestBody',
    response: {
      200: 'DataWorkerAllocationListResponse',
      400: t.Void(),
      403: 'KnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['data_worker_allocation'],
      summary: "Take Data Worker capacity away from one of an organization's regions",
      operationId: 'removeDataWorkerCapacity',
    },
  })
  .post('/v1/dataplanes/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataplaneCreateRequestBody',
    response: { 200: 'DataplaneCreateResponse', 422: 'InvalidInputExceptionInfo' },
    detail: { tags: ['dataplane'], summary: 'Create a dataplane', operationId: 'createDataplane' },
  })
  .post('/v1/dataplanes/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataplaneUpdateRequestBody',
    response: { 200: 'DataplaneRead', 422: 'InvalidInputExceptionInfo' },
    detail: { tags: ['dataplane'], summary: 'Update a dataplane', operationId: 'updateDataplane' },
  })
  .post('/v1/dataplanes/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataplaneDeleteRequestBody',
    response: { 200: 'DataplaneRead', 422: 'InvalidInputExceptionInfo' },
    detail: { tags: ['dataplane'], summary: 'Delete a dataplane', operationId: 'deleteDataplane' },
  })
  .post('/v1/dataplanes/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataplaneListRequestBody',
    response: { 200: 'DataplaneListResponse', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['dataplane'],
      summary: 'List dataplanes for the dataplane group',
      operationId: 'listDataplanes',
    },
  })
  .post('/v1/dataplanes/token', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.getDataplaneTokenHeaders,
    body: 'DataplaneTokenRequestBody',
    response: { 200: 'AccessToken', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['dataplane'],
      summary: 'Get a token for dataplane requests',
      operationId: 'getDataplaneToken',
    },
  })
  .post('/v1/dataplanes/heartbeat', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.heartbeatDataplaneHeaders,
    body: 'DataplaneHeartbeatRequestBody',
    response: { 200: 'DataplaneHeartbeatResponse', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['dataplane'],
      summary: 'For a dataplane to signal it is still alive',
      operationId: 'heartbeatDataplane',
    },
  })
  .post('/v1/dataplanes/secret_storages/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataplaneSecretStoragesRequestBody',
    response: { 200: 'DataplaneSecretStoragesResponse', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['dataplane'],
      summary: 'For a dataplane to get the secret storages its workloads use',
      operationId: 'listDataplaneSecretStorages',
    },
  })
  .post('/v1/dataplanes/health', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: { 200: 'DataplaneHealthListResponse', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['dataplanes'],
      summary: 'Get health status for dataplanes',
      operationId: 'listDataplaneHealth',
    },
  })
  .post('/v1/dataplanes/initialize', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.initializeDataplaneHeaders,
    body: 'DataplaneInitRequestBody',
    response: { 200: 'DataplaneInitResponse', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['dataplane'],
      summary:
        'Returns information needed for dataplane startup and initialization (groups, queues, AuthN identify, etc.)',
      operationId: 'initializeDataplane',
    },
  })
  .post('/v1/sso_config/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetSSOConfigRequestBody',
    response: { 200: 'SSOConfigRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['sso_config'],
      summary: 'Retrieve the sso config for an organization',
      operationId: 'getSsoConfig',
    },
  })
  .post('/v1/sso_config/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSSOConfigRequestBody',
    response: { 204: t.Void(), 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['sso_config'],
      summary: 'Onboard a cloud customer to SSO',
      operationId: 'createSsoConfig',
    },
  })
  .post('/v1/sso_config/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteSSOConfigRequestBody',
    response: { 204: t.Void(), 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['sso_config'],
      summary: 'Remove an SSO config',
      operationId: 'deleteSsoConfig',
    },
  })
  .post('/v1/sso_config/update_credentials', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateSSOCredentialsRequestBody',
    response: { 204: t.Void(), 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['sso_config'],
      summary: 'Update a client id and client secret for an SSO IDP',
      operationId: 'updateSsoCredentials',
    },
  })
  .post('/v1/sso_config/activate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActivateSSOConfigRequestBody',
    response: { 204: t.Void(), 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['sso_config'],
      summary: 'Activate a draft SSO config',
      operationId: 'activateSsoConfig',
    },
  })
  .post('/v1/sso_config/validate_token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ValidateSSOTokenRequestBody',
    response: { 204: t.Void(), 401: t.Void(), 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['sso_config'],
      summary: "Validate an access token against an organization's SSO realm",
      operationId: 'validateSsoToken',
    },
  })
  .post('/v1/scim_config/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: {
      200: 'ScimConfigResponse',
      403: 'KnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['scim_config'],
      summary: 'Retrieve the SCIM configuration for an organization',
      operationId: 'getScimConfig',
    },
  })
  .post('/v1/scim_config/enable', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EnableScimRequestBody',
    response: {
      200: 'ScimConfigResponse',
      403: 'KnownExceptionInfo',
      404: 'NotFoundKnownExceptionInfo',
      409: 'KnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['scim_config'],
      summary: 'Enable SCIM for an organization',
      description:
        'The bearer token is returned only for the initial enable. Clients must not automatically retry this operation.',
      operationId: 'enableScim',
    },
  })
  .post('/v1/scim_config/rotate_token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: {
      200: 'ScimConfigResponse',
      403: 'KnownExceptionInfo',
      404: 'NotFoundKnownExceptionInfo',
      409: 'KnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['scim_config'],
      summary: 'Rotate the SCIM bearer token for an organization',
      description:
        'The previous token is invalidated and the replacement token is returned only once. Clients must not automatically retry this operation.',
      operationId: 'rotateScimToken',
    },
  })
  .post('/v1/scim_config/disable', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: {
      204: t.Void(),
      403: 'KnownExceptionInfo',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['scim_config'],
      summary: 'Disable SCIM for an organization',
      operationId: 'disableScim',
    },
  })
  .post('/v1/audit_logs/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuditLogListRequestBody',
    response: {
      200: 'AuditLogReadList',
      400: 'KnownExceptionInfo',
      403: 'KnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['audit_logs'],
      summary: 'List audit log entries for an organization',
      description:
        "Returns audit log entries for the caller's organization, newest first. Requires the organization admin role and the feature-audit-logging entitlement. The organizationId in the request body must match the organization resolved from the authenticated request context; only that organization's entries are ever returned.",
      operationId: 'listAuditLogs',
    },
  })
  .post('/v1/service_accounts/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ServiceAccountTokenRequestBody',
    response: { 200: 'AccessToken', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['service_accounts'],
      summary: 'Get an access token for a service account.',
      operationId: 'getServiceAccountToken',
    },
  })
  .post('/v1/domain_verifications/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DomainVerificationCreateRequestBody',
    response: {
      200: 'DomainVerificationResponse',
      400: 'InvalidInputExceptionInfo',
      403: 'KnownExceptionInfo',
    },
    detail: {
      tags: ['domain_verifications'],
      summary: 'Create a new domain verification request for given org',
      operationId: 'createDomainVerification',
    },
  })
  .post('/v1/domain_verifications/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationIdRequestBody',
    response: { 200: 'DomainVerificationListResponse', 403: 'KnownExceptionInfo' },
    detail: {
      tags: ['domain_verifications'],
      summary: 'List all domain verifications for an organization',
      operationId: 'listDomainVerifications',
    },
  })
  .post('/v1/domain_verifications/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DomainVerificationIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['domain_verifications'],
      summary: 'Delete a domain verification',
      operationId: 'deleteDomainVerification',
    },
  })
  .post('/v1/domain_verifications/reset', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DomainVerificationIdRequestBody',
    response: {
      200: 'DomainVerificationResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['domain_verifications'],
      summary: 'Reset a failed or expired domain verification',
      operationId: 'resetDomainVerification',
    },
  })
  .post('/v1/airbyte_releases/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AirbyteReleaseCreateRequestBody',
    response: {
      200: 'AirbyteReleaseRead',
      400: t.Void(),
      403: 'KnownExceptionInfo',
      409: t.Void(),
      501: t.Void(),
    },
    detail: {
      tags: ['airbyte_releases', 'cloud-only'],
      summary: 'Create a published Airbyte release',
      description:
        'Instance admin endpoint called after both Helm charts publish. Only Airbyte Cloud stores releases; other editions return 501. Each version is created once and never changes. Creating the same version and source commit again is safe to retry and returns the stored release with its original publication time; a different source commit for a stored version is a conflict.',
      operationId: 'createAirbyteRelease',
    },
  })
  .post('/v1/private_link/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrivateLinkCreateRequestBody',
    response: { 200: 'PrivateLinkRead', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['private_link', 'cloud-only'],
      summary: 'Create a private link for a workspace',
      operationId: 'createPrivateLink',
    },
  })
  .post('/v1/private_link/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrivateLinkListRequestBody',
    response: { 200: 'PrivateLinkReadList', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['private_link', 'cloud-only'],
      summary: 'List private links for a workspace',
      operationId: 'listPrivateLinksForWorkspace',
    },
  })
  .post('/v1/private_link/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrivateLinkIdRequestBody',
    response: { 204: t.Void(), 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['private_link', 'cloud-only'],
      summary: 'Delete a private link',
      operationId: 'deletePrivateLink',
    },
  })
  .post('/v1/private_link/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrivateLinkInternalIdRequestBody',
    response: { 200: 'PrivateLinkRead', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['private_link', 'cloud-only', 'internal'],
      summary: 'Get a private link by id (internal — admin only)',
      operationId: 'getPrivateLink',
    },
  })
  .post('/v1/private_link/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrivateLinkUpdateRequestBody',
    response: { 200: 'PrivateLinkRead', 404: 'NotFoundKnownExceptionInfo', 409: t.Void() },
    detail: {
      tags: ['private_link', 'cloud-only', 'internal'],
      summary: 'Partially update a private link (internal — admin only)',
      operationId: 'updatePrivateLink',
    },
  })
  .post('/v1/private_link/list_by_status', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrivateLinkListByStatusRequestBody',
    response: { 200: 'PrivateLinkReadList' },
    detail: {
      tags: ['private_link', 'cloud-only', 'internal'],
      summary: 'List private links by status (internal — admin only)',
      operationId: 'listPrivateLinksByStatus',
    },
  })
  .get('/v1/organizations/:organizationId/tool_calls/usage', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFusionUsageParams,
    response: {
      200: 'FusionUsageRead',
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['fusion_usage', 'cloud-only'],
      summary: 'Get organization Fusion tool-call usage',
      description:
        'Read UTC calendar day and month enforcement counters. Requires organization membership or access to a workspace in the organization.',
      operationId: 'getFusionUsage',
    },
  })
