import { type } from 'arktype'

export const CapabilitiesSchema = type({
  files_sharing: type({
    api_enabled: 'boolean',
    public: type({
      enabled: 'boolean',
      'password?': type({ enforced: 'boolean', askForOptionalPassword: 'boolean' }),
      'multiple_links?': 'boolean',
      'expire_date?': type({
        enabled: 'boolean',
        'days?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'default_days?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'enforced?': 'boolean',
      }),
      'expire_date_internal?': type({
        enabled: 'boolean',
        'days?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'enforced?': 'boolean',
      }),
      'expire_date_remote?': type({
        enabled: 'boolean',
        'days?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'enforced?': 'boolean',
      }),
      'send_mail?': 'boolean',
      'upload?': 'boolean',
      'upload_files_drop?': 'boolean',
      'custom_tokens?': 'boolean',
    }),
    user: type({ send_mail: 'boolean', 'expire_date?': type({ enabled: 'boolean' }) }),
    resharing: 'boolean',
    'group_sharing?': 'boolean',
    'group?': type({ enabled: 'boolean', 'expire_date?': type({ enabled: 'boolean' }) }),
    'default_permissions?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'exclude_reshare_from_edit?': 'boolean',
    federation: type({
      outgoing: 'boolean',
      incoming: 'boolean',
      expire_date: type({ enabled: 'boolean' }),
      expire_date_supported: type({ enabled: 'boolean' }),
    }),
    sharee: type({
      minSearchStringLength: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      query_lookup_default: 'boolean',
      always_show_unique: 'boolean',
    }),
  }),
})

export type Capabilities = typeof CapabilitiesSchema.infer

export const DeletedShareSchema = type({
  id: 'string',
  share_type: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  uid_owner: 'string',
  displayname_owner: 'string',
  permissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  stime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  uid_file_owner: 'string',
  displayname_file_owner: 'string',
  path: 'string',
  item_type: 'string',
  mimetype: 'string',
  storage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  item_source: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  file_source: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  file_parent: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  file_target: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  expiration: 'string | null',
  share_with: 'string | null',
  share_with_displayname: 'string | null',
  share_with_link: 'string | null',
})

export type DeletedShare = typeof DeletedShareSchema.infer

export const LookupSchema = type({
  value: 'string',
  verified: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type Lookup = typeof LookupSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMeta = typeof OCSMetaSchema.infer

export const RemoteShareSchema = type({
  accepted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  file_id: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  id: 'string',
  mimetype: 'string | null',
  mountpoint: 'string',
  mtime: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  name: 'string',
  owner: 'string',
  parent: 'string | null',
  permissions: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  remote: 'string',
  remote_id: 'string',
  refresh_token: 'string',
  share_type: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: 'string | null',
  user: 'string',
  item_size: type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('number'),
  ).or('null'),
})

export type RemoteShare = typeof RemoteShareSchema.infer

export const ShareSchema = type({
  attributes: 'string | null',
  can_delete: 'boolean',
  can_edit: 'boolean',
  displayname_file_owner: 'string',
  displayname_owner: 'string',
  expiration: 'string | null',
  file_parent: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  file_source: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  file_target: 'string',
  has_preview: 'boolean',
  hide_download: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n'),
  'is_trusted_server?': 'boolean',
  'is-mount-root': 'boolean',
  id: 'string',
  item_mtime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'item_permissions?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  item_size: type('number').or(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ),
  item_source: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  item_type: "'file' | 'folder'",
  label: 'string',
  mail_send: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n'),
  mimetype: 'string',
  'mount-type': 'string',
  note: 'string',
  original_displayname: 'string | null',
  parent: 'unknown | null',
  'password?': 'string | null',
  'password_expiration_time?': 'string | null',
  path: 'string | null',
  permissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'send_password_by_talk?': 'boolean',
  share_type: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'share_with?': 'string | null',
  'share_with_avatar?': 'string',
  'share_with_displayname?': 'string',
  'share_with_displayname_unique?': 'string | null',
  'share_with_link?': 'string',
  'status?': type({
    clearAt: type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('null'),
    icon: 'string | null',
    message: 'string | null',
    status: 'string',
  }),
  stime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  storage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  storage_id: 'string',
  token: 'string | null',
  uid_file_owner: 'string',
  uid_owner: 'string',
  'url?': 'string | null',
})

export type Share = typeof ShareSchema.infer

export const ShareInfoSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  parentId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  mtime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  permissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  mimetype: 'string',
  size: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('number'),
  type: 'string',
  etag: 'string',
  'children?': type(type({ '[string]': type({}) })).array(),
})

export type ShareInfo = typeof ShareInfoSchema.infer

