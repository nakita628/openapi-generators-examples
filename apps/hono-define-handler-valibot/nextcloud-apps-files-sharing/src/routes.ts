import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CapabilitiesSchema = v.object({
  files_sharing: v.object({
    api_enabled: v.boolean(),
    public: v.object({
      enabled: v.boolean(),
      password: v.optional(
        v.object({ enforced: v.boolean(), askForOptionalPassword: v.boolean() }),
      ),
      multiple_links: v.optional(v.boolean()),
      expire_date: v.optional(
        v.object({
          enabled: v.boolean(),
          days: v.optional(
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
          ),
          default_days: v.optional(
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
          ),
          enforced: v.optional(v.boolean()),
        }),
      ),
      expire_date_internal: v.optional(
        v.object({
          enabled: v.boolean(),
          days: v.optional(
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
          ),
          enforced: v.optional(v.boolean()),
        }),
      ),
      expire_date_remote: v.optional(
        v.object({
          enabled: v.boolean(),
          days: v.optional(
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
          ),
          enforced: v.optional(v.boolean()),
        }),
      ),
      send_mail: v.optional(v.boolean()),
      upload: v.optional(v.boolean()),
      upload_files_drop: v.optional(v.boolean()),
      custom_tokens: v.optional(v.boolean()),
    }),
    user: v.object({
      send_mail: v.boolean(),
      expire_date: v.optional(v.object({ enabled: v.boolean() })),
    }),
    resharing: v.boolean(),
    group_sharing: v.optional(v.boolean()),
    group: v.optional(
      v.object({
        enabled: v.boolean(),
        expire_date: v.optional(v.object({ enabled: v.boolean() })),
      }),
    ),
    default_permissions: v.optional(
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
    ),
    exclude_reshare_from_edit: v.optional(v.boolean()),
    federation: v.object({
      outgoing: v.boolean(),
      incoming: v.boolean(),
      expire_date: v.object({ enabled: v.boolean() }),
      expire_date_supported: v.object({ enabled: v.boolean() }),
    }),
    sharee: v.object({
      minSearchStringLength: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      query_lookup_default: v.boolean(),
      always_show_unique: v.boolean(),
    }),
  }),
})

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const DeletedShareSchema = v.object({
  id: v.string(),
  share_type: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  uid_owner: v.string(),
  displayname_owner: v.string(),
  permissions: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  stime: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  uid_file_owner: v.string(),
  displayname_file_owner: v.string(),
  path: v.string(),
  item_type: v.string(),
  mimetype: v.string(),
  storage: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  item_source: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  file_source: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  file_parent: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  file_target: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  expiration: v.nullable(v.string()),
  share_with: v.nullable(v.string()),
  share_with_displayname: v.nullable(v.string()),
  share_with_link: v.nullable(v.string()),
})

export type DeletedShare = v.InferOutput<typeof DeletedShareSchema>

