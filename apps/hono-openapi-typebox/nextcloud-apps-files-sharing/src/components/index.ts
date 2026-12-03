import { Type, type Static } from 'typebox'

export const CapabilitiesSchema = Type.Object(
  {
    files_sharing: Type.Object({
      api_enabled: Type.Boolean(),
      public: Type.Object({
        enabled: Type.Boolean(),
        password: Type.Optional(
          Type.Object({ enforced: Type.Boolean(), askForOptionalPassword: Type.Boolean() }),
        ),
        multiple_links: Type.Optional(Type.Boolean()),
        expire_date: Type.Optional(
          Type.Object({
            enabled: Type.Boolean(),
            days: Type.Optional(Type.Integer()),
            default_days: Type.Optional(Type.Integer()),
            enforced: Type.Optional(Type.Boolean()),
          }),
        ),
        expire_date_internal: Type.Optional(
          Type.Object({
            enabled: Type.Boolean(),
            days: Type.Optional(Type.Integer()),
            enforced: Type.Optional(Type.Boolean()),
          }),
        ),
        expire_date_remote: Type.Optional(
          Type.Object({
            enabled: Type.Boolean(),
            days: Type.Optional(Type.Integer()),
            enforced: Type.Optional(Type.Boolean()),
          }),
        ),
        send_mail: Type.Optional(Type.Boolean()),
        upload: Type.Optional(Type.Boolean()),
        upload_files_drop: Type.Optional(Type.Boolean()),
        custom_tokens: Type.Optional(Type.Boolean()),
      }),
      user: Type.Object({
        send_mail: Type.Boolean(),
        expire_date: Type.Optional(Type.Object({ enabled: Type.Boolean() })),
      }),
      resharing: Type.Boolean(),
      group_sharing: Type.Optional(Type.Boolean()),
      group: Type.Optional(
        Type.Object({
          enabled: Type.Boolean(),
          expire_date: Type.Optional(Type.Object({ enabled: Type.Boolean() })),
        }),
      ),
      default_permissions: Type.Optional(Type.Integer()),
      exclude_reshare_from_edit: Type.Optional(Type.Boolean()),
      federation: Type.Object({
        outgoing: Type.Boolean(),
        incoming: Type.Boolean(),
        expire_date: Type.Object({ enabled: Type.Boolean() }),
        expire_date_supported: Type.Object({ enabled: Type.Boolean() }),
      }),
      sharee: Type.Object({
        minSearchStringLength: Type.Integer(),
        query_lookup_default: Type.Boolean(),
        always_show_unique: Type.Boolean(),
      }),
    }),
  },
  { ref: 'Capabilities' },
)

export type Capabilities = Static<typeof CapabilitiesSchema>

export const DeletedShareSchema = Type.Object(
  {
    id: Type.String(),
    share_type: Type.Integer(),
    uid_owner: Type.String(),
    displayname_owner: Type.String(),
    permissions: Type.Integer(),
    stime: Type.Integer(),
    uid_file_owner: Type.String(),
    displayname_file_owner: Type.String(),
    path: Type.String(),
    item_type: Type.String(),
    mimetype: Type.String(),
    storage: Type.Integer(),
    item_source: Type.Integer(),
    file_source: Type.Integer(),
    file_parent: Type.Integer(),
    file_target: Type.Integer(),
    expiration: Type.Union([Type.String(), Type.Null()]),
    share_with: Type.Union([Type.String(), Type.Null()]),
    share_with_displayname: Type.Union([Type.String(), Type.Null()]),
    share_with_link: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'DeletedShare' },
)

export type DeletedShare = Static<typeof DeletedShareSchema>

export const LookupSchema = Type.Object(
  { value: Type.String(), verified: Type.Integer() },
  { ref: 'Lookup' },
)

export type Lookup = Static<typeof LookupSchema>

export const OCSMetaSchema = Type.Object(
  {
    status: Type.String(),
    statuscode: Type.Integer(),
    message: Type.Optional(Type.String()),
    totalitems: Type.Optional(Type.String()),
    itemsperpage: Type.Optional(Type.String()),
  },
  { ref: 'OCSMeta' },
)

export type OCSMeta = Static<typeof OCSMetaSchema>

export const RemoteShareSchema = Type.Object(
  {
    accepted: Type.Integer(),
    file_id: Type.Union([Type.Integer(), Type.Null()]),
    id: Type.String(),
    mimetype: Type.Union([Type.String(), Type.Null()]),
    mountpoint: Type.String(),
    mtime: Type.Union([Type.Integer(), Type.Null()]),
    name: Type.String(),
    owner: Type.String(),
    parent: Type.Union([Type.String(), Type.Null()]),
    permissions: Type.Union([Type.Integer(), Type.Null()]),
    remote: Type.String(),
    remote_id: Type.String(),
    refresh_token: Type.String(),
    share_type: Type.Integer(),
    type: Type.Union([Type.String(), Type.Null()]),
    user: Type.String(),
    item_size: Type.Union([Type.Union([Type.Integer(), Type.Number()]), Type.Null()]),
  },
  { ref: 'RemoteShare' },
)

