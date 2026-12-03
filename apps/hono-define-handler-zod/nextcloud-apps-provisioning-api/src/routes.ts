import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CapabilitiesSchema = z.object({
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

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const GroupDetailsSchema = z.object({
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

export type GroupDetails = z.infer<typeof GroupDetailsSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const UserDetailsScopeSchema = z.enum([
  'v2-private',
  'v2-local',
  'v2-federated',
  'v2-published',
])

export type UserDetailsScope = z.infer<typeof UserDetailsScopeSchema>

export const UserDetailsQuotaSchema = z.object({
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

export type UserDetailsQuota = z.infer<typeof UserDetailsQuotaSchema>

export const UserDetailsSchema = z.object({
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

export type UserDetails = z.infer<typeof UserDetailsSchema>

export const UserDetailsGroupDisplaynameSchema = z.object({
  id: z.string(),
  displayname: z.string(),
})

export type UserDetailsGroupDisplayname = z.infer<typeof UserDetailsGroupDisplaynameSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpCloudAppsHandler = defineHandler({
  query: z.object({
    filter: z.enum(['enabled', 'disabled']).nullable().default(null).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ apps: z.array(z.string()) }) }),
  }),
})

export const getOcsV2PhpCloudAppsAppHandler = defineHandler({
  param: z.object({ app: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.object({}).nullable()) }),
  }),
})

export const postOcsV2PhpCloudAppsAppHandler = defineHandler({
  param: z.object({ app: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpCloudAppsAppHandler = defineHandler({
  param: z.object({ app: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpCloudGroupsGroupIdSubadminsHandler = defineHandler({
  param: z.object({ groupId: z.string().regex(/^.+$/) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }),
})

export const getOcsV2PhpCloudGroupsHandler = defineHandler({
  query: z.object({
    search: z.string().default('').exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce.bigint().pipe(z.int64()).nullable().default(null),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ groups: z.array(z.string()) }) }),
  }),
})

export const postOcsV2PhpCloudGroupsHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    groupid: z.string().meta({ description: 'ID of the group' }),
    displayname: z
      .string()
      .default('')
      .meta({ description: 'Display name of the group' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpCloudGroupsGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.string().regex(/^.+$/) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ users: z.array(z.string()) }) }),
  }),
})

export const putOcsV2PhpCloudGroupsGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.string().regex(/^.+$/) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    key: z.string().meta({ description: "Key to update, only 'displayname'" }),
    value: z.string().meta({ description: 'New value for the key' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpCloudGroupsGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.string().regex(/^.+$/) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpCloudUsersRecentHandler = defineHandler({
  query: z.object({
    search: z.string().default('').exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce.bigint().pipe(z.int64()).nullable().default(null),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    enabled: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable().default(null))
      .exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        users: z.record(z.string(), z.union([UserDetailsSchema, z.object({ id: z.string() })])),
      }),
    }),
  }),
})

export const getOcsV2PhpCloudUsersUserIdSubadminsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }),
})

export const postOcsV2PhpCloudUsersUserIdSubadminsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ groupid: z.string().meta({ description: 'ID of the group' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpCloudUsersUserIdSubadminsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({ groupid: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ data: z.array(z.string()) }) }),
  }),
})

export const getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppHandler = defineHandler({
  param: z.object({ app: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ data: z.array(z.string()) }) }),
  }),
})

export const getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyHandler = defineHandler({
  param: z.object({ app: z.string(), key: z.string() }),
  query: z.object({ defaultValue: z.string().default('').exactOptional() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ data: z.string() }) }),
  }),
})

export const postOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyHandler = defineHandler({
  param: z.object({ app: z.string(), key: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ value: z.string().meta({ description: 'New value for the key' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyHandler = defineHandler({
  param: z.object({ app: z.string(), key: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpCloudGroupsDetailsHandler = defineHandler({
  query: z.object({
    search: z.string().default('').exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce.bigint().pipe(z.int64()).nullable().default(null),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ groups: z.array(GroupDetailsSchema) }) }),
  }),
})

export const getOcsV2PhpCloudGroupsGroupIdUsersHandler = defineHandler({
  param: z.object({ groupId: z.string().regex(/^.+$/) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ users: z.array(z.string()) }) }),
  }),
})

export const getOcsV2PhpCloudGroupsGroupIdUsersDetailsHandler = defineHandler({
  param: z.object({ groupId: z.string().regex(/^.+$/) }),
  query: z.object({
    search: z.string().default('').exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce.bigint().pipe(z.int64()).nullable().default(null),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    enabled: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable().default(null))
      .exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        users: z.record(z.string(), z.union([UserDetailsSchema, z.object({ id: z.string() })])),
        groups: z.array(UserDetailsGroupDisplaynameSchema),
      }),
    }),
  }),
})

export const getOcsV2PhpCloudUsersHandler = defineHandler({
  query: z.object({
    search: z.string().default('').exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce.bigint().pipe(z.int64()).nullable().default(null),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ users: z.array(z.string()) }) }),
  }),
})

