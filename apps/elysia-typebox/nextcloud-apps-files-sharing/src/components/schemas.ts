import { t } from 'elysia'

export const CapabilitiesSchema = t.Object({
  files_sharing: t.Object({
    api_enabled: t.Boolean(),
    public: t.Object({
      enabled: t.Boolean(),
      password: t.Optional(
        t.Object({ enforced: t.Boolean(), askForOptionalPassword: t.Boolean() }),
      ),
      multiple_links: t.Optional(t.Boolean()),
      expire_date: t.Optional(
        t.Object({
          enabled: t.Boolean(),
          days: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
          default_days: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
          enforced: t.Optional(t.Boolean()),
        }),
      ),
      expire_date_internal: t.Optional(
        t.Object({
          enabled: t.Boolean(),
          days: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
          enforced: t.Optional(t.Boolean()),
        }),
      ),
      expire_date_remote: t.Optional(
        t.Object({
          enabled: t.Boolean(),
          days: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
          enforced: t.Optional(t.Boolean()),
        }),
      ),
      send_mail: t.Optional(t.Boolean()),
      upload: t.Optional(t.Boolean()),
      upload_files_drop: t.Optional(t.Boolean()),
      custom_tokens: t.Optional(t.Boolean()),
    }),
    user: t.Object({
      send_mail: t.Boolean(),
      expire_date: t.Optional(t.Object({ enabled: t.Boolean() })),
    }),
    resharing: t.Boolean(),
    group_sharing: t.Optional(t.Boolean()),
    group: t.Optional(
      t.Object({
        enabled: t.Boolean(),
        expire_date: t.Optional(t.Object({ enabled: t.Boolean() })),
      }),
    ),
    default_permissions: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    exclude_reshare_from_edit: t.Optional(t.Boolean()),
    federation: t.Object({
      outgoing: t.Boolean(),
      incoming: t.Boolean(),
      expire_date: t.Object({ enabled: t.Boolean() }),
      expire_date_supported: t.Object({ enabled: t.Boolean() }),
    }),
    sharee: t.Object({
      minSearchStringLength: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      query_lookup_default: t.Boolean(),
      always_show_unique: t.Boolean(),
    }),
  }),
})

export const DeletedShareSchema = t.Object({
  id: t.String(),
  share_type: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  uid_owner: t.String(),
  displayname_owner: t.String(),
  permissions: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  stime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  uid_file_owner: t.String(),
  displayname_file_owner: t.String(),
  path: t.String(),
  item_type: t.String(),
  mimetype: t.String(),
  storage: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  item_source: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  file_source: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  file_parent: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  file_target: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  expiration: t.Union([t.String(), t.Null()]),
  share_with: t.Union([t.String(), t.Null()]),
  share_with_displayname: t.Union([t.String(), t.Null()]),
  share_with_link: t.Union([t.String(), t.Null()]),
})

export const LookupSchema = t.Object({
  value: t.String(),
  verified: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})

export const RemoteShareSchema = t.Object({
  accepted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  file_id: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  id: t.String(),
  mimetype: t.Union([t.String(), t.Null()]),
  mountpoint: t.String(),
  mtime: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  name: t.String(),
  owner: t.String(),
  parent: t.Union([t.String(), t.Null()]),
  permissions: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  remote: t.String(),
  remote_id: t.String(),
  refresh_token: t.String(),
  share_type: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  type: t.Union([t.String(), t.Null()]),
  user: t.String(),
  item_size: t.Union([
    t.Union([
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      t.Number({ format: 'double' }),
    ]),
    t.Null(),
  ]),
})

export const ShareSchema = t.Object({
  attributes: t.Union([t.String(), t.Null()]),
  can_delete: t.Boolean(),
  can_edit: t.Boolean(),
  displayname_file_owner: t.String(),
  displayname_owner: t.String(),
  expiration: t.Union([t.String(), t.Null()]),
  file_parent: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  file_source: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  file_target: t.String(),
  has_preview: t.Boolean(),
  hide_download: t.UnionEnum([0, 1], { default: undefined }),
  is_trusted_server: t.Optional(t.Boolean()),
  'is-mount-root': t.Boolean(),
  id: t.String(),
  item_mtime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  item_permissions: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  item_size: t.Union([
    t.Number({ format: 'double' }),
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ]),
  item_source: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  item_type: t.UnionEnum(['file', 'folder'], { default: undefined }),
  label: t.String(),
  mail_send: t.UnionEnum([0, 1], { default: undefined }),
  mimetype: t.String(),
  'mount-type': t.String(),
  note: t.String(),
  original_displayname: t.Union([t.String(), t.Null()]),
  parent: t.Unknown(),
  password: t.Optional(t.Union([t.String(), t.Null()])),
  password_expiration_time: t.Optional(t.Union([t.String(), t.Null()])),
  path: t.Union([t.String(), t.Null()]),
  permissions: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  send_password_by_talk: t.Optional(t.Boolean()),
  share_type: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  share_with: t.Optional(t.Union([t.String(), t.Null()])),
  share_with_avatar: t.Optional(t.String()),
  share_with_displayname: t.Optional(t.String()),
  share_with_displayname_unique: t.Optional(t.Union([t.String(), t.Null()])),
  share_with_link: t.Optional(t.String()),
  status: t.Optional(
    t.Object({
      clearAt: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
      icon: t.Union([t.String(), t.Null()]),
      message: t.Union([t.String(), t.Null()]),
      status: t.String(),
    }),
  ),
  stime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  storage: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  storage_id: t.String(),
  token: t.Union([t.String(), t.Null()]),
  uid_file_owner: t.String(),
  uid_owner: t.String(),
  url: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ShareInfoSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  parentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  mtime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  name: t.String(),
  permissions: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  mimetype: t.String(),
  size: t.Union([
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    t.Number({ format: 'double' }),
  ]),
  type: t.String(),
  etag: t.String(),
  children: t.Optional(t.Array(t.Record(t.String(), t.Object({})))),
})

