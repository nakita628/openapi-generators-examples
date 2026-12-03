import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AddForwardedPortSettingsSchema,
  ChangeResourceDeletionRequestBodySchema,
  ClaimVMBodySchema,
  CloudEnvironmentFolderBodySchema,
  CreateCloudEnvironmentBodySchema,
  CreateEnvironmentPoolResourceBodySchema,
  CreateEnvironmentStateChangeBodySchema,
  CreateOrUpdatePoolBodySchema,
  CreatePoolGroupBodySchema,
  CreatePrebuildTemplateBodySchema,
  DeletePrebuildTemplatesBodySchema,
  EnvironmentRegistrationCallbackBodySchema,
  HeartBeatBodySchema,
  IssueDelegatePlanAccessTokenBodySchema,
  NetworkSettingsResourceSchema,
  NetworkSettingsResourceListSchema,
  NotificationDataBodySchema,
  PlanResourceSchema,
  PlanResourceHeadersSchema,
  PlanResourceListSchema,
  PlanResourceUpdateBodySchema,
  PoolConfigRequestBodySchema,
  PoolDefinitionInputSchema,
  PoolSettingsBodySchema,
  RPSubscriptionNotificationSchema,
  RefreshProfileTelemetryPropertiesRequestSchema,
  ReplayBillRequestBodySchema,
  ScopedCreateSecretBodySchema,
  ScopedUpdateSecretBodySchema,
  SecretScopeSchema,
  StorageTypeSchema,
  TelemetryDataSchema,
  UpdateCloudEnvironmentBodySchema,
  UpdatePoolGroupBodySchema,
  UpdatePrebuildTemplateBodySchema,
  UpdatePrebuildTemplateVersionsBodySchema,
  UpdateSystemConfigurationBodySchema,
  UpdateUserSecretsRequestBodySchema,
} from '../components'

