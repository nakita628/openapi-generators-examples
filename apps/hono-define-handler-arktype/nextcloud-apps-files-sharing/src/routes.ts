import { defineHandler } from 'hono/factory'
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

export const getIndexPhpSTokenPreviewHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
})

export const getIndexPhpAppsFilesSharingPublicpreviewTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'file?': 'string',
      'x?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'y?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'a?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mimeFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-nc-preview?': 'string' })['~standard'] },
})

export const postIndexPhpAppsFilesSharingShareinfoHandler = defineHandler({
  json: {
    '~standard': type({
      t: type('string').describe('Token of the share'),
      'password?': type('string | null').describe('Password of the share'),
      'dir?': type('string | null').describe('Subdirectory to get info about'),
      'depth?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Maximum depth to get info about'),
    })['~standard'],
  },
  response: { '~standard': ShareInfoSchema['~standard'] },
})

export const getOcsV2PhpAppsFilesSharingApiV1SharesHandler = defineHandler({
  query: {
    '~standard': type({
      'shared_with_me?': 'string',
      'reshares?': 'string',
      'subfiles?': 'string',
      'path?': 'string',
      'include_tags?': 'string',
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
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsFilesSharingApiV1SharesHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'path?': type('string | null').describe('Path of the share'),
      'permissions?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('Permissions for the share'),
      'shareType?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Type of the share'),
      'shareWith?': type('string | null').describe('The entity this should be shared with'),
      'publicUpload?': type("'true' | 'false' | null").describe(
        'If public uploading is allowed (deprecated)',
      ),
      'password?': type('string').describe('Password for the share'),
      'sendPasswordByTalk?': type('string | null').describe(
        'Send the password for the share over Talk',
      ),
      'expireDate?': type('string | null').describe(
        "The expiry date of the share in the user's timezone at 00:00. If $expireDate is not supplied or set to `null`, the system default will be used.",
      ),
      'note?': type('string').describe('Note for the share'),
      'label?': type('string').describe('Label for the share (only used in link and email)'),
      'attributes?': type('string | null').describe('Additional attributes for the share'),
      'sendMail?': type("'false' | 'true' | null").describe('Send a mail to the recipient'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })['~standard'],
  },
})

export const getOcsV2PhpAppsFilesSharingApiV1SharesInheritedHandler = defineHandler({
  query: { '~standard': type({ path: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsFilesSharingApiV1SharesPendingHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsFilesSharingApiV1SharesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) })[
      '~standard'
    ],
  },
})

export const putOcsV2PhpAppsFilesSharingApiV1SharesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'permissions?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('New permissions'),
      'password?': type('string | null').describe('New password'),
      'sendPasswordByTalk?': type('string | null').describe(
        'New condition if the password should be send over Talk',
      ),
      'publicUpload?': type('string | null').describe(
        'New condition if public uploading is allowed',
      ),
      'expireDate?': type('string | null').describe('New expiry date'),
      'note?': type('string | null').describe('New note'),
      'label?': type('string | null').describe('New label'),
      'hideDownload?': type('string | null').describe(
        'New condition if the download should be hidden',
      ),
      'attributes?': type('string | null').describe('New additional attributes'),
      'sendMail?': type('string | null').describe(
        'if the share should be send by mail. Considering the share already exists, no mail will be send after the share is updated. You will have to use the sendMail action to send the mail.',
      ),
      'token?': type('string | null').describe('New token'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsFilesSharingApiV1SharesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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

export const postOcsV2PhpAppsFilesSharingApiV1SharesIdSendEmailHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'password?': type('string').describe(
        'the password to check against. Necessary for password protected shares.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsFilesSharingApiV1SharesPendingIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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

export const getOcsV2PhpAppsFilesSharingApiV1DeletedsharesHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(DeletedShareSchema).array() }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsFilesSharingApiV1DeletedsharesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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

export const getOcsV2PhpAppsFilesSharingApiV1ShareesHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'itemType?': 'string | null',
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'perPage?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'shareType?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'lookup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareesSearchResultSchema }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsFilesSharingApiV1ShareesRecommendedHandler = defineHandler({
  query: {
    '~standard': type({
      itemType: 'string',
      'shareType?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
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
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ShareesRecommendedResultSchema }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsFilesSharingApiV1RemoteSharesHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(RemoteShareSchema).array() }),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(RemoteShareSchema).array() }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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

export const deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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

export const getOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RemoteShareSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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

export const getOcsV2PhpAppsFilesSharingApiV1TokenHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ token: 'string' }) }) })[
      '~standard'
    ],
  },
})