export const ShareeSchema = t.Object({ label: t.String() })

export const ShareeValueSchema = t.Object({
  shareType: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  shareWith: t.String(),
})

export const ShareeCircleSchema = t.Intersect([
  ShareeSchema,
  t.Object({
    shareWithDescription: t.String(),
    value: t.Intersect([ShareeValueSchema, t.Object({ circle: t.String() })]),
  }),
])

export const ShareeEmailSchema = t.Intersect([
  ShareeSchema,
  t.Object({
    uuid: t.String(),
    name: t.String(),
    type: t.String(),
    shareWithDisplayNameUnique: t.String(),
    value: ShareeValueSchema,
  }),
])

export const ShareeGroupSchema = t.Intersect([ShareeSchema, t.Object({ value: ShareeValueSchema })])

export const ShareeLookupSchema = t.Intersect([
  ShareeSchema,
  t.Object({
    extra: t.Object({
      federationId: t.String(),
      name: t.Union([LookupSchema, t.Null()]),
      email: t.Union([LookupSchema, t.Null()]),
      address: t.Union([LookupSchema, t.Null()]),
      website: t.Union([LookupSchema, t.Null()]),
      twitter: t.Union([LookupSchema, t.Null()]),
      phone: t.Union([LookupSchema, t.Null()]),
      twitter_signature: t.Union([LookupSchema, t.Null()]),
      website_signature: t.Union([LookupSchema, t.Null()]),
      userid: t.Union([LookupSchema, t.Null()]),
    }),
    value: t.Intersect([ShareeValueSchema, t.Object({ globalScale: t.Boolean() })]),
  }),
])

export const ShareeRemoteSchema = t.Intersect([
  ShareeSchema,
  t.Object({
    uuid: t.String(),
    name: t.String(),
    type: t.String(),
    value: t.Intersect([ShareeValueSchema, t.Object({ server: t.String() })]),
  }),
])

export const ShareeRemoteGroupSchema = t.Intersect([
  ShareeSchema,
  t.Object({
    guid: t.String(),
    name: t.String(),
    value: t.Intersect([ShareeValueSchema, t.Object({ server: t.String() })]),
  }),
])

export const ShareeRoomSchema = t.Intersect([ShareeSchema, t.Object({ value: ShareeValueSchema })])

export const ShareeUserSchema = t.Intersect([
  ShareeSchema,
  t.Object({
    subline: t.String(),
    icon: t.String(),
    shareWithDisplayNameUnique: t.String(),
    status: t.Object({
      status: t.String(),
      message: t.String(),
      icon: t.String(),
      clearAt: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    }),
    value: ShareeValueSchema,
  }),
])

export const ShareesRecommendedResultSchema = t.Object({
  exact: t.Object({
    emails: t.Array(ShareeEmailSchema),
    groups: t.Array(ShareeGroupSchema),
    remote_groups: t.Array(ShareeRemoteGroupSchema),
    remotes: t.Array(ShareeRemoteSchema),
    users: t.Array(ShareeUserSchema),
  }),
  emails: t.Array(ShareeEmailSchema),
  groups: t.Array(ShareeGroupSchema),
  remote_groups: t.Array(ShareeRemoteGroupSchema),
  remotes: t.Array(ShareeRemoteSchema),
  users: t.Array(ShareeUserSchema),
})

export const ShareesSearchResultSchema = t.Object({
  exact: t.Object({
    circles: t.Array(ShareeCircleSchema),
    emails: t.Array(ShareeEmailSchema),
    groups: t.Array(ShareeGroupSchema),
    remote_groups: t.Array(ShareeRemoteGroupSchema),
    remotes: t.Array(ShareeRemoteSchema),
    rooms: t.Array(ShareeRoomSchema),
    users: t.Array(ShareeUserSchema),
  }),
  circles: t.Array(ShareeCircleSchema),
  emails: t.Array(ShareeEmailSchema),
  groups: t.Array(ShareeGroupSchema),
  lookup: t.Array(ShareeLookupSchema),
  remote_groups: t.Array(ShareeRemoteGroupSchema),
  remotes: t.Array(ShareeRemoteSchema),
  rooms: t.Array(ShareeRoomSchema),
  users: t.Array(ShareeUserSchema),
  lookupEnabled: t.Boolean(),
})
