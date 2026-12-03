import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CapabilitiesSchema = type({
  provisioning_api: type({
    version: 'string',
    AccountPropertyScopesVersion: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    AccountPropertyScopesFederatedEnabled: 'boolean',
    AccountPropertyScopesPublishedEnabled: 'boolean',
  }),
})

export type Capabilities = typeof CapabilitiesSchema.infer

export const GroupDetailsSchema = type({
  id: 'string',
  displayname: 'string',
  usercount: type('boolean').or(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ),
  disabled: type('boolean').or(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ),
  canAdd: 'boolean',
  canRemove: 'boolean',
})

export type GroupDetails = typeof GroupDetailsSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMeta = typeof OCSMetaSchema.infer

export const UserDetailsScopeSchema = type(
  "'v2-private' | 'v2-local' | 'v2-federated' | 'v2-published'",
)

export type UserDetailsScope = typeof UserDetailsScopeSchema.infer

export const UserDetailsQuotaSchema = type({
  'free?': type('number').or(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ),
  'quota?': type(
    type('number').or(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ),
  ).or('string'),
  'relative?': type('number').or(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ),
  'total?': type('number').or(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ),
  'used?': type('number').or(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ),
})

export type UserDetailsQuota = typeof UserDetailsQuotaSchema.infer

export const UserDetailsSchema = type({
  additional_mail: 'string[]',
  'additional_mailScope?': type(UserDetailsScopeSchema).array(),
  address: 'string',
  'addressScope?': UserDetailsScopeSchema,
  'avatarScope?': UserDetailsScopeSchema,
  backend: 'string',
  backendCapabilities: type({ setDisplayName: 'boolean', setPassword: 'boolean' }),
  biography: 'string',
  'biographyScope?': UserDetailsScopeSchema,
  'display-name': 'string',
  displayname: 'string',
  'displaynameScope?': UserDetailsScopeSchema,
  email: 'string | null',
  'emailScope?': UserDetailsScopeSchema,
  'enabled?': 'boolean',
  fediverse: 'string',
  'fediverseScope?': UserDetailsScopeSchema,
  groups: 'string[]',
  headline: 'string',
  'headlineScope?': UserDetailsScopeSchema,
  id: 'string',
  language: 'string',
  firstLoginTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  lastLoginTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  lastLogin: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  locale: 'string',
  manager: 'string',
  notify_email: 'string | null',
  organisation: 'string',
  'organisationScope?': UserDetailsScopeSchema,
  phone: 'string',
  'phoneScope?': UserDetailsScopeSchema,
  profile_enabled: 'string',
  'profile_enabledScope?': UserDetailsScopeSchema,
  pronouns: 'string',
  'pronounsScope?': UserDetailsScopeSchema,
  quota: UserDetailsQuotaSchema,
  role: 'string',
  'roleScope?': UserDetailsScopeSchema,
  'storageLocation?': 'string',
  subadmin: 'string[]',
  timezone: 'string',
  twitter: 'string',
  'twitterScope?': UserDetailsScopeSchema,
  bluesky: 'string',
  'blueskyScope?': UserDetailsScopeSchema,
  website: 'string',
  'websiteScope?': UserDetailsScopeSchema,
})

export type UserDetails = typeof UserDetailsSchema.infer

export const UserDetailsGroupDisplaynameSchema = type({ id: 'string', displayname: 'string' })

export type UserDetailsGroupDisplayname = typeof UserDetailsGroupDisplaynameSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpCloudAppsHandler = defineHandler({
  query: { '~standard': type({ 'filter?': "'enabled' | 'disabled' | null" })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ apps: 'string[]' }) }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpCloudAppsAppHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type(type({})).or('null') }) }),
    })['~standard'],
  },
})

export const postOcsV2PhpCloudAppsAppHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpCloudAppsAppHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const getOcsV2PhpCloudGroupsGroupIdSubadminsHandler = defineHandler({
  param: { '~standard': type({ groupId: type('string').and(/^.+$/) })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) })['~standard'],
  },
})

export const getOcsV2PhpCloudGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ groups: 'string[]' }) }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpCloudGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      groupid: type('string').describe('ID of the group'),
      'displayname?': type('string').describe('Display name of the group'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const getOcsV2PhpCloudGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: type('string').and(/^.+$/) })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ users: 'string[]' }) }) })[
      '~standard'
    ],
  },
})

export const putOcsV2PhpCloudGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: type('string').and(/^.+$/) })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      key: type('string').describe("Key to update, only 'displayname'"),
      value: type('string').describe('New value for the key'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpCloudGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: type('string').and(/^.+$/) })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const getOcsV2PhpCloudUsersRecentHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'enabled?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          users: type({ '[string]': type(UserDetailsSchema).or(type({ id: 'string' })) }),
        }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpCloudUsersUserIdSubadminsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) })['~standard'],
  },
})