export const LookupSchema = v.object({
  value: v.string(),
  verified: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type Lookup = v.InferOutput<typeof LookupSchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const RemoteShareSchema = v.object({
  accepted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  file_id: v.nullable(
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
  ),
  id: v.string(),
  mimetype: v.nullable(v.string()),
  mountpoint: v.string(),
  mtime: v.nullable(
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
  ),
  name: v.string(),
  owner: v.string(),
  parent: v.nullable(v.string()),
  permissions: v.nullable(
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
  ),
  remote: v.string(),
  remote_id: v.string(),
  refresh_token: v.string(),
  share_type: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  type: v.nullable(v.string()),
  user: v.string(),
  item_size: v.nullable(
    v.union([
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
      v.number(),
    ]),
  ),
})

export type RemoteShare = v.InferOutput<typeof RemoteShareSchema>

export const ShareSchema = v.object({
  attributes: v.nullable(v.string()),
  can_delete: v.boolean(),
  can_edit: v.boolean(),
  displayname_file_owner: v.string(),
  displayname_owner: v.string(),
  expiration: v.nullable(v.string()),
  file_parent: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  file_source: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  file_target: v.string(),
  has_preview: v.boolean(),
  hide_download: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.union([v.literal(0n), v.literal(1n)]),
  ),
  is_trusted_server: v.optional(v.boolean()),
  'is-mount-root': v.boolean(),
  id: v.string(),
  item_mtime: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  item_permissions: v.optional(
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
  ),
  item_size: v.union([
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
  item_source: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  item_type: v.picklist(['file', 'folder']),
  label: v.string(),
  mail_send: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.union([v.literal(0n), v.literal(1n)]),
  ),
  mimetype: v.string(),
  'mount-type': v.string(),
  note: v.string(),
  original_displayname: v.nullable(v.string()),
  parent: v.nullable(v.any()),
  password: v.optional(v.nullable(v.string())),
  password_expiration_time: v.optional(v.nullable(v.string())),
  path: v.nullable(v.string()),
  permissions: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  send_password_by_talk: v.optional(v.boolean()),
  share_type: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  share_with: v.optional(v.nullable(v.string())),
  share_with_avatar: v.optional(v.string()),
  share_with_displayname: v.optional(v.string()),
  share_with_displayname_unique: v.optional(v.nullable(v.string())),
  share_with_link: v.optional(v.string()),
  status: v.optional(
    v.object({
      clearAt: v.nullable(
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
      ),
      icon: v.nullable(v.string()),
      message: v.nullable(v.string()),
      status: v.string(),
    }),
  ),
  stime: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  storage: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  storage_id: v.string(),
  token: v.nullable(v.string()),
  uid_file_owner: v.string(),
  uid_owner: v.string(),
  url: v.optional(v.nullable(v.string())),
})

export type Share = v.InferOutput<typeof ShareSchema>

export const ShareInfoSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  parentId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  mtime: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  name: v.string(),
  permissions: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  mimetype: v.string(),
  size: v.union([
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
    v.number(),
  ]),
  type: v.string(),
  etag: v.string(),
  children: v.optional(v.array(v.record(v.string(), v.object({})))),
})

export type ShareInfo = v.InferOutput<typeof ShareInfoSchema>

export const ShareeSchema = v.object({ label: v.string() })

export type Sharee = v.InferOutput<typeof ShareeSchema>

export const ShareeValueSchema = v.object({
  shareType: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  shareWith: v.string(),
})

export type ShareeValue = v.InferOutput<typeof ShareeValueSchema>

export const ShareeCircleSchema = v.intersect([
  ShareeSchema,
  v.object({
    shareWithDescription: v.string(),
    value: v.intersect([ShareeValueSchema, v.object({ circle: v.string() })]),
  }),
])

export type ShareeCircle = v.InferOutput<typeof ShareeCircleSchema>

export const ShareeEmailSchema = v.intersect([
  ShareeSchema,
  v.object({
    uuid: v.string(),
    name: v.string(),
    type: v.string(),
    shareWithDisplayNameUnique: v.string(),
    value: ShareeValueSchema,
  }),
])

export type ShareeEmail = v.InferOutput<typeof ShareeEmailSchema>

export const ShareeGroupSchema = v.intersect([ShareeSchema, v.object({ value: ShareeValueSchema })])

export type ShareeGroup = v.InferOutput<typeof ShareeGroupSchema>

export const ShareeLookupSchema = v.intersect([
  ShareeSchema,
  v.object({
    extra: v.object({
      federationId: v.string(),
      name: v.nullable(LookupSchema),
      email: v.nullable(LookupSchema),
      address: v.nullable(LookupSchema),
      website: v.nullable(LookupSchema),
      twitter: v.nullable(LookupSchema),
      phone: v.nullable(LookupSchema),
      twitter_signature: v.nullable(LookupSchema),
      website_signature: v.nullable(LookupSchema),
      userid: v.nullable(LookupSchema),
    }),
    value: v.intersect([ShareeValueSchema, v.object({ globalScale: v.boolean() })]),
  }),
])

export type ShareeLookup = v.InferOutput<typeof ShareeLookupSchema>

export const ShareeRemoteSchema = v.intersect([
  ShareeSchema,
  v.object({
    uuid: v.string(),
    name: v.string(),
    type: v.string(),
    value: v.intersect([ShareeValueSchema, v.object({ server: v.string() })]),
  }),
])

export type ShareeRemote = v.InferOutput<typeof ShareeRemoteSchema>

export const ShareeRemoteGroupSchema = v.intersect([
  ShareeSchema,
  v.object({
    guid: v.string(),
    name: v.string(),
    value: v.intersect([ShareeValueSchema, v.object({ server: v.string() })]),
  }),
])

