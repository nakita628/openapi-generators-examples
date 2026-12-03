import * as z from 'zod'

export const CapabilitiesSchema = z
  .object({
    provisioning_api: z.object({
      version: z.string(),
      AccountPropertyScopesVersion: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      AccountPropertyScopesFederatedEnabled: z.boolean(),
      AccountPropertyScopesPublishedEnabled: z.boolean(),
    }),
  })
  .meta({ ref: 'Capabilities' })

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const GroupDetailsSchema = z
  .object({
    id: z.string(),
    displayname: z.string(),
    usercount: z.xor([
      z.boolean(),
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    ]),
    disabled: z.xor([
      z.boolean(),
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    ]),
    canAdd: z.boolean(),
    canRemove: z.boolean(),
  })
  .meta({ ref: 'GroupDetails' })

export type GroupDetails = z.infer<typeof GroupDetailsSchema>

export const OCSMetaSchema = z
  .object({
    status: z.string(),
    statuscode: z.int(),
    message: z.string().exactOptional(),
    totalitems: z.string().exactOptional(),
    itemsperpage: z.string().exactOptional(),
  })
  .meta({ ref: 'OCSMeta' })

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const UserDetailsScopeSchema = z
  .enum(['v2-private', 'v2-local', 'v2-federated', 'v2-published'])
  .meta({ ref: 'UserDetailsScope' })

export type UserDetailsScope = z.infer<typeof UserDetailsScopeSchema>

export const UserDetailsQuotaSchema = z
  .object({
    free: z
      .union([
        z.number(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ])
      .exactOptional(),
    quota: z
      .union([
        z.number(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    relative: z
      .union([
        z.number(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ])
      .exactOptional(),
    total: z
      .union([
        z.number(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ])
      .exactOptional(),
    used: z
      .union([
        z.number(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ])
      .exactOptional(),
  })
  .meta({ ref: 'UserDetailsQuota' })

export type UserDetailsQuota = z.infer<typeof UserDetailsQuotaSchema>

export const UserDetailsSchema = z
  .object({
    additional_mail: z.array(z.string()),
    additional_mailScope: z.array(UserDetailsScopeSchema).exactOptional(),
    address: z.string(),
    addressScope: UserDetailsScopeSchema.exactOptional(),
    avatarScope: UserDetailsScopeSchema.exactOptional(),
    backend: z.string(),
    backendCapabilities: z.object({ setDisplayName: z.boolean(), setPassword: z.boolean() }),
    biography: z.string(),
    biographyScope: UserDetailsScopeSchema.exactOptional(),
    'display-name': z.string(),
    displayname: z.string(),
    displaynameScope: UserDetailsScopeSchema.exactOptional(),
    email: z.string().nullable(),
    emailScope: UserDetailsScopeSchema.exactOptional(),
    enabled: z.boolean().exactOptional(),
    fediverse: z.string(),
    fediverseScope: UserDetailsScopeSchema.exactOptional(),
    groups: z.array(z.string()),
    headline: z.string(),
    headlineScope: UserDetailsScopeSchema.exactOptional(),
    id: z.string(),
    language: z.string(),
    firstLoginTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    lastLoginTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    lastLogin: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    locale: z.string(),
    manager: z.string(),
    notify_email: z.string().nullable(),
    organisation: z.string(),
    organisationScope: UserDetailsScopeSchema.exactOptional(),
    phone: z.string(),
    phoneScope: UserDetailsScopeSchema.exactOptional(),
    profile_enabled: z.string(),
    profile_enabledScope: UserDetailsScopeSchema.exactOptional(),
    pronouns: z.string(),
    pronounsScope: UserDetailsScopeSchema.exactOptional(),
    quota: UserDetailsQuotaSchema,
    role: z.string(),
    roleScope: UserDetailsScopeSchema.exactOptional(),
    storageLocation: z.string().exactOptional(),
    subadmin: z.array(z.string()),
    timezone: z.string(),
    twitter: z.string(),
    twitterScope: UserDetailsScopeSchema.exactOptional(),
    bluesky: z.string(),
    blueskyScope: UserDetailsScopeSchema.exactOptional(),
    website: z.string(),
    websiteScope: UserDetailsScopeSchema.exactOptional(),
  })
  .meta({ ref: 'UserDetails' })

export type UserDetails = z.infer<typeof UserDetailsSchema>

export const UserDetailsGroupDisplaynameSchema = z
  .object({ id: z.string(), displayname: z.string() })
  .meta({ ref: 'UserDetailsGroupDisplayname' })

export type UserDetailsGroupDisplayname = z.infer<typeof UserDetailsGroupDisplaynameSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
