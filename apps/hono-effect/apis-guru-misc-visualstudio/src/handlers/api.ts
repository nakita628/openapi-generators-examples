import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
  .post(
    '/api/v1/AgentTelemetry',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(TelemetryDataSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/AgentTelemetry/standalone',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(TelemetryDataSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Agents/:family',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ family: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          planId: Schema.optionalKey(Schema.String),
          deleted: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateCloudEnvironmentBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connect: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          pfConnect: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          deleted: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Environments/:environmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateCloudEnvironmentBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/_callback',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EnvironmentRegistrationCallbackBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/export',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId/folder',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CloudEnvironmentFolderBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/heartbeattoken',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/notify',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotificationDataBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Environments/:environmentId/ports/:port',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(65535),
            ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddForwardedPortSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Environments/:environmentId/ports/:port',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(65535),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/Environments/:environmentId/restore',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Environments/:environmentId/secrets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateUserSecretsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/shutdown',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Environments/:environmentId/start',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Environments/:environmentId/updates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Billing/resend',
    sValidator('json', Schema.toStandardSchemaV1(ReplayBillRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Billing/:environmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startTime: Schema.optionalKey(Schema.String),
          endTime: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Billing/:environmentId/state-changes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Billing/:environmentId/state-changes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateEnvironmentStateChangeBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Configuration/:target',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateSystemConfigurationBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Configuration/:target/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String, key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/Configuration/:target/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String, key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Environments/:environmentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/Environments/:environmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ deletionType: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/GenevaActions/Environments/:environmentId/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/GenevaActions/Environments/:environmentId/archived_storage_sas/:targetBlob',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String, targetBlob: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/GenevaActions/Environments/:environmentId/shutdown',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Environments/:environmentId/upload/running/vm/logs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/change-resource-deletion-setting',
    sValidator('json', Schema.toStandardSchemaV1(ChangeResourceDeletionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/:poolCode/rotate-pool',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ poolCode: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Pools/:target',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PoolConfigRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Prebuilds/pools/createorupdatesettings',
    sValidator('json', Schema.toStandardSchemaV1(PoolSettingsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Prebuilds/pools/delete',
    sValidator('json', Schema.toStandardSchemaV1(PoolSettingsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Privacy/refresh-profile-telemetry-properties',
    sValidator('json', Schema.toStandardSchemaV1(RefreshProfileTelemetryPropertiesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/Resources/:resourceId/under-investigation',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/GenevaActions/VnetPoolDefinitions',
    sValidator('json', Schema.toStandardSchemaV1(PoolDefinitionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/GenevaActions/VnetPoolDefinitions',
    sValidator('json', Schema.toStandardSchemaV1(PoolDefinitionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/HeartBeat',
    sValidator('json', Schema.toStandardSchemaV1(HeartBeatBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/Locations', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/Locations/:location',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ location: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ planId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Prebuilds/pools/:poolId/instances',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ poolId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateEnvironmentPoolResourceBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Prebuilds/pools/:poolId/instances',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ poolId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateEnvironmentPoolResourceBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Prebuilds/template/:environmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Prebuilds/templates/repo/:repoId/branch/:branchName/hash/:prebuildHash/location/:location/skus',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repoId: Schema.String,
          branchName: Schema.String,
          prebuildHash: Schema.String,
          location: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ storageType: Schema.optionalKey(StorageTypeSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/Sas', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/Secrets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ planId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Secrets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ planId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScopedCreateSecretBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Secrets/:secretId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ secretId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ planId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScopedUpdateSecretBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Secrets/:secretId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ secretId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(SecretScopeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Tenant/:tenantId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Tenant/:tenantId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/Tenant/:tenantId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/deleteAllCodespaces',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ planName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-subscription-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/readAllCodespaces',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ planName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-subscription-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/writeCodespaces',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ planName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-subscription-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/plans/:planName/writeDelegates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ planName: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-subscription-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueDelegatePlanAccessTokenBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          providerNamespace: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ headers: Schema.optionalKey(PlanResourceHeadersSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/deleteAllCodespaces',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          providerNamespace: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          providerNamespace: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          providerNamespace: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          providerNamespace: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          providerNamespace: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          providerNamespace: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueDelegatePlanAccessTokenBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/Tokens/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/:providerNamespace/plans/:resourceName/writeEnvironments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          providerNamespace: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/UserSubscriptions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/UserSubscriptions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/pools/default',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/GitHub.Network/:resourceType/SubscriptionLifeCycleNotification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscriptionId: Schema.String, resourceType: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RPSubscriptionNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/GitHub.Network/:resourceType/resourceReadBegin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscriptionId: Schema.String, resourceType: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworkSettingsResourceListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.Codespaces/plans/SubscriptionLifeCycleNotification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RPSubscriptionNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanResourceListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.VSOnline/plans/SubscriptionLifeCycleNotification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RPSubscriptionNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanResourceListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/resourceReadBegin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceType: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworkSettingsResourceListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceType: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworkSettingsResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceType: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworkSettingsResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceType: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworkSettingsResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceCreationCompleted',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceType: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceCreationValidate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceType: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworkSettingsResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceDeletionCompleted',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceType: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceDeletionValidate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceType: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworkSettingsResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourcePatchCompleted',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceType: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourcePatchValidate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceType: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworkSettingsResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/GitHub.Network/:resourceType/:resourceName/resourceReadBegin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceType: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NetworkSettingsResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscriptionId: Schema.String, resourceGroup: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanResourceListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ headers: Schema.optionalKey(PlanResourceHeadersSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/deleteAllCodespaces',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceCreationCompleted',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceCreationValidate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceDeletionValidate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourcePatchCompleted',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ headers: Schema.optionalKey(PlanResourceHeadersSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanResourceUpdateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourcePatchValidate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanResourceUpdateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/resourceReadBegin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeCodespaces',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueDelegatePlanAccessTokenBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.Codespaces/plans/:resourceName/writeEnvironments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscriptionId: Schema.String, resourceGroup: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanResourceListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ headers: Schema.optionalKey(PlanResourceHeadersSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteAllCodespaces',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceCreationCompleted',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceCreationValidate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceDeletionValidate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourcePatchCompleted',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ headers: Schema.optionalKey(PlanResourceHeadersSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanResourceUpdateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourcePatchValidate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanResourceUpdateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/resourceReadBegin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeCodespaces',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueDelegatePlanAccessTokenBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/resourceGroups/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/writeEnvironments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/:resourceGroup/providers/Microsoft.VSOnline/plans/:resourceName/deleteDelegates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          resourceGroup: Schema.String,
          resourceName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolName: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateOrUpdatePoolBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/tenant/:tenantId/Pool/:poolName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolName: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateOrUpdatePoolBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolGroupName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolGroupName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreatePoolGroupBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolGroupName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/tenant/:tenantId/PoolGroup/:poolGroupName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolGroupName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePoolGroupBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolName: Schema.String,
          vmName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolName: Schema.String,
          vmName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ClaimVMBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolName: Schema.String,
          vmName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName/start',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolName: Schema.String,
          vmName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tenant/:tenantId/pool/:poolName/Vm/:vmName/stop',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolName: Schema.String,
          vmName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/delete',
    sValidator('json', Schema.toStandardSchemaV1(DeletePrebuildTemplatesBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/prebuilds/repository/:repoId/branch/:branchName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repoId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          branchName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/templates',
    sValidator('json', Schema.toStandardSchemaV1(CreatePrebuildTemplateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/prebuilds/templates/skus/repo/:repoId/branch/:branchName/hash/:prebuildHash/location/:location/devcontainerpath/:devContainerPath',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repoId: Schema.String,
          branchName: Schema.String,
          prebuildHash: Schema.String,
          location: Schema.String,
          devContainerPath: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storageType: Schema.optionalKey(StorageTypeSchema),
          fastPathEnabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/templates/updatemaxversions',
    sValidator('json', Schema.toStandardSchemaV1(UpdatePrebuildTemplateVersionsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/prebuilds/templates/:templateId/updatestatus',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ templateId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePrebuildTemplateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