export type ShareeRemoteGroup = v.InferOutput<typeof ShareeRemoteGroupSchema>

export const ShareeRoomSchema = v.intersect([ShareeSchema, v.object({ value: ShareeValueSchema })])

export type ShareeRoom = v.InferOutput<typeof ShareeRoomSchema>

export const ShareeUserSchema = v.intersect([
  ShareeSchema,
  v.object({
    subline: v.string(),
    icon: v.string(),
    shareWithDisplayNameUnique: v.string(),
    status: v.object({
      status: v.string(),
      message: v.string(),
      icon: v.string(),
      clearAt: v.nullable(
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
      ),
    }),
    value: ShareeValueSchema,
  }),
])

export type ShareeUser = v.InferOutput<typeof ShareeUserSchema>

export const ShareesRecommendedResultSchema = v.object({
  exact: v.object({
    emails: v.array(ShareeEmailSchema),
    groups: v.array(ShareeGroupSchema),
    remote_groups: v.array(ShareeRemoteGroupSchema),
    remotes: v.array(ShareeRemoteSchema),
    users: v.array(ShareeUserSchema),
  }),
  emails: v.array(ShareeEmailSchema),
  groups: v.array(ShareeGroupSchema),
  remote_groups: v.array(ShareeRemoteGroupSchema),
  remotes: v.array(ShareeRemoteSchema),
  users: v.array(ShareeUserSchema),
})

export type ShareesRecommendedResult = v.InferOutput<typeof ShareesRecommendedResultSchema>

export const ShareesSearchResultSchema = v.object({
  exact: v.object({
    circles: v.array(ShareeCircleSchema),
    emails: v.array(ShareeEmailSchema),
    groups: v.array(ShareeGroupSchema),
    remote_groups: v.array(ShareeRemoteGroupSchema),
    remotes: v.array(ShareeRemoteSchema),
    rooms: v.array(ShareeRoomSchema),
    users: v.array(ShareeUserSchema),
  }),
  circles: v.array(ShareeCircleSchema),
  emails: v.array(ShareeEmailSchema),
  groups: v.array(ShareeGroupSchema),
  lookup: v.array(ShareeLookupSchema),
  remote_groups: v.array(ShareeRemoteGroupSchema),
  remotes: v.array(ShareeRemoteSchema),
  rooms: v.array(ShareeRoomSchema),
  users: v.array(ShareeUserSchema),
  lookupEnabled: v.boolean(),
})

export type ShareesSearchResult = v.InferOutput<typeof ShareesSearchResultSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpSTokenPreviewHandler = defineHandler({
  param: v.object({ token: v.string() }),
})

export const getIndexPhpAppsFilesSharingPublicpreviewTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  query: v.object({
    file: v.optional(v.string(), ''),
    x: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '32',
    ),
    y: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '32',
    ),
    a: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    mimeFallback: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.partial(v.object({ 'x-nc-preview': v.string() })),
})

export const postIndexPhpAppsFilesSharingShareinfoHandler = defineHandler({
  json: v.object({
    t: v.pipe(v.string(), v.description('Token of the share')),
    password: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Password of the share'),
    ),
    dir: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Subdirectory to get info about'),
    ),
    depth: v.pipe(
      v.optional(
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
        -1n,
      ),
      v.description('Maximum depth to get info about'),
    ),
  }),
  response: ShareInfoSchema,
})

export const getOcsV2PhpAppsFilesSharingApiV1SharesHandler = defineHandler({
  query: v.object({
    shared_with_me: v.optional(v.string(), 'false'),
    reshares: v.optional(v.string(), 'false'),
    subfiles: v.optional(v.string(), 'false'),
    path: v.optional(v.string(), ''),
    include_tags: v.optional(v.string(), 'false'),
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
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }),
})

