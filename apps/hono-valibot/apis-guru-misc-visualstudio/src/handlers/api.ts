import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .post('/api/v1/AgentTelemetry', sValidator('json', v.array(TelemetryDataSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/AgentTelemetry/standalone',
    sValidator('json', v.array(TelemetryDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/Agents/:family', sValidator('param', v.object({ family: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/Environments',
    sValidator(
      'query',
      v.object({
        name: v.optional(v.string()),
        planId: v.optional(v.string()),
        deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments',
    sValidator(
      'query',
      v.partial(
        v.object({
          access: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', CreateCloudEnvironmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        connect: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pfConnect: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Environments/:environmentId',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId',
    sValidator('param', v.object({ environmentId: v.string() })),
    sValidator('json', UpdateCloudEnvironmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/_callback',
    sValidator('param', v.object({ environmentId: v.string() })),
    sValidator('json', EnvironmentRegistrationCallbackBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/archive',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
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
    '/api/v1/Environments/:environmentId/archive',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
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
    '/api/v1/Environments/:environmentId/export',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId/folder',
    sValidator('param', v.object({ environmentId: v.string() })),
    sValidator('json', CloudEnvironmentFolderBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/heartbeattoken',
    sValidator('param', v.object({ environmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/notify',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', NotificationDataBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Environments/:environmentId/ports/:port',
    sValidator(
      'param',
      v.object({
        environmentId: v.string(),
        port: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(65535),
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
      v.object({
        environmentId: v.string(),
        port: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(65535),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId/restore',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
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
    '/api/v1/Environments/:environmentId/secrets',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', UpdateUserSecretsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/shutdown',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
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
    '/api/v1/Environments/:environmentId/start',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          access: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/state',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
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
    '/api/v1/Environments/:environmentId/updates',
    sValidator('param', v.object({ environmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Billing/resend',
    sValidator('json', ReplayBillRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Billing/:environmentId',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ startTime: v.string(), endTime: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Billing/:environmentId/state-changes',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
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
    '/api/v1/GenevaActions/Billing/:environmentId/state-changes',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', CreateEnvironmentStateChangeBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Configuration/:target',
    sValidator('param', v.object({ target: v.string() })),
    sValidator('json', UpdateSystemConfigurationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Configuration/:target/:key',
    sValidator('param', v.object({ target: v.string(), key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/Configuration/:target/:key',
    sValidator('param', v.object({ target: v.string(), key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Environments/:environmentId',
    sValidator('param', v.object({ environmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/Environments/:environmentId',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ deletionType: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/GenevaActions/Environments/:environmentId/archive',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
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
    '/api/v1/GenevaActions/Environments/:environmentId/archived_storage_sas/:targetBlob',
    sValidator('param', v.object({ environmentId: v.string(), targetBlob: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/GenevaActions/Environments/:environmentId/shutdown',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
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
    '/api/v1/GenevaActions/Environments/:environmentId/upload/running/vm/logs',
    sValidator('param', v.object({ environmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/change-resource-deletion-setting',
    sValidator('json', ChangeResourceDeletionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/:poolCode/rotate-pool',
    sValidator('param', v.object({ poolCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/:target',
    sValidator('param', v.object({ target: v.string() })),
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
    sValidator('param', v.object({ resourceId: v.string() })),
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
    sValidator('param', v.object({ location: v.string() })),
    sValidator('query', v.partial(v.object({ planId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Prebuilds/pools/:poolId/instances',
    sValidator('param', v.object({ poolId: v.string() })),
    sValidator('json', CreateEnvironmentPoolResourceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Prebuilds/pools/:poolId/instances',
    sValidator('param', v.object({ poolId: v.string() })),
    sValidator('json', CreateEnvironmentPoolResourceBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Prebuilds/template/:environmentId',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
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
    '/api/v1/Prebuilds/templates/repo/:repoId/branch/:branchName/hash/:prebuildHash/location/:location/skus',
    sValidator(
      'param',
      v.object({
        repoId: v.string(),
        branchName: v.string(),
        prebuildHash: v.string(),
        location: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ storageType: StorageTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/Sas', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/Secrets',
    sValidator('query', v.partial(v.object({ planId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Secrets',
    sValidator('query', v.partial(v.object({ planId: v.string() }))),
    sValidator('json', ScopedCreateSecretBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Secrets/:secretId',
    sValidator(
      'param',
      v.object({
        secretId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ planId: v.string() }))),
    sValidator('json', ScopedUpdateSecretBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Secrets/:secretId',
    sValidator(
      'param',
      v.object({
        secretId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ planId: v.string(), scope: SecretScopeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Tenant/:tenantId',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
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
    '/api/v1/Tenant/:tenantId',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Tenant/:tenantId',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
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
    '/api/v1/Tokens/plans/:planName/deleteAllCodespaces',
    sValidator('param', v.object({ planName: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-subscription-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/readAllCodespaces',
    sValidator('param', v.object({ planName: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-subscription-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/writeCodespaces',
    sValidator('param', v.object({ planName: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-subscription-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/writeDelegates',
    sValidator('param', v.object({ planName: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-subscription-id': v.string() }))),
    sValidator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        providerNamespace: v.string(),
        resourceName: v.string(),
      }),
    ),
    sValidator('header', v.partial(v.object({ headers: PlanResourceHeadersSchema }))),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/deleteAllCodespaces',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        providerNamespace: v.string(),
        resourceName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/deleteAllEnvironments',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        providerNamespace: v.string(),
        resourceName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/readAllCodespaces',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        providerNamespace: v.string(),
        resourceName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/readAllEnvironments',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        providerNamespace: v.string(),
        resourceName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeCodespaces',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        providerNamespace: v.string(),
        resourceName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeDelegates',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        providerNamespace: v.string(),
        resourceName: v.string(),
      }),
    ),
    sValidator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeEnvironments',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        providerNamespace: v.string(),
        resourceName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Tunnel/:environmentId/portInfo',
    sValidator(
      'param',
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          portNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/UserSubscriptions',
    sValidator('query', v.partial(v.object({ email: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/UserSubscriptions',
    sValidator('query', v.partial(v.object({ email: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/pools/default',
    sValidator(
      'query',
      v.partial(
        v.object({
          skuName: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/GitHub.Network/:resourceType/SubscriptionLifeCycleNotification',
    sValidator('param', v.object({ subscriptionId: v.string(), resourceType: v.string() })),
    sValidator('json', RPSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/GitHub.Network/:resourceType/resourceReadBegin',
    sValidator('param', v.object({ subscriptionId: v.string(), resourceType: v.string() })),
    sValidator('json', NetworkSettingsResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.Codespaces/plans/SubscriptionLifeCycleNotification',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    sValidator('json', RPSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    sValidator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.VSOnline/plans/SubscriptionLifeCycleNotification',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    sValidator('json', RPSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    sValidator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/resourceReadBegin',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceType: v.string() }),
    ),
    sValidator('json', NetworkSettingsResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceCreationCompleted',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceCreationValidate',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceDeletionCompleted',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceDeletionValidate',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourcePatchCompleted',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourcePatchValidate',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceReadBegin',
    sValidator(
      'param',
      v.object({
        subscriptionId: v.string(),
        resourceGroup: v.string(),
        resourceType: v.string(),
        resourceName: v.string(),
      }),
    ),
    sValidator('json', NetworkSettingsResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    sValidator('param', v.object({ subscriptionId: v.string(), resourceGroup: v.string() })),
    sValidator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator('header', v.partial(v.object({ headers: PlanResourceHeadersSchema }))),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteAllCodespaces',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteAllEnvironments',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readAllCodespaces',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readAllEnvironments',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/readDelegates',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceCreationCompleted',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceCreationValidate',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceDeletionValidate',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourcePatchCompleted',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator('header', v.partial(v.object({ headers: PlanResourceHeadersSchema }))),
    sValidator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourcePatchValidate',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceReadBegin',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeCodespaces',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeDelegates',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeEnvironments',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    sValidator('param', v.object({ subscriptionId: v.string(), resourceGroup: v.string() })),
    sValidator('json', PlanResourceListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator('header', v.partial(v.object({ headers: PlanResourceHeadersSchema }))),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteAllCodespaces',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteAllEnvironments',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readAllCodespaces',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readAllEnvironments',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/readDelegates',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceCreationCompleted',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceCreationValidate',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceDeletionValidate',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourcePatchCompleted',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator('header', v.partial(v.object({ headers: PlanResourceHeadersSchema }))),
    sValidator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourcePatchValidate',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator('json', PlanResourceUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceReadBegin',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator('json', PlanResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeCodespaces',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeDelegates',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator('json', IssueDelegatePlanAccessTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeEnvironments',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiration: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteDelegates',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteDelegates',
    sValidator(
      'param',
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
      }),
    ),
    sValidator('json', CreateOrUpdatePoolBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
      }),
    ),
    sValidator('json', CreateOrUpdatePoolBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolGroupName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolGroupName: v.string(),
      }),
    ),
    sValidator('json', CreatePoolGroupBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolGroupName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolGroupName: v.string(),
      }),
    ),
    sValidator('json', UpdatePoolGroupBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    ),
    sValidator('json', ClaimVMBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName/start',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName/stop',
    sValidator(
      'param',
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    ),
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
      v.object({
        repoId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        branchName: v.string(),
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
      v.object({
        repoId: v.string(),
        branchName: v.string(),
        prebuildHash: v.string(),
        location: v.string(),
        devContainerPath: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          storageType: StorageTypeSchema,
          fastPathEnabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    sValidator(
      'param',
      v.object({
        templateId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', UpdatePrebuildTemplateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
