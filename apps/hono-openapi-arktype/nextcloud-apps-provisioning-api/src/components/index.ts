import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'Capabilities' })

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
}).configure({ ref: 'GroupDetails' })

export type GroupDetails = typeof GroupDetailsSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
}).configure({ ref: 'OCSMeta' })

export type OCSMeta = typeof OCSMetaSchema.infer

export const UserDetailsScopeSchema = type(
  "'v2-private' | 'v2-local' | 'v2-federated' | 'v2-published'",
).configure({ ref: 'UserDetailsScope' })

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
}).configure({ ref: 'UserDetailsQuota' })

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
}).configure({ ref: 'UserDetails' })

export type UserDetails = typeof UserDetailsSchema.infer

export const UserDetailsGroupDisplaynameSchema = type({
  id: 'string',
  displayname: 'string',
}).configure({ ref: 'UserDetailsGroupDisplayname' })

export type UserDetailsGroupDisplayname = typeof UserDetailsGroupDisplaynameSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