export const ShareeSchema = type({ label: 'string' })

export type Sharee = typeof ShareeSchema.infer

export const ShareeValueSchema = type({
  shareType: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  shareWith: 'string',
})

export type ShareeValue = typeof ShareeValueSchema.infer

export const ShareeCircleSchema = type(ShareeSchema).and(
  type({
    shareWithDescription: 'string',
    value: type(ShareeValueSchema).and(type({ circle: 'string' })),
  }),
)

export type ShareeCircle = typeof ShareeCircleSchema.infer

export const ShareeEmailSchema = type(ShareeSchema).and(
  type({
    uuid: 'string',
    name: 'string',
    type: 'string',
    shareWithDisplayNameUnique: 'string',
    value: ShareeValueSchema,
  }),
)

export type ShareeEmail = typeof ShareeEmailSchema.infer

export const ShareeGroupSchema = type(ShareeSchema).and(type({ value: ShareeValueSchema }))

export type ShareeGroup = typeof ShareeGroupSchema.infer

export const ShareeLookupSchema = type(ShareeSchema).and(
  type({
    extra: type({
      federationId: 'string',
      name: type(LookupSchema).or('null'),
      email: type(LookupSchema).or('null'),
      address: type(LookupSchema).or('null'),
      website: type(LookupSchema).or('null'),
      twitter: type(LookupSchema).or('null'),
      phone: type(LookupSchema).or('null'),
      twitter_signature: type(LookupSchema).or('null'),
      website_signature: type(LookupSchema).or('null'),
      userid: type(LookupSchema).or('null'),
    }),
    value: type(ShareeValueSchema).and(type({ globalScale: 'boolean' })),
  }),
)

export type ShareeLookup = typeof ShareeLookupSchema.infer

export const ShareeRemoteSchema = type(ShareeSchema).and(
  type({
    uuid: 'string',
    name: 'string',
    type: 'string',
    value: type(ShareeValueSchema).and(type({ server: 'string' })),
  }),
)

export type ShareeRemote = typeof ShareeRemoteSchema.infer

export const ShareeRemoteGroupSchema = type(ShareeSchema).and(
  type({
    guid: 'string',
    name: 'string',
    value: type(ShareeValueSchema).and(type({ server: 'string' })),
  }),
)

export type ShareeRemoteGroup = typeof ShareeRemoteGroupSchema.infer

export const ShareeRoomSchema = type(ShareeSchema).and(type({ value: ShareeValueSchema }))

export type ShareeRoom = typeof ShareeRoomSchema.infer

export const ShareeUserSchema = type(ShareeSchema).and(
  type({
    subline: 'string',
    icon: 'string',
    shareWithDisplayNameUnique: 'string',
    status: type({
      status: 'string',
      message: 'string',
      icon: 'string',
      clearAt: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).or('null'),
    }),
    value: ShareeValueSchema,
  }),
)

export type ShareeUser = typeof ShareeUserSchema.infer

export const ShareesRecommendedResultSchema = type({
  exact: type({
    emails: type(ShareeEmailSchema).array(),
    groups: type(ShareeGroupSchema).array(),
    remote_groups: type(ShareeRemoteGroupSchema).array(),
    remotes: type(ShareeRemoteSchema).array(),
    users: type(ShareeUserSchema).array(),
  }),
  emails: type(ShareeEmailSchema).array(),
  groups: type(ShareeGroupSchema).array(),
  remote_groups: type(ShareeRemoteGroupSchema).array(),
  remotes: type(ShareeRemoteSchema).array(),
  users: type(ShareeUserSchema).array(),
})

export type ShareesRecommendedResult = typeof ShareesRecommendedResultSchema.infer

export const ShareesSearchResultSchema = type({
  exact: type({
    circles: type(ShareeCircleSchema).array(),
    emails: type(ShareeEmailSchema).array(),
    groups: type(ShareeGroupSchema).array(),
    remote_groups: type(ShareeRemoteGroupSchema).array(),
    remotes: type(ShareeRemoteSchema).array(),
    rooms: type(ShareeRoomSchema).array(),
    users: type(ShareeUserSchema).array(),
  }),
  circles: type(ShareeCircleSchema).array(),
  emails: type(ShareeEmailSchema).array(),
  groups: type(ShareeGroupSchema).array(),
  lookup: type(ShareeLookupSchema).array(),
  remote_groups: type(ShareeRemoteGroupSchema).array(),
  remotes: type(ShareeRemoteSchema).array(),
  rooms: type(ShareeRoomSchema).array(),
  users: type(ShareeUserSchema).array(),
  lookupEnabled: 'boolean',
})

export type ShareesSearchResult = typeof ShareesSearchResultSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