export type RemoteShare = Static<typeof RemoteShareSchema>

export const ShareSchema = Type.Object(
  {
    attributes: Type.Union([Type.String(), Type.Null()]),
    can_delete: Type.Boolean(),
    can_edit: Type.Boolean(),
    displayname_file_owner: Type.String(),
    displayname_owner: Type.String(),
    expiration: Type.Union([Type.String(), Type.Null()]),
    file_parent: Type.Integer(),
    file_source: Type.Integer(),
    file_target: Type.String(),
    has_preview: Type.Boolean(),
    hide_download: Type.Union([Type.Literal(0), Type.Literal(1)]),
    is_trusted_server: Type.Optional(Type.Boolean()),
    'is-mount-root': Type.Boolean(),
    id: Type.String(),
    item_mtime: Type.Integer(),
    item_permissions: Type.Optional(Type.Integer()),
    item_size: Type.Union([Type.Number(), Type.Integer()]),
    item_source: Type.Integer(),
    item_type: Type.Union([Type.Literal('file'), Type.Literal('folder')]),
    label: Type.String(),
    mail_send: Type.Union([Type.Literal(0), Type.Literal(1)]),
    mimetype: Type.String(),
    'mount-type': Type.String(),
    note: Type.String(),
    original_displayname: Type.Union([Type.String(), Type.Null()]),
    parent: Type.Union([Type.Any(), Type.Null()]),
    password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    password_expiration_time: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    path: Type.Union([Type.String(), Type.Null()]),
    permissions: Type.Integer(),
    send_password_by_talk: Type.Optional(Type.Boolean()),
    share_type: Type.Integer(),
    share_with: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    share_with_avatar: Type.Optional(Type.String()),
    share_with_displayname: Type.Optional(Type.String()),
    share_with_displayname_unique: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    share_with_link: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Object({
        clearAt: Type.Union([Type.Integer(), Type.Null()]),
        icon: Type.Union([Type.String(), Type.Null()]),
        message: Type.Union([Type.String(), Type.Null()]),
        status: Type.String(),
      }),
    ),
    stime: Type.Integer(),
    storage: Type.Integer(),
    storage_id: Type.String(),
    token: Type.Union([Type.String(), Type.Null()]),
    uid_file_owner: Type.String(),
    uid_owner: Type.String(),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Share' },
)

export type Share = Static<typeof ShareSchema>

export const ShareInfoSchema = Type.Object(
  {
    id: Type.Integer(),
    parentId: Type.Integer(),
    mtime: Type.Integer(),
    name: Type.String(),
    permissions: Type.Integer(),
    mimetype: Type.String(),
    size: Type.Union([Type.Integer(), Type.Number()]),
    type: Type.String(),
    etag: Type.String(),
    children: Type.Optional(Type.Array(Type.Record(Type.String(), Type.Object({})))),
  },
  { ref: 'ShareInfo' },
)

export type ShareInfo = Static<typeof ShareInfoSchema>

export const ShareeSchema = Type.Object({ label: Type.String() }, { ref: 'Sharee' })

export type Sharee = Static<typeof ShareeSchema>

export const ShareeValueSchema = Type.Object(
  { shareType: Type.Integer(), shareWith: Type.String() },
  { ref: 'ShareeValue' },
)

export type ShareeValue = Static<typeof ShareeValueSchema>

export const ShareeCircleSchema = Type.Intersect(
  [
    ShareeSchema,
    Type.Object({
      shareWithDescription: Type.String(),
      value: Type.Intersect([ShareeValueSchema, Type.Object({ circle: Type.String() })]),
    }),
  ],
  { ref: 'ShareeCircle' },
)

export type ShareeCircle = Static<typeof ShareeCircleSchema>

export const ShareeEmailSchema = Type.Intersect(
  [
    ShareeSchema,
    Type.Object({
      uuid: Type.String(),
      name: Type.String(),
      type: Type.String(),
      shareWithDisplayNameUnique: Type.String(),
      value: ShareeValueSchema,
    }),
  ],
  { ref: 'ShareeEmail' },
)

export type ShareeEmail = Static<typeof ShareeEmailSchema>

export const ShareeGroupSchema = Type.Intersect(
  [ShareeSchema, Type.Object({ value: ShareeValueSchema })],
  { ref: 'ShareeGroup' },
)

export type ShareeGroup = Static<typeof ShareeGroupSchema>

