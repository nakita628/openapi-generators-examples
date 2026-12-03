import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  .get('/v1/configs/:configId', sValidator('param', type({ configId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/configs/:configId',
    sValidator('param', type({ configId: 'string.uuid' })),
    sValidator('json', UpdateConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/configs/:configId',
    sValidator('param', type({ configId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/deleted-settings',
    sValidator('param', type({ configId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/environments/:environmentId',
    sValidator('param', type({ configId: 'string.uuid', environmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/environments/:environmentId/values',
    sValidator('param', type({ configId: 'string.uuid', environmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configs/:configId/settings',
    sValidator('param', type({ configId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/configs/:configId/settings',
    sValidator('param', type({ configId: 'string.uuid' })),
    sValidator('json', CreateSettingInitialValuesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environmentId',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environmentId',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    sValidator('json', UpdateEnvironmentModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environmentId',
    sValidator('param', type({ environmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/environments/:environmentId/settings/:settingId/integrationLinks/:integrationLinkType/:key',
    sValidator(
      'param',
      type({
        environmentId: 'string.uuid',
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        integrationLinkType: IntegrationLinkTypeSchema,
        key: 'string',
      }),
    ),
    sValidator('json', AddOrUpdateIntegrationLinkModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environmentId/settings/:settingId/integrationLinks/:integrationLinkType/:key',
    sValidator(
      'param',
      type({
        environmentId: 'string.uuid',
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        integrationLinkType: IntegrationLinkTypeSchema,
        key: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environmentId/settings/:settingId/value',
    sValidator(
      'param',
      type({
        environmentId: 'string.uuid',
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environmentId/settings/:settingId/value',
    sValidator(
      'param',
      type({
        environmentId: 'string.uuid',
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('query', type({ 'reason?': 'string' })),
    sValidator('json', UpdateSettingValueModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/environments/:environmentId/settings/:settingId/value',
    sValidator(
      'param',
      type({
        environmentId: 'string.uuid',
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('query', type({ 'reason?': 'string' })),
    sValidator('json', JsonPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrationLink/:integrationLinkType/:key/details',
    sValidator('param', type({ integrationLinkType: IntegrationLinkTypeSchema, key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/jira/Connect', sValidator('json', ConnectRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/jira/environments/:environmentId/settings/:settingId/integrationLinks/:key',
    sValidator(
      'param',
      type({
        environmentId: 'string.uuid',
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        key: 'string',
      }),
    ),
    sValidator('json', AddOrUpdateJiraIntegrationLinkModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/me', (c) => { throw new Error('Not implemented') })
  .get('/v1/organizations', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/organizations/:organizationId/auditlogs',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'productId?': 'string.uuid',
        'configId?': 'string.uuid',
        'environmentId?': 'string.uuid',
        'auditLogType?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(AuditLogTypeSchema).or('null'),
        ),
        'fromUtcDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'toUtcDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/members',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/members/:userId',
    sValidator('param', type({ organizationId: 'string.uuid', userId: 'string' })),
    sValidator('json', AddUserToGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/members/:userId',
    sValidator('param', type({ organizationId: 'string.uuid', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/products',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator('json', CreateProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/permissions/:permissionGroupId',
    sValidator(
      'param',
      type({
        permissionGroupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/permissions/:permissionGroupId',
    sValidator(
      'param',
      type({
        permissionGroupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', UpdatePermissionGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/permissions/:permissionGroupId',
    sValidator(
      'param',
      type({
        permissionGroupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/products', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/products/:productId',
    sValidator('param', type({ productId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/products/:productId',
    sValidator('param', type({ productId: 'string.uuid' })),
    sValidator('json', UpdateProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/products/:productId',
    sValidator('param', type({ productId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/auditlogs',
    sValidator('param', type({ productId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'configId?': 'string.uuid',
        'environmentId?': 'string.uuid',
        'auditLogType?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(AuditLogTypeSchema).or('null'),
        ),
        'fromUtcDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'toUtcDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/configs',
    sValidator('param', type({ productId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/configs',
    sValidator('param', type({ productId: 'string.uuid' })),
    sValidator('json', CreateConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/environments',
    sValidator('param', type({ productId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/environments',
    sValidator('param', type({ productId: 'string.uuid' })),
    sValidator('json', CreateEnvironmentModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/members',
    sValidator('param', type({ productId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/members/invite',
    sValidator('param', type({ productId: 'string.uuid' })),
    sValidator('json', InviteMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/products/:productId/members/:userId',
    sValidator('param', type({ productId: 'string.uuid', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/permissions',
    sValidator('param', type({ productId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/permissions',
    sValidator('param', type({ productId: 'string.uuid' })),
    sValidator('json', CreatePermissionGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/segments',
    sValidator('param', type({ productId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/segments',
    sValidator('param', type({ productId: 'string.uuid' })),
    sValidator('json', CreateSegmentModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:productId/tags',
    sValidator('param', type({ productId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products/:productId/tags',
    sValidator('param', type({ productId: 'string.uuid' })),
    sValidator('json', CreateTagModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/segments/:segmentId',
    sValidator('param', type({ segmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/segments/:segmentId',
    sValidator('param', type({ segmentId: 'string.uuid' })),
    sValidator('json', UpdateSegmentModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/segments/:segmentId',
    sValidator('param', type({ segmentId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/:settingId',
    sValidator(
      'param',
      type({
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/settings/:settingId',
    sValidator(
      'param',
      type({
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/settings/:settingId',
    sValidator(
      'param',
      type({
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('json', JsonPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/:settingKeyOrId/value',
    sValidator('param', type({ settingKeyOrId: 'string' })),
    sValidator('header', type({ 'x-configcat-sdkkey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/settings/:settingKeyOrId/value',
    sValidator('param', type({ settingKeyOrId: 'string' })),
    sValidator('query', type({ 'reason?': 'string' })),
    sValidator('header', type({ 'x-configcat-sdkkey?': 'string' })),
    sValidator('json', UpdateSettingValueModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/settings/:settingKeyOrId/value',
    sValidator('param', type({ settingKeyOrId: 'string' })),
    sValidator('query', type({ 'reason?': 'string' })),
    sValidator('header', type({ 'x-configcat-sdkkey?': 'string' })),
    sValidator('json', JsonPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags/:tagId',
    sValidator(
      'param',
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tags/:tagId',
    sValidator(
      'param',
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', UpdateTagModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:tagId',
    sValidator(
      'param',
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags/:tagId/settings',
    sValidator(
      'param',
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
