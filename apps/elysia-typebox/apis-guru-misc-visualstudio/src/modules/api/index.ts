import { Elysia, t } from 'elysia'
import {
  AddForwardedPortSettingsSchema,
  AgentResponseSchema,
  AvailableSettingsResultSchema,
  AzureLocationSchema,
  BillSummarySchema,
  BillableOwnerBodySchema,
  BillableOwnerTypeSchema,
  BillingPropertiesSchema,
  ChangeResourceDeletionRequestBodySchema,
  ClaimVMBodySchema,
  ClientUsageDataSchema,
  ClientUsageSessionSchema,
  CloudEnvironmentFolderBodySchema,
  CloudEnvironmentResultSchema,
  CloudEnvironmentStateSchema,
  CollectedDataSchema,
  ComputeUsageDetailSchema,
  ConnectionInfoBodySchema,
  ConsumerTypeSchema,
  ContainerInfoSchema,
  ContainerInfoBodySchema,
  CreateCloudEnvironmentBodySchema,
  CreateEnvironmentPoolResourceBodySchema,
  CreateEnvironmentStateChangeBodySchema,
  CreateOrUpdatePoolBodySchema,
  CreatePoolGroupBodySchema,
  CreatePrebuildTemplateBodySchema,
  CreateTemplateResultSchema,
  DelegateIdentitySchema,
  DeletePrebuildTemplatesBodySchema,
  DomainUserCredentialsSchema,
  EnvironmentBillingInfoSchema,
  EnvironmentRegistrationCallbackBodySchema,
  EnvironmentRegistrationCallbackPayloadBodySchema,
  EnvironmentStateChangeSchema,
  EnvironmentUsageSchema,
  ExperimentalFeaturesBodySchema,
  FailoverDetailsSchema,
  GitConfigOptionsBodySchema,
  GitStatusSchema,
  HeartBeatBodySchema,
  HotPoolSettingsSchema,
  IdentityBodySchema,
  IssueDelegatePlanAccessTokenBodySchema,
  LocationInfoResultSchema,
  LocationsResultSchema,
  MessageCodesSchema,
  NetmonCorrelationDataBodySchema,
  NetworkSettingsResourceSchema,
  NetworkSettingsResourceListSchema,
  NetworkSettingsResourcePropertiesSchema,
  NotificationDataBodySchema,
  PersonalizationInfoBodySchema,
  PlanResourceSchema,
  PlanResourceEncryptionPropertiesSchema,
  PlanResourceHeadersSchema,
  PlanResourceIdentitySchema,
  PlanResourceKeyVaultPropertiesSchema,
  PlanResourceListSchema,
  PlanResourcePropertiesSchema,
  PlanResourceUpdateBodySchema,
  PoolSchema,
  PoolConfigRequestBodySchema,
  PoolDefinitionInputSchema,
  PoolGroupResultSchema,
  PoolResultSchema,
  PoolSettingsBodySchema,
  PoolStatusResponseBodySchema,
  PrebuildEnvironmentOptionsSchema,
  PrebuildModeSchema,
  PrebuildReadinessResultSchema,
  PrebuildTemplateInfoSchema,
  PrebuildTemplateInfoResultSchema,
  PrivacyEnumSchema,
  ProblemDetailsSchema,
  ProfileSpecifierSchema,
  ProvisioningStatusResultSchema,
  RPSubscriptionNotificationSchema,
  RPSubscriptionPropertiesSchema,
  RefreshProfileTelemetryPropertiesRequestSchema,
  RefreshProfileTelemetryPropertiesResponseSchema,
  ReplayBillRequestBodySchema,
  RepositoryInfoBodySchema,
  ResourceSubtypeSchema,
  ResourceTypeSchema,
  ResourceUsageDetailSchema,
  RuntimeConstraintsBodySchema,
  ScopedCreateSecretBodySchema,
  ScopedSecretResultBodySchema,
  ScopedUpdateSecretBodySchema,
  SecretDataBodySchema,
  SecretFilterBodySchema,
  SecretFilterTypeSchema,
  SecretScopeSchema,
  SecretTypeSchema,
  SeedInfoBodySchema,
  SkuSchema,
  SkuInfoResultSchema,
  StorageTypeSchema,
  StorageUsageDetailSchema,
  StringStringKeyValuePairSchema,
  SubscriptionAccountOwnerSchema,
  SubscriptionAdditionalPropertiesSchema,
  SubscriptionDataSchema,
  SystemConfigurationResponseSchema,
  TelemetryDataSchema,
  TenantInfoResultSchema,
  TunnelPortInfoResultSchema,
  TunnelPropertiesSchema,
  TunnelTypeSchema,
  UnderInvestigationResponseBodySchema,
  UnfilteredCloudEnvironmentResultSchema,
  UpdateCloudEnvironmentBodySchema,
  UpdatePoolGroupBodySchema,
  UpdatePrebuildTemplateBodySchema,
  UpdatePrebuildTemplateVersionsBodySchema,
  UpdateSystemConfigurationBodySchema,
  UpdateUserSecretsRequestBodySchema,
  UserIdentitySchema,
  VMConnectionInfoSchema,
  VMConnectionTypeSchema,
  VMDiskTypeSchema,
  VMResultSchema,
  VMSpecsSchema,
  VMStatusSchema,
  VmLogsUploadInfoSchema,
  VnetPropertiesSchema,
  VsoPlanInfoSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AddForwardedPortSettings: AddForwardedPortSettingsSchema,
    AgentResponse: AgentResponseSchema,
    AvailableSettingsResult: AvailableSettingsResultSchema,
    AzureLocation: AzureLocationSchema,
    BillSummary: BillSummarySchema,
    BillableOwnerBody: BillableOwnerBodySchema,
    BillableOwnerType: BillableOwnerTypeSchema,
    BillingProperties: BillingPropertiesSchema,
    ChangeResourceDeletionRequestBody: ChangeResourceDeletionRequestBodySchema,
    ClaimVMBody: ClaimVMBodySchema,
    ClientUsageData: ClientUsageDataSchema,
    ClientUsageSession: ClientUsageSessionSchema,
    CloudEnvironmentFolderBody: CloudEnvironmentFolderBodySchema,
    CloudEnvironmentResult: CloudEnvironmentResultSchema,
    CloudEnvironmentState: CloudEnvironmentStateSchema,
    CollectedData: CollectedDataSchema,
    ComputeUsageDetail: ComputeUsageDetailSchema,
    ConnectionInfoBody: ConnectionInfoBodySchema,
    ConsumerType: ConsumerTypeSchema,
    ContainerInfo: ContainerInfoSchema,
    ContainerInfoBody: ContainerInfoBodySchema,
    CreateCloudEnvironmentBody: CreateCloudEnvironmentBodySchema,
    CreateEnvironmentPoolResourceBody: CreateEnvironmentPoolResourceBodySchema,
    CreateEnvironmentStateChangeBody: CreateEnvironmentStateChangeBodySchema,
    CreateOrUpdatePoolBody: CreateOrUpdatePoolBodySchema,
    CreatePoolGroupBody: CreatePoolGroupBodySchema,
    CreatePrebuildTemplateBody: CreatePrebuildTemplateBodySchema,
    CreateTemplateResult: CreateTemplateResultSchema,
    DelegateIdentity: DelegateIdentitySchema,
    DeletePrebuildTemplatesBody: DeletePrebuildTemplatesBodySchema,
    DomainUserCredentials: DomainUserCredentialsSchema,
    EnvironmentBillingInfo: EnvironmentBillingInfoSchema,
    EnvironmentRegistrationCallbackBody: EnvironmentRegistrationCallbackBodySchema,
    EnvironmentRegistrationCallbackPayloadBody: EnvironmentRegistrationCallbackPayloadBodySchema,
    EnvironmentStateChange: EnvironmentStateChangeSchema,
    EnvironmentUsage: EnvironmentUsageSchema,
    ExperimentalFeaturesBody: ExperimentalFeaturesBodySchema,
    FailoverDetails: FailoverDetailsSchema,
    GitConfigOptionsBody: GitConfigOptionsBodySchema,
    GitStatus: GitStatusSchema,
    HeartBeatBody: HeartBeatBodySchema,
    HotPoolSettings: HotPoolSettingsSchema,
    IdentityBody: IdentityBodySchema,
    IssueDelegatePlanAccessTokenBody: IssueDelegatePlanAccessTokenBodySchema,
    LocationInfoResult: LocationInfoResultSchema,
    LocationsResult: LocationsResultSchema,
    MessageCodes: MessageCodesSchema,
    NetmonCorrelationDataBody: NetmonCorrelationDataBodySchema,
    NetworkSettingsResource: NetworkSettingsResourceSchema,
    NetworkSettingsResourceList: NetworkSettingsResourceListSchema,
    NetworkSettingsResourceProperties: NetworkSettingsResourcePropertiesSchema,
    NotificationDataBody: NotificationDataBodySchema,
    PersonalizationInfoBody: PersonalizationInfoBodySchema,
    PlanResource: PlanResourceSchema,
    PlanResourceEncryptionProperties: PlanResourceEncryptionPropertiesSchema,
    PlanResourceHeaders: PlanResourceHeadersSchema,
    PlanResourceIdentity: PlanResourceIdentitySchema,
    PlanResourceKeyVaultProperties: PlanResourceKeyVaultPropertiesSchema,
    PlanResourceList: PlanResourceListSchema,
    PlanResourceProperties: PlanResourcePropertiesSchema,
    PlanResourceUpdateBody: PlanResourceUpdateBodySchema,
    Pool: PoolSchema,
    PoolConfigRequestBody: PoolConfigRequestBodySchema,
    PoolDefinitionInput: PoolDefinitionInputSchema,
    PoolGroupResult: PoolGroupResultSchema,
    PoolResult: PoolResultSchema,
    PoolSettingsBody: PoolSettingsBodySchema,
    PoolStatusResponseBody: PoolStatusResponseBodySchema,
    PrebuildEnvironmentOptions: PrebuildEnvironmentOptionsSchema,
    PrebuildMode: PrebuildModeSchema,
    PrebuildReadinessResult: PrebuildReadinessResultSchema,
    PrebuildTemplateInfo: PrebuildTemplateInfoSchema,
    PrebuildTemplateInfoResult: PrebuildTemplateInfoResultSchema,
    PrivacyEnum: PrivacyEnumSchema,
    ProblemDetails: ProblemDetailsSchema,
    ProfileSpecifier: ProfileSpecifierSchema,
    ProvisioningStatusResult: ProvisioningStatusResultSchema,
    RPSubscriptionNotification: RPSubscriptionNotificationSchema,
    RPSubscriptionProperties: RPSubscriptionPropertiesSchema,
    RefreshProfileTelemetryPropertiesRequest: RefreshProfileTelemetryPropertiesRequestSchema,
    RefreshProfileTelemetryPropertiesResponse: RefreshProfileTelemetryPropertiesResponseSchema,
    ReplayBillRequestBody: ReplayBillRequestBodySchema,
    RepositoryInfoBody: RepositoryInfoBodySchema,
    ResourceSubtype: ResourceSubtypeSchema,
    ResourceType: ResourceTypeSchema,
    ResourceUsageDetail: ResourceUsageDetailSchema,
    RuntimeConstraintsBody: RuntimeConstraintsBodySchema,
    ScopedCreateSecretBody: ScopedCreateSecretBodySchema,
    ScopedSecretResultBody: ScopedSecretResultBodySchema,
    ScopedUpdateSecretBody: ScopedUpdateSecretBodySchema,
    SecretDataBody: SecretDataBodySchema,
    SecretFilterBody: SecretFilterBodySchema,
    SecretFilterType: SecretFilterTypeSchema,
    SecretScope: SecretScopeSchema,
    SecretType: SecretTypeSchema,
    SeedInfoBody: SeedInfoBodySchema,
    Sku: SkuSchema,
    SkuInfoResult: SkuInfoResultSchema,
    StorageType: StorageTypeSchema,
    StorageUsageDetail: StorageUsageDetailSchema,
    StringStringKeyValuePair: StringStringKeyValuePairSchema,
    SubscriptionAccountOwner: SubscriptionAccountOwnerSchema,
    SubscriptionAdditionalProperties: SubscriptionAdditionalPropertiesSchema,
    SubscriptionData: SubscriptionDataSchema,
    SystemConfigurationResponse: SystemConfigurationResponseSchema,
    TelemetryData: TelemetryDataSchema,
    TenantInfoResult: TenantInfoResultSchema,
    TunnelPortInfoResult: TunnelPortInfoResultSchema,
    TunnelProperties: TunnelPropertiesSchema,
    TunnelType: TunnelTypeSchema,
    UnderInvestigationResponseBody: UnderInvestigationResponseBodySchema,
    UnfilteredCloudEnvironmentResult: UnfilteredCloudEnvironmentResultSchema,
    UpdateCloudEnvironmentBody: UpdateCloudEnvironmentBodySchema,
    UpdatePoolGroupBody: UpdatePoolGroupBodySchema,
    UpdatePrebuildTemplateBody: UpdatePrebuildTemplateBodySchema,
    UpdatePrebuildTemplateVersionsBody: UpdatePrebuildTemplateVersionsBodySchema,
    UpdateSystemConfigurationBody: UpdateSystemConfigurationBodySchema,
    UpdateUserSecretsRequestBody: UpdateUserSecretsRequestBodySchema,
    UserIdentity: UserIdentitySchema,
    VMConnectionInfo: VMConnectionInfoSchema,
    VMConnectionType: VMConnectionTypeSchema,
    VMDiskType: VMDiskTypeSchema,
    VMResult: VMResultSchema,
    VMSpecs: VMSpecsSchema,
    VMStatus: VMStatusSchema,
    VmLogsUploadInfo: VmLogsUploadInfoSchema,
    VnetProperties: VnetPropertiesSchema,
    VsoPlanInfo: VsoPlanInfoSchema,
  })
  .post('/api/v1/AgentTelemetry', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1AgentTelemetryBody,
    response: { 204: t.Void(), 401: 'ProblemDetails' },
    detail: { tags: ['AgentTelemetry'], operationId: 'postApiV1AgentTelemetry' },
  })
  .post('/api/v1/AgentTelemetry/standalone', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1AgentTelemetryStandaloneBody,
    response: { 204: t.Void(), 401: 'ProblemDetails' },
    detail: { tags: ['AgentTelemetry'], operationId: 'postApiV1AgentTelemetryStandalone' },
  })
  .get('/api/v1/Agents/:family', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AgentsByFamilyParams,
    response: { 200: 'AgentResponse', 404: 'ProblemDetails' },
    detail: { tags: ['Agents'], operationId: 'getApiV1AgentsByFamily' },
  })
  .get('/api/v1/Environments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1EnvironmentsQuery,
    response: { 200: ApiModel.getApiV1EnvironmentsResponse200, 401: 'ProblemDetails' },
    detail: { tags: ['Environments'], operationId: 'getApiV1Environments' },
  })
  .post('/api/v1/Environments', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1EnvironmentsQuery,
    body: 'CreateCloudEnvironmentBody',
    response: {
      201: 'CloudEnvironmentResult',
      307: 'MessageCodes',
      400: 'MessageCodes',
      401: 'ProblemDetails',
      403: 'MessageCodes',
      409: 'MessageCodes',
      503: 'MessageCodes',
    },
    detail: { tags: ['Environments'], operationId: 'postApiV1Environments' },
  })
  .get('/api/v1/Environments/:environmentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetEnvironmentRouteParams,
    query: ApiModel.GetEnvironmentRouteQuery,
    response: {
      200: 'CloudEnvironmentResult',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
    },
    detail: { tags: ['Environments'], operationId: 'GetEnvironmentRoute' },
  })
  .delete('/api/v1/Environments/:environmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1EnvironmentsByEnvironmentIdParams,
    response: {
      204: t.Void(),
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
    },
    detail: { tags: ['Environments'], operationId: 'deleteApiV1EnvironmentsByEnvironmentId' },
  })
  .patch('/api/v1/Environments/:environmentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiV1EnvironmentsByEnvironmentIdParams,
    body: 'UpdateCloudEnvironmentBody',
    response: {
      200: 'CloudEnvironmentResult',
      400: ApiModel.patchApiV1EnvironmentsByEnvironmentIdResponse400,
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      409: 'ProblemDetails',
    },
    detail: { tags: ['Environments'], operationId: 'patchApiV1EnvironmentsByEnvironmentId' },
  })
  .post('/api/v1/Environments/:environmentId/_callback', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateEnvironmentRouteParams,
    body: 'EnvironmentRegistrationCallbackBody',
    response: {
      200: 'CloudEnvironmentResult',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
    },
    detail: { tags: ['Environments'], operationId: 'UpdateEnvironmentRoute' },
  })
  .get('/api/v1/Environments/:environmentId/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1EnvironmentsByEnvironmentIdArchiveParams,
    response: {
      200: 'UnfilteredCloudEnvironmentResult',
      400: 'MessageCodes',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      503: 'MessageCodes',
    },
    detail: { tags: ['Environments'], operationId: 'getApiV1EnvironmentsByEnvironmentIdArchive' },
  })
  .post('/api/v1/Environments/:environmentId/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1EnvironmentsByEnvironmentIdArchiveParams,
    response: {
      200: 'CloudEnvironmentResult',
      400: 'MessageCodes',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      503: 'MessageCodes',
    },
    detail: { tags: ['Environments'], operationId: 'postApiV1EnvironmentsByEnvironmentIdArchive' },
  })
  .post('/api/v1/Environments/:environmentId/export', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1EnvironmentsByEnvironmentIdExportParams,
    response: {
      200: 'CloudEnvironmentResult',
      400: 'MessageCodes',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      503: 'MessageCodes',
    },
    detail: { tags: ['Environments'], operationId: 'postApiV1EnvironmentsByEnvironmentIdExport' },
  })
  .patch('/api/v1/Environments/:environmentId/folder', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiV1EnvironmentsByEnvironmentIdFolderParams,
    body: 'CloudEnvironmentFolderBody',
    response: {
      200: 'CloudEnvironmentResult',
      400: ApiModel.patchApiV1EnvironmentsByEnvironmentIdFolderResponse400,
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
    },
    detail: { tags: ['Environments'], operationId: 'patchApiV1EnvironmentsByEnvironmentIdFolder' },
  })
  .get('/api/v1/Environments/:environmentId/heartbeattoken', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1EnvironmentsByEnvironmentIdHeartbeattokenParams,
    response: { 200: 'CloudEnvironmentResult', 401: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: {
      tags: ['Environments'],
      operationId: 'getApiV1EnvironmentsByEnvironmentIdHeartbeattoken',
    },
  })
  .post('/api/v1/Environments/:environmentId/notify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1EnvironmentsByEnvironmentIdNotifyParams,
    body: 'NotificationDataBody',
    response: {
      200: ApiModel.postApiV1EnvironmentsByEnvironmentIdNotifyResponse200,
      400: 'MessageCodes',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
    },
    detail: { tags: ['Environments'], operationId: 'postApiV1EnvironmentsByEnvironmentIdNotify' },
  })
  .put('/api/v1/Environments/:environmentId/ports/:port', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1EnvironmentsByEnvironmentIdPortsByPortParams,
    body: 'AddForwardedPortSettings',
    response: {
      200: t.Void(),
      400: 'MessageCodes',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      503: 'MessageCodes',
    },
    detail: {
      tags: ['Environments'],
      operationId: 'putApiV1EnvironmentsByEnvironmentIdPortsByPort',
    },
  })
  .delete('/api/v1/Environments/:environmentId/ports/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1EnvironmentsByEnvironmentIdPortsByPortParams,
    response: {
      200: t.Void(),
      400: 'MessageCodes',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      503: 'MessageCodes',
    },
    detail: {
      tags: ['Environments'],
      operationId: 'deleteApiV1EnvironmentsByEnvironmentIdPortsByPort',
    },
  })
  .patch('/api/v1/Environments/:environmentId/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiV1EnvironmentsByEnvironmentIdRestoreParams,
    response: {
      200: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
    },
    detail: { tags: ['Environments'], operationId: 'patchApiV1EnvironmentsByEnvironmentIdRestore' },
  })
  .put('/api/v1/Environments/:environmentId/secrets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1EnvironmentsByEnvironmentIdSecretsParams,
    body: 'UpdateUserSecretsRequestBody',
    response: {
      204: 'CloudEnvironmentResult',
      307: 'MessageCodes',
      400: 'MessageCodes',
      401: 'ProblemDetails',
      403: 'MessageCodes',
      503: 'MessageCodes',
    },
    detail: { tags: ['Environments'], operationId: 'putApiV1EnvironmentsByEnvironmentIdSecrets' },
  })
  .post('/api/v1/Environments/:environmentId/shutdown', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1EnvironmentsByEnvironmentIdShutdownParams,
    response: {
      200: 'CloudEnvironmentResult',
      400: 'MessageCodes',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
    },
    detail: { tags: ['Environments'], operationId: 'postApiV1EnvironmentsByEnvironmentIdShutdown' },
  })
  .post('/api/v1/Environments/:environmentId/start', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1EnvironmentsByEnvironmentIdStartParams,
    query: ApiModel.postApiV1EnvironmentsByEnvironmentIdStartQuery,
    response: {
      200: 'CloudEnvironmentResult',
      400: 'MessageCodes',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      503: 'MessageCodes',
    },
    detail: { tags: ['Environments'], operationId: 'postApiV1EnvironmentsByEnvironmentIdStart' },
  })
  .get('/api/v1/Environments/:environmentId/state', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1EnvironmentsByEnvironmentIdStateParams,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: { tags: ['Environments'], operationId: 'getApiV1EnvironmentsByEnvironmentIdState' },
  })
  .get('/api/v1/Environments/:environmentId/updates', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1EnvironmentsByEnvironmentIdUpdatesParams,
    response: { 200: 'CloudEnvironmentResult', 401: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: { tags: ['Environments'], operationId: 'getApiV1EnvironmentsByEnvironmentIdUpdates' },
  })
  .post('/api/v1/GenevaActions/Billing/resend', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReplayBillRequestBody',
    response: { 200: 'BillSummary', 404: 'ProblemDetails' },
    detail: { tags: ['Billing'], operationId: 'postApiV1GenevaActionsBillingResend' },
  })
  .get('/api/v1/GenevaActions/Billing/:environmentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1GenevaActionsBillingByEnvironmentIdParams,
    query: ApiModel.getApiV1GenevaActionsBillingByEnvironmentIdQuery,
    response: { 200: 'BillSummary', 404: 'ProblemDetails' },
    detail: { tags: ['Billing'], operationId: 'getApiV1GenevaActionsBillingByEnvironmentId' },
  })
  .get('/api/v1/GenevaActions/Billing/:environmentId/state-changes', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1GenevaActionsBillingByEnvironmentIdStateChangesParams,
    response: { 200: 'EnvironmentStateChange', 404: 'ProblemDetails' },
    detail: {
      tags: ['Billing'],
      operationId: 'getApiV1GenevaActionsBillingByEnvironmentIdStateChanges',
    },
  })
  .post('/api/v1/GenevaActions/Billing/:environmentId/state-changes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1GenevaActionsBillingByEnvironmentIdStateChangesParams,
    body: 'CreateEnvironmentStateChangeBody',
    response: { 200: 'EnvironmentStateChange', 404: 'ProblemDetails' },
    detail: {
      tags: ['Billing'],
      operationId: 'postApiV1GenevaActionsBillingByEnvironmentIdStateChanges',
    },
  })
  .post('/api/v1/GenevaActions/Configuration/:target', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1GenevaActionsConfigurationByTargetParams,
    body: 'UpdateSystemConfigurationBody',
    response: { 200: 'SystemConfigurationResponse', 400: 'ProblemDetails' },
    detail: { tags: ['Configuration'], operationId: 'postApiV1GenevaActionsConfigurationByTarget' },
  })
  .get('/api/v1/GenevaActions/Configuration/:target/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1GenevaActionsConfigurationByTargetByKeyParams,
    response: { 200: 'SystemConfigurationResponse', 404: 'ProblemDetails' },
    detail: {
      tags: ['Configuration'],
      operationId: 'getApiV1GenevaActionsConfigurationByTargetByKey',
    },
  })
  .delete('/api/v1/GenevaActions/Configuration/:target/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1GenevaActionsConfigurationByTargetByKeyParams,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Configuration'],
      operationId: 'deleteApiV1GenevaActionsConfigurationByTargetByKey',
    },
  })
  .get('/api/v1/GenevaActions/Environments/:environmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1GenevaActionsEnvironmentsByEnvironmentIdParams,
    response: { 200: 'CloudEnvironmentResult', 404: 'ProblemDetails' },
    detail: {
      tags: ['Environments'],
      operationId: 'getApiV1GenevaActionsEnvironmentsByEnvironmentId',
    },
  })
  .delete('/api/v1/GenevaActions/Environments/:environmentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1GenevaActionsEnvironmentsByEnvironmentIdParams,
    query: ApiModel.deleteApiV1GenevaActionsEnvironmentsByEnvironmentIdQuery,
    response: { 204: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Environments'],
      operationId: 'deleteApiV1GenevaActionsEnvironmentsByEnvironmentId',
    },
  })
  .put('/api/v1/GenevaActions/Environments/:environmentId/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1GenevaActionsEnvironmentsByEnvironmentIdArchiveParams,
    response: { 200: 'CloudEnvironmentResult', 404: 'ProblemDetails' },
    detail: {
      tags: ['Environments'],
      operationId: 'putApiV1GenevaActionsEnvironmentsByEnvironmentIdArchive',
    },
  })
  .get(
    '/api/v1/GenevaActions/Environments/:environmentId/archived_storage_sas/:targetBlob',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.getApiV1GenevaActionsEnvironmentsByEnvironmentIdArchived_storage_sasByTargetBlobParams,
      response: {
        200: ApiModel.getApiV1GenevaActionsEnvironmentsByEnvironmentIdArchived_storage_sasByTargetBlobResponse200,
        404: 'ProblemDetails',
      },
      detail: {
        tags: ['Environments'],
        operationId:
          'getApiV1GenevaActionsEnvironmentsByEnvironmentIdArchived_storage_sasByTargetBlob',
      },
    },
  )
  .put('/api/v1/GenevaActions/Environments/:environmentId/shutdown', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1GenevaActionsEnvironmentsByEnvironmentIdShutdownParams,
    response: { 200: 'CloudEnvironmentResult', 404: 'ProblemDetails' },
    detail: {
      tags: ['Environments'],
      operationId: 'putApiV1GenevaActionsEnvironmentsByEnvironmentIdShutdown',
    },
  })
  .post(
    '/api/v1/GenevaActions/Environments/:environmentId/upload/running/vm/logs',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postApiV1GenevaActionsEnvironmentsByEnvironmentIdUploadRunningVmLogsParams,
      response: { 200: 'VmLogsUploadInfo', 404: 'ProblemDetails' },
      detail: {
        tags: ['Environments'],
        operationId: 'postApiV1GenevaActionsEnvironmentsByEnvironmentIdUploadRunningVmLogs',
      },
    },
  )
  .post('/api/v1/GenevaActions/Pools/change-resource-deletion-setting', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChangeResourceDeletionRequestBody',
    response: { 200: 'SystemConfigurationResponse', 400: 'ProblemDetails' },
    detail: {
      tags: ['Pools'],
      operationId: 'postApiV1GenevaActionsPoolsChangeResourceDeletionSetting',
    },
  })
  .post('/api/v1/GenevaActions/Pools/:poolCode/rotate-pool', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1GenevaActionsPoolsByPoolCodeRotatePoolParams,
    response: { 200: t.Void(), 400: 'ProblemDetails', 503: t.Void() },
    detail: { tags: ['Pools'], operationId: 'postApiV1GenevaActionsPoolsByPoolCodeRotatePool' },
  })
  .post('/api/v1/GenevaActions/Pools/:poolCode', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1GenevaActionsPoolsByPoolCodeParams,
    body: 'PoolConfigRequestBody',
    response: { 200: 'SystemConfigurationResponse', 400: 'ProblemDetails' },
    detail: { tags: ['Pools'], operationId: 'postApiV1GenevaActionsPoolsByPoolCode' },
  })
  .post('/api/v1/GenevaActions/Prebuilds/pools/createorupdatesettings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PoolSettingsBody',
    response: { 201: t.Void(), 400: 'MessageCodes', 401: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: {
      tags: ['Prebuilds'],
      operationId: 'postApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettings',
    },
  })
  .post('/api/v1/GenevaActions/Prebuilds/pools/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PoolSettingsBody',
    response: { 201: t.Void(), 401: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: { tags: ['Prebuilds'], operationId: 'postApiV1GenevaActionsPrebuildsPoolsDelete' },
  })
  .post('/api/v1/GenevaActions/Privacy/refresh-profile-telemetry-properties', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefreshProfileTelemetryPropertiesRequest',
    response: { 200: 'RefreshProfileTelemetryPropertiesResponse', 400: 'ProblemDetails' },
    detail: {
      tags: ['Privacy'],
      operationId: 'postApiV1GenevaActionsPrivacyRefreshProfileTelemetryProperties',
    },
  })
  .post('/api/v1/GenevaActions/Resources/:resourceId/under-investigation', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1GenevaActionsResourcesByResourceIdUnderInvestigationParams,
    response: { 200: 'UnderInvestigationResponseBody', 400: 'ProblemDetails' },
    detail: {
      tags: ['Resources'],
      operationId: 'postApiV1GenevaActionsResourcesByResourceIdUnderInvestigation',
    },
  })
  .post('/api/v1/GenevaActions/VnetPoolDefinitions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PoolDefinitionInput',
    response: { 200: t.Void(), 400: 'ProblemDetails', 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['VnetPoolDefinitions'],
      operationId: 'postApiV1GenevaActionsVnetPoolDefinitions',
    },
  })
  .delete('/api/v1/GenevaActions/VnetPoolDefinitions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PoolDefinitionInput',
    response: { 200: t.Void(), 400: 'ProblemDetails', 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['VnetPoolDefinitions'],
      operationId: 'deleteApiV1GenevaActionsVnetPoolDefinitions',
    },
  })
  .post('/api/v1/HeartBeat', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'HeartBeatBody',
    response: { 204: t.Void(), 422: 'ProblemDetails' },
    detail: { tags: ['HeartBeat'], operationId: 'postApiV1HeartBeat' },
  })
  .get('/api/v1/Locations', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LocationsResult' },
    detail: { tags: ['Locations'], operationId: 'getApiV1Locations' },
  })
  .get('/api/v1/Locations/:location', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LocationsByLocationParams,
    query: ApiModel.getApiV1LocationsByLocationQuery,
    response: {
      200: 'LocationInfoResult',
      400: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
    },
    detail: { tags: ['Locations'], operationId: 'getApiV1LocationsByLocation' },
  })
  .put('/api/v1/Prebuilds/pools/:poolId/instances', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1PrebuildsPoolsByPoolIdInstancesParams,
    body: 'CreateEnvironmentPoolResourceBody',
    response: { 201: t.Void(), 401: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: { tags: ['Prebuilds'], operationId: 'putApiV1PrebuildsPoolsByPoolIdInstances' },
  })
  .post('/api/v1/Prebuilds/pools/:poolId/instances', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1PrebuildsPoolsByPoolIdInstancesParams,
    body: 'CreateEnvironmentPoolResourceBody',
    response: { 201: t.Void(), 401: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: { tags: ['Prebuilds'], operationId: 'postApiV1PrebuildsPoolsByPoolIdInstances' },
  })
  .get('/api/v1/Prebuilds/template/:environmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetTemplateInfoRouteParams,
    response: {
      200: 'PrebuildTemplateInfoResult',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
    },
    detail: { tags: ['Prebuilds'], operationId: 'GetTemplateInfoRoute' },
  })
  .get(
    '/api/v1/Prebuilds/templates/repo/:repoId/branch/:branchName/hash/:prebuildHash/location/:location/skus',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetPrebuildReadinessRouteParams,
      query: ApiModel.GetPrebuildReadinessRouteQuery,
      response: {
        200: 'PrebuildReadinessResult',
        400: ApiModel.GetPrebuildReadinessRouteResponse400,
        401: 'ProblemDetails',
        403: 'ProblemDetails',
        404: 'ProblemDetails',
      },
      detail: { tags: ['Prebuilds'], operationId: 'GetPrebuildReadinessRoute' },
    },
  )
  .get('/api/v1/Sas', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiV1SasResponse200,
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
    },
    detail: { tags: ['Sas'], operationId: 'getApiV1Sas' },
  })
  .get('/api/v1/Secrets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecretsQuery,
    response: {
      200: ApiModel.getApiV1SecretsResponse200,
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
    },
    detail: { tags: ['Secrets'], operationId: 'getApiV1Secrets' },
  })
  .post('/api/v1/Secrets', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1SecretsQuery,
    body: 'ScopedCreateSecretBody',
    response: { 200: 'ScopedSecretResultBody', 401: 'ProblemDetails', 403: 'ProblemDetails' },
    detail: { tags: ['Secrets'], operationId: 'postApiV1Secrets' },
  })
  .put('/api/v1/Secrets/:secretId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1SecretsBySecretIdParams,
    query: ApiModel.putApiV1SecretsBySecretIdQuery,
    body: 'ScopedUpdateSecretBody',
    response: { 200: 'ScopedSecretResultBody', 401: 'ProblemDetails', 403: 'ProblemDetails' },
    detail: { tags: ['Secrets'], operationId: 'putApiV1SecretsBySecretId' },
  })
  .delete('/api/v1/Secrets/:secretId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1SecretsBySecretIdParams,
    query: ApiModel.deleteApiV1SecretsBySecretIdQuery,
    response: { 204: t.Void(), 401: 'ProblemDetails', 403: 'ProblemDetails' },
    detail: { tags: ['Secrets'], operationId: 'deleteApiV1SecretsBySecretId' },
  })
  .get('/api/v1/Tenant/:tenantId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1TenantByTenantIdParams,
    response: {
      200: 'TenantInfoResult',
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: { tags: ['Tenant'], operationId: 'getApiV1TenantByTenantId' },
  })
  .put('/api/v1/Tenant/:tenantId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1TenantByTenantIdParams,
    response: {
      200: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: { tags: ['Tenant'], operationId: 'putApiV1TenantByTenantId' },
  })
  .delete('/api/v1/Tenant/:tenantId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1TenantByTenantIdParams,
    response: {
      200: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: { tags: ['Tenant'], operationId: 'deleteApiV1TenantByTenantId' },
  })
  .post('/api/v1/Tokens/plans/:planName/deleteAllCodespaces', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1TokensPlansByPlanNameDeleteAllCodespacesParams,
    query: ApiModel.postApiV1TokensPlansByPlanNameDeleteAllCodespacesQuery,
    headers: ApiModel.postApiV1TokensPlansByPlanNameDeleteAllCodespacesHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Tokens'], operationId: 'postApiV1TokensPlansByPlanNameDeleteAllCodespaces' },
  })
  .post('/api/v1/Tokens/plans/:planName/readAllCodespaces', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1TokensPlansByPlanNameReadAllCodespacesParams,
    query: ApiModel.postApiV1TokensPlansByPlanNameReadAllCodespacesQuery,
    headers: ApiModel.postApiV1TokensPlansByPlanNameReadAllCodespacesHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Tokens'], operationId: 'postApiV1TokensPlansByPlanNameReadAllCodespaces' },
  })
  .post('/api/v1/Tokens/plans/:planName/writeCodespaces', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1TokensPlansByPlanNameWriteCodespacesParams,
    query: ApiModel.postApiV1TokensPlansByPlanNameWriteCodespacesQuery,
    headers: ApiModel.postApiV1TokensPlansByPlanNameWriteCodespacesHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Tokens'], operationId: 'postApiV1TokensPlansByPlanNameWriteCodespaces' },
  })
  .post('/api/v1/Tokens/plans/:planName/writeDelegates', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1TokensPlansByPlanNameWriteDelegatesParams,
    headers: ApiModel.postApiV1TokensPlansByPlanNameWriteDelegatesHeaders,
    body: 'IssueDelegatePlanAccessTokenBody',
    response: { 200: t.Void() },
    detail: { tags: ['Tokens'], operationId: 'postApiV1TokensPlansByPlanNameWriteDelegates' },
  })
  .put(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.putApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameParams,
      headers:
        ApiModel.putApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameHeaders,
      body: 'PlanResource',
      response: { 200: t.Void() },
      detail: {
        tags: ['Tokens'],
        operationId:
          'putApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceName',
      },
    },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/deleteAllCodespaces',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameDeleteAllCodespacesParams,
      query:
        ApiModel.postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameDeleteAllCodespacesQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Tokens'],
        operationId:
          'postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameDeleteAllCodespaces',
      },
    },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/deleteAllEnvironments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameDeleteAllEnvironmentsParams,
      query:
        ApiModel.postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameDeleteAllEnvironmentsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Tokens'],
        operationId:
          'postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameDeleteAllEnvironments',
      },
    },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/readAllCodespaces',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameReadAllCodespacesParams,
      query:
        ApiModel.postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameReadAllCodespacesQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Tokens'],
        operationId:
          'postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameReadAllCodespaces',
      },
    },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/readAllEnvironments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameReadAllEnvironmentsParams,
      query:
        ApiModel.postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameReadAllEnvironmentsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Tokens'],
        operationId:
          'postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameReadAllEnvironments',
      },
    },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeCodespaces',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameWriteCodespacesParams,
      query:
        ApiModel.postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameWriteCodespacesQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Tokens'],
        operationId:
          'postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameWriteCodespaces',
      },
    },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeDelegates',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameWriteDelegatesParams,
      body: 'IssueDelegatePlanAccessTokenBody',
      response: { 200: t.Void() },
      detail: {
        tags: ['Tokens'],
        operationId:
          'postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameWriteDelegates',
      },
    },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeEnvironments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameWriteEnvironmentsParams,
      query:
        ApiModel.postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameWriteEnvironmentsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Tokens'],
        operationId:
          'postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameWriteEnvironments',
      },
    },
  )
  .get('/api/v1/Tunnel/:environmentId/portInfo', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1TunnelByEnvironmentIdPortInfoParams,
    query: ApiModel.getApiV1TunnelByEnvironmentIdPortInfoQuery,
    response: {
      200: 'TunnelPortInfoResult',
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
    },
    detail: { tags: ['Tunnel'], operationId: 'getApiV1TunnelByEnvironmentIdPortInfo' },
  })
  .post('/api/v1/UserSubscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1UserSubscriptionsQuery,
    response: { 200: t.Void() },
    detail: { tags: ['UserSubscriptions'], operationId: 'postApiV1UserSubscriptions' },
  })
  .delete('/api/v1/UserSubscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV1UserSubscriptionsQuery,
    response: { 200: t.Void() },
    detail: { tags: ['UserSubscriptions'], operationId: 'deleteApiV1UserSubscriptions' },
  })
  .get('/api/v1/pools/default', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1PoolsDefaultQuery,
    response: { 200: ApiModel.getApiV1PoolsDefaultResponse200, 400: 'ProblemDetails' },
    detail: { tags: ['Pools'], operationId: 'getApiV1PoolsDefault' },
  })
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/GitHub.Network/:resourceType/SubscriptionLifeCycleNotification',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.putApiV1SubscriptionsBySubscriptionIdProvidersGitHubNetworkByResourceTypeSubscriptionLifeCycleNotificationParams,
      body: 'RPSubscriptionNotification',
      response: { 200: t.Void() },
      detail: {
        tags: ['NetworkSettings'],
        operationId:
          'putApiV1SubscriptionsBySubscriptionIdProvidersGitHub.NetworkByResourceTypeSubscriptionLifeCycleNotification',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/GitHub.Network/:resourceType/resourceReadBegin',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdProvidersGitHubNetworkByResourceTypeResourceReadBeginParams,
      body: 'NetworkSettingsResourceList',
      response: { 200: t.Void() },
      detail: {
        tags: ['NetworkSettings'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdProvidersGitHub.NetworkByResourceTypeResourceReadBegin',
      },
    },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.Codespaces/plans/SubscriptionLifeCycleNotification',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.putApiV1SubscriptionsBySubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotificationParams,
      body: 'RPSubscriptionNotification',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'putApiV1SubscriptionsBySubscriptionIdProvidersMicrosoft.CodespacesPlansSubscriptionLifeCycleNotification',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBeginParams,
      body: 'PlanResourceList',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdProvidersMicrosoft.CodespacesPlansResourceReadBegin',
      },
    },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.VSOnline/plans/SubscriptionLifeCycleNotification',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.putApiV1SubscriptionsBySubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotificationParams,
      body: 'RPSubscriptionNotification',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'putApiV1SubscriptionsBySubscriptionIdProvidersMicrosoft.VSOnlinePlansSubscriptionLifeCycleNotification',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBeginParams,
      body: 'PlanResourceList',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdProvidersMicrosoft.VSOnlinePlansResourceReadBegin',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/resourceReadBegin',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeResourceReadBeginParams,
      body: 'NetworkSettingsResourceList',
      response: { 200: t.Void() },
      detail: {
        tags: ['NetworkSettings'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHub.NetworkByResourceTypeResourceReadBegin',
      },
    },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.putApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameParams,
      body: 'NetworkSettingsResource',
      response: { 200: t.Void() },
      detail: {
        tags: ['NetworkSettings'],
        operationId:
          'putApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHub.NetworkByResourceTypeByResourceName',
      },
    },
  )
  .delete(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.deleteApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameParams,
      body: 'NetworkSettingsResource',
      response: { 200: t.Void() },
      detail: {
        tags: ['NetworkSettings'],
        operationId:
          'deleteApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHub.NetworkByResourceTypeByResourceName',
      },
    },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.patchApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameParams,
      body: 'NetworkSettingsResource',
      response: { 200: t.Void() },
      detail: {
        tags: ['NetworkSettings'],
        operationId:
          'patchApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHub.NetworkByResourceTypeByResourceName',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceCreationCompleted',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameResourceCreationCompletedParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['NetworkSettings'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHub.NetworkByResourceTypeByResourceNameResourceCreationCompleted',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceCreationValidate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameResourceCreationValidateParams,
      body: 'NetworkSettingsResource',
      response: { 200: t.Void() },
      detail: {
        tags: ['NetworkSettings'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHub.NetworkByResourceTypeByResourceNameResourceCreationValidate',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceDeletionCompleted',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameResourceDeletionCompletedParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['NetworkSettings'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHub.NetworkByResourceTypeByResourceNameResourceDeletionCompleted',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceDeletionValidate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameResourceDeletionValidateParams,
      body: 'NetworkSettingsResource',
      response: { 200: t.Void() },
      detail: {
        tags: ['NetworkSettings'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHub.NetworkByResourceTypeByResourceNameResourceDeletionValidate',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourcePatchCompleted',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameResourcePatchCompletedParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['NetworkSettings'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHub.NetworkByResourceTypeByResourceNameResourcePatchCompleted',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourcePatchValidate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameResourcePatchValidateParams,
      body: 'NetworkSettingsResource',
      response: { 200: t.Void() },
      detail: {
        tags: ['NetworkSettings'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHub.NetworkByResourceTypeByResourceNameResourcePatchValidate',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceReadBegin',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameResourceReadBeginParams,
      body: 'NetworkSettingsResource',
      response: { 200: t.Void() },
      detail: {
        tags: ['NetworkSettings'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHub.NetworkByResourceTypeByResourceNameResourceReadBegin',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBeginParams,
      body: 'PlanResourceList',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.CodespacesPlansResourceReadBegin',
      },
    },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.putApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameParams,
      headers:
        ApiModel.putApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameHeaders,
      body: 'PlanResource',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'putApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.CodespacesPlansByResourceName',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteAllCodespaces',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameDeleteAllCodespacesParams,
      query:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameDeleteAllCodespacesQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.CodespacesPlansByResourceNameDeleteAllCodespaces',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteAllEnvironments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameDeleteAllEnvironmentsParams,
      query:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameDeleteAllEnvironmentsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.CodespacesPlansByResourceNameDeleteAllEnvironments',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readAllCodespaces',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameReadAllCodespacesParams,
      query:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameReadAllCodespacesQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.CodespacesPlansByResourceNameReadAllCodespaces',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readAllEnvironments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameReadAllEnvironmentsParams,
      query:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameReadAllEnvironmentsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.CodespacesPlansByResourceNameReadAllEnvironments',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readDelegates',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameReadDelegatesParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.CodespacesPlansByResourceNameReadDelegates',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceCreationCompleted',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameResourceCreationCompletedParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.CodespacesPlansByResourceNameResourceCreationCompleted',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceCreationValidate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameResourceCreationValidateParams,
      body: 'PlanResource',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.CodespacesPlansByResourceNameResourceCreationValidate',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceDeletionValidate',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameResourceDeletionValidateParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.CodespacesPlansByResourceNameResourceDeletionValidate',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourcePatchCompleted',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameResourcePatchCompletedParams,
      headers:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameResourcePatchCompletedHeaders,
      body: 'PlanResourceUpdateBody',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.CodespacesPlansByResourceNameResourcePatchCompleted',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourcePatchValidate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameResourcePatchValidateParams,
      body: 'PlanResourceUpdateBody',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.CodespacesPlansByResourceNameResourcePatchValidate',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceReadBegin',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameResourceReadBeginParams,
      body: 'PlanResource',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.CodespacesPlansByResourceNameResourceReadBegin',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeCodespaces',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameWriteCodespacesParams,
      query:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameWriteCodespacesQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.CodespacesPlansByResourceNameWriteCodespaces',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeDelegates',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameWriteDelegatesParams,
      body: 'IssueDelegatePlanAccessTokenBody',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.CodespacesPlansByResourceNameWriteDelegates',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeEnvironments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameWriteEnvironmentsParams,
      query:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameWriteEnvironmentsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.CodespacesPlansByResourceNameWriteEnvironments',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBeginParams,
      body: 'PlanResourceList',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.VSOnlinePlansResourceReadBegin',
      },
    },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.putApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameParams,
      headers:
        ApiModel.putApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameHeaders,
      body: 'PlanResource',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'putApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.VSOnlinePlansByResourceName',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteAllCodespaces',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameDeleteAllCodespacesParams,
      query:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameDeleteAllCodespacesQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.VSOnlinePlansByResourceNameDeleteAllCodespaces',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteAllEnvironments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameDeleteAllEnvironmentsParams,
      query:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameDeleteAllEnvironmentsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.VSOnlinePlansByResourceNameDeleteAllEnvironments',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readAllCodespaces',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameReadAllCodespacesParams,
      query:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameReadAllCodespacesQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.VSOnlinePlansByResourceNameReadAllCodespaces',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readAllEnvironments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameReadAllEnvironmentsParams,
      query:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameReadAllEnvironmentsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.VSOnlinePlansByResourceNameReadAllEnvironments',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readDelegates',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameReadDelegatesParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.VSOnlinePlansByResourceNameReadDelegates',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceCreationCompleted',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameResourceCreationCompletedParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.VSOnlinePlansByResourceNameResourceCreationCompleted',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceCreationValidate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameResourceCreationValidateParams,
      body: 'PlanResource',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.VSOnlinePlansByResourceNameResourceCreationValidate',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceDeletionValidate',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameResourceDeletionValidateParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.VSOnlinePlansByResourceNameResourceDeletionValidate',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourcePatchCompleted',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameResourcePatchCompletedParams,
      headers:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameResourcePatchCompletedHeaders,
      body: 'PlanResourceUpdateBody',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.VSOnlinePlansByResourceNameResourcePatchCompleted',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourcePatchValidate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameResourcePatchValidateParams,
      body: 'PlanResourceUpdateBody',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.VSOnlinePlansByResourceNameResourcePatchValidate',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceReadBegin',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameResourceReadBeginParams,
      body: 'PlanResource',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.VSOnlinePlansByResourceNameResourceReadBegin',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeCodespaces',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameWriteCodespacesParams,
      query:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameWriteCodespacesQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.VSOnlinePlansByResourceNameWriteCodespaces',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeDelegates',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameWriteDelegatesParams,
      body: 'IssueDelegatePlanAccessTokenBody',
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.VSOnlinePlansByResourceNameWriteDelegates',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeEnvironments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameWriteEnvironmentsParams,
      query:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameWriteEnvironmentsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoft.VSOnlinePlansByResourceNameWriteEnvironments',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteDelegates',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameDeleteDelegatesParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdByResourceGroupProvidersMicrosoft.CodespacesPlansByResourceNameDeleteDelegates',
      },
    },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteDelegates',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiV1SubscriptionsBySubscriptionIdByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameDeleteDelegatesParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Plans'],
        operationId:
          'postApiV1SubscriptionsBySubscriptionIdByResourceGroupProvidersMicrosoft.VSOnlinePlansByResourceNameDeleteDelegates',
      },
    },
  )
  .get('/api/v1/tenant/:tenantId/Pool/:poolName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1TenantByTenantIdPoolByPoolNameParams,
    response: {
      200: 'PoolResult',
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: { tags: ['Pool'], operationId: 'getApiV1TenantByTenantIdPoolByPoolName' },
  })
  .put('/api/v1/tenant/:tenantId/Pool/:poolName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1TenantByTenantIdPoolByPoolNameParams,
    body: 'CreateOrUpdatePoolBody',
    response: {
      200: 'PoolResult',
      202: 'PoolResult',
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: { tags: ['Pool'], operationId: 'putApiV1TenantByTenantIdPoolByPoolName' },
  })
  .delete('/api/v1/tenant/:tenantId/Pool/:poolName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1TenantByTenantIdPoolByPoolNameParams,
    response: {
      200: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: { tags: ['Pool'], operationId: 'deleteApiV1TenantByTenantIdPoolByPoolName' },
  })
  .patch('/api/v1/tenant/:tenantId/Pool/:poolName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiV1TenantByTenantIdPoolByPoolNameParams,
    body: 'CreateOrUpdatePoolBody',
    response: {
      200: 'PoolResult',
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: { tags: ['Pool'], operationId: 'patchApiV1TenantByTenantIdPoolByPoolName' },
  })
  .get('/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1TenantByTenantIdPoolGroupByPoolGroupNameParams,
    response: {
      200: 'PoolGroupResult',
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['PoolGroup'],
      operationId: 'getApiV1TenantByTenantIdPoolGroupByPoolGroupName',
    },
  })
  .put('/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1TenantByTenantIdPoolGroupByPoolGroupNameParams,
    body: 'CreatePoolGroupBody',
    response: {
      200: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['PoolGroup'],
      operationId: 'putApiV1TenantByTenantIdPoolGroupByPoolGroupName',
    },
  })
  .delete('/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1TenantByTenantIdPoolGroupByPoolGroupNameParams,
    response: {
      200: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['PoolGroup'],
      operationId: 'deleteApiV1TenantByTenantIdPoolGroupByPoolGroupName',
    },
  })
  .patch('/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiV1TenantByTenantIdPoolGroupByPoolGroupNameParams,
    body: 'UpdatePoolGroupBody',
    response: {
      200: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['PoolGroup'],
      operationId: 'patchApiV1TenantByTenantIdPoolGroupByPoolGroupName',
    },
  })
  .get('/api/v1/tenant/:tenantId/pool/:poolName/Vm', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1TenantByTenantIdPoolByPoolNameVmParams,
    response: {
      200: ApiModel.getApiV1TenantByTenantIdPoolByPoolNameVmResponse200,
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: { tags: ['Vm'], operationId: 'getApiV1TenantByTenantIdPoolByPoolNameVm' },
  })
  .get('/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1TenantByTenantIdPoolByPoolNameVmByVmNameParams,
    response: {
      200: 'VMResult',
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: { tags: ['Vm'], operationId: 'getApiV1TenantByTenantIdPoolByPoolNameVmByVmName' },
  })
  .put('/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1TenantByTenantIdPoolByPoolNameVmByVmNameParams,
    body: 'ClaimVMBody',
    response: {
      200: 'VMResult',
      202: 'VMResult',
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: { tags: ['Vm'], operationId: 'putApiV1TenantByTenantIdPoolByPoolNameVmByVmName' },
  })
  .delete('/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1TenantByTenantIdPoolByPoolNameVmByVmNameParams,
    response: {
      200: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: { tags: ['Vm'], operationId: 'deleteApiV1TenantByTenantIdPoolByPoolNameVmByVmName' },
  })
  .post('/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1TenantByTenantIdPoolByPoolNameVmByVmNameStartParams,
    response: {
      200: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: { tags: ['Vm'], operationId: 'postApiV1TenantByTenantIdPoolByPoolNameVmByVmNameStart' },
  })
  .post('/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1TenantByTenantIdPoolByPoolNameVmByVmNameStopParams,
    response: {
      200: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      500: t.Void(),
      503: t.Void(),
    },
    detail: { tags: ['Vm'], operationId: 'postApiV1TenantByTenantIdPoolByPoolNameVmByVmNameStop' },
  })
  .post('/api/v2/prebuilds/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeletePrebuildTemplatesBody',
    response: {
      200: t.Void(),
      400: 'MessageCodes',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      503: 'MessageCodes',
    },
    detail: { tags: ['PrebuildsV'], operationId: 'postApiV2PrebuildsDelete' },
  })
  .delete('/api/v2/prebuilds/repository/:repoId/branch/:branchName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV2PrebuildsRepositoryByRepoIdBranchByBranchNameParams,
    response: {
      200: t.Void(),
      400: 'MessageCodes',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      503: 'MessageCodes',
    },
    detail: {
      tags: ['PrebuildsV'],
      operationId: 'deleteApiV2PrebuildsRepositoryByRepoIdBranchByBranchName',
    },
  })
  .post('/api/v2/prebuilds/templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePrebuildTemplateBody',
    response: { 201: 'CreateTemplateResult', 400: 'MessageCodes', 401: 'ProblemDetails' },
    detail: { tags: ['PrebuildsV'], operationId: 'postApiV2PrebuildsTemplates' },
  })
  .get(
    '/api/v2/prebuilds/templates/skus/repo/:repoId/branch/:branchName/hash/:prebuildHash/location/:location/devcontainerpath/:devContainerPath',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetPrebuildReadinessSkusRouteParams,
      query: ApiModel.GetPrebuildReadinessSkusRouteQuery,
      response: {
        200: 'PrebuildReadinessResult',
        400: ApiModel.GetPrebuildReadinessSkusRouteResponse400,
        401: 'ProblemDetails',
        403: 'ProblemDetails',
        404: 'ProblemDetails',
      },
      detail: { tags: ['PrebuildsV'], operationId: 'GetPrebuildReadinessSkusRoute' },
    },
  )
  .post('/api/v2/prebuilds/templates/updatemaxversions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdatePrebuildTemplateVersionsBody',
    response: {
      200: t.Void(),
      400: 'MessageCodes',
      401: 'ProblemDetails',
      404: 'ProblemDetails',
      503: 'MessageCodes',
    },
    detail: { tags: ['PrebuildsV'], operationId: 'postApiV2PrebuildsTemplatesUpdatemaxversions' },
  })
  .post('/api/v2/prebuilds/templates/:templateId/updatestatus', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV2PrebuildsTemplatesByTemplateIdUpdatestatusParams,
    body: 'UpdatePrebuildTemplateBody',
    response: {
      200: t.Void(),
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
    },
    detail: {
      tags: ['PrebuildsV'],
      operationId: 'postApiV2PrebuildsTemplatesByTemplateIdUpdatestatus',
    },
  })
