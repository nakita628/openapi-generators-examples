import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CapabilitiesSchema = v.object({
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
})

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const GroupDetailsSchema = v.object({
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
})

export type GroupDetails = v.InferOutput<typeof GroupDetailsSchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const UserDetailsScopeSchema = v.picklist([
  'v2-private',
  'v2-local',
  'v2-federated',
  'v2-published',
])

export type UserDetailsScope = v.InferOutput<typeof UserDetailsScopeSchema>

export const UserDetailsQuotaSchema = v.partial(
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
)

export type UserDetailsQuota = v.InferOutput<typeof UserDetailsQuotaSchema>

export const UserDetailsSchema = v.object({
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
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  lastLoginTimestamp: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  lastLogin: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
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
})

export type UserDetails = v.InferOutput<typeof UserDetailsSchema>

export const UserDetailsGroupDisplaynameSchema = v.object({
  id: v.string(),
  displayname: v.string(),
})

export type UserDetailsGroupDisplayname = v.InferOutput<typeof UserDetailsGroupDisplaynameSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpCloudAppsHandler = defineHandler({
  query: v.object({ filter: v.optional(v.nullable(v.picklist(['enabled', 'disabled'])), null) }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ apps: v.array(v.string()) }) }),
  }),
})

export const getOcsV2PhpCloudAppsAppHandler = defineHandler({
  param: v.object({ app: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.nullable(v.object({}))) }),
  }),
})

export const postOcsV2PhpCloudAppsAppHandler = defineHandler({
  param: v.object({ app: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpCloudAppsAppHandler = defineHandler({
  param: v.object({ app: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const getOcsV2PhpCloudGroupsGroupIdSubadminsHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.regex(/^.+$/)) }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }),
})

export const getOcsV2PhpCloudGroupsHandler = defineHandler({
  query: v.object({
    search: v.optional(v.string(), ''),
    limit: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      null,
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ groups: v.array(v.string()) }) }),
  }),
})

export const postOcsV2PhpCloudGroupsHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    groupid: v.pipe(v.string(), v.description('ID of the group')),
    displayname: v.pipe(v.optional(v.string(), ''), v.description('Display name of the group')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const getOcsV2PhpCloudGroupsGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.regex(/^.+$/)) }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ users: v.array(v.string()) }) }),
  }),
})

export const putOcsV2PhpCloudGroupsGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.regex(/^.+$/)) }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    key: v.pipe(v.string(), v.description("Key to update, only 'displayname'")),
    value: v.pipe(v.string(), v.description('New value for the key')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpCloudGroupsGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.regex(/^.+$/)) }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const getOcsV2PhpCloudUsersRecentHandler = defineHandler({
  query: v.object({
    search: v.optional(v.string(), ''),
    limit: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      null,
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    enabled: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
      null,
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        users: v.record(v.string(), v.union([UserDetailsSchema, v.object({ id: v.string() })])),
      }),
    }),
  }),
})

export const getOcsV2PhpCloudUsersUserIdSubadminsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }),
})

export const postOcsV2PhpCloudUsersUserIdSubadminsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ groupid: v.pipe(v.string(), v.description('ID of the group')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpCloudUsersUserIdSubadminsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.object({ groupid: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ data: v.array(v.string()) }) }),
  }),
})

export const getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppHandler = defineHandler({
  param: v.object({ app: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ data: v.array(v.string()) }) }),
  }),
})

export const getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyHandler = defineHandler({
  param: v.object({ app: v.string(), key: v.string() }),
  query: v.object({ defaultValue: v.optional(v.string(), '') }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ data: v.string() }) }),
  }),
})

export const postOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyHandler = defineHandler({
  param: v.object({ app: v.string(), key: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ value: v.pipe(v.string(), v.description('New value for the key')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyHandler = defineHandler({
  param: v.object({ app: v.string(), key: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const getOcsV2PhpCloudGroupsDetailsHandler = defineHandler({
  query: v.object({
    search: v.optional(v.string(), ''),
    limit: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      null,
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ groups: v.array(GroupDetailsSchema) }) }),
  }),
})

export const getOcsV2PhpCloudGroupsGroupIdUsersHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.regex(/^.+$/)) }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ users: v.array(v.string()) }) }),
  }),
})

export const getOcsV2PhpCloudGroupsGroupIdUsersDetailsHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.regex(/^.+$/)) }),
  query: v.object({
    search: v.optional(v.string(), ''),
    limit: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      null,
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    enabled: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
      null,
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        users: v.record(v.string(), v.union([UserDetailsSchema, v.object({ id: v.string() })])),
        groups: v.array(UserDetailsGroupDisplaynameSchema),
      }),
    }),
  }),
})

export const getOcsV2PhpCloudUsersHandler = defineHandler({
  query: v.object({
    search: v.optional(v.string(), ''),
    limit: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      null,
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ users: v.array(v.string()) }) }),
  }),
})