export const apiHandler = new Hono()
  .post('/api/v1/AgentTelemetry', sValidator('json', z.array(TelemetryDataSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/AgentTelemetry/standalone',
    sValidator('json', z.array(TelemetryDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/Agents/:family', sValidator('param', z.object({ family: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/Environments',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        planId: z.string().exactOptional(),
        deleted: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments',
    sValidator('query', z.object({ access: z.stringbool().exactOptional() })),
    sValidator('json', CreateCloudEnvironmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        connect: z.stringbool().exactOptional(),
        pfConnect: z.stringbool().exactOptional(),
        deleted: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Environments/:environmentId',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId',
    sValidator('param', z.object({ environmentId: z.string() })),
    sValidator('json', UpdateCloudEnvironmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/_callback',
    sValidator('param', z.object({ environmentId: z.string() })),
    sValidator('json', EnvironmentRegistrationCallbackBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/archive',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/archive',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/export',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId/folder',
    sValidator('param', z.object({ environmentId: z.string() })),
    sValidator('json', CloudEnvironmentFolderBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/heartbeattoken',
    sValidator('param', z.object({ environmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/notify',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    sValidator('json', NotificationDataBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Environments/:environmentId/ports/:port',
    sValidator(
      'param',
      z.object({
        environmentId: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(65535),
        ),
      }),
    ),
    sValidator('json', AddForwardedPortSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Environments/:environmentId/ports/:port',
    sValidator(
      'param',
      z.object({
        environmentId: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(65535),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId/restore',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Environments/:environmentId/secrets',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    sValidator('json', UpdateUserSecretsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/shutdown',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/start',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    sValidator('query', z.object({ access: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/state',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/updates',
    sValidator('param', z.object({ environmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Billing/resend',
    sValidator('json', ReplayBillRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Billing/:environmentId',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({ startTime: z.string().exactOptional(), endTime: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Billing/:environmentId/state-changes',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Billing/:environmentId/state-changes',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    sValidator('json', CreateEnvironmentStateChangeBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Configuration/:target',
    sValidator('param', z.object({ target: z.string() })),
    sValidator('json', UpdateSystemConfigurationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Configuration/:target/:key',
    sValidator('param', z.object({ target: z.string(), key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/Configuration/:target/:key',
    sValidator('param', z.object({ target: z.string(), key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Environments/:environmentId',
    sValidator('param', z.object({ environmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/Environments/:environmentId',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    sValidator('query', z.object({ deletionType: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/GenevaActions/Environments/:environmentId/archive',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Environments/:environmentId/archived_storage_sas/:targetBlob',
    sValidator('param', z.object({ environmentId: z.string(), targetBlob: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/GenevaActions/Environments/:environmentId/shutdown',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Environments/:environmentId/upload/running/vm/logs',
    sValidator('param', z.object({ environmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/change-resource-deletion-setting',
    sValidator('json', ChangeResourceDeletionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/:poolCode/rotate-pool',
    sValidator('param', z.object({ poolCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/:target',
    sValidator('param', z.object({ target: z.string() })),
    sValidator('json', PoolConfigRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Prebuilds/pools/createorupdatesettings',
    sValidator('json', PoolSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Prebuilds/pools/delete',
    sValidator('json', PoolSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Privacy/refresh-profile-telemetry-properties',
    sValidator('json', RefreshProfileTelemetryPropertiesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Resources/:resourceId/under-investigation',
    sValidator('param', z.object({ resourceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/VnetPoolDefinitions',
    sValidator('json', PoolDefinitionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/VnetPoolDefinitions',
    sValidator('json', PoolDefinitionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/HeartBeat', sValidator('json', HeartBeatBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/Locations', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/Locations/:location',
    sValidator('param', z.object({ location: z.string() })),
    sValidator('query', z.object({ planId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Prebuilds/pools/:poolId/instances',
    sValidator('param', z.object({ poolId: z.string() })),
    sValidator('json', CreateEnvironmentPoolResourceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Prebuilds/pools/:poolId/instances',
    sValidator('param', z.object({ poolId: z.string() })),
    sValidator('json', CreateEnvironmentPoolResourceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Prebuilds/template/:environmentId',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Prebuilds/templates/repo/:repoId/branch/:branchName/hash/:prebuildHash/location/:location/skus',
    sValidator(
      'param',
      z.object({
        repoId: z.string(),
        branchName: z.string(),
        prebuildHash: z.string(),
        location: z.string(),
      }),
    ),
    sValidator('query', z.object({ storageType: StorageTypeSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/Sas', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/Secrets',
    sValidator('query', z.object({ planId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Secrets',
    sValidator('query', z.object({ planId: z.string().exactOptional() })),
    sValidator('json', ScopedCreateSecretBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Secrets/:secretId',
    sValidator('param', z.object({ secretId: z.uuid() })),
    sValidator('query', z.object({ planId: z.string().exactOptional() })),
    sValidator('json', ScopedUpdateSecretBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Secrets/:secretId',
    sValidator('param', z.object({ secretId: z.uuid() })),
    sValidator(
      'query',
      z.object({ planId: z.string().exactOptional(), scope: SecretScopeSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/Tenant/:tenantId', sValidator('param', z.object({ tenantId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put('/api/v1/Tenant/:tenantId', sValidator('param', z.object({ tenantId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v1/Tenant/:tenantId',
    sValidator('param', z.object({ tenantId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/deleteAllCodespaces',
    sValidator('param', z.object({ planName: z.string() })),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    sValidator('header', z.object({ 'x-subscription-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/readAllCodespaces',
    sValidator('param', z.object({ planName: z.string() })),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    sValidator('header', z.object({ 'x-subscription-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/writeCodespaces',
    sValidator('param', z.object({ planName: z.string() })),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    sValidator('header', z.object({ 'x-subscription-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/writeDelegates',
    sValidator('param', z.object({ planName: z.string() })),
    sValidator('header', z.object({ 'x-subscription-id': z.string().exactOptional() })),
    sValidator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        providerNamespace: z.string(),
        resourceName: z.string(),
      }),
    ),
    sValidator('header', z.object({ headers: PlanResourceHeadersSchema.exactOptional() })),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/deleteAllCodespaces',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        providerNamespace: z.string(),
        resourceName: z.string(),
      }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/deleteAllEnvironments',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        providerNamespace: z.string(),
        resourceName: z.string(),
      }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/readAllCodespaces',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        providerNamespace: z.string(),
        resourceName: z.string(),
      }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/readAllEnvironments',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        providerNamespace: z.string(),
        resourceName: z.string(),
      }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeCodespaces',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        providerNamespace: z.string(),
        resourceName: z.string(),
      }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeDelegates',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        providerNamespace: z.string(),
        resourceName: z.string(),
      }),
    ),
    sValidator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeEnvironments',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        providerNamespace: z.string(),
        resourceName: z.string(),
      }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Tunnel/:environmentId/portInfo',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        portNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/UserSubscriptions',
    sValidator('query', z.object({ email: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/UserSubscriptions',
    sValidator('query', z.object({ email: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/pools/default',
    sValidator(
      'query',
      z.object({
        skuName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/GitHub.Network/:resourceType/SubscriptionLifeCycleNotification',
    sValidator('param', z.object({ subscriptionId: z.string(), resourceType: z.string() })),
    sValidator('json', RPSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/GitHub.Network/:resourceType/resourceReadBegin',
    sValidator('param', z.object({ subscriptionId: z.string(), resourceType: z.string() })),
    sValidator('json', NetworkSettingsResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.Codespaces/plans/SubscriptionLifeCycleNotification',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    sValidator('json', RPSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    sValidator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.VSOnline/plans/SubscriptionLifeCycleNotification',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    sValidator('json', RPSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    sValidator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/resourceReadBegin',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceType: z.string() }),
    ),
    sValidator('json', NetworkSettingsResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceCreationCompleted',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceCreationValidate',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceDeletionCompleted',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceDeletionValidate',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourcePatchCompleted',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourcePatchValidate',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceReadBegin',
    sValidator(
      'param',
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    sValidator('param', z.object({ subscriptionId: z.string(), resourceGroup: z.string() })),
    sValidator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('header', z.object({ headers: PlanResourceHeadersSchema.exactOptional() })),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteAllCodespaces',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteAllEnvironments',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readAllCodespaces',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readAllEnvironments',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readDelegates',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceCreationCompleted',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceCreationValidate',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceDeletionValidate',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourcePatchCompleted',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('header', z.object({ headers: PlanResourceHeadersSchema.exactOptional() })),
    sValidator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourcePatchValidate',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceReadBegin',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeCodespaces',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeDelegates',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeEnvironments',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    sValidator('param', z.object({ subscriptionId: z.string(), resourceGroup: z.string() })),
    sValidator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('header', z.object({ headers: PlanResourceHeadersSchema.exactOptional() })),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteAllCodespaces',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteAllEnvironments',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readAllCodespaces',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readAllEnvironments',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readDelegates',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceCreationCompleted',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceCreationValidate',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceDeletionValidate',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourcePatchCompleted',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('header', z.object({ headers: PlanResourceHeadersSchema.exactOptional() })),
    sValidator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourcePatchValidate',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceReadBegin',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeCodespaces',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeDelegates',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeEnvironments',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    sValidator('query', z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteDelegates',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteDelegates',
    sValidator(
      'param',
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    sValidator('param', z.object({ tenantId: z.uuid(), poolName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    sValidator('param', z.object({ tenantId: z.uuid(), poolName: z.string() })),
    sValidator('json', CreateOrUpdatePoolBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    sValidator('param', z.object({ tenantId: z.uuid(), poolName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    sValidator('param', z.object({ tenantId: z.uuid(), poolName: z.string() })),
    sValidator('json', CreateOrUpdatePoolBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    sValidator('param', z.object({ tenantId: z.uuid(), poolGroupName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    sValidator('param', z.object({ tenantId: z.uuid(), poolGroupName: z.string() })),
    sValidator('json', CreatePoolGroupBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    sValidator('param', z.object({ tenantId: z.uuid(), poolGroupName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    sValidator('param', z.object({ tenantId: z.uuid(), poolGroupName: z.string() })),
    sValidator('json', UpdatePoolGroupBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm',
    sValidator('param', z.object({ tenantId: z.uuid(), poolName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    sValidator('param', z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    sValidator('param', z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() })),
    sValidator('json', ClaimVMBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    sValidator('param', z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName/start',
    sValidator('param', z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName/stop',
    sValidator('param', z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/delete',
    sValidator('json', DeletePrebuildTemplatesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/prebuilds/repository/:repoId/branch/:branchName',
    sValidator(
      'param',
      z.object({ repoId: z.coerce.bigint().pipe(z.int64()), branchName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/templates',
    sValidator('json', CreatePrebuildTemplateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/prebuilds/templates/skus/repo/:repoId/branch/:branchName/hash/:prebuildHash/location/:location/devcontainerpath/:devContainerPath',
    sValidator(
      'param',
      z.object({
        repoId: z.string(),
        branchName: z.string(),
        prebuildHash: z.string(),
        location: z.string(),
        devContainerPath: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        storageType: StorageTypeSchema.exactOptional(),
        fastPathEnabled: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/templates/updatemaxversions',
    sValidator('json', UpdatePrebuildTemplateVersionsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/templates/:templateId/updatestatus',
    sValidator('param', z.object({ templateId: z.uuid() })),
    sValidator('json', UpdatePrebuildTemplateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
