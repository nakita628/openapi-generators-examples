import { t, type UnwrapSchema } from 'elysia'
import {
  CloudEnvironmentResultSchema,
  MessageCodesSchema,
  PlanResourceHeadersSchema,
  PoolStatusResponseBodySchema,
  ScopedSecretResultBodySchema,
  TelemetryDataSchema,
  VMResultSchema,
} from '../../components/schemas'

export const ApiModel = {
  postApiV1AgentTelemetryBody: t.Array(TelemetryDataSchema),
  postApiV1AgentTelemetryStandaloneBody: t.Array(TelemetryDataSchema),
  getApiV1AgentsByFamilyParams: t.Object({ family: t.String() }),
  getApiV1EnvironmentsQuery: t.Object({
    name: t.Optional(t.String()),
    planId: t.Optional(t.String()),
    deleted: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV1EnvironmentsResponse200: t.Array(CloudEnvironmentResultSchema),
  postApiV1EnvironmentsQuery: t.Object({ access: t.Optional(t.Boolean()) }),
  GetEnvironmentRouteParams: t.Object({ environmentId: t.String({ format: 'uuid' }) }),
  GetEnvironmentRouteQuery: t.Object({
    connect: t.Optional(t.Boolean()),
    pfConnect: t.Optional(t.Boolean()),
    deleted: t.Optional(t.Boolean({ default: false })),
  }),
  deleteApiV1EnvironmentsByEnvironmentIdParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  patchApiV1EnvironmentsByEnvironmentIdParams: t.Object({ environmentId: t.String() }),
  patchApiV1EnvironmentsByEnvironmentIdResponse400: t.Array(MessageCodesSchema),
  UpdateEnvironmentRouteParams: t.Object({ environmentId: t.String() }),
  getApiV1EnvironmentsByEnvironmentIdArchiveParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  postApiV1EnvironmentsByEnvironmentIdArchiveParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  postApiV1EnvironmentsByEnvironmentIdExportParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  patchApiV1EnvironmentsByEnvironmentIdFolderParams: t.Object({ environmentId: t.String() }),
  patchApiV1EnvironmentsByEnvironmentIdFolderResponse400: t.Array(MessageCodesSchema),
  getApiV1EnvironmentsByEnvironmentIdHeartbeattokenParams: t.Object({ environmentId: t.String() }),
  postApiV1EnvironmentsByEnvironmentIdNotifyParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  postApiV1EnvironmentsByEnvironmentIdNotifyResponse200: t.String(),
  putApiV1EnvironmentsByEnvironmentIdPortsByPortParams: t.Object({
    environmentId: t.String(),
    port: t.Integer({ format: 'int32', minimum: 1, maximum: 65535 }),
  }),
  deleteApiV1EnvironmentsByEnvironmentIdPortsByPortParams: t.Object({
    environmentId: t.String(),
    port: t.Integer({ format: 'int32', minimum: 1, maximum: 65535 }),
  }),
  patchApiV1EnvironmentsByEnvironmentIdRestoreParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  putApiV1EnvironmentsByEnvironmentIdSecretsParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  postApiV1EnvironmentsByEnvironmentIdShutdownParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  postApiV1EnvironmentsByEnvironmentIdStartParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  postApiV1EnvironmentsByEnvironmentIdStartQuery: t.Object({ access: t.Optional(t.Boolean()) }),
  getApiV1EnvironmentsByEnvironmentIdStateParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  getApiV1EnvironmentsByEnvironmentIdUpdatesParams: t.Object({ environmentId: t.String() }),
  getApiV1GenevaActionsBillingByEnvironmentIdParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  getApiV1GenevaActionsBillingByEnvironmentIdQuery: t.Object({
    startTime: t.Optional(t.String()),
    endTime: t.Optional(t.String()),
  }),
  getApiV1GenevaActionsBillingByEnvironmentIdStateChangesParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  postApiV1GenevaActionsBillingByEnvironmentIdStateChangesParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  postApiV1GenevaActionsConfigurationByTargetParams: t.Object({ target: t.String() }),
  getApiV1GenevaActionsConfigurationByTargetByKeyParams: t.Object({
    target: t.String(),
    key: t.String(),
  }),
  deleteApiV1GenevaActionsConfigurationByTargetByKeyParams: t.Object({
    target: t.String(),
    key: t.String(),
  }),
  getApiV1GenevaActionsEnvironmentsByEnvironmentIdParams: t.Object({ environmentId: t.String() }),
  deleteApiV1GenevaActionsEnvironmentsByEnvironmentIdParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  deleteApiV1GenevaActionsEnvironmentsByEnvironmentIdQuery: t.Object({
    deletionType: t.Optional(t.String()),
  }),
  putApiV1GenevaActionsEnvironmentsByEnvironmentIdArchiveParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  getApiV1GenevaActionsEnvironmentsByEnvironmentIdArchived_storage_sasByTargetBlobParams: t.Object({
    environmentId: t.String(),
    targetBlob: t.String(),
  }),
  getApiV1GenevaActionsEnvironmentsByEnvironmentIdArchived_storage_sasByTargetBlobResponse200:
    t.String(),
  putApiV1GenevaActionsEnvironmentsByEnvironmentIdShutdownParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  postApiV1GenevaActionsEnvironmentsByEnvironmentIdUploadRunningVmLogsParams: t.Object({
    environmentId: t.String(),
  }),
  postApiV1GenevaActionsPoolsByPoolCodeRotatePoolParams: t.Object({ poolCode: t.String() }),
  postApiV1GenevaActionsPoolsByPoolCodeParams: t.Object({ poolCode: t.String() }),
  postApiV1GenevaActionsResourcesByResourceIdUnderInvestigationParams: t.Object({
    resourceId: t.String(),
  }),
  getApiV1LocationsByLocationParams: t.Object({ location: t.String() }),
  getApiV1LocationsByLocationQuery: t.Object({ planId: t.Optional(t.String()) }),
  putApiV1PrebuildsPoolsByPoolIdInstancesParams: t.Object({ poolId: t.String() }),
  postApiV1PrebuildsPoolsByPoolIdInstancesParams: t.Object({ poolId: t.String() }),
  GetTemplateInfoRouteParams: t.Object({ environmentId: t.String({ format: 'uuid' }) }),
  GetPrebuildReadinessRouteParams: t.Object({
    repoId: t.String(),
    branchName: t.String(),
    prebuildHash: t.String(),
    location: t.String(),
  }),
  GetPrebuildReadinessRouteQuery: t.Object({
    storageType: t.Optional(t.UnionEnum(['0 (V1)', '1 (V2)'], { default: undefined })),
  }),
  GetPrebuildReadinessRouteResponse400: t.String(),
  getApiV1SasResponse200: t.Array(ScopedSecretResultBodySchema),
  getApiV1SecretsQuery: t.Object({ planId: t.Optional(t.String()) }),
  getApiV1SecretsResponse200: t.Array(ScopedSecretResultBodySchema),
  postApiV1SecretsQuery: t.Object({ planId: t.Optional(t.String()) }),
  putApiV1SecretsBySecretIdParams: t.Object({ secretId: t.String({ format: 'uuid' }) }),
  putApiV1SecretsBySecretIdQuery: t.Object({ planId: t.Optional(t.String()) }),
  deleteApiV1SecretsBySecretIdParams: t.Object({ secretId: t.String({ format: 'uuid' }) }),
  deleteApiV1SecretsBySecretIdQuery: t.Object({
    planId: t.Optional(t.String()),
    scope: t.Optional(t.UnionEnum(['1 (Plan)', '2 (User)'], { default: undefined })),
  }),
  getApiV1TenantByTenantIdParams: t.Object({ tenantId: t.String({ format: 'uuid' }) }),
  putApiV1TenantByTenantIdParams: t.Object({ tenantId: t.String({ format: 'uuid' }) }),
  deleteApiV1TenantByTenantIdParams: t.Object({ tenantId: t.String({ format: 'uuid' }) }),
  postApiV1TokensPlansByPlanNameDeleteAllCodespacesParams: t.Object({ planName: t.String() }),
  postApiV1TokensPlansByPlanNameDeleteAllCodespacesQuery: t.Object({
    expiration: t.Optional(t.Date()),
  }),
  postApiV1TokensPlansByPlanNameDeleteAllCodespacesHeaders: t.Object({
    'x-subscription-id': t.Optional(t.String()),
  }),
  postApiV1TokensPlansByPlanNameReadAllCodespacesParams: t.Object({ planName: t.String() }),
  postApiV1TokensPlansByPlanNameReadAllCodespacesQuery: t.Object({
    expiration: t.Optional(t.Date()),
  }),
  postApiV1TokensPlansByPlanNameReadAllCodespacesHeaders: t.Object({
    'x-subscription-id': t.Optional(t.String()),
  }),
  postApiV1TokensPlansByPlanNameWriteCodespacesParams: t.Object({ planName: t.String() }),
  postApiV1TokensPlansByPlanNameWriteCodespacesQuery: t.Object({
    expiration: t.Optional(t.Date()),
  }),
  postApiV1TokensPlansByPlanNameWriteCodespacesHeaders: t.Object({
    'x-subscription-id': t.Optional(t.String()),
  }),
  postApiV1TokensPlansByPlanNameWriteDelegatesParams: t.Object({ planName: t.String() }),
  postApiV1TokensPlansByPlanNameWriteDelegatesHeaders: t.Object({
    'x-subscription-id': t.Optional(t.String()),
  }),
  putApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      providerNamespace: t.String(),
      resourceName: t.String(),
    }),
  putApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameHeaders:
    t.Object({ headers: t.Optional(PlanResourceHeadersSchema) }),
  postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameDeleteAllCodespacesParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      providerNamespace: t.String(),
      resourceName: t.String(),
    }),
  postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameDeleteAllCodespacesQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameDeleteAllEnvironmentsParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      providerNamespace: t.String(),
      resourceName: t.String(),
    }),
  postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameDeleteAllEnvironmentsQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameReadAllCodespacesParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      providerNamespace: t.String(),
      resourceName: t.String(),
    }),
  postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameReadAllCodespacesQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameReadAllEnvironmentsParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      providerNamespace: t.String(),
      resourceName: t.String(),
    }),
  postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameReadAllEnvironmentsQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameWriteCodespacesParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      providerNamespace: t.String(),
      resourceName: t.String(),
    }),
  postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameWriteCodespacesQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameWriteDelegatesParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      providerNamespace: t.String(),
      resourceName: t.String(),
    }),
  postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameWriteEnvironmentsParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      providerNamespace: t.String(),
      resourceName: t.String(),
    }),
  postApiV1TokensSubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersByProviderNamespacePlansByResourceNameWriteEnvironmentsQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  getApiV1TunnelByEnvironmentIdPortInfoParams: t.Object({
    environmentId: t.String({ format: 'uuid' }),
  }),
  getApiV1TunnelByEnvironmentIdPortInfoQuery: t.Object({
    portNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  postApiV1UserSubscriptionsQuery: t.Object({ email: t.Optional(t.String()) }),
  deleteApiV1UserSubscriptionsQuery: t.Object({ email: t.Optional(t.String()) }),
  getApiV1PoolsDefaultQuery: t.Object({ skuName: t.Optional(t.Array(t.String())) }),
  getApiV1PoolsDefaultResponse200: t.Array(PoolStatusResponseBodySchema),
  putApiV1SubscriptionsBySubscriptionIdProvidersGitHubNetworkByResourceTypeSubscriptionLifeCycleNotificationParams:
    t.Object({ subscriptionId: t.String(), resourceType: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdProvidersGitHubNetworkByResourceTypeResourceReadBeginParams:
    t.Object({ subscriptionId: t.String(), resourceType: t.String() }),
  putApiV1SubscriptionsBySubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotificationParams:
    t.Object({ subscriptionId: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBeginParams:
    t.Object({ subscriptionId: t.String() }),
  putApiV1SubscriptionsBySubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotificationParams:
    t.Object({ subscriptionId: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBeginParams:
    t.Object({ subscriptionId: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeResourceReadBeginParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceType: t.String() }),
  putApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      resourceType: t.String(),
      resourceName: t.String(),
    }),
  deleteApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      resourceType: t.String(),
      resourceName: t.String(),
    }),
  patchApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      resourceType: t.String(),
      resourceName: t.String(),
    }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameResourceCreationCompletedParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      resourceType: t.String(),
      resourceName: t.String(),
    }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameResourceCreationValidateParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      resourceType: t.String(),
      resourceName: t.String(),
    }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameResourceDeletionCompletedParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      resourceType: t.String(),
      resourceName: t.String(),
    }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameResourceDeletionValidateParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      resourceType: t.String(),
      resourceName: t.String(),
    }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameResourcePatchCompletedParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      resourceType: t.String(),
      resourceName: t.String(),
    }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameResourcePatchValidateParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      resourceType: t.String(),
      resourceName: t.String(),
    }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersGitHubNetworkByResourceTypeByResourceNameResourceReadBeginParams:
    t.Object({
      subscriptionId: t.String(),
      resourceGroup: t.String(),
      resourceType: t.String(),
      resourceName: t.String(),
    }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBeginParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String() }),
  putApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  putApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameHeaders:
    t.Object({ headers: t.Optional(PlanResourceHeadersSchema) }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameDeleteAllCodespacesParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameDeleteAllCodespacesQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameDeleteAllEnvironmentsParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameDeleteAllEnvironmentsQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameReadAllCodespacesParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameReadAllCodespacesQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameReadAllEnvironmentsParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameReadAllEnvironmentsQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameReadDelegatesParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameResourceCreationCompletedParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameResourceCreationValidateParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameResourceDeletionValidateParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameResourcePatchCompletedParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameResourcePatchCompletedHeaders:
    t.Object({ headers: t.Optional(PlanResourceHeadersSchema) }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameResourcePatchValidateParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameResourceReadBeginParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameWriteCodespacesParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameWriteCodespacesQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameWriteDelegatesParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameWriteEnvironmentsParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameWriteEnvironmentsQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBeginParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String() }),
  putApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  putApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameHeaders:
    t.Object({ headers: t.Optional(PlanResourceHeadersSchema) }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameDeleteAllCodespacesParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameDeleteAllCodespacesQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameDeleteAllEnvironmentsParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameDeleteAllEnvironmentsQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameReadAllCodespacesParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameReadAllCodespacesQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameReadAllEnvironmentsParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameReadAllEnvironmentsQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameReadDelegatesParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameResourceCreationCompletedParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameResourceCreationValidateParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameResourceDeletionValidateParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameResourcePatchCompletedParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameResourcePatchCompletedHeaders:
    t.Object({ headers: t.Optional(PlanResourceHeadersSchema) }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameResourcePatchValidateParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameResourceReadBeginParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameWriteCodespacesParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameWriteCodespacesQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameWriteDelegatesParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameWriteEnvironmentsParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdResourceGroupsByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameWriteEnvironmentsQuery:
    t.Object({ expiration: t.Optional(t.Date()) }),
  postApiV1SubscriptionsBySubscriptionIdByResourceGroupProvidersMicrosoftCodespacesPlansByResourceNameDeleteDelegatesParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  postApiV1SubscriptionsBySubscriptionIdByResourceGroupProvidersMicrosoftVSOnlinePlansByResourceNameDeleteDelegatesParams:
    t.Object({ subscriptionId: t.String(), resourceGroup: t.String(), resourceName: t.String() }),
  getApiV1TenantByTenantIdPoolByPoolNameParams: t.Object({
    tenantId: t.String({ format: 'uuid' }),
    poolName: t.String(),
  }),
  putApiV1TenantByTenantIdPoolByPoolNameParams: t.Object({
    tenantId: t.String({ format: 'uuid' }),
    poolName: t.String(),
  }),
  deleteApiV1TenantByTenantIdPoolByPoolNameParams: t.Object({
    tenantId: t.String({ format: 'uuid' }),
    poolName: t.String(),
  }),
  patchApiV1TenantByTenantIdPoolByPoolNameParams: t.Object({
    tenantId: t.String({ format: 'uuid' }),
    poolName: t.String(),
  }),
  getApiV1TenantByTenantIdPoolGroupByPoolGroupNameParams: t.Object({
    tenantId: t.String({ format: 'uuid' }),
    poolGroupName: t.String(),
  }),
  putApiV1TenantByTenantIdPoolGroupByPoolGroupNameParams: t.Object({
    tenantId: t.String({ format: 'uuid' }),
    poolGroupName: t.String(),
  }),
  deleteApiV1TenantByTenantIdPoolGroupByPoolGroupNameParams: t.Object({
    tenantId: t.String({ format: 'uuid' }),
    poolGroupName: t.String(),
  }),
  patchApiV1TenantByTenantIdPoolGroupByPoolGroupNameParams: t.Object({
    tenantId: t.String({ format: 'uuid' }),
    poolGroupName: t.String(),
  }),
  getApiV1TenantByTenantIdPoolByPoolNameVmParams: t.Object({
    tenantId: t.String({ format: 'uuid' }),
    poolName: t.String(),
  }),
  getApiV1TenantByTenantIdPoolByPoolNameVmResponse200: t.Array(VMResultSchema),
  getApiV1TenantByTenantIdPoolByPoolNameVmByVmNameParams: t.Object({
    tenantId: t.String({ format: 'uuid' }),
    poolName: t.String(),
    vmName: t.String(),
  }),
  putApiV1TenantByTenantIdPoolByPoolNameVmByVmNameParams: t.Object({
    tenantId: t.String({ format: 'uuid' }),
    poolName: t.String(),
    vmName: t.String(),
  }),
  deleteApiV1TenantByTenantIdPoolByPoolNameVmByVmNameParams: t.Object({
    tenantId: t.String({ format: 'uuid' }),
    poolName: t.String(),
    vmName: t.String(),
  }),
  postApiV1TenantByTenantIdPoolByPoolNameVmByVmNameStartParams: t.Object({
    tenantId: t.String({ format: 'uuid' }),
    poolName: t.String(),
    vmName: t.String(),
  }),
  postApiV1TenantByTenantIdPoolByPoolNameVmByVmNameStopParams: t.Object({
    tenantId: t.String({ format: 'uuid' }),
    poolName: t.String(),
    vmName: t.String(),
  }),
  deleteApiV2PrebuildsRepositoryByRepoIdBranchByBranchNameParams: t.Object({
    repoId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    branchName: t.String(),
  }),
  GetPrebuildReadinessSkusRouteParams: t.Object({
    repoId: t.String(),
    branchName: t.String(),
    prebuildHash: t.String(),
    location: t.String(),
    devContainerPath: t.String(),
  }),
  GetPrebuildReadinessSkusRouteQuery: t.Object({
    storageType: t.Optional(t.UnionEnum(['0 (V1)', '1 (V2)'], { default: undefined })),
    fastPathEnabled: t.Optional(t.Boolean()),
  }),
  GetPrebuildReadinessSkusRouteResponse400: t.String(),
  postApiV2PrebuildsTemplatesByTemplateIdUpdatestatusParams: t.Object({
    templateId: t.String({ format: 'uuid' }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
