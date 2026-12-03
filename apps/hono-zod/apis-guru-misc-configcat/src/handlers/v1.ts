import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .post('/v1/code-references', sValidator('json', CodeReferenceRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/code-references/delete-reports',
    sValidator('json', DeleteRepositoryReportsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/configs/:configId', sValidator('param', z.object({ configId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/configs/:configId',
    sValidator('param', z.object({ configId: z.uuid() })),
    sValidator('json', UpdateConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/configs/:configId', sValidator('param', z.object({ configId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/configs/:configId/deleted-settings',
    sValidator('param', z.object({ configId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/environments/:environmentId',
    sValidator('param', z.object({ configId: z.uuid(), environmentId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/environments/:environmentId/values',
    sValidator('param', z.object({ configId: z.uuid(), environmentId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/settings',
    sValidator('param', z.object({ configId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/configs/:configId/settings',
    sValidator('param', z.object({ configId: z.uuid() })),
    sValidator('json', CreateSettingInitialValuesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environmentId',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environmentId',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    sValidator('json', UpdateEnvironmentModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environmentId',
    sValidator('param', z.object({ environmentId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/environments/:environmentId/settings/:settingId/integrationLinks/:integrationLinkType/:key',
    sValidator(
      'param',
      z.object({
        environmentId: z.uuid(),
        settingId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        integrationLinkType: IntegrationLinkTypeSchema,
        key: z.string(),
      }),
    ),
    sValidator('json', AddOrUpdateIntegrationLinkModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environmentId/settings/:settingId/integrationLinks/:integrationLinkType/:key',
    sValidator(
      'param',
      z.object({
        environmentId: z.uuid(),
        settingId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        integrationLinkType: IntegrationLinkTypeSchema,
        key: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environmentId/settings/:settingId/value',
    sValidator(
      'param',
      z.object({
        environmentId: z.uuid(),
        settingId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environmentId/settings/:settingId/value',
    sValidator(
      'param',
      z.object({
        environmentId: z.uuid(),
        settingId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ reason: z.string().exactOptional() })),
    sValidator('json', UpdateSettingValueModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/environments/:environmentId/settings/:settingId/value',
    sValidator(
      'param',
      z.object({
        environmentId: z.uuid(),
        settingId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ reason: z.string().exactOptional() })),
    sValidator('json', JsonPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrationLink/:integrationLinkType/:key/details',
    sValidator(
      'param',
      z.object({ integrationLinkType: IntegrationLinkTypeSchema, key: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jira/Connect', sValidator('json', ConnectRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jira/environments/:environmentId/settings/:settingId/integrationLinks/:key',
    sValidator(
      'param',
      z.object({
        environmentId: z.uuid(),
        settingId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        key: z.string(),
      }),
    ),
    sValidator('json', AddOrUpdateJiraIntegrationLinkModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/me', (c) => { throw new Error('Not implemented') })
  .get('/v1/organizations', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/organizations/:organizationId/auditlogs',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        productId: z.uuid().exactOptional(),
        configId: z.uuid().exactOptional(),
        environmentId: z.uuid().exactOptional(),
        auditLogType: z
          .preprocess((val) => (val === 'null' ? null : val), AuditLogTypeSchema.nullable())
          .exactOptional(),
        fromUtcDateTime: z.iso.datetime({ offset: true }).exactOptional(),
        toUtcDateTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/members',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/members/:userId',
    sValidator('param', z.object({ organizationId: z.uuid(), userId: z.string() })),
    sValidator('json', AddUserToGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/members/:userId',
    sValidator('param', z.object({ organizationId: z.uuid(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/products',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator('json', CreateProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/permissions/:permissionGroupId',
    sValidator('param', z.object({ permissionGroupId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/permissions/:permissionGroupId',
    sValidator('param', z.object({ permissionGroupId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UpdatePermissionGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/permissions/:permissionGroupId',
    sValidator('param', z.object({ permissionGroupId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/products', (c) => { throw new Error('Not implemented') })
  .get('/v1/products/:productId', sValidator('param', z.object({ productId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/products/:productId',
    sValidator('param', z.object({ productId: z.uuid() })),
    sValidator('json', UpdateProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/products/:productId',
    sValidator('param', z.object({ productId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/auditlogs',
    sValidator('param', z.object({ productId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        configId: z.uuid().exactOptional(),
        environmentId: z.uuid().exactOptional(),
        auditLogType: z
          .preprocess((val) => (val === 'null' ? null : val), AuditLogTypeSchema.nullable())
          .exactOptional(),
        fromUtcDateTime: z.iso.datetime({ offset: true }).exactOptional(),
        toUtcDateTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/configs',
    sValidator('param', z.object({ productId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/configs',
    sValidator('param', z.object({ productId: z.uuid() })),
    sValidator('json', CreateConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/environments',
    sValidator('param', z.object({ productId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/environments',
    sValidator('param', z.object({ productId: z.uuid() })),
    sValidator('json', CreateEnvironmentModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/members',
    sValidator('param', z.object({ productId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/members/invite',
    sValidator('param', z.object({ productId: z.uuid() })),
    sValidator('json', InviteMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/products/:productId/members/:userId',
    sValidator('param', z.object({ productId: z.uuid(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/permissions',
    sValidator('param', z.object({ productId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/permissions',
    sValidator('param', z.object({ productId: z.uuid() })),
    sValidator('json', CreatePermissionGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/segments',
    sValidator('param', z.object({ productId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/segments',
    sValidator('param', z.object({ productId: z.uuid() })),
    sValidator('json', CreateSegmentModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/tags',
    sValidator('param', z.object({ productId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/tags',
    sValidator('param', z.object({ productId: z.uuid() })),
    sValidator('json', CreateTagModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/segments/:segmentId', sValidator('param', z.object({ segmentId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/segments/:segmentId',
    sValidator('param', z.object({ segmentId: z.uuid() })),
    sValidator('json', UpdateSegmentModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/segments/:segmentId',
    sValidator('param', z.object({ segmentId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/:settingId',
    sValidator(
      'param',
      z.object({
        settingId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/settings/:settingId',
    sValidator(
      'param',
      z.object({
        settingId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/settings/:settingId',
    sValidator(
      'param',
      z.object({
        settingId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', JsonPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/:settingKeyOrId/value',
    sValidator('param', z.object({ settingKeyOrId: z.string() })),
    sValidator('header', z.object({ 'x-configcat-sdkkey': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/settings/:settingKeyOrId/value',
    sValidator('param', z.object({ settingKeyOrId: z.string() })),
    sValidator('query', z.object({ reason: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-configcat-sdkkey': z.string().exactOptional() })),
    sValidator('json', UpdateSettingValueModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/settings/:settingKeyOrId/value',
    sValidator('param', z.object({ settingKeyOrId: z.string() })),
    sValidator('query', z.object({ reason: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-configcat-sdkkey': z.string().exactOptional() })),
    sValidator('json', JsonPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags/:tagId',
    sValidator('param', z.object({ tagId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tags/:tagId',
    sValidator('param', z.object({ tagId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UpdateTagModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:tagId',
    sValidator('param', z.object({ tagId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags/:tagId/settings',
    sValidator('param', z.object({ tagId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
