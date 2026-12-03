import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/api/v1/AgentTelemetry', tbValidator('json', Type.Array(TelemetryDataSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/AgentTelemetry/standalone',
    tbValidator('json', Type.Array(TelemetryDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Agents/:family',
    tbValidator('param', Type.Object({ family: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        planId: Type.Optional(Type.String()),
        deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments',
    tbValidator(
      'query',
      Type.Object({
        access: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', CreateCloudEnvironmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        connect: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        pfConnect: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Environments/:environmentId',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId',
    tbValidator('param', Type.Object({ environmentId: Type.String() })),
    tbValidator('json', UpdateCloudEnvironmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/_callback',
    tbValidator('param', Type.Object({ environmentId: Type.String() })),
    tbValidator('json', EnvironmentRegistrationCallbackBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/archive',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/archive',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/export',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId/folder',
    tbValidator('param', Type.Object({ environmentId: Type.String() })),
    tbValidator('json', CloudEnvironmentFolderBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/heartbeattoken',
    tbValidator('param', Type.Object({ environmentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/notify',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', NotificationDataBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Environments/:environmentId/ports/:port',
    tbValidator(
      'param',
      Type.Object({
        environmentId: Type.String(),
        port: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 65535,
            () => 'must be <= 65535',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', AddForwardedPortSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Environments/:environmentId/ports/:port',
    tbValidator(
      'param',
      Type.Object({
        environmentId: Type.String(),
        port: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 65535,
            () => 'must be <= 65535',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId/restore',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Environments/:environmentId/secrets',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateUserSecretsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/shutdown',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/start',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        access: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/state',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/updates',
    tbValidator('param', Type.Object({ environmentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Billing/resend',
    tbValidator('json', ReplayBillRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Billing/:environmentId',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(Type.String()),
        endTime: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Billing/:environmentId/state-changes',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Billing/:environmentId/state-changes',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateEnvironmentStateChangeBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Configuration/:target',
    tbValidator('param', Type.Object({ target: Type.String() })),
    tbValidator('json', UpdateSystemConfigurationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Configuration/:target/:key',
    tbValidator('param', Type.Object({ target: Type.String(), key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/Configuration/:target/:key',
    tbValidator('param', Type.Object({ target: Type.String(), key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Environments/:environmentId',
    tbValidator('param', Type.Object({ environmentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/Environments/:environmentId',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ deletionType: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/GenevaActions/Environments/:environmentId/archive',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Environments/:environmentId/archived_storage_sas/:targetBlob',
    tbValidator('param', Type.Object({ environmentId: Type.String(), targetBlob: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/GenevaActions/Environments/:environmentId/shutdown',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Environments/:environmentId/upload/running/vm/logs',
    tbValidator('param', Type.Object({ environmentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/change-resource-deletion-setting',
    tbValidator('json', ChangeResourceDeletionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/:poolCode/rotate-pool',
    tbValidator('param', Type.Object({ poolCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/:target',
    tbValidator('param', Type.Object({ target: Type.String() })),
    tbValidator('json', PoolConfigRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Prebuilds/pools/createorupdatesettings',
    tbValidator('json', PoolSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Prebuilds/pools/delete',
    tbValidator('json', PoolSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Privacy/refresh-profile-telemetry-properties',
    tbValidator('json', RefreshProfileTelemetryPropertiesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Resources/:resourceId/under-investigation',
    tbValidator('param', Type.Object({ resourceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/VnetPoolDefinitions',
    tbValidator('json', PoolDefinitionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/VnetPoolDefinitions',
    tbValidator('json', PoolDefinitionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/HeartBeat', tbValidator('json', HeartBeatBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/Locations', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/Locations/:location',
    tbValidator('param', Type.Object({ location: Type.String() })),
    tbValidator('query', Type.Object({ planId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Prebuilds/pools/:poolId/instances',
    tbValidator('param', Type.Object({ poolId: Type.String() })),
    tbValidator('json', CreateEnvironmentPoolResourceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Prebuilds/pools/:poolId/instances',
    tbValidator('param', Type.Object({ poolId: Type.String() })),
    tbValidator('json', CreateEnvironmentPoolResourceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Prebuilds/template/:environmentId',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Prebuilds/templates/repo/:repoId/branch/:branchName/hash/:prebuildHash/location/:location/skus',
    tbValidator(
      'param',
      Type.Object({
        repoId: Type.String(),
        branchName: Type.String(),
        prebuildHash: Type.String(),
        location: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ storageType: Type.Optional(StorageTypeSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/Sas', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/Secrets',
    tbValidator('query', Type.Object({ planId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Secrets',
    tbValidator('query', Type.Object({ planId: Type.Optional(Type.String()) })),
    tbValidator('json', ScopedCreateSecretBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Secrets/:secretId',
    tbValidator('param', Type.Object({ secretId: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ planId: Type.Optional(Type.String()) })),
    tbValidator('json', ScopedUpdateSecretBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Secrets/:secretId',
    tbValidator('param', Type.Object({ secretId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        planId: Type.Optional(Type.String()),
        scope: Type.Optional(SecretScopeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Tenant/:tenantId',
    tbValidator('param', Type.Object({ tenantId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Tenant/:tenantId',
    tbValidator('param', Type.Object({ tenantId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Tenant/:tenantId',
    tbValidator('param', Type.Object({ tenantId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/deleteAllCodespaces',
    tbValidator('param', Type.Object({ planName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    tbValidator('header', Type.Object({ 'x-subscription-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/readAllCodespaces',
    tbValidator('param', Type.Object({ planName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    tbValidator('header', Type.Object({ 'x-subscription-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/writeCodespaces',
    tbValidator('param', Type.Object({ planName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    tbValidator('header', Type.Object({ 'x-subscription-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/writeDelegates',
    tbValidator('param', Type.Object({ planName: Type.String() })),
    tbValidator('header', Type.Object({ 'x-subscription-id': Type.Optional(Type.String()) })),
    tbValidator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        providerNamespace: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ headers: Type.Optional(PlanResourceHeadersSchema) })),
    tbValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/deleteAllCodespaces',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        providerNamespace: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/deleteAllEnvironments',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        providerNamespace: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/readAllCodespaces',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        providerNamespace: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/readAllEnvironments',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        providerNamespace: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeCodespaces',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        providerNamespace: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeDelegates',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        providerNamespace: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeEnvironments',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        providerNamespace: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Tunnel/:environmentId/portInfo',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        portNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/UserSubscriptions',
    tbValidator('query', Type.Object({ email: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/UserSubscriptions',
    tbValidator('query', Type.Object({ email: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/pools/default',
    tbValidator('query', Type.Object({ skuName: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/GitHub.Network/:resourceType/SubscriptionLifeCycleNotification',
    tbValidator(
      'param',
      Type.Object({ subscriptionId: Type.String(), resourceType: Type.String() }),
    ),
    tbValidator('json', RPSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/GitHub.Network/:resourceType/resourceReadBegin',
    tbValidator(
      'param',
      Type.Object({ subscriptionId: Type.String(), resourceType: Type.String() }),
    ),
    tbValidator('json', NetworkSettingsResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.Codespaces/plans/SubscriptionLifeCycleNotification',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    tbValidator('json', RPSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    tbValidator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.VSOnline/plans/SubscriptionLifeCycleNotification',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    tbValidator('json', RPSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    tbValidator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/resourceReadBegin',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceType: Type.String(),
      }),
    ),
    tbValidator('json', NetworkSettingsResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceType: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceType: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceType: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceCreationCompleted',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceType: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceCreationValidate',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceType: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceDeletionCompleted',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceType: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceDeletionValidate',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceType: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourcePatchCompleted',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceType: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourcePatchValidate',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceType: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceReadBegin',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceType: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    tbValidator(
      'param',
      Type.Object({ subscriptionId: Type.String(), resourceGroup: Type.String() }),
    ),
    tbValidator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ headers: Type.Optional(PlanResourceHeadersSchema) })),
    tbValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteAllCodespaces',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteAllEnvironments',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readAllCodespaces',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readAllEnvironments',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readDelegates',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceCreationCompleted',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceCreationValidate',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceDeletionValidate',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourcePatchCompleted',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ headers: Type.Optional(PlanResourceHeadersSchema) })),
    tbValidator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourcePatchValidate',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceReadBegin',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeCodespaces',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeDelegates',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeEnvironments',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    tbValidator(
      'param',
      Type.Object({ subscriptionId: Type.String(), resourceGroup: Type.String() }),
    ),
    tbValidator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ headers: Type.Optional(PlanResourceHeadersSchema) })),
    tbValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteAllCodespaces',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteAllEnvironments',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readAllCodespaces',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readAllEnvironments',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readDelegates',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceCreationCompleted',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceCreationValidate',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceDeletionValidate',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourcePatchCompleted',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ headers: Type.Optional(PlanResourceHeadersSchema) })),
    tbValidator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourcePatchValidate',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceReadBegin',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeCodespaces',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeDelegates',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeEnvironments',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expiration: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteDelegates',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteDelegates',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String(),
        resourceGroup: Type.String(),
        resourceName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    tbValidator(
      'param',
      Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    tbValidator(
      'param',
      Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolName: Type.String() }),
    ),
    tbValidator('json', CreateOrUpdatePoolBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    tbValidator(
      'param',
      Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    tbValidator(
      'param',
      Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolName: Type.String() }),
    ),
    tbValidator('json', CreateOrUpdatePoolBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    tbValidator(
      'param',
      Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolGroupName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    tbValidator(
      'param',
      Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolGroupName: Type.String() }),
    ),
    tbValidator('json', CreatePoolGroupBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    tbValidator(
      'param',
      Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolGroupName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    tbValidator(
      'param',
      Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolGroupName: Type.String() }),
    ),
    tbValidator('json', UpdatePoolGroupBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm',
    tbValidator(
      'param',
      Type.Object({ tenantId: Type.String({ format: 'uuid' }), poolName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    tbValidator(
      'param',
      Type.Object({
        tenantId: Type.String({ format: 'uuid' }),
        poolName: Type.String(),
        vmName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    tbValidator(
      'param',
      Type.Object({
        tenantId: Type.String({ format: 'uuid' }),
        poolName: Type.String(),
        vmName: Type.String(),
      }),
    ),
    tbValidator('json', ClaimVMBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    tbValidator(
      'param',
      Type.Object({
        tenantId: Type.String({ format: 'uuid' }),
        poolName: Type.String(),
        vmName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName/start',
    tbValidator(
      'param',
      Type.Object({
        tenantId: Type.String({ format: 'uuid' }),
        poolName: Type.String(),
        vmName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName/stop',
    tbValidator(
      'param',
      Type.Object({
        tenantId: Type.String({ format: 'uuid' }),
        poolName: Type.String(),
        vmName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/delete',
    tbValidator('json', DeletePrebuildTemplatesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/prebuilds/repository/:repoId/branch/:branchName',
    tbValidator(
      'param',
      Type.Object({
        repoId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        branchName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/templates',
    tbValidator('json', CreatePrebuildTemplateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/prebuilds/templates/skus/repo/:repoId/branch/:branchName/hash/:prebuildHash/location/:location/devcontainerpath/:devContainerPath',
    tbValidator(
      'param',
      Type.Object({
        repoId: Type.String(),
        branchName: Type.String(),
        prebuildHash: Type.String(),
        location: Type.String(),
        devContainerPath: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        storageType: Type.Optional(StorageTypeSchema),
        fastPathEnabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/templates/updatemaxversions',
    tbValidator('json', UpdatePrebuildTemplateVersionsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/templates/:templateId/updatestatus',
    tbValidator('param', Type.Object({ templateId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdatePrebuildTemplateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