export const postOcsV2PhpCloudUsersHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    userid: v.pipe(v.string(), v.description('ID of the user')),
    password: v.pipe(v.optional(v.string(), ''), v.description('Password of the user')),
    displayName: v.pipe(v.optional(v.string(), ''), v.description('Display name of the user')),
    email: v.pipe(v.optional(v.string(), ''), v.description('Email of the user')),
    groups: v.pipe(v.optional(v.array(v.string()), []), v.description('Groups of the user')),
    subadmin: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('Groups where the user is subadmin'),
    ),
    quota: v.pipe(v.optional(v.string(), ''), v.description('Quota of the user')),
    language: v.pipe(v.optional(v.string(), ''), v.description('Language of the user')),
    manager: v.pipe(v.optional(v.nullable(v.string()), null), v.description('Manager of the user')),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ id: v.string() }) }),
  }),
})

export const getOcsV2PhpCloudUsersDetailsHandler = defineHandler({
  query: v.object({
    search: v.optional(v.string(), ''),
    limit: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      null,
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    enabled: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
      null,
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        users: v.record(v.string(), v.union([UserDetailsSchema, v.object({ id: v.string() })])),
        groups: v.array(UserDetailsGroupDisplaynameSchema),
      }),
    }),
  }),
})

export const getOcsV2PhpCloudUsersDisabledHandler = defineHandler({
  query: v.object({
    search: v.optional(v.string(), ''),
    limit: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      null,
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        users: v.record(v.string(), v.union([UserDetailsSchema, v.object({ id: v.string() })])),
      }),
    }),
  }),
})

export const postOcsV2PhpCloudUsersSearchByPhoneHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    location: v.pipe(v.string(), v.description('Location of the phone number (for country code)')),
    search: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description('Phone numbers to search for'),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.string()) }),
  }),
})

export const getOcsV2PhpCloudUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }),
})

export const putOcsV2PhpCloudUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    key: v.pipe(v.string(), v.description('Key that will be updated')),
    value: v.pipe(v.string(), v.description('New value for the key')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpCloudUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const patchOcsV2PhpCloudUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    displayName: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('New display name (null = no change)'),
    ),
    password: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('New password (null = no change)'),
    ),
    email: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description("New primary email (null = no change, '' = clear)"),
    ),
    quota: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('New quota e.g. "5 GB" (null = no change)'),
    ),
    language: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Language code e.g. "de" (null = no change)'),
    ),
    manager: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description("Manager user ID (null = no change, '' = clear)"),
    ),
    groups: v.pipe(
      v.optional(v.nullable(v.array(v.string())), null),
      v.description('Group IDs to assign (null = no change, [] = remove all)'),
    ),
    subadminGroups: v.pipe(
      v.optional(v.nullable(v.array(v.string())), null),
      v.description('Subadmin group IDs (null = no change, [] = remove all)'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }),
})

export const getOcsV2PhpCloudUserHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }),
})

export const getOcsV2PhpCloudUserFieldsHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }),
})

export const getOcsV2PhpCloudUserFieldsUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }),
})

export const getOcsV2PhpCloudUserAppsHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ apps: v.array(v.string()) }) }),
  }),
})

export const putOcsV2PhpCloudUsersUserIdCollectionNameHandler = defineHandler({
  param: v.object({
    userId: v.string(),
    collectionName: v.pipe(v.string(), v.regex(/^(?!enable$|disable$)[a-zA-Z0-9_]*$/)),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    key: v.pipe(v.string(), v.description('Key that will be updated')),
    value: v.pipe(v.string(), v.description('New value for the key')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const postOcsV2PhpCloudUsersUserIdWipeHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const putOcsV2PhpCloudUsersUserIdEnableHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const putOcsV2PhpCloudUsersUserIdDisableHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const getOcsV2PhpCloudUsersUserIdGroupsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ groups: v.array(v.string()) }) }),
  }),
})

export const postOcsV2PhpCloudUsersUserIdGroupsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ groupid: v.pipe(v.optional(v.string(), ''), v.description('ID of the group')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpCloudUsersUserIdGroupsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.object({ groupid: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const getOcsV2PhpCloudUsersUserIdGroupsDetailsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ groups: v.array(GroupDetailsSchema) }) }),
  }),
})

export const getOcsV2PhpCloudUsersUserIdSubadminsDetailsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ groups: v.array(GroupDetailsSchema) }) }),
  }),
})

export const postOcsV2PhpCloudUsersUserIdWelcomeHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyHandler = defineHandler({
  param: v.object({ appId: v.string(), configKey: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({ configValue: v.pipe(v.string(), v.description('New value')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyHandler = defineHandler(
  {
    param: v.object({ appId: v.string(), configKey: v.string() }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
  },
)

export const postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    configs: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Key-value pairs of the preferences'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.object({
    'configKeys[]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})
