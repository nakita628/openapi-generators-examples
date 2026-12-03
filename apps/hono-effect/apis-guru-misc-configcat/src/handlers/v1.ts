import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AddOrUpdateIntegrationLinkModelSchema,
  AddOrUpdateJiraIntegrationLinkModelSchema,
  AddUserToGroupRequestSchema,
  AuditLogTypeSchema,
  CodeReferenceRequestSchema,
  ConnectRequestSchema,
  CreateConfigRequestSchema,
  CreateEnvironmentModelSchema,
  CreatePermissionGroupRequestSchema,
  CreateProductRequestSchema,
  CreateSegmentModelSchema,
  CreateSettingInitialValuesSchema,
  CreateTagModelSchema,
  DeleteRepositoryReportsRequestSchema,
  IntegrationLinkTypeSchema,
  InviteMembersRequestSchema,
  JsonPatchSchema,
  UpdateConfigRequestSchema,
  UpdateEnvironmentModelSchema,
  UpdatePermissionGroupRequestSchema,
  UpdateProductRequestSchema,
  UpdateSegmentModelSchema,
  UpdateSettingValueModelSchema,
  UpdateTagModelSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/code-references',
    sValidator('json', Schema.toStandardSchemaV1(CodeReferenceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/code-references/delete-reports',
    sValidator('json', Schema.toStandardSchemaV1(DeleteRepositoryReportsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ configId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/configs/:configId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ configId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/configs/:configId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ configId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/deleted-settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ configId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/environments/:environmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configId: Schema.String.check(Schema.isUUID()),
          environmentId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/environments/:environmentId/values',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configId: Schema.String.check(Schema.isUUID()),
          environmentId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ configId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/configs/:configId/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ configId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateSettingInitialValuesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateEnvironmentModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/environments/:environmentId/settings/:settingId/integrationLinks/:integrationLinkType/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          integrationLinkType: IntegrationLinkTypeSchema,
          key: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddOrUpdateIntegrationLinkModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environmentId/settings/:settingId/integrationLinks/:integrationLinkType/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          integrationLinkType: IntegrationLinkTypeSchema,
          key: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environmentId/settings/:settingId/value',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environmentId/settings/:settingId/value',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ reason: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateSettingValueModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/environments/:environmentId/settings/:settingId/value',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ reason: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JsonPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrationLink/:integrationLinkType/:key/details',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ integrationLinkType: IntegrationLinkTypeSchema, key: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jira/Connect',
    sValidator('json', Schema.toStandardSchemaV1(ConnectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jira/environments/:environmentId/settings/:settingId/integrationLinks/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          key: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddOrUpdateJiraIntegrationLinkModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/me', (c) => { throw new Error('Not implemented') })
  .get('/v1/organizations', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/organizations/:organizationId/auditlogs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          configId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          environmentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          auditLogType: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(AuditLogTypeSchema)),
            ),
          ),
          fromUtcDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toUtcDateTime: Schema.optionalKey(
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
    '/v1/organizations/:organizationId/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/members/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddUserToGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/members/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/products',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateProductRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/permissions/:permissionGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionGroupId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/permissions/:permissionGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionGroupId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePermissionGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/permissions/:permissionGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionGroupId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/products', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/products/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/products/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateProductRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/products/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/auditlogs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          environmentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          auditLogType: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(AuditLogTypeSchema)),
            ),
          ),
          fromUtcDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toUtcDateTime: Schema.optionalKey(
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
    '/v1/products/:productId/configs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/configs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/environments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/environments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateEnvironmentModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/members/invite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InviteMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/products/:productId/members/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productId: Schema.String.check(Schema.isUUID()), userId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreatePermissionGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/segments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/segments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateSegmentModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateTagModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/segments/:segmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ segmentId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/segments/:segmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ segmentId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateSegmentModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/segments/:segmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ segmentId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/:settingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/settings/:settingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/settings/:settingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JsonPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/:settingKeyOrId/value',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ settingKeyOrId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-configcat-sdkkey': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/settings/:settingKeyOrId/value',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ settingKeyOrId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ reason: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-configcat-sdkkey': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateSettingValueModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/settings/:settingKeyOrId/value',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ settingKeyOrId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ reason: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-configcat-sdkkey': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JsonPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags/:tagId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tags/:tagId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateTagModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:tagId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags/:tagId/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
