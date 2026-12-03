import * as v from 'valibot'

export const CapabilitiesSchema = v.pipe(
  v.object({
    provisioning_api: v.object({
      version: v.string(),
      AccountPropertyScopesVersion: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      AccountPropertyScopesFederatedEnabled: v.boolean(),
      AccountPropertyScopesPublishedEnabled: v.boolean(),
    }),
  }),
  v.metadata({ ref: 'Capabilities' }),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const GroupDetailsSchema = v.pipe(
  v.object({
    id: v.string(),
    displayname: v.string(),
    usercount: v.union([
      v.boolean(),
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ]),
    disabled: v.union([
      v.boolean(),
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ]),
    canAdd: v.boolean(),
    canRemove: v.boolean(),
  }),
  v.metadata({ ref: 'GroupDetails' }),
)

export type GroupDetails = v.InferOutput<typeof GroupDetailsSchema>

export const OCSMetaSchema = v.pipe(
  v.object({
    status: v.string(),
    statuscode: v.pipe(v.number(), v.integer()),
    message: v.optional(v.string()),
    totalitems: v.optional(v.string()),
    itemsperpage: v.optional(v.string()),
  }),
  v.metadata({ ref: 'OCSMeta' }),
)

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const UserDetailsScopeSchema = v.pipe(
  v.picklist(['v2-private', 'v2-local', 'v2-federated', 'v2-published']),
  v.metadata({ ref: 'UserDetailsScope' }),
)

export type UserDetailsScope = v.InferOutput<typeof UserDetailsScopeSchema>

export const UserDetailsQuotaSchema = v.pipe(
  v.partial(
    v.object({
      free: v.union([
        v.number(),
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ]),
      quota: v.union([
        v.number(),
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      relative: v.union([
        v.number(),
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ]),
      total: v.union([
        v.number(),
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ]),
      used: v.union([
        v.number(),
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UserDetailsQuota' }),
)

export type UserDetailsQuota = v.InferOutput<typeof UserDetailsQuotaSchema>

export const UserDetailsSchema = v.pipe(
  v.object({
    additional_mail: v.array(v.string()),
    additional_mailScope: v.optional(v.array(UserDetailsScopeSchema)),
    address: v.string(),
    addressScope: v.optional(UserDetailsScopeSchema),
    avatarScope: v.optional(UserDetailsScopeSchema),
    backend: v.string(),
    backendCapabilities: v.object({ setDisplayName: v.boolean(), setPassword: v.boolean() }),
    biography: v.string(),
    biographyScope: v.optional(UserDetailsScopeSchema),
    'display-name': v.string(),
    displayname: v.string(),
    displaynameScope: v.optional(UserDetailsScopeSchema),
    email: v.nullable(v.string()),
    emailScope: v.optional(UserDetailsScopeSchema),
    enabled: v.optional(v.boolean()),
    fediverse: v.string(),
    fediverseScope: v.optional(UserDetailsScopeSchema),
    groups: v.array(v.string()),
    headline: v.string(),
    headlineScope: v.optional(UserDetailsScopeSchema),
    id: v.string(),
    language: v.string(),
    firstLoginTimestamp: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lastLoginTimestamp: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lastLogin: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    locale: v.string(),
    manager: v.string(),
    notify_email: v.nullable(v.string()),
    organisation: v.string(),
    organisationScope: v.optional(UserDetailsScopeSchema),
    phone: v.string(),
    phoneScope: v.optional(UserDetailsScopeSchema),
    profile_enabled: v.string(),
    profile_enabledScope: v.optional(UserDetailsScopeSchema),
    pronouns: v.string(),
    pronounsScope: v.optional(UserDetailsScopeSchema),
    quota: UserDetailsQuotaSchema,
    role: v.string(),
    roleScope: v.optional(UserDetailsScopeSchema),
    storageLocation: v.optional(v.string()),
    subadmin: v.array(v.string()),
    timezone: v.string(),
    twitter: v.string(),
    twitterScope: v.optional(UserDetailsScopeSchema),
    bluesky: v.string(),
    blueskyScope: v.optional(UserDetailsScopeSchema),
    website: v.string(),
    websiteScope: v.optional(UserDetailsScopeSchema),
  }),
  v.metadata({ ref: 'UserDetails' }),
)

export type UserDetails = v.InferOutput<typeof UserDetailsSchema>

export const UserDetailsGroupDisplaynameSchema = v.pipe(
  v.object({ id: v.string(), displayname: v.string() }),
  v.metadata({ ref: 'UserDetailsGroupDisplayname' }),
)

export type UserDetailsGroupDisplayname = v.InferOutput<typeof UserDetailsGroupDisplaynameSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