export const postOcsV2PhpAppsFilesSharingApiV1SharesHandler = defineHandler({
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
    path: v.pipe(v.optional(v.nullable(v.string()), null), v.description('Path of the share')),
    permissions: v.pipe(
      v.optional(
        v.nullable(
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
        ),
        null,
      ),
      v.description('Permissions for the share'),
    ),
    shareType: v.pipe(
      v.optional(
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
        -1n,
      ),
      v.description('Type of the share'),
    ),
    shareWith: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('The entity this should be shared with'),
    ),
    publicUpload: v.pipe(
      v.optional(v.nullable(v.picklist(['true', 'false'])), null),
      v.description('If public uploading is allowed (deprecated)'),
    ),
    password: v.pipe(v.optional(v.string(), ''), v.description('Password for the share')),
    sendPasswordByTalk: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Send the password for the share over Talk'),
    ),
    expireDate: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        "The expiry date of the share in the user's timezone at 00:00. If $expireDate is not supplied or set to `null`, the system default will be used.",
      ),
    ),
    note: v.pipe(v.optional(v.string(), ''), v.description('Note for the share')),
    label: v.pipe(
      v.optional(v.string(), ''),
      v.description('Label for the share (only used in link and email)'),
    ),
    attributes: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Additional attributes for the share'),
    ),
    sendMail: v.pipe(
      v.optional(v.nullable(v.picklist(['false', 'true'])), null),
      v.description('Send a mail to the recipient'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const getOcsV2PhpAppsFilesSharingApiV1SharesInheritedHandler = defineHandler({
  query: v.object({ path: v.string() }),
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
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }),
})

export const getOcsV2PhpAppsFilesSharingApiV1SharesPendingHandler = defineHandler({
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
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }),
})

export const getOcsV2PhpAppsFilesSharingApiV1SharesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    include_tags: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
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
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }),
})

export const putOcsV2PhpAppsFilesSharingApiV1SharesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
    permissions: v.pipe(
      v.optional(
        v.nullable(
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
        ),
        null,
      ),
      v.description('New permissions'),
    ),
    password: v.pipe(v.optional(v.nullable(v.string()), null), v.description('New password')),
    sendPasswordByTalk: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('New condition if the password should be send over Talk'),
    ),
    publicUpload: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('New condition if public uploading is allowed'),
    ),
    expireDate: v.pipe(v.optional(v.nullable(v.string()), null), v.description('New expiry date')),
    note: v.pipe(v.optional(v.nullable(v.string()), null), v.description('New note')),
    label: v.pipe(v.optional(v.nullable(v.string()), null), v.description('New label')),
    hideDownload: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('New condition if the download should be hidden'),
    ),
    attributes: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('New additional attributes'),
    ),
    sendMail: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'if the share should be send by mail. Considering the share already exists, no mail will be send after the share is updated. You will have to use the sendMail action to send the mail.',
      ),
    ),
    token: v.pipe(v.optional(v.nullable(v.string()), null), v.description('New token')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const deleteOcsV2PhpAppsFilesSharingApiV1SharesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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

export const postOcsV2PhpAppsFilesSharingApiV1SharesIdSendEmailHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
    password: v.pipe(
      v.optional(v.string(), ''),
      v.description('the password to check against. Necessary for password protected shares.'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const postOcsV2PhpAppsFilesSharingApiV1SharesPendingIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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

export const getOcsV2PhpAppsFilesSharingApiV1DeletedsharesHandler = defineHandler({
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
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(DeletedShareSchema) }) }),
})

export const postOcsV2PhpAppsFilesSharingApiV1DeletedsharesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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

export const getOcsV2PhpAppsFilesSharingApiV1ShareesHandler = defineHandler({
  query: v.object({
    search: v.optional(v.string(), ''),
    itemType: v.optional(v.nullable(v.string()), null),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '1',
    ),
    perPage: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '200',
    ),
    shareType: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            ),
          ]),
        ),
      ),
      null,
    ),
    lookup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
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
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareesSearchResultSchema }) }),
})

export const getOcsV2PhpAppsFilesSharingApiV1ShareesRecommendedHandler = defineHandler({
  query: v.object({
    itemType: v.string(),
    shareType: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            ),
          ]),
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
    ocs: v.object({ meta: OCSMetaSchema, data: ShareesRecommendedResultSchema }),
  }),
})

export const getOcsV2PhpAppsFilesSharingApiV1RemoteSharesHandler = defineHandler({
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
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RemoteShareSchema) }) }),
})

export const getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingHandler = defineHandler({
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
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RemoteShareSchema) }) }),
})

export const postOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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

export const deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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

export const getOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RemoteShareSchema }) }),
})

export const deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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

export const getOcsV2PhpAppsFilesSharingApiV1TokenHandler = defineHandler({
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
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ token: v.string() }) }),
  }),
})
