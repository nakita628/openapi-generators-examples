import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/v1/code-references', tbValidator('json', CodeReferenceRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/code-references/delete-reports',
    tbValidator('json', DeleteRepositoryReportsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId',
    tbValidator('param', Type.Object({ configId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/configs/:configId',
    tbValidator('param', Type.Object({ configId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/configs/:configId',
    tbValidator('param', Type.Object({ configId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/deleted-settings',
    tbValidator('param', Type.Object({ configId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/environments/:environmentId',
    tbValidator(
      'param',
      Type.Object({
        configId: Type.String({ format: 'uuid' }),
        environmentId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/environments/:environmentId/values',
    tbValidator(
      'param',
      Type.Object({
        configId: Type.String({ format: 'uuid' }),
        environmentId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/settings',
    tbValidator('param', Type.Object({ configId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/configs/:configId/settings',
    tbValidator('param', Type.Object({ configId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateSettingInitialValuesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environmentId',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environmentId',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateEnvironmentModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environmentId',
    tbValidator('param', Type.Object({ environmentId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/environments/:environmentId/settings/:settingId/integrationLinks/:integrationLinkType/:key',
    tbValidator(
      'param',
      Type.Object({
        environmentId: Type.String({ format: 'uuid' }),
        settingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        integrationLinkType: IntegrationLinkTypeSchema,
        key: Type.String(),
      }),
    ),
    tbValidator('json', AddOrUpdateIntegrationLinkModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environmentId/settings/:settingId/integrationLinks/:integrationLinkType/:key',
    tbValidator(
      'param',
      Type.Object({
        environmentId: Type.String({ format: 'uuid' }),
        settingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        integrationLinkType: IntegrationLinkTypeSchema,
        key: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environmentId/settings/:settingId/value',
    tbValidator(
      'param',
      Type.Object({
        environmentId: Type.String({ format: 'uuid' }),
        settingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environmentId/settings/:settingId/value',
    tbValidator(
      'param',
      Type.Object({
        environmentId: Type.String({ format: 'uuid' }),
        settingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ reason: Type.Optional(Type.String()) })),
    tbValidator('json', UpdateSettingValueModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/environments/:environmentId/settings/:settingId/value',
    tbValidator(
      'param',
      Type.Object({
        environmentId: Type.String({ format: 'uuid' }),
        settingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ reason: Type.Optional(Type.String()) })),
    tbValidator('json', JsonPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrationLink/:integrationLinkType/:key/details',
    tbValidator(
      'param',
      Type.Object({ integrationLinkType: IntegrationLinkTypeSchema, key: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jira/Connect', tbValidator('json', ConnectRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jira/environments/:environmentId/settings/:settingId/integrationLinks/:key',
    tbValidator(
      'param',
      Type.Object({
        environmentId: Type.String({ format: 'uuid' }),
        settingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        key: Type.String(),
      }),
    ),
    tbValidator('json', AddOrUpdateJiraIntegrationLinkModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/me', (c) => { throw new Error('Not implemented') })
  .get('/v1/organizations', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/organizations/:organizationId/auditlogs',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        productId: Type.Optional(Type.String({ format: 'uuid' })),
        configId: Type.Optional(Type.String({ format: 'uuid' })),
        environmentId: Type.Optional(Type.String({ format: 'uuid' })),
        auditLogType: Type.Optional(Type.Union([AuditLogTypeSchema, Type.Null()])),
        fromUtcDateTime: Type.Optional(Type.String({ format: 'date-time' })),
        toUtcDateTime: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/members',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/members/:userId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String({ format: 'uuid' }), userId: Type.String() }),
    ),
    tbValidator('json', AddUserToGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/members/:userId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String({ format: 'uuid' }), userId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/products',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/permissions/:permissionGroupId',
    tbValidator(
      'param',
      Type.Object({
        permissionGroupId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/permissions/:permissionGroupId',
    tbValidator(
      'param',
      Type.Object({
        permissionGroupId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpdatePermissionGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/permissions/:permissionGroupId',
    tbValidator(
      'param',
      Type.Object({
        permissionGroupId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/products', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/products/:productId',
    tbValidator('param', Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/products/:productId',
    tbValidator('param', Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/products/:productId',
    tbValidator('param', Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/auditlogs',
    tbValidator('param', Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        configId: Type.Optional(Type.String({ format: 'uuid' })),
        environmentId: Type.Optional(Type.String({ format: 'uuid' })),
        auditLogType: Type.Optional(Type.Union([AuditLogTypeSchema, Type.Null()])),
        fromUtcDateTime: Type.Optional(Type.String({ format: 'date-time' })),
        toUtcDateTime: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/configs',
    tbValidator('param', Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/configs',
    tbValidator('param', Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/environments',
    tbValidator('param', Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/environments',
    tbValidator('param', Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateEnvironmentModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/members',
    tbValidator('param', Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/members/invite',
    tbValidator('param', Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', InviteMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/products/:productId/members/:userId',
    tbValidator(
      'param',
      Type.Object({ productId: Type.String({ format: 'uuid' }), userId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/permissions',
    tbValidator('param', Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/permissions',
    tbValidator('param', Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreatePermissionGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/segments',
    tbValidator('param', Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/segments',
    tbValidator('param', Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateSegmentModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/tags',
    tbValidator('param', Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/tags',
    tbValidator('param', Type.Object({ productId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateTagModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/segments/:segmentId',
    tbValidator('param', Type.Object({ segmentId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/segments/:segmentId',
    tbValidator('param', Type.Object({ segmentId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateSegmentModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/segments/:segmentId',
    tbValidator('param', Type.Object({ segmentId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/:settingId',
    tbValidator(
      'param',
      Type.Object({
        settingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/settings/:settingId',
    tbValidator(
      'param',
      Type.Object({
        settingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/settings/:settingId',
    tbValidator(
      'param',
      Type.Object({
        settingId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', JsonPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/:settingKeyOrId/value',
    tbValidator('param', Type.Object({ settingKeyOrId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-configcat-sdkkey': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/settings/:settingKeyOrId/value',
    tbValidator('param', Type.Object({ settingKeyOrId: Type.String() })),
    tbValidator('query', Type.Object({ reason: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-configcat-sdkkey': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateSettingValueModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/settings/:settingKeyOrId/value',
    tbValidator('param', Type.Object({ settingKeyOrId: Type.String() })),
    tbValidator('query', Type.Object({ reason: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-configcat-sdkkey': Type.Optional(Type.String()) })),
    tbValidator('json', JsonPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags/:tagId',
    tbValidator(
      'param',
      Type.Object({
        tagId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tags/:tagId',
    tbValidator(
      'param',
      Type.Object({
        tagId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpdateTagModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:tagId',
    tbValidator(
      'param',
      Type.Object({
        tagId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags/:tagId/settings',
    tbValidator(
      'param',
      Type.Object({
        tagId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
