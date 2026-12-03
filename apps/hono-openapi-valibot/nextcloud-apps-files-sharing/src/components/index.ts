import * as v from 'valibot'

export const CapabilitiesSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Capabilities' }),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const DeletedShareSchema = v.pipe(
  v.object({
    id: v.string(),
    share_type: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    uid_owner: v.string(),
    displayname_owner: v.string(),
    permissions: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    stime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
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
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    item_source: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    file_source: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    file_parent: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    file_target: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    expiration: v.nullable(v.string()),
    share_with: v.nullable(v.string()),
    share_with_displayname: v.nullable(v.string()),
    share_with_link: v.nullable(v.string()),
  }),
  v.metadata({ ref: 'DeletedShare' }),
)

export type DeletedShare = v.InferOutput<typeof DeletedShareSchema>

export const LookupSchema = v.pipe(
  v.object({
    value: v.string(),
    verified: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  v.metadata({ ref: 'Lookup' }),
)

export type Lookup = v.InferOutput<typeof LookupSchema>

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

export const RemoteShareSchema = v.pipe(
  v.object({
    accepted: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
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
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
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
  }),
  v.metadata({ ref: 'RemoteShare' }),
)

export type RemoteShare = v.InferOutput<typeof RemoteShareSchema>

export const ShareSchema = v.pipe(
  v.object({
    attributes: v.nullable(v.string()),
    can_delete: v.boolean(),
    can_edit: v.boolean(),
    displayname_file_owner: v.string(),
    displayname_owner: v.string(),
    expiration: v.nullable(v.string()),
    file_parent: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    file_source: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    file_target: v.string(),
    has_preview: v.boolean(),
    hide_download: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.union([v.literal(0n), v.literal(1n)]),
    ),
    is_trusted_server: v.optional(v.boolean()),
    'is-mount-root': v.boolean(),
    id: v.string(),
    item_mtime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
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
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    item_type: v.picklist(['file', 'folder']),
    label: v.string(),
    mail_send: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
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
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    send_password_by_talk: v.optional(v.boolean()),
    share_type: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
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
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    storage: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    storage_id: v.string(),
    token: v.nullable(v.string()),
    uid_file_owner: v.string(),
    uid_owner: v.string(),
    url: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'Share' }),
)

export type Share = v.InferOutput<typeof ShareSchema>

export const ShareInfoSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    parentId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mtime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    permissions: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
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
  }),
  v.metadata({ ref: 'ShareInfo' }),
)

export type ShareInfo = v.InferOutput<typeof ShareInfoSchema>

export const ShareeSchema = v.pipe(v.object({ label: v.string() }), v.metadata({ ref: 'Sharee' }))

export type Sharee = v.InferOutput<typeof ShareeSchema>

export const ShareeValueSchema = v.pipe(
  v.object({
    shareType: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    shareWith: v.string(),
  }),
  v.metadata({ ref: 'ShareeValue' }),
)

export type ShareeValue = v.InferOutput<typeof ShareeValueSchema>

export const ShareeCircleSchema = v.pipe(
  v.intersect([
    ShareeSchema,
    v.object({
      shareWithDescription: v.string(),
      value: v.intersect([ShareeValueSchema, v.object({ circle: v.string() })]),
    }),
  ]),
  v.metadata({ ref: 'ShareeCircle' }),
)

export type ShareeCircle = v.InferOutput<typeof ShareeCircleSchema>

export const ShareeEmailSchema = v.pipe(
  v.intersect([
    ShareeSchema,
    v.object({
      uuid: v.string(),
      name: v.string(),
      type: v.string(),
      shareWithDisplayNameUnique: v.string(),
      value: ShareeValueSchema,
    }),
  ]),
  v.metadata({ ref: 'ShareeEmail' }),
)

export type ShareeEmail = v.InferOutput<typeof ShareeEmailSchema>

export const ShareeGroupSchema = v.pipe(
  v.intersect([ShareeSchema, v.object({ value: ShareeValueSchema })]),
  v.metadata({ ref: 'ShareeGroup' }),
)

export type ShareeGroup = v.InferOutput<typeof ShareeGroupSchema>

export const ShareeLookupSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'ShareeLookup' }),
)

export type ShareeLookup = v.InferOutput<typeof ShareeLookupSchema>

export const ShareeRemoteSchema = v.pipe(
  v.intersect([
    ShareeSchema,
    v.object({
      uuid: v.string(),
      name: v.string(),
      type: v.string(),
      value: v.intersect([ShareeValueSchema, v.object({ server: v.string() })]),
    }),
  ]),
  v.metadata({ ref: 'ShareeRemote' }),
)

export type ShareeRemote = v.InferOutput<typeof ShareeRemoteSchema>

export const ShareeRemoteGroupSchema = v.pipe(
  v.intersect([
    ShareeSchema,
    v.object({
      guid: v.string(),
      name: v.string(),
      value: v.intersect([ShareeValueSchema, v.object({ server: v.string() })]),
    }),
  ]),
  v.metadata({ ref: 'ShareeRemoteGroup' }),
)

export type ShareeRemoteGroup = v.InferOutput<typeof ShareeRemoteGroupSchema>

export const ShareeRoomSchema = v.pipe(
  v.intersect([ShareeSchema, v.object({ value: ShareeValueSchema })]),
  v.metadata({ ref: 'ShareeRoom' }),
)

export type ShareeRoom = v.InferOutput<typeof ShareeRoomSchema>

export const ShareeUserSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'ShareeUser' }),
)

export type ShareeUser = v.InferOutput<typeof ShareeUserSchema>

export const ShareesRecommendedResultSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ShareesRecommendedResult' }),
)

export type ShareesRecommendedResult = v.InferOutput<typeof ShareesRecommendedResultSchema>

export const ShareesSearchResultSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ShareesSearchResult' }),
)

export type ShareesSearchResult = v.InferOutput<typeof ShareesSearchResultSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