export const postOcsV2PhpCloudUsersHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    userid: z.string().meta({ description: 'ID of the user' }),
    password: z.string().default('').meta({ description: 'Password of the user' }).exactOptional(),
    displayName: z
      .string()
      .default('')
      .meta({ description: 'Display name of the user' })
      .exactOptional(),
    email: z.string().default('').meta({ description: 'Email of the user' }).exactOptional(),
    groups: z
      .array(z.string())
      .default([])
      .meta({ description: 'Groups of the user' })
      .exactOptional(),
    subadmin: z
      .array(z.string())
      .default([])
      .meta({ description: 'Groups where the user is subadmin' })
      .exactOptional(),
    quota: z.string().default('').meta({ description: 'Quota of the user' }).exactOptional(),
    language: z.string().default('').meta({ description: 'Language of the user' }).exactOptional(),
    manager: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Manager of the user' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ id: z.string() }) }),
  }),
})

export const getOcsV2PhpCloudUsersDetailsHandler = defineHandler({
  query: z.object({
    search: z.string().default('').exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce.bigint().pipe(z.int64()).nullable().default(null),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    enabled: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable().default(null))
      .exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        users: z.record(z.string(), z.union([UserDetailsSchema, z.object({ id: z.string() })])),
        groups: z.array(UserDetailsGroupDisplaynameSchema),
      }),
    }),
  }),
})

export const getOcsV2PhpCloudUsersDisabledHandler = defineHandler({
  query: z.object({
    search: z.string().default('').exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce.bigint().pipe(z.int64()).nullable().default(null),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        users: z.record(z.string(), z.union([UserDetailsSchema, z.object({ id: z.string() })])),
      }),
    }),
  }),
})

export const postOcsV2PhpCloudUsersSearchByPhoneHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    location: z.string().meta({ description: 'Location of the phone number (for country code)' }),
    search: z
      .record(z.string(), z.array(z.string()))
      .meta({ description: 'Phone numbers to search for' }),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.string()) }),
  }),
})

export const getOcsV2PhpCloudUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }),
})

export const putOcsV2PhpCloudUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    key: z.string().meta({ description: 'Key that will be updated' }),
    value: z.string().meta({ description: 'New value for the key' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpCloudUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const patchOcsV2PhpCloudUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    displayName: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'New display name (null = no change)' })
      .exactOptional(),
    password: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'New password (null = no change)' })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: "New primary email (null = no change, '' = clear)" })
      .exactOptional(),
    quota: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'New quota e.g. "5 GB" (null = no change)' })
      .exactOptional(),
    language: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Language code e.g. "de" (null = no change)' })
      .exactOptional(),
    manager: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: "Manager user ID (null = no change, '' = clear)" })
      .exactOptional(),
    groups: z
      .array(z.string())
      .nullable()
      .default(null)
      .meta({ description: 'Group IDs to assign (null = no change, [] = remove all)' })
      .exactOptional(),
    subadminGroups: z
      .array(z.string())
      .nullable()
      .default(null)
      .meta({ description: 'Subadmin group IDs (null = no change, [] = remove all)' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }),
})

export const getOcsV2PhpCloudUserHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }),
})

export const getOcsV2PhpCloudUserFieldsHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }),
})

export const getOcsV2PhpCloudUserFieldsUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }),
})

export const getOcsV2PhpCloudUserAppsHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ apps: z.array(z.string()) }) }),
  }),
})

export const putOcsV2PhpCloudUsersUserIdCollectionNameHandler = defineHandler({
  param: z.object({
    userId: z.string(),
    collectionName: z.string().regex(/^(?!enable$|disable$)[a-zA-Z0-9_]*$/),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    key: z.string().meta({ description: 'Key that will be updated' }),
    value: z.string().meta({ description: 'New value for the key' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpCloudUsersUserIdWipeHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const putOcsV2PhpCloudUsersUserIdEnableHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const putOcsV2PhpCloudUsersUserIdDisableHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpCloudUsersUserIdGroupsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ groups: z.array(z.string()) }) }),
  }),
})

export const postOcsV2PhpCloudUsersUserIdGroupsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    groupid: z.string().default('').meta({ description: 'ID of the group' }).exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpCloudUsersUserIdGroupsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({ groupid: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpCloudUsersUserIdGroupsDetailsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ groups: z.array(GroupDetailsSchema) }) }),
  }),
})

export const getOcsV2PhpCloudUsersUserIdSubadminsDetailsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ groups: z.array(GroupDetailsSchema) }) }),
  }),
})

export const postOcsV2PhpCloudUsersUserIdWelcomeHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyHandler = defineHandler({
  param: z.object({ appId: z.string(), configKey: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ configValue: z.string().meta({ description: 'New value' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyHandler = defineHandler(
  {
    param: z.object({ appId: z.string(), configKey: z.string() }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
  },
)

export const postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    configs: z
      .record(z.string(), z.string())
      .meta({ description: 'Key-value pairs of the preferences' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({
    'configKeys[]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})