export const postOcsV2PhpCloudUsersUserIdSubadminsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ groupid: type('string').describe('ID of the group') })['~standard'] },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpCloudUsersUserIdSubadminsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: { '~standard': type({ groupid: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ data: 'string[]' }) }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ data: 'string[]' }) }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyHandler = defineHandler({
  param: { '~standard': type({ app: 'string', key: 'string' })['~standard'] },
  query: { '~standard': type({ 'defaultValue?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ data: 'string' }) }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyHandler = defineHandler({
  param: { '~standard': type({ app: 'string', key: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ value: type('string').describe('New value for the key') })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyHandler = defineHandler({
  param: { '~standard': type({ app: 'string', key: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const getOcsV2PhpCloudGroupsDetailsHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ groups: type(GroupDetailsSchema).array() }) }),
    })['~standard'],
  },
})

export const getOcsV2PhpCloudGroupsGroupIdUsersHandler = defineHandler({
  param: { '~standard': type({ groupId: type('string').and(/^.+$/) })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ users: 'string[]' }) }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpCloudGroupsGroupIdUsersDetailsHandler = defineHandler({
  param: { '~standard': type({ groupId: type('string').and(/^.+$/) })['~standard'] },
  query: {
    '~standard': type({
      'search?': 'string',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'enabled?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          users: type({ '[string]': type(UserDetailsSchema).or(type({ id: 'string' })) }),
          groups: type(UserDetailsGroupDisplaynameSchema).array(),
        }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpCloudUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ users: 'string[]' }) }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpCloudUsersHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      userid: type('string').describe('ID of the user'),
      'password?': type('string').describe('Password of the user'),
      'displayName?': type('string').describe('Display name of the user'),
      'email?': type('string').describe('Email of the user'),
      'groups?': type('string[]').describe('Groups of the user'),
      'subadmin?': type('string[]').describe('Groups where the user is subadmin'),
      'quota?': type('string').describe('Quota of the user'),
      'language?': type('string').describe('Language of the user'),
      'manager?': type('string | null').describe('Manager of the user'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ id: 'string' }) }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpCloudUsersDetailsHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'enabled?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          users: type({ '[string]': type(UserDetailsSchema).or(type({ id: 'string' })) }),
          groups: type(UserDetailsGroupDisplaynameSchema).array(),
        }),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpCloudUsersDisabledHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          users: type({ '[string]': type(UserDetailsSchema).or(type({ id: 'string' })) }),
        }),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpCloudUsersSearchByPhoneHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      location: type('string').describe('Location of the phone number (for country code)'),
      search: type({ '[string]': 'string[]' }).describe('Phone numbers to search for'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': 'string' }) }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpCloudUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: UserDetailsSchema }) })['~standard'],
  },
})

export const putOcsV2PhpCloudUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      key: type('string').describe('Key that will be updated'),
      value: type('string').describe('New value for the key'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpCloudUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const patchOcsV2PhpCloudUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'displayName?': type('string | null').describe('New display name (null = no change)'),
      'password?': type('string | null').describe('New password (null = no change)'),
      'email?': type('string | null').describe("New primary email (null = no change, '' = clear)"),
      'quota?': type('string | null').describe('New quota e.g. "5 GB" (null = no change)'),
      'language?': type('string | null').describe('Language code e.g. "de" (null = no change)'),
      'manager?': type('string | null').describe("Manager user ID (null = no change, '' = clear)"),
      'groups?': type('string[] | null').describe(
        'Group IDs to assign (null = no change, [] = remove all)',
      ),
      'subadminGroups?': type('string[] | null').describe(
        'Subadmin group IDs (null = no change, [] = remove all)',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: UserDetailsSchema }) })['~standard'],
  },
})

export const getOcsV2PhpCloudUserHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: UserDetailsSchema }) })['~standard'],
  },
})

export const getOcsV2PhpCloudUserFieldsHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) })['~standard'],
  },
})

export const getOcsV2PhpCloudUserFieldsUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) })['~standard'],
  },
})

export const getOcsV2PhpCloudUserAppsHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ apps: 'string[]' }) }) })[
      '~standard'
    ],
  },
})

export const putOcsV2PhpCloudUsersUserIdCollectionNameHandler = defineHandler({
  param: {
    '~standard': type({
      userId: 'string',
      collectionName: type('string').and(/^(?!enable$|disable$)[a-zA-Z0-9_]*$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      key: type('string').describe('Key that will be updated'),
      value: type('string').describe('New value for the key'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const postOcsV2PhpCloudUsersUserIdWipeHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const putOcsV2PhpCloudUsersUserIdEnableHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const putOcsV2PhpCloudUsersUserIdDisableHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const getOcsV2PhpCloudUsersUserIdGroupsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ groups: 'string[]' }) }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpCloudUsersUserIdGroupsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ 'groupid?': type('string').describe('ID of the group') })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpCloudUsersUserIdGroupsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: { '~standard': type({ groupid: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const getOcsV2PhpCloudUsersUserIdGroupsDetailsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ groups: type(GroupDetailsSchema).array() }) }),
    })['~standard'],
  },
})

export const getOcsV2PhpCloudUsersUserIdSubadminsDetailsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ groups: type(GroupDetailsSchema).array() }) }),
    })['~standard'],
  },
})

export const postOcsV2PhpCloudUsersUserIdWelcomeHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', configKey: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ configValue: type('string').describe('New value') })['~standard'] },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyHandler = defineHandler(
  {
    param: { '~standard': type({ appId: 'string', configKey: 'string' })['~standard'] },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
    },
  },
)

export const postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      configs: type({ '[string]': 'string' }).describe('Key-value pairs of the preferences'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'configKeys[]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})
