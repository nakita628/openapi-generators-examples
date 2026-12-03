import { Elysia, t } from 'elysia'
import {
  AccountConnectionCreateBodyRequestSchema,
  AccountConnectionDetailSchema,
  AccountConnectionDetailResponseSchema,
  AccountConnectionListSchema,
  AccountConnectionListResponseSchema,
  AccountConnectionUpdateBodyRequestSchema,
  AccountListEnvelopedSchema,
  AccountResponseSchema,
  AccountScopedPATResponseSchema,
  AccountScopedPATResponseEnvelopedSchema,
  AccountScopedPATRotateRequestRequestSchema,
  AccountUserSchema,
  AccountUserLicenseSchema,
  AdapterSchema,
  AdapterConfigSchemaSchema,
  AdapterMetadataSchema,
  AdapterPrivateLinkPropertiesSchema,
  AdapterSchemaResponseSchema,
  AdapterSchemaResponseEnvelopedSchema,
  AdapterVersionEnumSchema,
  All597EnumSchema,
  All61dEnumSchema,
  AllEnvironmentOverridesResourceSchema,
  AnalyticsCredentialsDeleteSchema,
  AnalyticsCredentialsDeleteResponseSchema,
  AnalyticsCredentialsDetailSchema,
  AnalyticsCredentialsDetailResponseSchema,
  AnalyticsCredentialsListSchema,
  AnalyticsCredentialsListResponseSchema,
  ApacheSparkConnectionSchema,
  AssignGroupsRequestRequestSchema,
  AthenaConnectionSchema,
  AuditLogBulkExportDownloadResponseSchema,
  AuditLogBulkExportDownloadResponseEnvelopedSchema,
  AuditLogBulkExportStatusResponseSchema,
  AuditLogBulkExportStatusResponseEnvelopedSchema,
  AuditLogStartBulkExportResponseSchema,
  AuditLogStartBulkExportResponseEnvelopedSchema,
  AvailabilityEnumSchema,
  BaseConnectionV3Schema,
  BaseConnectionV3EnvelopedSchema,
  BaseConnectionV3ListEnvelopedSchema,
  BaseConnectionV3RequestSchema,
  BaseConnectionV3ResponseSchema,
  BasisEnumSchema,
  BigqueryConnectionSchema,
  BigqueryConnectionV1Schema,
  BigqueryCredentialsSchema,
  BigqueryCredentialsRequestSchema,
  BlockedReasonEnumSchema,
  BulkPutErrorResponseSchema,
  BulkPutErrorResponseEnvelopedSchema,
  BulkPutSuccessResponseSchema,
  BulkPutSuccessResponseEnvelopedSchema,
  ClickHouseConnectionSchema,
  CohortEnumSchema,
  ComplianceCountsResourceSchema,
  ComplianceSummaryResourceSchema,
  ConnectionMethodSchema,
  ConnectionTypeEnumSchema,
  CreateAccountScopedPATSchema,
  CreateAccountScopedPATBodyRequestSchema,
  CreateAccountScopedPATBodyTypeEnumSchema,
  CreateAnalyticsCredentialBodyRequestSchema,
  CreateEnvironmentVariableValuesBodySchema,
  CreateEnvironmentVariablesBulkBodyRequestSchema,
  CreateGroupBodyRequestSchema,
  CreateIPRestrictionBodyRequestSchema,
  CreateManagedRepositoryRequestRequestSchema,
  CreateOrReplaceGroupSCIMRequestRequestSchema,
  CreateProfileBodyRequestSchema,
  CreateSCIMConfigurationRequestRequestSchema,
  CreateSCIMTokenSchema,
  CreateSCIMTokenRequestRequestSchema,
  CreateServiceTokenSchema,
  CreateServiceTokenRequestRequestSchema,
  CreateSubscriptionResponseEnvelopeSchema,
  CreateUserSCIMRequestRequestSchema,
  CredentialsRequestRequestSchema,
  CredentialsResponseSchema,
  CredentialsResponseEnvelopedSchema,
  CredentialsResponseListSchema,
  CredentialsResponseListEnvelopedSchema,
  CustomAttributesComponentSchema,
  CustomEnvironmentVariableBulkResponseSchema,
  CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema,
  CustomEnvironmentVariableBulkResponseFailResponseSchema,
  CustomEnvironmentVariableBulkResponseListEnvelopedSchema,
  CustomEnvironmentVariableEnvelopedSchema,
  CustomEnvironmentVariableRequestSchema,
  CustomEnvironmentVariableResponseSchema,
  CustomEnvironmentVariableTypeEnumSchema,
  CustomPaginationSchema,
  DatabricksConnectionSchema,
  DatabricksSparkConnectionSchema,
  DbtAdapterCredentialsSchema,
  DbtAdapterCredentialsRequestSchema,
  DbtAdapterEnvelopedSchema,
  DbtAdapterRequestSchema,
  DbtAdapterResponseSchema,
  DbtAdapterVersionSchema,
  DefaultLicenseTypeEnumSchema,
  DeleteSubscriptionResponseDataSchema,
  DeleteSubscriptionResponseEnvelopeSchema,
  DeleteSubscriptionResponseStatusSchema,
  DeployKeySchema,
  DeploymentEnvironmentAuthTypeSchema,
  DeploymentTypeEnumSchema,
  DetailAccountUserResponseSchema,
  DetailCreateAccountScopedPATResponseSchema,
  DetailCreateSCIMTokenResponseSchema,
  DetailCreateServiceTokenResponseSchema,
  DetailFavoriteAssetResponseSchema,
  DetailGithubApplicationResponseSchema,
  DetailLineageIntegrationResponseSchema,
  DetailSCIMConfigResponseSchema,
  DetailSCIMTokenResponseSchema,
  DetailServiceTokenResponseSchema,
  DisableEnvironmentOverridesBodyRequestSchema,
  EnableEnvironmentOverridesBodyRequestSchema,
  EnableIPRestrictionsBodyRequestSchema,
  EncryptedJSONValueRequestSchema,
  EntraExtraDataSchema,
  EntraExtraDataRequestSchema,
  EnvVarEnvironmentDataSchema,
  EnvVarEnvironmentResponseSchema,
  EnvVarJobResponseSchema,
  EnvVarJobScopeMapSchema,
  EnvVarUserResponseSchema,
  EnvVarUserScopeMapSchema,
  EnvVarValueSchema,
  EnvironmentOverrideResultResourceSchema,
  EnvironmentOverridesResourceSchema,
  EnvironmentOverridesResponseSchema,
  EnvironmentV3Schema,
  EnvironmentV3EnvelopedSchema,
  EnvironmentV3ListEnvelopedSchema,
  EnvironmentV3RequestSchema,
  EnvironmentV3ResponseSchema,
  EventSchema,
  EventResponseEnvelopeSchema,
  ExtendedAttributesSchema,
  ExtendedAttributesCreateBodyRequestSchema,
  ExtendedAttributesResponseSchema,
  ExtendedAttributesUpdateBodyRequestSchema,
  ExtraSchema,
  FabricConnectionSchema,
  FavoriteAssetSchema,
  FieldGroupSchema,
  FiltersSchema,
  GetLineageIntegrationWatchSelectionResponseSchema,
  GetWebhooksReceiptResponseEnvelopeSchema,
  GitCloneStrategyEnumSchema,
  GithubApplicationSchema,
  GroupSchema,
  GroupEnvelopedSchema,
  GroupListEnvelopedSchema,
  GroupMemberComponentSchema,
  GroupPermissionSchema,
  GroupPermissionListEnvelopedSchema,
  GroupPermissionListRequestSchema,
  GroupPermissionRequestSchema,
  GroupPermissionResponseSchema,
  GroupRequestSchema,
  GroupResponseSchema,
  HumanReadableDateStrategyTypeEnumSchema,
  HumanReadableTimeStrategTypeEnumSchema,
  IPRestrictionCidrSchema,
  IPRestrictionCidrBodySchema,
  IPRestrictionRuleSchema,
  IPRestrictionRuleEnvelopedSchema,
  IPRestrictionRuleListEnvelopedSchema,
  IPRestrictionRuleResponseSchema,
  IPRestrictionRuleSetEnvelopedSchema,
  IPRestrictionRuleSetResponseSchema,
  IPRestrictionSetValidateSchema,
  IPRestrictionTypeSchema,
  InventoryEnvironmentSchema,
  InventoryEnvironmentExtraDataSchema,
  InventoryEnvironmentResponseSchema,
  InventoryJobGroupPageResourceSchema,
  InventoryJobGroupsSchema,
  InventoryJobGroupsResponseSchema,
  InventoryJobPaginationResourceSchema,
  InventoryJobResourceSchema,
  InventorySummarySchema,
  InventorySummaryResourceSchema,
  InventorySummaryResponseSchema,
  InviteUsersRequestRequestSchema,
  InviteUsersResponseSchema,
  InviteUsersResponseEnvelopedSchema,
  JobDefinitionExecutionSchema,
  JobDefinitionScheduleSchema,
  JobDefinitionSettingsSchema,
  JobDefinitionTriggersSchema,
  JobDefinitionV2Schema,
  JobTimezonesSchema,
  JobTimezonesResponseSchema,
  JobTypeEnumSchema,
  LastJobRunResourceSchema,
  LatestJobRunResourceSchema,
  LicenseMapEnvelopedSchema,
  LicenseMapListEnvelopedSchema,
  LicenseMapRequestSchema,
  LicenseMapResponseSchema,
  LicenseTypeSchema,
  LicenseTypeEnumSchema,
  LineageIntegrationSchema,
  LineageIntegrationCollectionSchema,
  LineageIntegrationConfigSchemaSchema,
  LineageIntegrationTypeSchema,
  ListGithubApplicationResponseSchema,
  ListLineageIntegrationCollectionResponseSchema,
  ListLineageIntegrationResponseSchema,
  ListSCIMTokenResponseSchema,
  ListServiceTokenResponseSchema,
  ListWebhooksReceiptsResponseEnvelopeSchema,
  LockCauseEnumSchema,
  MantleEligibilitySchema,
  MantleEligibilityResponseSchema,
  MantleStatusResourceSchema,
  MethodSchema,
  MigrationRunCountsResourceSchema,
  MigrationRunSummaryResourceSchema,
  NotFoundSchema,
  NotFoundStatusSchema,
  NullEnumSchema,
  OAuthConfigurationEnvelopedSchema,
  OAuthConfigurationListEnvelopedSchema,
  OAuthConfigurationRequestSchema,
  OAuthConfigurationResponseSchema,
  OptionalApacheSparkConnectionSchema,
  OptionalAthenaConnectionSchema,
  OptionalBigqueryConnectionSchema,
  OptionalBigqueryConnectionV1Schema,
  OptionalClickHouseConnectionSchema,
  OptionalDatabricksConnectionSchema,
  OptionalDatabricksSparkConnectionSchema,
  OptionalFabricConnectionSchema,
  OptionalLineageIntegrationConfigSchemaSchema,
  OptionalPostgresConnectionSchema,
  OptionalRedshiftConnectionSchema,
  OptionalSalesforceConnectionSchema,
  OptionalSnowflakeConnectionSchema,
  OptionalSynapseConnectionSchema,
  OptionalTeradataConnectionSchema,
  OptionalTrinoConnectionSchema,
  OverrideActionCountsResourceSchema,
  OverrideActionPreviewsResourceSchema,
  PaginatedWebhooksEventsSchema,
  PaginatedWebhooksSubscriptionsSchema,
  PaginationSchema,
  PaginationExtraSchema,
  PatchGithubApplicationRequestRequestSchema,
  PatchGroupSCIMRequestRequestSchema,
  PatchLineageIntegrationRequestSchema,
  PatchOpSchema,
  PatchOperationSchema,
  PermissionSetEnumSchema,
  PlanEnumSchema,
  PostGithubApplicationRequestRequestSchema,
  PostLineageIntegrationRequestSchema,
  PostLineageIntegrationWatchSelectionRequestSchema,
  PostgresConnectionSchema,
  PostgresCredentialsSchema,
  PostgresCredentialsRequestSchema,
  PredefinedPermissionSetSchema,
  PrivateEndpointDetailSchema,
  PrivateEndpointDetailResponseSchema,
  PrivateEndpointListSchema,
  PrivateEndpointListResponseSchema,
  ProfileDetailSchema,
  ProfileDetailResponseSchema,
  ProfileEnvironmentBindingSchema,
  ProfileListSchema,
  ProfileListResponseSchema,
  ProjectSchema,
  ProjectEnvelopedSchema,
  ProjectListEnvelopedSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  PublicAuditLogListEnvelopedSchema,
  PublicAuditLogResponseSchema,
  ReceiptSchema,
  RedshiftConnectionSchema,
  RedshiftCredentialsSchema,
  RedshiftCredentialsAuthTypeEnumSchema,
  RedshiftCredentialsRequestSchema,
  RemoteBackendEnumSchema,
  ReplaceUserSCIMRequestRequestSchema,
  RepositoryGitlabSchema,
  RepositoryV3Schema,
  RepositoryV3EnvelopedSchema,
  RepositoryV3ListEnvelopedSchema,
  RepositoryV3RequestSchema,
  RepositoryV3ResponseSchema,
  ResponseDataSchema,
  ResponseStatusSchema,
  SCIMConfigSchema,
  SCIMTokenSchema,
  SalesforceConnectionSchema,
  SchemaSchema,
  SchemaTypeEnumSchema,
  ScopeEnumSchema,
  SelectionEnumSchema,
  SemanticLayerCredentialsListEnvelopedSchema,
  SemanticLayerCredentialsResponseSchema,
  ServiceTokenSchema,
  ServiceTokenListEnvelopedSchema,
  ServiceTokenLiteSchema,
  ServiceTokenPermissionSchema,
  ServiceTokenPermissionGrantSchema,
  ServiceTokenPermissionListEnvelopedSchema,
  ServiceTokenPermissionResponseSchema,
  ServiceTokenResponseSchema,
  ServiceTokenTypeSchema,
  SnowflakeConnectionSchema,
  SnowflakeCredentialsSchema,
  SnowflakeCredentialsAuthTypeEnumSchema,
  SnowflakeCredentialsRequestSchema,
  StatusSchema,
  StatusEnumSchema,
  StopReasonEnumSchema,
  SubscriptionSchema,
  SubscriptionRequestSchema,
  SubscriptionResponseEnvelopeSchema,
  SynapseConnectionSchema,
  TargetCapabilityResourceSchema,
  TargetDbtVersionEnumSchema,
  TeradataConnectionSchema,
  TestSubscriptionResponseDataSchema,
  TestSubscriptionResponseEnvelopeSchema,
  TrinoConnectionSchema,
  Type24eEnumSchema,
  Type34eEnumSchema,
  Type76eEnumSchema,
  UnavailableReasonEnumSchema,
  UpdateAnalyticsCredentialBodyRequestSchema,
  UpdateEnvironmentVariableValuesBodySchema,
  UpdateEnvironmentVariablesBulkBodyRequestSchema,
  UpdateIPRestrictionBodyRequestSchema,
  UpdateProfileBodyRequestSchema,
  UpdateServiceTokenRequestRequestSchema,
  UpdateSubscriptionResponseEnvelopeSchema,
  UpdateUserSCIMRequestRequestSchema,
  UserSchema,
  UserCredentialsEnvelopedSchema,
  UserCredentialsListEnvelopedSchema,
  UserCredentialsRequestSchema,
  UserCredentialsResponseSchema,
  UserEmailComponentSchema,
  UserLicenseSchema,
  UserListEnvelopedSchema,
  UserNameComponentSchema,
  UserOperationComponentSchema,
  UserResponseSchema,
  UserValueComponentSchema,
  V3RequestParamsSchema,
  V3ResponseExtraDataSchema,
  V3ResponsePaginationSchema,
  VersionGroupEnumSchema,
  ViewEnumSchema,
  WatchSelectionItemSchema,
  WatchSelectionTypeSchema,
  WebhookResponseStatusSchema,
  SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema,
  SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema,
  SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AccountConnectionCreateBodyRequest: AccountConnectionCreateBodyRequestSchema,
    AccountConnectionDetail: AccountConnectionDetailSchema,
    AccountConnectionDetailResponse: AccountConnectionDetailResponseSchema,
    AccountConnectionList: AccountConnectionListSchema,
    AccountConnectionListResponse: AccountConnectionListResponseSchema,
    AccountConnectionUpdateBodyRequest: AccountConnectionUpdateBodyRequestSchema,
    AccountListEnveloped: AccountListEnvelopedSchema,
    AccountResponse: AccountResponseSchema,
    AccountScopedPATResponse: AccountScopedPATResponseSchema,
    AccountScopedPATResponseEnveloped: AccountScopedPATResponseEnvelopedSchema,
    AccountScopedPATRotateRequestRequest: AccountScopedPATRotateRequestRequestSchema,
    AccountUser: AccountUserSchema,
    AccountUserLicense: AccountUserLicenseSchema,
    Adapter: AdapterSchema,
    AdapterConfigSchema: AdapterConfigSchemaSchema,
    AdapterMetadata: AdapterMetadataSchema,
    AdapterPrivateLinkProperties: AdapterPrivateLinkPropertiesSchema,
    AdapterSchemaResponse: AdapterSchemaResponseSchema,
    AdapterSchemaResponseEnveloped: AdapterSchemaResponseEnvelopedSchema,
    AdapterVersionEnum: AdapterVersionEnumSchema,
    All597Enum: All597EnumSchema,
    All61dEnum: All61dEnumSchema,
    AllEnvironmentOverridesResource: AllEnvironmentOverridesResourceSchema,
    AnalyticsCredentialsDelete: AnalyticsCredentialsDeleteSchema,
    AnalyticsCredentialsDeleteResponse: AnalyticsCredentialsDeleteResponseSchema,
    AnalyticsCredentialsDetail: AnalyticsCredentialsDetailSchema,
    AnalyticsCredentialsDetailResponse: AnalyticsCredentialsDetailResponseSchema,
    AnalyticsCredentialsList: AnalyticsCredentialsListSchema,
    AnalyticsCredentialsListResponse: AnalyticsCredentialsListResponseSchema,
    ApacheSparkConnection: ApacheSparkConnectionSchema,
    AssignGroupsRequestRequest: AssignGroupsRequestRequestSchema,
    AthenaConnection: AthenaConnectionSchema,
    AuditLogBulkExportDownloadResponse: AuditLogBulkExportDownloadResponseSchema,
    AuditLogBulkExportDownloadResponseEnveloped: AuditLogBulkExportDownloadResponseEnvelopedSchema,
    AuditLogBulkExportStatusResponse: AuditLogBulkExportStatusResponseSchema,
    AuditLogBulkExportStatusResponseEnveloped: AuditLogBulkExportStatusResponseEnvelopedSchema,
    AuditLogStartBulkExportResponse: AuditLogStartBulkExportResponseSchema,
    AuditLogStartBulkExportResponseEnveloped: AuditLogStartBulkExportResponseEnvelopedSchema,
    AvailabilityEnum: AvailabilityEnumSchema,
    BaseConnectionV3: BaseConnectionV3Schema,
    BaseConnectionV3Enveloped: BaseConnectionV3EnvelopedSchema,
    BaseConnectionV3ListEnveloped: BaseConnectionV3ListEnvelopedSchema,
    BaseConnectionV3Request: BaseConnectionV3RequestSchema,
    BaseConnectionV3Response: BaseConnectionV3ResponseSchema,
    BasisEnum: BasisEnumSchema,
    BigqueryConnection: BigqueryConnectionSchema,
    BigqueryConnectionV1: BigqueryConnectionV1Schema,
    BigqueryCredentials: BigqueryCredentialsSchema,
    BigqueryCredentialsRequest: BigqueryCredentialsRequestSchema,
    BlockedReasonEnum: BlockedReasonEnumSchema,
    BulkPutErrorResponse: BulkPutErrorResponseSchema,
    BulkPutErrorResponseEnveloped: BulkPutErrorResponseEnvelopedSchema,
    BulkPutSuccessResponse: BulkPutSuccessResponseSchema,
    BulkPutSuccessResponseEnveloped: BulkPutSuccessResponseEnvelopedSchema,
    ClickHouseConnection: ClickHouseConnectionSchema,
    CohortEnum: CohortEnumSchema,
    ComplianceCountsResource: ComplianceCountsResourceSchema,
    ComplianceSummaryResource: ComplianceSummaryResourceSchema,
    ConnectionMethod: ConnectionMethodSchema,
    ConnectionTypeEnum: ConnectionTypeEnumSchema,
    CreateAccountScopedPAT: CreateAccountScopedPATSchema,
    CreateAccountScopedPATBodyRequest: CreateAccountScopedPATBodyRequestSchema,
    CreateAccountScopedPATBodyTypeEnum: CreateAccountScopedPATBodyTypeEnumSchema,
    CreateAnalyticsCredentialBodyRequest: CreateAnalyticsCredentialBodyRequestSchema,
    CreateEnvironmentVariableValuesBody: CreateEnvironmentVariableValuesBodySchema,
    CreateEnvironmentVariablesBulkBodyRequest: CreateEnvironmentVariablesBulkBodyRequestSchema,
    CreateGroupBodyRequest: CreateGroupBodyRequestSchema,
    CreateIPRestrictionBodyRequest: CreateIPRestrictionBodyRequestSchema,
    CreateManagedRepositoryRequestRequest: CreateManagedRepositoryRequestRequestSchema,
    CreateOrReplaceGroupSCIMRequestRequest: CreateOrReplaceGroupSCIMRequestRequestSchema,
    CreateProfileBodyRequest: CreateProfileBodyRequestSchema,
    CreateSCIMConfigurationRequestRequest: CreateSCIMConfigurationRequestRequestSchema,
    CreateSCIMToken: CreateSCIMTokenSchema,
    CreateSCIMTokenRequestRequest: CreateSCIMTokenRequestRequestSchema,
    CreateServiceToken: CreateServiceTokenSchema,
    CreateServiceTokenRequestRequest: CreateServiceTokenRequestRequestSchema,
    CreateSubscriptionResponseEnvelope: CreateSubscriptionResponseEnvelopeSchema,
    CreateUserSCIMRequestRequest: CreateUserSCIMRequestRequestSchema,
    CredentialsRequestRequest: CredentialsRequestRequestSchema,
    CredentialsResponse: CredentialsResponseSchema,
    CredentialsResponseEnveloped: CredentialsResponseEnvelopedSchema,
    CredentialsResponseList: CredentialsResponseListSchema,
    CredentialsResponseListEnveloped: CredentialsResponseListEnvelopedSchema,
    CustomAttributesComponent: CustomAttributesComponentSchema,
    CustomEnvironmentVariableBulkResponse: CustomEnvironmentVariableBulkResponseSchema,
    CustomEnvironmentVariableBulkResponseFailListEnveloped:
      CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema,
    CustomEnvironmentVariableBulkResponseFailResponse:
      CustomEnvironmentVariableBulkResponseFailResponseSchema,
    CustomEnvironmentVariableBulkResponseListEnveloped:
      CustomEnvironmentVariableBulkResponseListEnvelopedSchema,
    CustomEnvironmentVariableEnveloped: CustomEnvironmentVariableEnvelopedSchema,
    CustomEnvironmentVariableRequest: CustomEnvironmentVariableRequestSchema,
    CustomEnvironmentVariableResponse: CustomEnvironmentVariableResponseSchema,
    CustomEnvironmentVariableTypeEnum: CustomEnvironmentVariableTypeEnumSchema,
    CustomPagination: CustomPaginationSchema,
    DatabricksConnection: DatabricksConnectionSchema,
    DatabricksSparkConnection: DatabricksSparkConnectionSchema,
    DbtAdapterCredentials: DbtAdapterCredentialsSchema,
    DbtAdapterCredentialsRequest: DbtAdapterCredentialsRequestSchema,
    DbtAdapterEnveloped: DbtAdapterEnvelopedSchema,
    DbtAdapterRequest: DbtAdapterRequestSchema,
    DbtAdapterResponse: DbtAdapterResponseSchema,
    DbtAdapterVersion: DbtAdapterVersionSchema,
    DefaultLicenseTypeEnum: DefaultLicenseTypeEnumSchema,
    DeleteSubscriptionResponseData: DeleteSubscriptionResponseDataSchema,
    DeleteSubscriptionResponseEnvelope: DeleteSubscriptionResponseEnvelopeSchema,
    DeleteSubscriptionResponseStatus: DeleteSubscriptionResponseStatusSchema,
    DeployKey: DeployKeySchema,
    DeploymentEnvironmentAuthType: DeploymentEnvironmentAuthTypeSchema,
    DeploymentTypeEnum: DeploymentTypeEnumSchema,
    DetailAccountUserResponse: DetailAccountUserResponseSchema,
    DetailCreateAccountScopedPATResponse: DetailCreateAccountScopedPATResponseSchema,
    DetailCreateSCIMTokenResponse: DetailCreateSCIMTokenResponseSchema,
    DetailCreateServiceTokenResponse: DetailCreateServiceTokenResponseSchema,
    DetailFavoriteAssetResponse: DetailFavoriteAssetResponseSchema,
    DetailGithubApplicationResponse: DetailGithubApplicationResponseSchema,
    DetailLineageIntegrationResponse: DetailLineageIntegrationResponseSchema,
    DetailSCIMConfigResponse: DetailSCIMConfigResponseSchema,
    DetailSCIMTokenResponse: DetailSCIMTokenResponseSchema,
    DetailServiceTokenResponse: DetailServiceTokenResponseSchema,
    DisableEnvironmentOverridesBodyRequest: DisableEnvironmentOverridesBodyRequestSchema,
    EnableEnvironmentOverridesBodyRequest: EnableEnvironmentOverridesBodyRequestSchema,
    EnableIPRestrictionsBodyRequest: EnableIPRestrictionsBodyRequestSchema,
    EncryptedJSONValueRequest: EncryptedJSONValueRequestSchema,
    EntraExtraData: EntraExtraDataSchema,
    EntraExtraDataRequest: EntraExtraDataRequestSchema,
    EnvVarEnvironmentData: EnvVarEnvironmentDataSchema,
    EnvVarEnvironmentResponse: EnvVarEnvironmentResponseSchema,
    EnvVarJobResponse: EnvVarJobResponseSchema,
    EnvVarJobScopeMap: EnvVarJobScopeMapSchema,
    EnvVarUserResponse: EnvVarUserResponseSchema,
    EnvVarUserScopeMap: EnvVarUserScopeMapSchema,
    EnvVarValue: EnvVarValueSchema,
    EnvironmentOverrideResultResource: EnvironmentOverrideResultResourceSchema,
    EnvironmentOverridesResource: EnvironmentOverridesResourceSchema,
    EnvironmentOverridesResponse: EnvironmentOverridesResponseSchema,
    EnvironmentV3: EnvironmentV3Schema,
    EnvironmentV3Enveloped: EnvironmentV3EnvelopedSchema,
    EnvironmentV3ListEnveloped: EnvironmentV3ListEnvelopedSchema,
    EnvironmentV3Request: EnvironmentV3RequestSchema,
    EnvironmentV3Response: EnvironmentV3ResponseSchema,
    Event: EventSchema,
    EventResponseEnvelope: EventResponseEnvelopeSchema,
    ExtendedAttributes: ExtendedAttributesSchema,
    ExtendedAttributesCreateBodyRequest: ExtendedAttributesCreateBodyRequestSchema,
    ExtendedAttributesResponse: ExtendedAttributesResponseSchema,
    ExtendedAttributesUpdateBodyRequest: ExtendedAttributesUpdateBodyRequestSchema,
    Extra: ExtraSchema,
    FabricConnection: FabricConnectionSchema,
    FavoriteAsset: FavoriteAssetSchema,
    FieldGroup: FieldGroupSchema,
    Filters: FiltersSchema,
    GetLineageIntegrationWatchSelectionResponse: GetLineageIntegrationWatchSelectionResponseSchema,
    GetWebhooksReceiptResponseEnvelope: GetWebhooksReceiptResponseEnvelopeSchema,
    GitCloneStrategyEnum: GitCloneStrategyEnumSchema,
    GithubApplication: GithubApplicationSchema,
    Group: GroupSchema,
    GroupEnveloped: GroupEnvelopedSchema,
    GroupListEnveloped: GroupListEnvelopedSchema,
    GroupMemberComponent: GroupMemberComponentSchema,
    GroupPermission: GroupPermissionSchema,
    GroupPermissionListEnveloped: GroupPermissionListEnvelopedSchema,
    GroupPermissionListRequest: GroupPermissionListRequestSchema,
    GroupPermissionRequest: GroupPermissionRequestSchema,
    GroupPermissionResponse: GroupPermissionResponseSchema,
    GroupRequest: GroupRequestSchema,
    GroupResponse: GroupResponseSchema,
    HumanReadableDateStrategyTypeEnum: HumanReadableDateStrategyTypeEnumSchema,
    HumanReadableTimeStrategTypeEnum: HumanReadableTimeStrategTypeEnumSchema,
    IPRestrictionCidr: IPRestrictionCidrSchema,
    IPRestrictionCidrBody: IPRestrictionCidrBodySchema,
    IPRestrictionRule: IPRestrictionRuleSchema,
    IPRestrictionRuleEnveloped: IPRestrictionRuleEnvelopedSchema,
    IPRestrictionRuleListEnveloped: IPRestrictionRuleListEnvelopedSchema,
    IPRestrictionRuleResponse: IPRestrictionRuleResponseSchema,
    IPRestrictionRuleSetEnveloped: IPRestrictionRuleSetEnvelopedSchema,
    IPRestrictionRuleSetResponse: IPRestrictionRuleSetResponseSchema,
    IPRestrictionSetValidate: IPRestrictionSetValidateSchema,
    IPRestrictionType: IPRestrictionTypeSchema,
    InventoryEnvironment: InventoryEnvironmentSchema,
    InventoryEnvironmentExtraData: InventoryEnvironmentExtraDataSchema,
    InventoryEnvironmentResponse: InventoryEnvironmentResponseSchema,
    InventoryJobGroupPageResource: InventoryJobGroupPageResourceSchema,
    InventoryJobGroups: InventoryJobGroupsSchema,
    InventoryJobGroupsResponse: InventoryJobGroupsResponseSchema,
    InventoryJobPaginationResource: InventoryJobPaginationResourceSchema,
    InventoryJobResource: InventoryJobResourceSchema,
    InventorySummary: InventorySummarySchema,
    InventorySummaryResource: InventorySummaryResourceSchema,
    InventorySummaryResponse: InventorySummaryResponseSchema,
    InviteUsersRequestRequest: InviteUsersRequestRequestSchema,
    InviteUsersResponse: InviteUsersResponseSchema,
    InviteUsersResponseEnveloped: InviteUsersResponseEnvelopedSchema,
    JobDefinitionExecution: JobDefinitionExecutionSchema,
    JobDefinitionSchedule: JobDefinitionScheduleSchema,
    JobDefinitionSettings: JobDefinitionSettingsSchema,
    JobDefinitionTriggers: JobDefinitionTriggersSchema,
    JobDefinitionV2: JobDefinitionV2Schema,
    JobTimezones: JobTimezonesSchema,
    JobTimezonesResponse: JobTimezonesResponseSchema,
    JobTypeEnum: JobTypeEnumSchema,
    LastJobRunResource: LastJobRunResourceSchema,
    LatestJobRunResource: LatestJobRunResourceSchema,
    LicenseMapEnveloped: LicenseMapEnvelopedSchema,
    LicenseMapListEnveloped: LicenseMapListEnvelopedSchema,
    LicenseMapRequest: LicenseMapRequestSchema,
    LicenseMapResponse: LicenseMapResponseSchema,
    LicenseType: LicenseTypeSchema,
    LicenseTypeEnum: LicenseTypeEnumSchema,
    LineageIntegration: LineageIntegrationSchema,
    LineageIntegrationCollection: LineageIntegrationCollectionSchema,
    LineageIntegrationConfigSchema: LineageIntegrationConfigSchemaSchema,
    LineageIntegrationType: LineageIntegrationTypeSchema,
    ListGithubApplicationResponse: ListGithubApplicationResponseSchema,
    ListLineageIntegrationCollectionResponse: ListLineageIntegrationCollectionResponseSchema,
    ListLineageIntegrationResponse: ListLineageIntegrationResponseSchema,
    ListSCIMTokenResponse: ListSCIMTokenResponseSchema,
    ListServiceTokenResponse: ListServiceTokenResponseSchema,
    ListWebhooksReceiptsResponseEnvelope: ListWebhooksReceiptsResponseEnvelopeSchema,
    LockCauseEnum: LockCauseEnumSchema,
    MantleEligibility: MantleEligibilitySchema,
    MantleEligibilityResponse: MantleEligibilityResponseSchema,
    MantleStatusResource: MantleStatusResourceSchema,
    Method: MethodSchema,
    MigrationRunCountsResource: MigrationRunCountsResourceSchema,
    MigrationRunSummaryResource: MigrationRunSummaryResourceSchema,
    NotFound: NotFoundSchema,
    NotFoundStatus: NotFoundStatusSchema,
    NullEnum: NullEnumSchema,
    OAuthConfigurationEnveloped: OAuthConfigurationEnvelopedSchema,
    OAuthConfigurationListEnveloped: OAuthConfigurationListEnvelopedSchema,
    OAuthConfigurationRequest: OAuthConfigurationRequestSchema,
    OAuthConfigurationResponse: OAuthConfigurationResponseSchema,
    OptionalApacheSparkConnection: OptionalApacheSparkConnectionSchema,
    OptionalAthenaConnection: OptionalAthenaConnectionSchema,
    OptionalBigqueryConnection: OptionalBigqueryConnectionSchema,
    OptionalBigqueryConnectionV1: OptionalBigqueryConnectionV1Schema,
    OptionalClickHouseConnection: OptionalClickHouseConnectionSchema,
    OptionalDatabricksConnection: OptionalDatabricksConnectionSchema,
    OptionalDatabricksSparkConnection: OptionalDatabricksSparkConnectionSchema,
    OptionalFabricConnection: OptionalFabricConnectionSchema,
    OptionalLineageIntegrationConfigSchema: OptionalLineageIntegrationConfigSchemaSchema,
    OptionalPostgresConnection: OptionalPostgresConnectionSchema,
    OptionalRedshiftConnection: OptionalRedshiftConnectionSchema,
    OptionalSalesforceConnection: OptionalSalesforceConnectionSchema,
    OptionalSnowflakeConnection: OptionalSnowflakeConnectionSchema,
    OptionalSynapseConnection: OptionalSynapseConnectionSchema,
    OptionalTeradataConnection: OptionalTeradataConnectionSchema,
    OptionalTrinoConnection: OptionalTrinoConnectionSchema,
    OverrideActionCountsResource: OverrideActionCountsResourceSchema,
    OverrideActionPreviewsResource: OverrideActionPreviewsResourceSchema,
    PaginatedWebhooksEvents: PaginatedWebhooksEventsSchema,
    PaginatedWebhooksSubscriptions: PaginatedWebhooksSubscriptionsSchema,
    Pagination: PaginationSchema,
    PaginationExtra: PaginationExtraSchema,
    PatchGithubApplicationRequestRequest: PatchGithubApplicationRequestRequestSchema,
    PatchGroupSCIMRequestRequest: PatchGroupSCIMRequestRequestSchema,
    PatchLineageIntegrationRequest: PatchLineageIntegrationRequestSchema,
    PatchOp: PatchOpSchema,
    PatchOperation: PatchOperationSchema,
    PermissionSetEnum: PermissionSetEnumSchema,
    PlanEnum: PlanEnumSchema,
    PostGithubApplicationRequestRequest: PostGithubApplicationRequestRequestSchema,
    PostLineageIntegrationRequest: PostLineageIntegrationRequestSchema,
    PostLineageIntegrationWatchSelectionRequest: PostLineageIntegrationWatchSelectionRequestSchema,
    PostgresConnection: PostgresConnectionSchema,
    PostgresCredentials: PostgresCredentialsSchema,
    PostgresCredentialsRequest: PostgresCredentialsRequestSchema,
    PredefinedPermissionSet: PredefinedPermissionSetSchema,
    PrivateEndpointDetail: PrivateEndpointDetailSchema,
    PrivateEndpointDetailResponse: PrivateEndpointDetailResponseSchema,
    PrivateEndpointList: PrivateEndpointListSchema,
    PrivateEndpointListResponse: PrivateEndpointListResponseSchema,
    ProfileDetail: ProfileDetailSchema,
    ProfileDetailResponse: ProfileDetailResponseSchema,
    ProfileEnvironmentBinding: ProfileEnvironmentBindingSchema,
    ProfileList: ProfileListSchema,
    ProfileListResponse: ProfileListResponseSchema,
    Project: ProjectSchema,
    ProjectEnveloped: ProjectEnvelopedSchema,
    ProjectListEnveloped: ProjectListEnvelopedSchema,
    ProjectRequest: ProjectRequestSchema,
    ProjectResponse: ProjectResponseSchema,
    PublicAuditLogListEnveloped: PublicAuditLogListEnvelopedSchema,
    PublicAuditLogResponse: PublicAuditLogResponseSchema,
    Receipt: ReceiptSchema,
    RedshiftConnection: RedshiftConnectionSchema,
    RedshiftCredentials: RedshiftCredentialsSchema,
    RedshiftCredentialsAuthTypeEnum: RedshiftCredentialsAuthTypeEnumSchema,
    RedshiftCredentialsRequest: RedshiftCredentialsRequestSchema,
    RemoteBackendEnum: RemoteBackendEnumSchema,
    ReplaceUserSCIMRequestRequest: ReplaceUserSCIMRequestRequestSchema,
    RepositoryGitlab: RepositoryGitlabSchema,
    RepositoryV3: RepositoryV3Schema,
    RepositoryV3Enveloped: RepositoryV3EnvelopedSchema,
    RepositoryV3ListEnveloped: RepositoryV3ListEnvelopedSchema,
    RepositoryV3Request: RepositoryV3RequestSchema,
    RepositoryV3Response: RepositoryV3ResponseSchema,
    ResponseData: ResponseDataSchema,
    ResponseStatus: ResponseStatusSchema,
    SCIMConfig: SCIMConfigSchema,
    SCIMToken: SCIMTokenSchema,
    SalesforceConnection: SalesforceConnectionSchema,
    Schema: SchemaSchema,
    SchemaTypeEnum: SchemaTypeEnumSchema,
    ScopeEnum: ScopeEnumSchema,
    SelectionEnum: SelectionEnumSchema,
    SemanticLayerCredentialsListEnveloped: SemanticLayerCredentialsListEnvelopedSchema,
    SemanticLayerCredentialsResponse: SemanticLayerCredentialsResponseSchema,
    ServiceToken: ServiceTokenSchema,
    ServiceTokenListEnveloped: ServiceTokenListEnvelopedSchema,
    ServiceTokenLite: ServiceTokenLiteSchema,
    ServiceTokenPermission: ServiceTokenPermissionSchema,
    ServiceTokenPermissionGrant: ServiceTokenPermissionGrantSchema,
    ServiceTokenPermissionListEnveloped: ServiceTokenPermissionListEnvelopedSchema,
    ServiceTokenPermissionResponse: ServiceTokenPermissionResponseSchema,
    ServiceTokenResponse: ServiceTokenResponseSchema,
    ServiceTokenType: ServiceTokenTypeSchema,
    SnowflakeConnection: SnowflakeConnectionSchema,
    SnowflakeCredentials: SnowflakeCredentialsSchema,
    SnowflakeCredentialsAuthTypeEnum: SnowflakeCredentialsAuthTypeEnumSchema,
    SnowflakeCredentialsRequest: SnowflakeCredentialsRequestSchema,
    Status: StatusSchema,
    StatusEnum: StatusEnumSchema,
    StopReasonEnum: StopReasonEnumSchema,
    Subscription: SubscriptionSchema,
    SubscriptionRequest: SubscriptionRequestSchema,
    SubscriptionResponseEnvelope: SubscriptionResponseEnvelopeSchema,
    SynapseConnection: SynapseConnectionSchema,
    TargetCapabilityResource: TargetCapabilityResourceSchema,
    TargetDbtVersionEnum: TargetDbtVersionEnumSchema,
    TeradataConnection: TeradataConnectionSchema,
    TestSubscriptionResponseData: TestSubscriptionResponseDataSchema,
    TestSubscriptionResponseEnvelope: TestSubscriptionResponseEnvelopeSchema,
    TrinoConnection: TrinoConnectionSchema,
    Type24eEnum: Type24eEnumSchema,
    Type34eEnum: Type34eEnumSchema,
    Type76eEnum: Type76eEnumSchema,
    UnavailableReasonEnum: UnavailableReasonEnumSchema,
    UpdateAnalyticsCredentialBodyRequest: UpdateAnalyticsCredentialBodyRequestSchema,
    UpdateEnvironmentVariableValuesBody: UpdateEnvironmentVariableValuesBodySchema,
    UpdateEnvironmentVariablesBulkBodyRequest: UpdateEnvironmentVariablesBulkBodyRequestSchema,
    UpdateIPRestrictionBodyRequest: UpdateIPRestrictionBodyRequestSchema,
    UpdateProfileBodyRequest: UpdateProfileBodyRequestSchema,
    UpdateServiceTokenRequestRequest: UpdateServiceTokenRequestRequestSchema,
    UpdateSubscriptionResponseEnvelope: UpdateSubscriptionResponseEnvelopeSchema,
    UpdateUserSCIMRequestRequest: UpdateUserSCIMRequestRequestSchema,
    User: UserSchema,
    UserCredentialsEnveloped: UserCredentialsEnvelopedSchema,
    UserCredentialsListEnveloped: UserCredentialsListEnvelopedSchema,
    UserCredentialsRequest: UserCredentialsRequestSchema,
    UserCredentialsResponse: UserCredentialsResponseSchema,
    UserEmailComponent: UserEmailComponentSchema,
    UserLicense: UserLicenseSchema,
    UserListEnveloped: UserListEnvelopedSchema,
    UserNameComponent: UserNameComponentSchema,
    UserOperationComponent: UserOperationComponentSchema,
    UserResponse: UserResponseSchema,
    UserValueComponent: UserValueComponentSchema,
    V3RequestParams: V3RequestParamsSchema,
    V3ResponseExtraData: V3ResponseExtraDataSchema,
    V3ResponsePagination: V3ResponsePaginationSchema,
    VersionGroupEnum: VersionGroupEnumSchema,
    ViewEnum: ViewEnumSchema,
    WatchSelectionItem: WatchSelectionItemSchema,
    WatchSelectionType: WatchSelectionTypeSchema,
    WebhookResponseStatus: WebhookResponseStatusSchema,
    SchemasAdaptersBigqueryV0ConnectionSchemaPriority:
      SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema,
    SchemasAdaptersBigqueryV1ConnectionSchemaPriority:
      SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema,
    SchemasAdaptersSalesforceConnectionSchemaAuthType:
      SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema,
  })
  .get('/api/v3/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListAccountsQuery,
    response: { 200: 'AccountListEnveloped' },
    detail: {
      tags: ['Accounts'],
      description: 'List the Accounts that your API Token is authorized to access.',
      operationId: 'List Accounts',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/analytics-credentials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListAnalyticsCredentialssParams,
    query: ApiModel.ListAnalyticsCredentialssQuery,
    response: { 200: 'AnalyticsCredentialsListResponse' },
    detail: {
      tags: ['Analytics Credentials'],
      description: 'List all Analytics Credentialss.',
      operationId: 'List Analytics Credentialss',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/analytics-credentials', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateAnalyticsCredentialsParams,
    body: 'CreateAnalyticsCredentialBodyRequest',
    response: { 200: 'AnalyticsCredentialsDetailResponse' },
    detail: {
      tags: ['Analytics Credentials'],
      description: 'Create a new Analytics Credentials.',
      operationId: 'Create Analytics Credentials',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/analytics-credentials/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveAnalyticsCredentialsParams,
    query: ApiModel.RetrieveAnalyticsCredentialsQuery,
    response: { 200: 'AnalyticsCredentialsDetailResponse' },
    detail: {
      tags: ['Analytics Credentials'],
      description: 'Retrieve details of a specific Analytics Credentials.',
      operationId: 'Retrieve Analytics Credentials',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .delete('/api/v3/accounts/:account_id/analytics-credentials/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteAnalyticsCredentialsDetailViewParams,
    response: { 200: 'AnalyticsCredentialsDeleteResponse' },
    detail: {
      tags: ['Analytics Credentials'],
      description: 'Delete an existing Analytics Credentials Detail View.',
      operationId: 'Delete Analytics Credentials Detail View',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .patch('/api/v3/accounts/:account_id/analytics-credentials/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateAnalyticsCredentialsParams,
    body: 'UpdateAnalyticsCredentialBodyRequest',
    response: { 200: 'AnalyticsCredentialsDetailResponse' },
    detail: {
      tags: ['Analytics Credentials'],
      description: 'Update an existing Analytics Credentials.',
      operationId: 'Update Analytics Credentials',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/assign-groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AssignUserToGroupsParams,
    body: 'AssignGroupsRequestRequest',
    response: { 200: 'GroupListEnveloped' },
    detail: {
      tags: ['Groups'],
      operationId: 'Assign User to Groups',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/audit-logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListRecentAuditLogEventsParams,
    query: ApiModel.ListRecentAuditLogEventsQuery,
    response: { 200: 'PublicAuditLogListEnveloped' },
    detail: {
      tags: ['Audit Logs'],
      description:
        'Fetch paginated audit log events.\n\nNote: This API is only available to enterprise customers.',
      operationId: 'List Recent Audit Log Events',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/audit-logs/download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetRecentAuditLogEventsCSVParams,
    query: ApiModel.GetRecentAuditLogEventsCSVQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Audit Logs'],
      description:
        'Generate audit log CSV\n\nNote: This API is only available to enterprise customers.',
      operationId: 'Get Recent Audit Log Events CSV',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/audit-logs/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetBulkAuditLogExportStatusParams,
    query: ApiModel.GetBulkAuditLogExportStatusQuery,
    response: { 200: 'AuditLogBulkExportStatusResponseEnveloped' },
    detail: {
      tags: ['Audit Logs'],
      description:
        'Check the status of a bulk export request.\n\nNote: This API is only available to enterprise customers.',
      operationId: 'Get Bulk Audit Log Export Status',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/audit-logs/export', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SubmitBulkAuditLogExportRequestParams,
    response: { 200: 'AuditLogStartBulkExportResponseEnveloped' },
    detail: {
      tags: ['Audit Logs'],
      description:
        'Submit a bulk export request.\n\nNote: This API is only available to enterprise customers.',
      operationId: 'Submit Bulk Audit Log Export Request',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get(
    '/api/v3/accounts/:account_id/audit-logs/export/:job_identifier/download',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DownloadBulkAuditLogExportParams,
      query: ApiModel.DownloadBulkAuditLogExportQuery,
      response: { 200: 'AuditLogBulkExportDownloadResponseEnveloped' },
      detail: {
        tags: ['Audit Logs'],
        description:
          'Download a bulk export of audit log events.\n\nNote: This API is only available to enterprise customers.',
        operationId: 'Download Bulk Audit Log Export',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get('/api/v3/accounts/:account_id/connections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListAccountConnectionsParams,
    query: ApiModel.ListAccountConnectionsQuery,
    response: { 200: 'AccountConnectionListResponse' },
    detail: {
      tags: ['Connections'],
      description: 'List all Account Connections.',
      operationId: 'List Account Connections',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/connections', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateAccountConnectionParams,
    query: ApiModel.CreateAccountConnectionQuery,
    body: 'AccountConnectionCreateBodyRequest',
    response: { 200: 'AccountConnectionDetailResponse' },
    detail: {
      tags: ['Connections'],
      description: 'Create a new Account Connection.',
      operationId: 'Create Account Connection',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/connections/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveAccountConnectionParams,
    query: ApiModel.RetrieveAccountConnectionQuery,
    response: { 200: 'AccountConnectionDetailResponse' },
    detail: {
      tags: ['Connections'],
      description: 'Retrieve details of a specific Account Connection.',
      operationId: 'Retrieve Account Connection',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .delete('/api/v3/accounts/:account_id/connections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteAccountConnectionDeleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Connections'],
      description: 'Delete an existing Account Connection Delete.',
      operationId: 'Delete Account Connection Delete',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .patch('/api/v3/accounts/:account_id/connections/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateAccountConnectionParams,
    body: 'AccountConnectionUpdateBodyRequest',
    response: { 200: 'AccountConnectionDetailResponse' },
    detail: {
      tags: ['Connections'],
      description: 'Update an existing Account Connection.',
      operationId: 'Update Account Connection',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .delete(
    '/api/v3/accounts/:account_id/environments/:environment_id/sao-cache',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteEnvironmentSAOCacheParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Environments'],
        description:
          'Clear the environment SAO (State Aware Orchestration) cache in Redis for the given environment',
        operationId: 'Delete Environment SAO Cache',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get('/api/v3/accounts/:account_id/favorite-assets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListFavoriteAssetResponsesParams,
    query: ApiModel.ListFavoriteAssetResponsesQuery,
    response: { 200: 'DetailFavoriteAssetResponse' },
    detail: {
      tags: ['Favorite Assets'],
      description: 'List all Favorite Asset Responses.',
      operationId: 'List Favorite Asset Responses',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/github-applications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListGithubApplicationsParams,
    query: ApiModel.ListGithubApplicationsQuery,
    response: { 200: 'ListGithubApplicationResponse' },
    detail: {
      tags: ['Github Applications'],
      description: 'List all Github Applications.',
      operationId: 'List Github Applications',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/github-applications', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateGithubApplicationParams,
    body: 'PostGithubApplicationRequestRequest',
    response: { 200: 'DetailGithubApplicationResponse' },
    detail: {
      tags: ['Github Applications'],
      description: 'Create a new Github Application.',
      operationId: 'Create Github Application',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/github-applications/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveGithubApplicationParams,
    query: ApiModel.RetrieveGithubApplicationQuery,
    response: { 200: 'DetailGithubApplicationResponse' },
    detail: {
      tags: ['Github Applications'],
      description: 'Retrieve details of a specific Github Application.',
      operationId: 'Retrieve Github Application',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .delete('/api/v3/accounts/:account_id/github-applications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteGithubApplicationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Github Applications'],
      description: 'Delete an existing Github Application.',
      operationId: 'Delete Github Application',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .patch('/api/v3/accounts/:account_id/github-applications/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateGithubApplicationParams,
    body: 'PatchGithubApplicationRequestRequest',
    response: { 200: 'DetailGithubApplicationResponse' },
    detail: {
      tags: ['Github Applications'],
      description: 'Update an existing Github Application.',
      operationId: 'Update Github Application',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/group-permissions/:group_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AssignGroupPermissionsParams,
    body: 'GroupPermissionListRequest',
    response: { 200: 'GroupPermissionListEnveloped' },
    detail: {
      tags: ['Groups'],
      operationId: 'Assign Group Permissions',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListGroupsParams,
    query: ApiModel.ListGroupsQuery,
    response: { 200: 'GroupListEnveloped' },
    detail: {
      tags: ['Groups'],
      operationId: 'List Groups',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateGroupParams,
    body: 'CreateGroupBodyRequest',
    response: { 200: 'GroupEnveloped' },
    detail: {
      tags: ['Groups'],
      operationId: 'Create Group',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveGroupParams,
    query: ApiModel.RetrieveGroupQuery,
    response: { 200: 'GroupEnveloped' },
    detail: {
      tags: ['Groups'],
      operationId: 'Retrieve Group',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateGroupParams,
    body: 'GroupRequest',
    response: { 200: 'GroupEnveloped' },
    detail: {
      tags: ['Groups'],
      operationId: 'Update Group',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/invites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SendUserInvitesParams,
    body: 'InviteUsersRequestRequest',
    response: { 200: 'InviteUsersResponseEnveloped' },
    detail: {
      tags: ['Invites'],
      description: 'Send email invites to users who you wish to add to this account',
      operationId: 'Send user invites',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/ip-restrictions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListIPRestrictionsParams,
    query: ApiModel.ListIPRestrictionsQuery,
    response: { 200: 'IPRestrictionRuleListEnveloped' },
    detail: {
      tags: ['IP Restriction Endpoints'],
      operationId: 'List IP Restrictions',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/ip-restrictions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SaveIPRestrictionParams,
    body: 'CreateIPRestrictionBodyRequest',
    response: { 200: 'IPRestrictionRuleEnveloped' },
    detail: {
      tags: ['IP Restriction Endpoints'],
      description:
        'Save net-new ip restriction rule\n\nNote: As long as at least one cidr was successfully saved a 2XX will be returned.\nCheck the `extra` key within the response for a list of cidrs that failed to save.',
      operationId: 'Save IP Restriction',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/ip-restrictions-set', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.EnableIPRestrictionsParams,
    body: 'EnableIPRestrictionsBodyRequest',
    response: { 200: 'IPRestrictionRuleSetEnveloped' },
    detail: {
      tags: ['IP Restriction Endpoints'],
      description: 'Toggle the enablement of the IP restriction feature.',
      operationId: 'Enable IP Restrictions',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/ip-restrictions-set/:id/validate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ValidateClientIPAgainstIPRestrictionsParams,
    query: ApiModel.ValidateClientIPAgainstIPRestrictionsQuery,
    response: { 200: 'IPRestrictionSetValidate' },
    detail: {
      tags: ['IP Restriction Endpoints'],
      description:
        'This endpoint returns whether the client ip is acceptable based on the\nconfigured ip restriction rules associated to the rule set.',
      operationId: 'Validate Client IP Against IP Restrictions',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get(
    '/api/v3/accounts/:account_id/ip-restrictions-set/:id/validate/:rule_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ValidateClientIPAgainstIPRestrictionsExcludingSpecifiedIPRuleParams,
      query: ApiModel.ValidateClientIPAgainstIPRestrictionsExcludingSpecifiedIPRuleQuery,
      response: { 200: 'IPRestrictionSetValidate' },
      detail: {
        tags: ['IP Restriction Endpoints'],
        description:
          'This endpoint returns whether the client ip is acceptable based on the\nconfigured ip restriction rules associated to the rule set - excluding the ip rule id\npassed into the url',
        operationId: 'Validate Client IP Against IP Restrictions Excluding Specified IP Rule',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get('/api/v3/accounts/:account_id/ip-restrictions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveIPRestrictionParams,
    query: ApiModel.RetrieveIPRestrictionQuery,
    response: { 200: 'IPRestrictionRuleEnveloped' },
    detail: {
      tags: ['IP Restriction Endpoints'],
      operationId: 'Retrieve IP Restriction',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .put('/api/v3/accounts/:account_id/ip-restrictions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateIPRestrictionParams,
    body: 'UpdateIPRestrictionBodyRequest',
    response: { 200: 'IPRestrictionRule' },
    detail: {
      tags: ['IP Restriction Endpoints'],
      description:
        'Update an existing ip restriction rule\n\nNote: As long as at least one cidr was successfully saved a 2XX will be returned.\nCheck the `extra` key within the response for a list of cidrs that failed to save.',
      operationId: 'Update IP Restriction',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .delete('/api/v3/accounts/:account_id/ip-restrictions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteIPRestrictionParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['IP Restriction Endpoints'],
      operationId: 'Delete IP Restriction',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/jobs/timezones', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveJobTimezonesParams,
    query: ApiModel.RetrieveJobTimezonesQuery,
    response: { 200: 'JobTimezonesResponse' },
    detail: {
      tags: ['Jobs'],
      description: 'The IANA timezone names a job schedule may use.',
      operationId: 'Retrieve Job Timezones',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/license-maps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListLicenseMapsParams,
    query: ApiModel.ListLicenseMapsQuery,
    response: { 200: 'LicenseMapListEnveloped' },
    detail: {
      tags: ['License Maps'],
      operationId: 'List License Maps',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/license-maps', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateLicenseMapParams,
    body: 'LicenseMapRequest',
    response: { 200: 'LicenseMapEnveloped' },
    detail: {
      tags: ['License Maps'],
      operationId: 'Create License Map',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/license-maps/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveLicenseMapParams,
    query: ApiModel.RetrieveLicenseMapQuery,
    response: { 200: 'LicenseMapEnveloped' },
    detail: {
      tags: ['License Maps'],
      operationId: 'Retrieve License Map',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/license-maps/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateLicenseMapParams,
    body: 'LicenseMapRequest',
    response: { 200: 'LicenseMapEnveloped' },
    detail: {
      tags: ['License Maps'],
      operationId: 'Update License Map',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .delete('/api/v3/accounts/:account_id/license-maps/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DestroyLicenseMapParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['License Maps'],
      operationId: 'Destroy License Map',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/mantle-migration/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveWizardMigrationEligibilityParams,
    query: ApiModel.RetrieveWizardMigrationEligibilityQuery,
    response: { 200: 'MantleEligibilityResponse' },
    detail: {
      tags: ['Mantle Migration'],
      description:
        'Return ordered eligibility results for 1-100 projects. Unavailable projects have no status.',
      operationId: 'Retrieve Wizard Migration Eligibility',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post(
    '/api/v3/accounts/:account_id/migration-inventory/environment-overrides/disable',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DisableEnvironmentOverridesParams,
      body: 'DisableEnvironmentOverridesBodyRequest',
      response: { 200: 'EnvironmentOverridesResponse' },
      detail: {
        tags: ['Migration Inventory'],
        description:
          'Revert environments to their configured versions without changing version pins. Each actual revert records a new migration change; already reverted or never upgraded environments are unchanged. Explicit 1-100 IDs are atomic. all:true with view applies to the next slice of up to 1000 matching environments in one transaction and returns a cursor when more remain. 408 means a slice timed out and nothing in it changed. For explicit IDs, 404 hides unavailable resources; 403 indicates insufficient token scopes. Invalid selections return 400.',
        operationId: 'Disable Environment Overrides',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .post(
    '/api/v3/accounts/:account_id/migration-inventory/environment-overrides/enable',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.EnableEnvironmentOverridesParams,
      body: 'EnableEnvironmentOverridesBodyRequest',
      response: { 200: 'EnvironmentOverridesResponse' },
      detail: {
        tags: ['Migration Inventory'],
        description:
          'Upgrade environments to latest. Each actual change records a new migration change; environments already on latest keep their current change. Explicit 1-100 IDs are atomic. all:true with view applies to the next slice of up to 1000 matching environments in one transaction, skips environments the actor cannot change, and returns a cursor when more remain. 408 means a slice timed out and nothing in it changed. For explicit IDs, 404 hides unavailable resources; 403 indicates insufficient token scopes; 409 means an environment no longer has legacy workloads. Invalid selections or unsupported targets return 400.',
        operationId: 'Enable Environment Overrides',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get('/api/v3/accounts/:account_id/migration-inventory/environments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListInventoryEnvironmentsParams,
    query: ApiModel.ListInventoryEnvironmentsQuery,
    response: { 200: 'InventoryEnvironmentResponse' },
    detail: {
      tags: ['Migration Inventory'],
      description:
        'List readable environments with legacy workloads or a saved migration override, in ascending ID order. include_summary adds the same scoped summary as GET /summary/ under extra.migration_summary, using the same read permissions. Returns 400 for invalid pagination or ordering and 404 for an unavailable account or project. Write capabilities are advisory: insufficient_permissions blocks changes, and no_legacy_workloads blocks enabling an environment without legacy workloads.',
      operationId: 'List Inventory Environments',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get(
    '/api/v3/accounts/:account_id/migration-inventory/environments/:environment_id/job-groups',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrieveInventoryJobGroupsParams,
      query: ApiModel.RetrieveInventoryJobGroupsQuery,
      response: { 200: 'InventoryJobGroupsResponse' },
      detail: {
        tags: ['Migration Inventory'],
        description:
          'Return independently paginated compliant and legacy jobs with all-history last runs and runs attributed to the current migration change.',
        operationId: 'Retrieve Inventory Job Groups',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get('/api/v3/accounts/:account_id/migration-inventory/summary', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveInventorySummaryParams,
    query: ApiModel.RetrieveInventorySummaryQuery,
    response: { 200: 'InventorySummaryResponse' },
    detail: {
      tags: ['Migration Inventory'],
      description:
        'Summarize readable inventory for an account or project. The view filters environment_count; compliance covers all readable resources in scope. Pagination and ordering parameters are rejected. include_action_counts adds advisory counts for all matching environments after optional deselections. Returns 404 for an unavailable account or project.',
      operationId: 'Retrieve Inventory Summary',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/oauth-configurations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListOAuthConfigurationsParams,
    query: ApiModel.ListOAuthConfigurationsQuery,
    response: { 200: 'OAuthConfigurationListEnveloped' },
    detail: {
      tags: ['OAuth Configurations'],
      description: 'List OAuthConfigurations',
      operationId: 'List OAuthConfigurations',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/oauth-configurations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateOAuthConfigurationParams,
    body: 'OAuthConfigurationRequest',
    response: { 200: 'OAuthConfigurationEnveloped' },
    detail: {
      tags: ['OAuth Configurations'],
      description: 'Create a new OAuthConfiguration',
      operationId: 'Create OAuthConfiguration',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/oauth-configurations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveOAuthConfigurationParams,
    query: ApiModel.RetrieveOAuthConfigurationQuery,
    response: { 200: 'OAuthConfigurationEnveloped' },
    detail: {
      tags: ['OAuth Configurations'],
      description: 'Retrieve an OAuth Configuration',
      operationId: 'Retrieve OAuth Configuration',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/oauth-configurations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateOAuthConfigurationParams,
    body: 'OAuthConfigurationRequest',
    response: { 200: 'OAuthConfigurationEnveloped' },
    detail: {
      tags: ['OAuth Configurations'],
      description: 'Update an OAuthConfiguration',
      operationId: 'Update OAuth Configuration',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .delete('/api/v3/accounts/:account_id/oauth-configurations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DestroyOAuthConfigurationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['OAuth Configurations'],
      description: 'Delete an OAuth Configuration',
      operationId: 'Destroy OAuth Configuration',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/private-endpoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListPrivateEndpointsParams,
    query: ApiModel.ListPrivateEndpointsQuery,
    response: { 200: 'PrivateEndpointListResponse' },
    detail: {
      tags: ['Private Endpoints'],
      description: 'List all Private Endpoints.',
      operationId: 'List Private Endpoints',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/private-endpoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreatePrivateEndpointParams,
    query: ApiModel.CreatePrivateEndpointQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Private Endpoints'],
      description: 'Create a new Private Endpoints List Alias View.',
      operationId: 'Create Private Endpoint',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get(
    '/api/v3/accounts/:account_id/private-endpoints/:pl_endpoint_ksuid',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrievePrivateEndpointParams,
      query: ApiModel.RetrievePrivateEndpointQuery,
      response: { 200: 'PrivateEndpointDetailResponse' },
      detail: {
        tags: ['Private Endpoints'],
        description: 'Retrieve details of a specific Private Endpoint.',
        operationId: 'Retrieve Private Endpoint',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .delete('/api/v3/accounts/:account_id/private-endpoints/:pl_endpoint_ksuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeletePrivateEndpointParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Private Endpoints'],
      description: '-',
      operationId: 'Delete Private Endpoint',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .patch('/api/v3/accounts/:account_id/private-endpoints/:pl_endpoint_ksuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdatePrivateEndpointParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Private Endpoints'],
      description: '-',
      operationId: 'Update Private Endpoint',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListProjectsParams,
    query: ApiModel.ListProjectsQuery,
    response: { 200: 'ProjectListEnveloped' },
    detail: {
      tags: ['Projects'],
      description: 'List Projects',
      operationId: 'List Projects',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/projects', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateProjectParams,
    body: 'ProjectRequest',
    response: { 200: 'ProjectEnveloped' },
    detail: {
      tags: ['Projects'],
      description: 'Create a new Project',
      operationId: 'Create Project',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/projects/:project_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveProjectParams,
    query: ApiModel.RetrieveProjectQuery,
    response: { 200: 'ProjectEnveloped' },
    detail: {
      tags: ['Projects'],
      description: 'Retrieve a Project',
      operationId: 'Retrieve Project',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/projects/:project_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateProjectParams,
    body: 'ProjectRequest',
    response: { 200: 'ProjectEnveloped' },
    detail: {
      tags: ['Projects'],
      description: 'Update a Project',
      operationId: 'Update Project',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .delete('/api/v3/accounts/:account_id/projects/:project_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DestroyProjectParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects'],
      description: 'Delete Project',
      operationId: 'Destroy Project',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/projects/:project_id/adapters', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateAdapterParams,
    body: 'DbtAdapterRequest',
    response: { 200: 'DbtAdapterEnveloped' },
    detail: {
      tags: ['Adapters'],
      description:
        'Create a new adapter for a project. The ID from this adapter can be used to create Connections or Credentials when necessary.',
      operationId: 'Create Adapter',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrieveAdapterParams,
      query: ApiModel.RetrieveAdapterQuery,
      response: { 200: 'DbtAdapterEnveloped' },
      detail: {
        tags: ['Adapters'],
        description: 'Get an adapter by ID.',
        operationId: 'Retrieve Adapter',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateAdapterParams,
      body: 'DbtAdapterRequest',
      response: { 200: 'DbtAdapterEnveloped' },
      detail: {
        tags: ['Adapters'],
        description: 'Update an adapter.',
        operationId: 'Update Adapter',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .delete('/api/v3/accounts/:account_id/projects/:project_id/adapters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DestroyAdapterParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Adapters'],
      description: 'Delete an adapter.',
      operationId: 'Destroy Adapter',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/projects/:project_id/connections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListConnectionsParams,
    query: ApiModel.ListConnectionsQuery,
    response: { 200: 'BaseConnectionV3ListEnveloped' },
    detail: {
      tags: ['Connections'],
      description: 'List Connections',
      operationId: 'List Connections',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/projects/:project_id/connections', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateConnectionParams,
    body: 'BaseConnectionV3Request',
    response: { 200: 'BaseConnectionV3Enveloped' },
    detail: {
      tags: ['Connections'],
      description: 'Create a new Connection',
      operationId: 'Create Connection',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrieveConnectionParams,
      query: ApiModel.RetrieveConnectionQuery,
      response: { 200: 'BaseConnectionV3Enveloped' },
      detail: {
        tags: ['Connections'],
        description: 'Retrieve a Connection',
        operationId: 'Retrieve Connection',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateConnectionParams,
      body: 'BaseConnectionV3Request',
      response: { 200: 'BaseConnectionV3Enveloped' },
      detail: {
        tags: ['Connections'],
        description: 'Update a Connection',
        operationId: 'Update Connection',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .delete('/api/v3/accounts/:account_id/projects/:project_id/connections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DestroyConnectionParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Connections'],
      description: 'Delete a Connection',
      operationId: 'Destroy Connection',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/projects/:project_id/credentials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListCredentialsParams,
    query: ApiModel.ListCredentialsQuery,
    response: { 200: 'CredentialsResponseListEnveloped' },
    detail: {
      tags: ['Credentials'],
      description:
        'List the credentials for a given project.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. To view non-secret settings in `unencrypted_credential_details`, call Get Credentials for a specific credential ID.',
      operationId: 'List Credentials',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/projects/:project_id/credentials', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateCredentialsParams,
    body: 'CredentialsRequestRequest',
    response: { 200: 'CredentialsResponseEnveloped' },
    detail: {
      tags: ['Credentials'],
      description:
        'Create a new set of credentials to associate with a user or environment.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings.',
      operationId: 'Create Credentials',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetCredentialsParams,
      query: ApiModel.GetCredentialsQuery,
      response: { 200: 'CredentialsResponseEnveloped' },
      detail: {
        tags: ['Credentials'],
        description:
          'Fetch a specific set of credentials.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns non-secret settings in `unencrypted_credential_details`. Non-adapter credential types omit this field. Other project credentials endpoints (List, Create, Update, and Partial Update) return `null` for `unencrypted_credential_details`.',
        operationId: 'Get Credentials',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateCredentialsParams,
      body: 'CredentialsRequestRequest',
      response: { 200: 'CredentialsResponseEnveloped' },
      detail: {
        tags: ['Credentials'],
        description:
          'Update a set of credentials.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings.',
        operationId: 'Update Credentials',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .delete('/api/v3/accounts/:account_id/projects/:project_id/credentials/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteCredentialsParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Credentials'],
      description: 'Delete a set of credentials.',
      operationId: 'Delete Credentials',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .patch(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.PartialUpdateCredentialsParams,
      body: 'CredentialsRequestRequest',
      response: { 200: 'CredentialsResponseEnveloped' },
      detail: {
        tags: ['Credentials'],
        description:
          'Partially update a set of credentials.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings.',
        operationId: 'Partial Update Credentials',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateProjectsEnvironmentVariableParams,
      body: 'CustomEnvironmentVariableRequest',
      response: { 200: 'CustomEnvironmentVariableEnveloped' },
      detail: {
        tags: ['Environment Variables'],
        operationId: 'Create Projects Environment Variable',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateProjectsEnvironmentVariableParams,
      body: 'CustomEnvironmentVariableRequest',
      response: { 200: 'CustomEnvironmentVariableEnveloped' },
      detail: {
        tags: ['Environment Variables'],
        operationId: 'Update Projects Environment Variable',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DestroyProjectsEnvironmentVariableParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Environment Variables'],
        operationId: 'Destroy Projects Environment Variable',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .put(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/bulk',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateProjectsEnvironmentVariablesBulkParams,
      body: 'UpdateEnvironmentVariablesBulkBodyRequest',
      response: { 200: 'BulkPutSuccessResponseEnveloped', 400: 'BulkPutErrorResponseEnveloped' },
      detail: {
        tags: ['Environment Variables'],
        operationId: 'Update Projects Environment Variables Bulk',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/bulk',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateProjectsEnvironmentVariablesBulkParams,
      body: 'CreateEnvironmentVariablesBulkBodyRequest',
      response: {
        200: 'CustomEnvironmentVariableBulkResponseListEnveloped',
        400: 'CustomEnvironmentVariableBulkResponseFailListEnveloped',
      },
      detail: {
        tags: ['Environment Variables'],
        operationId: 'Create Projects Environment Variables Bulk',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/bulk',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DestroyProjectsEnvironmentVariablesBulkParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Environment Variables'],
        operationId: 'Destroy Projects Environment Variables Bulk',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/environment',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrieveProjectsEnvironmentVariablesEnvironmentParams,
      query: ApiModel.RetrieveProjectsEnvironmentVariablesEnvironmentQuery,
      response: { 200: 'EnvVarEnvironmentResponse' },
      detail: {
        tags: ['Environment Variables'],
        operationId: 'Retrieve Projects Environment Variables Environment',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/job',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrieveProjectsEnvironmentVariablesJobParams,
      query: ApiModel.RetrieveProjectsEnvironmentVariablesJobQuery,
      response: { 200: 'EnvVarJobResponse' },
      detail: {
        tags: ['Environment Variables'],
        operationId: 'Retrieve Projects Environment Variables Job',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/user',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrieveProjectsEnvironmentVariablesUserParams,
      query: ApiModel.RetrieveProjectsEnvironmentVariablesUserQuery,
      response: { 200: 'EnvVarUserResponse' },
      detail: {
        tags: ['Environment Variables'],
        operationId: 'Retrieve Projects Environment Variables User',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ListEnvironmentsParams,
      query: ApiModel.ListEnvironmentsQuery,
      response: { 200: 'EnvironmentV3ListEnveloped' },
      detail: {
        tags: ['Environments'],
        description: 'List Environments',
        operationId: 'List Environments',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environments',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateEnvironmentParams,
      body: 'EnvironmentV3Request',
      response: { 200: 'EnvironmentV3Enveloped' },
      detail: {
        tags: ['Environments'],
        description: 'Create a new Environment',
        operationId: 'Create Environment',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrieveEnvironmentParams,
      query: ApiModel.RetrieveEnvironmentQuery,
      response: { 200: 'EnvironmentV3Enveloped' },
      detail: {
        tags: ['Environments'],
        description: 'Retrieve an Environment',
        operationId: 'Retrieve Environment',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateEnvironmentParams,
      body: 'EnvironmentV3Request',
      response: { 200: 'EnvironmentV3Enveloped' },
      detail: {
        tags: ['Environments'],
        description:
          'Replace an Environment. This is a full replace operation — all fields must be provided. Any omitted fields will be reset to their default values (typically null). To avoid unintentionally clearing fields such as credentials_id or connection_id, first retrieve the environment with a GET request and include all current values in the update payload.',
        operationId: 'Update Environment',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DestroyEnvironmentParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Environments'],
        description: 'Delete an Environment',
        operationId: 'Destroy Environment',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateExtendedAttributesParams,
      body: 'ExtendedAttributesCreateBodyRequest',
      response: { 200: 'ExtendedAttributesResponse' },
      detail: {
        tags: ['Extended Attributes'],
        description: 'Create a new Extended Attributes record.',
        operationId: 'Create Extended Attributes',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrieveExtendedAttributesParams,
      query: ApiModel.RetrieveExtendedAttributesQuery,
      response: { 200: 'ExtendedAttributesResponse' },
      detail: {
        tags: ['Extended Attributes'],
        description: 'Retrieve an existing Extended Attributes record.',
        operationId: 'Retrieve Extended Attributes',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DestroyExtendedAttributesParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Extended Attributes'],
        description: 'Delete an existing Extended Attributes record.',
        operationId: 'Destroy Extended Attributes',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .patch(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateExtendedAttributesParams,
      body: 'ExtendedAttributesUpdateBodyRequest',
      response: { 200: 'ExtendedAttributesResponse' },
      detail: {
        tags: ['Extended Attributes'],
        description: 'Update an existing Extended Attributes record.',
        operationId: 'Update Extended Attributes',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ListLineageIntegrationsParams,
      query: ApiModel.ListLineageIntegrationsQuery,
      response: { 200: 'ListLineageIntegrationResponse' },
      detail: {
        tags: ['Lineage Integrations'],
        operationId: 'List Lineage Integrations',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateLineageIntegrationParams,
      body: 'PostLineageIntegrationRequest',
      response: { 200: 'DetailLineageIntegrationResponse' },
      detail: {
        tags: ['Lineage Integrations'],
        operationId: 'Create Lineage Integration',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetLineageIntegrationParams,
      query: ApiModel.GetLineageIntegrationQuery,
      response: { 200: 'DetailLineageIntegrationResponse' },
      detail: {
        tags: ['Lineage Integrations'],
        operationId: 'Get Lineage Integration',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteLineageIntegrationParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Lineage Integrations'],
        operationId: 'Delete Lineage Integration',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .patch(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateLineageIntegrationParams,
      body: 'PatchLineageIntegrationRequest',
      response: { 200: 'DetailLineageIntegrationResponse' },
      detail: {
        tags: ['Lineage Integrations'],
        operationId: 'Update Lineage Integration',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/collections',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ListCollectionsFromBIToolParams,
      query: ApiModel.ListCollectionsFromBIToolQuery,
      response: { 200: 'ListLineageIntegrationCollectionResponse' },
      detail: {
        tags: ['Lineage Integrations'],
        operationId: 'List collections from BI tool',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/collections/:collection_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ListCollectionsFromBITool2Params,
      query: ApiModel.ListCollectionsFromBITool2Query,
      response: { 200: 'ListLineageIntegrationCollectionResponse' },
      detail: {
        tags: ['Lineage Integrations'],
        operationId: 'List collections from BI tool_2',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/selections',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateLineageIntegrationSelectionsParams,
      body: 'PostLineageIntegrationWatchSelectionRequest',
      response: { 200: 'GetLineageIntegrationWatchSelectionResponse' },
      detail: {
        tags: ['Lineage Integrations'],
        operationId: 'Update Lineage Integration Selections',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/managed-repositories',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateManagedRepositoryParams,
      body: 'CreateManagedRepositoryRequestRequest',
      response: { 200: 'RepositoryV3Enveloped' },
      detail: {
        tags: ['Repositories'],
        description: 'Create a new dbt Cloud managed repository.',
        operationId: 'Create Managed Repository',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/managed-repositories/:repository_id/download',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrieveProjectsManagedRepositoriesDownloadParams,
      query: ApiModel.RetrieveProjectsManagedRepositoriesDownloadQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Projects Managed Repositories'],
        description: 'Download a managed repository as a ZIP archive',
        operationId: 'Retrieve Projects Managed Repositories Download',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get('/api/v3/accounts/:account_id/projects/:project_id/profiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListProfilesParams,
    query: ApiModel.ListProfilesQuery,
    response: { 200: 'ProfileListResponse' },
    detail: {
      tags: ['Profiles'],
      description:
        'List profiles.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
      operationId: 'List Profiles',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateProfileParams,
      query: ApiModel.CreateProfileQuery,
      body: 'CreateProfileBodyRequest',
      response: { 200: 'ProfileDetailResponse' },
      detail: {
        tags: ['Profiles'],
        description:
          'Create a new profile.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
        operationId: 'Create Profile',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrieveProfileParams,
      query: ApiModel.RetrieveProfileQuery,
      response: { 200: 'ProfileDetailResponse' },
      detail: {
        tags: ['Profiles'],
        description:
          'Retrieve a specific profile.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
        operationId: 'Retrieve Profile',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .delete('/api/v3/accounts/:account_id/projects/:project_id/profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteProfileParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Profiles'],
      description:
        'Delete an existing profile. The profile must not be assigned to any deployment environments in order to be deleted.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
      operationId: 'Delete Profile',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .patch(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateProfileParams,
      body: 'UpdateProfileBodyRequest',
      response: { 200: 'ProfileDetailResponse' },
      detail: {
        tags: ['Profiles'],
        description:
          'Update an existing profile.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
        operationId: 'Update Profile',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ListRepositoriesParams,
      query: ApiModel.ListRepositoriesQuery,
      response: { 200: 'RepositoryV3ListEnveloped' },
      detail: {
        tags: ['Repositories'],
        description: 'List repositories for the given project',
        operationId: 'List Repositories',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateRepositoryParams,
      body: 'RepositoryV3Request',
      response: { 200: 'RepositoryV3Enveloped' },
      detail: {
        tags: ['Repositories'],
        description: 'Create a new repository for the given project',
        operationId: 'Create Repository',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrieveRepositoryParams,
      query: ApiModel.RetrieveRepositoryQuery,
      response: { 200: 'RepositoryV3Enveloped' },
      detail: {
        tags: ['Repositories'],
        description: 'Get a repository by ID',
        operationId: 'Retrieve Repository',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateRepositoryParams,
      body: 'RepositoryV3Request',
      response: { 200: 'RepositoryV3Enveloped' },
      detail: {
        tags: ['Repositories'],
        description: 'Update a repository',
        operationId: 'Update Repository',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DestroyRepositoryParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Repositories'],
        description: 'Delete a repository',
        operationId: 'Destroy Repository',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get('/api/v3/accounts/:account_id/scim-config', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveSCIMConfigurationParams,
    query: ApiModel.RetrieveSCIMConfigurationQuery,
    response: { 200: 'DetailSCIMConfigResponse' },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Retrieve the SCIM configuration for the account',
      operationId: 'Retrieve SCIM configuration',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/scim-config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateSCIMConfigurationParams,
    body: 'CreateSCIMConfigurationRequestRequest',
    response: { 200: 'DetailSCIMConfigResponse' },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Create SCIM configuration for the account',
      operationId: 'Create SCIM configuration',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/scim-config/tokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveSCIMTokensParams,
    query: ApiModel.RetrieveSCIMTokensQuery,
    response: { 200: 'ListSCIMTokenResponse' },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Retrieve all SCIM tokens',
      operationId: 'Retrieve SCIM tokens',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/scim-config/tokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateSCIMTokenParams,
    body: 'CreateSCIMTokenRequestRequest',
    response: { 200: 'DetailCreateSCIMTokenResponse' },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Create a SCIM token',
      operationId: 'Create SCIM token',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/scim-config/tokens/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveSCIMTokenParams,
    query: ApiModel.RetrieveSCIMTokenQuery,
    response: { 200: 'DetailSCIMTokenResponse' },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Retrieve the specified SCIM token',
      operationId: 'Retrieve SCIM token',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .delete('/api/v3/accounts/:account_id/scim-config/tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteSCIMTokenParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Delete the specified SCIM token',
      operationId: 'Delete SCIM token',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/scim/v2/Groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListSCIMGroupsParams,
    query: ApiModel.ListSCIMGroupsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'List all groups via SCIM',
      operationId: 'List SCIM Groups',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/scim/v2/Groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateSCIMGroupParams,
    body: 'CreateOrReplaceGroupSCIMRequestRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Create a group via SCIM',
      operationId: 'Create SCIM Group',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/scim/v2/Groups/:group_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetSCIMGroupParams,
    query: ApiModel.GetSCIMGroupQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Get a group via SCIM',
      operationId: 'Get SCIM Group',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .put('/api/v3/accounts/:account_id/scim/v2/Groups/:group_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateSCIMGroupParams,
    body: 'CreateOrReplaceGroupSCIMRequestRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Update a group via SCIM using PUT',
      operationId: 'Update SCIM Group',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .delete('/api/v3/accounts/:account_id/scim/v2/Groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteSCIMGroupParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Delete a group via SCIM',
      operationId: 'Delete SCIM Group',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .patch('/api/v3/accounts/:account_id/scim/v2/Groups/:group_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PatchSCIMGroupParams,
    body: 'PatchGroupSCIMRequestRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Update a group via SCIM using PATCH',
      operationId: 'Patch SCIM Group',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/scim/v2/ResourceTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetSCIMResourceTypesParams,
    query: ApiModel.GetSCIMResourceTypesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Get Supported SCIM Resource Types',
      operationId: 'Get SCIM Resource Types',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get(
    '/api/v3/accounts/:account_id/scim/v2/ResourceTypes/:resource_type',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetSCIMResourceTypeDetailsParams,
      query: ApiModel.GetSCIMResourceTypeDetailsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['SCIM Endpoints'],
        description: 'Get Supported SCIM Resource Type Details',
        operationId: 'Get SCIM Resource Type Details',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get('/api/v3/accounts/:account_id/scim/v2/Schemas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetSCIMSchemasParams,
    query: ApiModel.GetSCIMSchemasQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Get Supported SCIM Schemas',
      operationId: 'Get SCIM Schemas',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/scim/v2/Schemas/:schema_uri', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetSCIMSchemaDetailsParams,
    query: ApiModel.GetSCIMSchemaDetailsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Get Supported SCIM Schema Details',
      operationId: 'Get SCIM Schema Details',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/scim/v2/ServiceProviderConfig', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveScimV2ServiceproviderconfigParams,
    query: ApiModel.RetrieveScimV2ServiceproviderconfigQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Get the SCIM Service Provider Config',
      operationId: 'Retrieve Scim V2 Serviceproviderconfig',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/scim/v2/Users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListSCIMUsersParams,
    query: ApiModel.ListSCIMUsersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'List all users via SCIM',
      operationId: 'List SCIM Users',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/scim/v2/Users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateSCIMUserParams,
    body: 'CreateUserSCIMRequestRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Create a user via SCIM',
      operationId: 'Create SCIM User',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/scim/v2/Users/:user_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetSCIMUserParams,
    query: ApiModel.GetSCIMUserQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Get a user via SCIM',
      operationId: 'Get SCIM User',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .put('/api/v3/accounts/:account_id/scim/v2/Users/:user_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ReplaceSCIMUserParams,
    body: 'ReplaceUserSCIMRequestRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Replace a user via SCIM using PUT',
      operationId: 'Replace SCIM User',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .delete('/api/v3/accounts/:account_id/scim/v2/Users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteSCIMUserParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description:
        'Delete a user via SCIM. This endpoint will remove the users license from the account.',
      operationId: 'Delete SCIM User',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .patch('/api/v3/accounts/:account_id/scim/v2/Users/:user_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateSCIMUserParams,
    body: 'UpdateUserSCIMRequestRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['SCIM Endpoints'],
      description: 'Update a user attribute(s) via SCIM',
      operationId: 'Update SCIM User',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/semantic-layer-credentials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListSemanticLayerCredentialsParams,
    query: ApiModel.ListSemanticLayerCredentialsQuery,
    response: { 200: 'SemanticLayerCredentialsListEnveloped' },
    detail: {
      tags: ['Semantic Layer Credentials'],
      operationId: 'List Semantic Layer Credentials',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/service-tokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListServiceTokensParams,
    query: ApiModel.ListServiceTokensQuery,
    response: { 200: 'ListServiceTokenResponse' },
    detail: {
      tags: ['Service Tokens'],
      description:
        "Lists the tokens the caller can see. With `service_principal_id`, that principal's tokens, or\nnone if the caller can't see it. Without it, a caller who can read service tokens gets the\naccount's tokens as before; anyone else gets the tokens of every principal they can see.",
      operationId: 'List Service Tokens',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/service-tokens', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateServiceTokenParams,
    query: ApiModel.CreateServiceTokenQuery,
    body: 'CreateServiceTokenRequestRequest',
    response: { 200: 'DetailCreateServiceTokenResponse' },
    detail: {
      tags: ['Service Tokens'],
      description: 'This endpoint is used to generate a new service token for the account.',
      operationId: 'Create Service Token',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/service-tokens/:service_token_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveServiceTokenParams,
    query: ApiModel.RetrieveServiceTokenQuery,
    response: { 200: 'DetailServiceTokenResponse' },
    detail: {
      tags: ['Service Tokens'],
      operationId: 'Retrieve Service Token',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .put('/api/v3/accounts/:account_id/service-tokens/:service_token_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateServiceTokenParams,
    body: 'UpdateServiceTokenRequestRequest',
    response: { 200: 'DetailServiceTokenResponse' },
    detail: {
      tags: ['Service Tokens'],
      operationId: 'Update Service Token',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .delete('/api/v3/accounts/:account_id/service-tokens/:service_token_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DestroyServiceTokenParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Service Tokens'],
      operationId: 'Destroy Service Token',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get(
    '/api/v3/accounts/:account_id/service-tokens/:service_token_id/permissions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrieveServiceTokensPermissionParams,
      query: ApiModel.RetrieveServiceTokensPermissionQuery,
      response: { 200: 'ServiceTokenPermissionListEnveloped' },
      detail: {
        tags: ['Service Tokens'],
        description: 'List permissions of a given ServiceToken for an account.',
        operationId: 'Retrieve Service Tokens Permission',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get('/api/v3/accounts/:account_id/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUsersParams,
    query: ApiModel.ListUsersQuery,
    response: { 200: 'UserListEnveloped' },
    detail: {
      tags: ['Users'],
      description: 'List users for a given account.',
      operationId: 'List Users',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/users/:user_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveUserParams,
    query: ApiModel.RetrieveUserQuery,
    response: { 200: 'DetailAccountUserResponse' },
    detail: {
      tags: ['Users'],
      operationId: 'Retrieve User',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/users/:user_id/account-apikeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListAccountScopedPATsParams,
    query: ApiModel.ListAccountScopedPATsQuery,
    response: { 200: 'ServiceTokenListEnveloped' },
    detail: {
      tags: ['Users'],
      operationId: 'List Account Scoped PATs',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/users/:user_id/account-apikeys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateAccountScopedPATParams,
    body: 'CreateAccountScopedPATBodyRequest',
    response: { 200: 'DetailCreateAccountScopedPATResponse' },
    detail: {
      tags: ['Users'],
      operationId: 'Create Account Scoped PAT',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetAccountScopedPATParams,
      query: ApiModel.GetAccountScopedPATQuery,
      response: { 200: 'AccountScopedPATResponseEnveloped' },
      detail: {
        tags: ['Users'],
        operationId: 'Get Account Scoped PAT',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .post(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RotateAccountScopedPATParams,
      body: 'AccountScopedPATRotateRequestRequest',
      response: { 200: 'DetailCreateAccountScopedPATResponse' },
      detail: {
        tags: ['Users'],
        operationId: 'Rotate Account Scoped PAT',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .delete('/api/v3/accounts/:account_id/users/:user_id/account-apikeys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteAccountScopedPATParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Users'],
      operationId: 'Delete Account Scoped PAT',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/accounts/:account_id/webhooks/event/:event_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveWebhooksEventParams,
    query: ApiModel.RetrieveWebhooksEventQuery,
    response: { 200: 'EventResponseEnvelope', 404: 'NotFound' },
    detail: {
      tags: ['Webhooks'],
      description:
        'Get a specific event given an event_id.\nThis endpoint is deprecated and should not be called anymore.',
      operationId: 'Retrieve Webhooks Event',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get(
    '/api/v3/accounts/:account_id/webhooks/event/:event_id/receipts',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ListWebhooksEventReceiptsParams,
      query: ApiModel.ListWebhooksEventReceiptsQuery,
      response: { 200: 'ListWebhooksReceiptsResponseEnvelope', 404: 'NotFound' },
      detail: {
        tags: ['Webhooks'],
        description:
          'Get all receipts for a given event id.\nThis endpoint is deprecated and should not be called anymore.',
        operationId: 'List Webhooks Event Receipts',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get('/api/v3/accounts/:account_id/webhooks/receipt/:receipt_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveWebhooksReceiptParams,
    query: ApiModel.RetrieveWebhooksReceiptQuery,
    response: { 200: 'GetWebhooksReceiptResponseEnvelope', 404: 'NotFound' },
    detail: {
      tags: ['Webhooks'],
      description:
        'Get a specific receipt given its id.\nThis endpoint is deprecated and should not be called anymore.',
      operationId: 'Retrieve Webhooks Receipt',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrieveWebhooksSubscriptionParams,
      query: ApiModel.RetrieveWebhooksSubscriptionQuery,
      response: { 200: 'SubscriptionResponseEnvelope', 404: 'NotFound' },
      detail: {
        tags: ['Webhooks'],
        description: 'Get a specific subscription with a subscription id',
        operationId: 'Retrieve Webhooks Subscription',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .put(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateWebhooksSubscriptionParams,
      body: 'SubscriptionRequest',
      response: { 200: 'UpdateSubscriptionResponseEnvelope', 404: 'NotFound' },
      detail: {
        tags: ['Webhooks'],
        description: 'Edit a subscription given a subscription id',
        operationId: 'Update Webhooks Subscription',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .delete(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DestroyWebhooksSubscriptionParams,
      response: { 200: 'DeleteSubscriptionResponseEnvelope', 404: 'NotFound' },
      detail: {
        tags: ['Webhooks'],
        description: 'Delete a specific subscription',
        operationId: 'Destroy Webhooks Subscription',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/event/:event_id/receipt',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ListWebhooksSubscriptionEventReceiptParams,
      query: ApiModel.ListWebhooksSubscriptionEventReceiptQuery,
      response: { 200: 'ListWebhooksReceiptsResponseEnvelope', 404: 'NotFound' },
      detail: {
        tags: ['Webhooks'],
        description: 'Get the receipt for a given subscription id and event id.',
        operationId: 'List Webhooks Subscription Event Receipt',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/events',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ListWebhooksEventsParams,
      query: ApiModel.ListWebhooksEventsQuery,
      response: { 200: 'PaginatedWebhooksEvents', 404: 'NotFound' },
      detail: {
        tags: ['Webhooks'],
        description: 'Get all events for a specific subscription',
        operationId: 'List Webhooks Events',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/test',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.TestWebhooksSubscriptionParams,
      query: ApiModel.TestWebhooksSubscriptionQuery,
      response: { 200: 'TestSubscriptionResponseEnvelope', 404: 'NotFound' },
      detail: {
        tags: ['Webhooks'],
        description: 'Test the client endpoint for a given subscription',
        operationId: 'Test Webhooks Subscription',
        security: [{ BearerAuthentication: [] }],
      },
    },
  )
  .get('/api/v3/accounts/:account_id/webhooks/subscriptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListWebhooksSubscriptionsParams,
    query: ApiModel.ListWebhooksSubscriptionsQuery,
    response: { 200: 'PaginatedWebhooksSubscriptions' },
    detail: {
      tags: ['Webhooks'],
      description: 'Given an account id list all webhook subscriptions',
      operationId: 'List Webhooks Subscriptions',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/accounts/:account_id/webhooks/subscriptions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateWebhooksSubscriptionParams,
    query: ApiModel.CreateWebhooksSubscriptionQuery,
    body: 'SubscriptionRequest',
    response: { 201: 'CreateSubscriptionResponseEnvelope', 404: 'NotFound' },
    detail: {
      tags: ['Webhooks'],
      description: 'Create a new webhook subscription',
      operationId: 'Create Webhooks Subscription',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/adapter-schema', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.RetrieveAdapterSchemaQuery,
    response: { 200: 'AdapterSchemaResponseEnveloped' },
    detail: {
      tags: ['Adapter Schema'],
      description:
        '"\n        Fetch the schema for a given adapter. The schema will include details on available fields for connections and credentials.\n\n        Notes:\n        - salesforce_v0 is currently in beta and not available to all users.\n        ',
      operationId: 'Retrieve Adapter Schema',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/users/:user_id/credentials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUserCredentialsParams,
    query: ApiModel.ListUserCredentialsQuery,
    response: { 200: 'UserCredentialsListEnveloped' },
    detail: {
      tags: ['Users'],
      description:
        "List the development credentials associated with a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
      operationId: 'List User Credentials',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/users/:user_id/credentials', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateUserCredentialsParams,
    body: 'UserCredentialsRequest',
    response: { 200: 'UserCredentialsEnveloped' },
    detail: {
      tags: ['Users'],
      description:
        "Associate a set of development credentials with a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
      operationId: 'Create User Credentials',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .get('/api/v3/users/:user_id/credentials/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetUserCredentialsParams,
    query: ApiModel.GetUserCredentialsQuery,
    response: { 200: 'UserCredentialsListEnveloped' },
    detail: {
      tags: ['Users'],
      description:
        "Get a development credentials association for a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
      operationId: 'Get User Credentials',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .post('/api/v3/users/:user_id/credentials/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateUserCredentialsParams,
    body: 'UserCredentialsRequest',
    response: { 200: 'UserCredentialsEnveloped' },
    detail: {
      tags: ['Users'],
      description:
        "Update which development credentials are associated with a specific user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
      operationId: 'Update User Credentials',
      security: [{ BearerAuthentication: [] }],
    },
  })
  .delete('/api/v3/users/:user_id/credentials/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteUserCredentialsParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Users'],
      description:
        "Delete a development credentials / user association. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
      operationId: 'Delete User Credentials',
      security: [{ BearerAuthentication: [] }],
    },
  })
