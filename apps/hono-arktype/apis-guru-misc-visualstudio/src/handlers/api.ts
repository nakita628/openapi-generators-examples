import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  .post('/api/v1/AgentTelemetry', sValidator('json', type(TelemetryDataSchema).array()), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/AgentTelemetry/standalone',
    sValidator('json', type(TelemetryDataSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/Agents/:family', sValidator('param', type({ family: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/Environments',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'planId?': 'string',
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments',
    sValidator(
      'query',
      type({
        'access?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CreateCloudEnvironmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'connect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pfConnect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Environments/:environmentId',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId',
    sValidator('param', type({ environmentId: 'string' })),
    sValidator('json', UpdateCloudEnvironmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/_callback',
    sValidator('param', type({ environmentId: 'string' })),
    sValidator('json', EnvironmentRegistrationCallbackBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/archive',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/archive',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/export',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId/folder',
    sValidator('param', type({ environmentId: 'string' })),
    sValidator('json', CloudEnvironmentFolderBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/heartbeattoken',
    sValidator('param', type({ environmentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/notify',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    sValidator('json', NotificationDataBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Environments/:environmentId/ports/:port',
    sValidator(
      'param',
      type({
        environmentId: 'string',
        port: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 65535',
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
      type({
        environmentId: 'string',
        port: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 65535',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId/restore',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Environments/:environmentId/secrets',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    sValidator('json', UpdateUserSecretsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/shutdown',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/start',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'access?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/state',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/updates',
    sValidator('param', type({ environmentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Billing/resend',
    sValidator('json', ReplayBillRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Billing/:environmentId',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    sValidator('query', type({ 'startTime?': 'string', 'endTime?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Billing/:environmentId/state-changes',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Billing/:environmentId/state-changes',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    sValidator('json', CreateEnvironmentStateChangeBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Configuration/:target',
    sValidator('param', type({ target: 'string' })),
    sValidator('json', UpdateSystemConfigurationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Configuration/:target/:key',
    sValidator('param', type({ target: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/Configuration/:target/:key',
    sValidator('param', type({ target: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Environments/:environmentId',
    sValidator('param', type({ environmentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/Environments/:environmentId',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    sValidator('query', type({ 'deletionType?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/GenevaActions/Environments/:environmentId/archive',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Environments/:environmentId/archived_storage_sas/:targetBlob',
    sValidator('param', type({ environmentId: 'string', targetBlob: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/GenevaActions/Environments/:environmentId/shutdown',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Environments/:environmentId/upload/running/vm/logs',
    sValidator('param', type({ environmentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/change-resource-deletion-setting',
    sValidator('json', ChangeResourceDeletionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/:poolCode/rotate-pool',
    sValidator('param', type({ poolCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/:target',
    sValidator('param', type({ target: 'string' })),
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
    sValidator('param', type({ resourceId: 'string' })),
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
    sValidator('param', type({ location: 'string' })),
    sValidator('query', type({ 'planId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Prebuilds/pools/:poolId/instances',
    sValidator('param', type({ poolId: 'string' })),
    sValidator('json', CreateEnvironmentPoolResourceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Prebuilds/pools/:poolId/instances',
    sValidator('param', type({ poolId: 'string' })),
    sValidator('json', CreateEnvironmentPoolResourceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Prebuilds/template/:environmentId',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Prebuilds/templates/repo/:repoId/branch/:branchName/hash/:prebuildHash/location/:location/skus',
    sValidator(
      'param',
      type({ repoId: 'string', branchName: 'string', prebuildHash: 'string', location: 'string' }),
    ),
    sValidator('query', type({ 'storageType?': StorageTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/Sas', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/Secrets', sValidator('query', type({ 'planId?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/Secrets',
    sValidator('query', type({ 'planId?': 'string' })),
    sValidator('json', ScopedCreateSecretBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Secrets/:secretId',
    sValidator('param', type({ secretId: 'string.uuid' })),
    sValidator('query', type({ 'planId?': 'string' })),
    sValidator('json', ScopedUpdateSecretBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Secrets/:secretId',
    sValidator('param', type({ secretId: 'string.uuid' })),
    sValidator('query', type({ 'planId?': 'string', 'scope?': SecretScopeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Tenant/:tenantId',
    sValidator('param', type({ tenantId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Tenant/:tenantId',
    sValidator('param', type({ tenantId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Tenant/:tenantId',
    sValidator('param', type({ tenantId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/deleteAllCodespaces',
    sValidator('param', type({ planName: 'string' })),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    sValidator('header', type({ 'x-subscription-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/readAllCodespaces',
    sValidator('param', type({ planName: 'string' })),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    sValidator('header', type({ 'x-subscription-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/writeCodespaces',
    sValidator('param', type({ planName: 'string' })),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    sValidator('header', type({ 'x-subscription-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/writeDelegates',
    sValidator('param', type({ planName: 'string' })),
    sValidator('header', type({ 'x-subscription-id?': 'string' })),
    sValidator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        providerNamespace: 'string',
        resourceName: 'string',
      }),
    ),
    sValidator('header', type({ 'headers?': PlanResourceHeadersSchema })),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/deleteAllCodespaces',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        providerNamespace: 'string',
        resourceName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/deleteAllEnvironments',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        providerNamespace: 'string',
        resourceName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/readAllCodespaces',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        providerNamespace: 'string',
        resourceName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/readAllEnvironments',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        providerNamespace: 'string',
        resourceName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeCodespaces',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        providerNamespace: 'string',
        resourceName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeDelegates',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        providerNamespace: 'string',
        resourceName: 'string',
      }),
    ),
    sValidator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeEnvironments',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        providerNamespace: 'string',
        resourceName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Tunnel/:environmentId/portInfo',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'portNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/UserSubscriptions', sValidator('query', type({ 'email?': 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/UserSubscriptions', sValidator('query', type({ 'email?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/pools/default',
    sValidator(
      'query',
      type({
        'skuName?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/GitHub.Network/:resourceType/SubscriptionLifeCycleNotification',
    sValidator('param', type({ subscriptionId: 'string', resourceType: 'string' })),
    sValidator('json', RPSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/GitHub.Network/:resourceType/resourceReadBegin',
    sValidator('param', type({ subscriptionId: 'string', resourceType: 'string' })),
    sValidator('json', NetworkSettingsResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.Codespaces/plans/SubscriptionLifeCycleNotification',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('json', RPSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.VSOnline/plans/SubscriptionLifeCycleNotification',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('json', RPSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/resourceReadBegin',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceType: 'string' }),
    ),
    sValidator('json', NetworkSettingsResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceCreationCompleted',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceCreationValidate',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceDeletionCompleted',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceDeletionValidate',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourcePatchCompleted',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourcePatchValidate',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceReadBegin',
    sValidator(
      'param',
      type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    sValidator('param', type({ subscriptionId: 'string', resourceGroup: 'string' })),
    sValidator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator('header', type({ 'headers?': PlanResourceHeadersSchema })),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteAllCodespaces',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteAllEnvironments',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readAllCodespaces',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readAllEnvironments',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readDelegates',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceCreationCompleted',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceCreationValidate',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceDeletionValidate',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourcePatchCompleted',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator('header', type({ 'headers?': PlanResourceHeadersSchema })),
    sValidator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourcePatchValidate',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceReadBegin',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeCodespaces',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeDelegates',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeEnvironments',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    sValidator('param', type({ subscriptionId: 'string', resourceGroup: 'string' })),
    sValidator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator('header', type({ 'headers?': PlanResourceHeadersSchema })),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteAllCodespaces',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteAllEnvironments',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readAllCodespaces',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readAllEnvironments',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readDelegates',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceCreationCompleted',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceCreationValidate',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceDeletionValidate',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourcePatchCompleted',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator('header', type({ 'headers?': PlanResourceHeadersSchema })),
    sValidator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourcePatchValidate',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceReadBegin',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeCodespaces',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeDelegates',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeEnvironments',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteDelegates',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteDelegates',
    sValidator(
      'param',
      type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    sValidator('param', type({ tenantId: 'string.uuid', poolName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    sValidator('param', type({ tenantId: 'string.uuid', poolName: 'string' })),
    sValidator('json', CreateOrUpdatePoolBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    sValidator('param', type({ tenantId: 'string.uuid', poolName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    sValidator('param', type({ tenantId: 'string.uuid', poolName: 'string' })),
    sValidator('json', CreateOrUpdatePoolBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    sValidator('param', type({ tenantId: 'string.uuid', poolGroupName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    sValidator('param', type({ tenantId: 'string.uuid', poolGroupName: 'string' })),
    sValidator('json', CreatePoolGroupBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    sValidator('param', type({ tenantId: 'string.uuid', poolGroupName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    sValidator('param', type({ tenantId: 'string.uuid', poolGroupName: 'string' })),
    sValidator('json', UpdatePoolGroupBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm',
    sValidator('param', type({ tenantId: 'string.uuid', poolName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    sValidator('param', type({ tenantId: 'string.uuid', poolName: 'string', vmName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    sValidator('param', type({ tenantId: 'string.uuid', poolName: 'string', vmName: 'string' })),
    sValidator('json', ClaimVMBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    sValidator('param', type({ tenantId: 'string.uuid', poolName: 'string', vmName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName/start',
    sValidator('param', type({ tenantId: 'string.uuid', poolName: 'string', vmName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName/stop',
    sValidator('param', type({ tenantId: 'string.uuid', poolName: 'string', vmName: 'string' })),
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
      type({
        repoId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        branchName: 'string',
      }),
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
      type({
        repoId: 'string',
        branchName: 'string',
        prebuildHash: 'string',
        location: 'string',
        devContainerPath: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'storageType?': StorageTypeSchema,
        'fastPathEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    sValidator('param', type({ templateId: 'string.uuid' })),
    sValidator('json', UpdatePrebuildTemplateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