export const ShareeLookupSchema = Type.Intersect(
  [
    ShareeSchema,
    Type.Object({
      extra: Type.Object({
        federationId: Type.String(),
        name: Type.Union([LookupSchema, Type.Null()]),
        email: Type.Union([LookupSchema, Type.Null()]),
        address: Type.Union([LookupSchema, Type.Null()]),
        website: Type.Union([LookupSchema, Type.Null()]),
        twitter: Type.Union([LookupSchema, Type.Null()]),
        phone: Type.Union([LookupSchema, Type.Null()]),
        twitter_signature: Type.Union([LookupSchema, Type.Null()]),
        website_signature: Type.Union([LookupSchema, Type.Null()]),
        userid: Type.Union([LookupSchema, Type.Null()]),
      }),
      value: Type.Intersect([ShareeValueSchema, Type.Object({ globalScale: Type.Boolean() })]),
    }),
  ],
  { ref: 'ShareeLookup' },
)

export type ShareeLookup = Static<typeof ShareeLookupSchema>

export const ShareeRemoteSchema = Type.Intersect(
  [
    ShareeSchema,
    Type.Object({
      uuid: Type.String(),
      name: Type.String(),
      type: Type.String(),
      value: Type.Intersect([ShareeValueSchema, Type.Object({ server: Type.String() })]),
    }),
  ],
  { ref: 'ShareeRemote' },
)

export type ShareeRemote = Static<typeof ShareeRemoteSchema>

export const ShareeRemoteGroupSchema = Type.Intersect(
  [
    ShareeSchema,
    Type.Object({
      guid: Type.String(),
      name: Type.String(),
      value: Type.Intersect([ShareeValueSchema, Type.Object({ server: Type.String() })]),
    }),
  ],
  { ref: 'ShareeRemoteGroup' },
)

export type ShareeRemoteGroup = Static<typeof ShareeRemoteGroupSchema>

export const ShareeRoomSchema = Type.Intersect(
  [ShareeSchema, Type.Object({ value: ShareeValueSchema })],
  { ref: 'ShareeRoom' },
)

export type ShareeRoom = Static<typeof ShareeRoomSchema>

export const ShareeUserSchema = Type.Intersect(
  [
    ShareeSchema,
    Type.Object({
      subline: Type.String(),
      icon: Type.String(),
      shareWithDisplayNameUnique: Type.String(),
      status: Type.Object({
        status: Type.String(),
        message: Type.String(),
        icon: Type.String(),
        clearAt: Type.Union([Type.Integer(), Type.Null()]),
      }),
      value: ShareeValueSchema,
    }),
  ],
  { ref: 'ShareeUser' },
)

export type ShareeUser = Static<typeof ShareeUserSchema>

export const ShareesRecommendedResultSchema = Type.Object(
  {
    exact: Type.Object({
      emails: Type.Array(ShareeEmailSchema),
      groups: Type.Array(ShareeGroupSchema),
      remote_groups: Type.Array(ShareeRemoteGroupSchema),
      remotes: Type.Array(ShareeRemoteSchema),
      users: Type.Array(ShareeUserSchema),
    }),
    emails: Type.Array(ShareeEmailSchema),
    groups: Type.Array(ShareeGroupSchema),
    remote_groups: Type.Array(ShareeRemoteGroupSchema),
    remotes: Type.Array(ShareeRemoteSchema),
    users: Type.Array(ShareeUserSchema),
  },
  { ref: 'ShareesRecommendedResult' },
)

export type ShareesRecommendedResult = Static<typeof ShareesRecommendedResultSchema>

export const ShareesSearchResultSchema = Type.Object(
  {
    exact: Type.Object({
      circles: Type.Array(ShareeCircleSchema),
      emails: Type.Array(ShareeEmailSchema),
      groups: Type.Array(ShareeGroupSchema),
      remote_groups: Type.Array(ShareeRemoteGroupSchema),
      remotes: Type.Array(ShareeRemoteSchema),
      rooms: Type.Array(ShareeRoomSchema),
      users: Type.Array(ShareeUserSchema),
    }),
    circles: Type.Array(ShareeCircleSchema),
    emails: Type.Array(ShareeEmailSchema),
    groups: Type.Array(ShareeGroupSchema),
    lookup: Type.Array(ShareeLookupSchema),
    remote_groups: Type.Array(ShareeRemoteGroupSchema),
    remotes: Type.Array(ShareeRemoteSchema),
    rooms: Type.Array(ShareeRoomSchema),
    users: Type.Array(ShareeUserSchema),
    lookupEnabled: Type.Boolean(),
  },
  { ref: 'ShareesSearchResult' },
)

export type ShareesSearchResult = Static<typeof ShareesSearchResultSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
