import * as z from 'zod'

export const CapabilitiesSchema = z
  .object({
    files_sharing: z.object({
      api_enabled: z.boolean(),
      public: z.object({
        enabled: z.boolean(),
        password: z
          .object({ enforced: z.boolean(), askForOptionalPassword: z.boolean() })
          .exactOptional(),
        multiple_links: z.boolean().exactOptional(),
        expire_date: z
          .object({
            enabled: z.boolean(),
            days: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
            default_days: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
            enforced: z.boolean().exactOptional(),
          })
          .exactOptional(),
        expire_date_internal: z
          .object({
            enabled: z.boolean(),
            days: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
            enforced: z.boolean().exactOptional(),
          })
          .exactOptional(),
        expire_date_remote: z
          .object({
            enabled: z.boolean(),
            days: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
            enforced: z.boolean().exactOptional(),
          })
          .exactOptional(),
        send_mail: z.boolean().exactOptional(),
        upload: z.boolean().exactOptional(),
        upload_files_drop: z.boolean().exactOptional(),
        custom_tokens: z.boolean().exactOptional(),
      }),
      user: z.object({
        send_mail: z.boolean(),
        expire_date: z.object({ enabled: z.boolean() }).exactOptional(),
      }),
      resharing: z.boolean(),
      group_sharing: z.boolean().exactOptional(),
      group: z
        .object({
          enabled: z.boolean(),
          expire_date: z.object({ enabled: z.boolean() }).exactOptional(),
        })
        .exactOptional(),
      default_permissions: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      exclude_reshare_from_edit: z.boolean().exactOptional(),
      federation: z.object({
        outgoing: z.boolean(),
        incoming: z.boolean(),
        expire_date: z.object({ enabled: z.boolean() }),
        expire_date_supported: z.object({ enabled: z.boolean() }),
      }),
      sharee: z.object({
        minSearchStringLength: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        query_lookup_default: z.boolean(),
        always_show_unique: z.boolean(),
      }),
    }),
  })
  .meta({ ref: 'Capabilities' })

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const DeletedShareSchema = z
  .object({
    id: z.string(),
    share_type: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    uid_owner: z.string(),
    displayname_owner: z.string(),
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    stime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    uid_file_owner: z.string(),
    displayname_file_owner: z.string(),
    path: z.string(),
    item_type: z.string(),
    mimetype: z.string(),
    storage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    item_source: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    file_source: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    file_parent: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    file_target: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    expiration: z.string().nullable(),
    share_with: z.string().nullable(),
    share_with_displayname: z.string().nullable(),
    share_with_link: z.string().nullable(),
  })
  .meta({ ref: 'DeletedShare' })

export type DeletedShare = z.infer<typeof DeletedShareSchema>

export const LookupSchema = z
  .object({
    value: z.string(),
    verified: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ ref: 'Lookup' })

export type Lookup = z.infer<typeof LookupSchema>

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

export const RemoteShareSchema = z
  .object({
    accepted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    file_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable(),
    id: z.string(),
    mimetype: z.string().nullable(),
    mountpoint: z.string(),
    mtime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable(),
    name: z.string(),
    owner: z.string(),
    parent: z.string().nullable(),
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable(),
    remote: z.string(),
    remote_id: z.string(),
    refresh_token: z.string(),
    share_type: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    type: z.string().nullable(),
    user: z.string(),
    item_size: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.number(),
      ])
      .nullable(),
  })
  .meta({ ref: 'RemoteShare' })

export type RemoteShare = z.infer<typeof RemoteShareSchema>

export const ShareSchema = z
  .object({
    attributes: z.string().nullable(),
    can_delete: z.boolean(),
    can_edit: z.boolean(),
    displayname_file_owner: z.string(),
    displayname_owner: z.string(),
    expiration: z.string().nullable(),
    file_parent: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    file_source: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    file_target: z.string(),
    has_preview: z.boolean(),
    hide_download: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n)])),
    is_trusted_server: z.boolean().exactOptional(),
    'is-mount-root': z.boolean(),
    id: z.string(),
    item_mtime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    item_permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    item_size: z.union([
      z.number(),
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    ]),
    item_source: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    item_type: z.enum(['file', 'folder']),
    label: z.string(),
    mail_send: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n)])),
    mimetype: z.string(),
    'mount-type': z.string(),
    note: z.string(),
    original_displayname: z.string().nullable(),
    parent: z.any().nullable(),
    password: z.string().nullable().exactOptional(),
    password_expiration_time: z.string().nullable().exactOptional(),
    path: z.string().nullable(),
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    send_password_by_talk: z.boolean().exactOptional(),
    share_type: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    share_with: z.string().nullable().exactOptional(),
    share_with_avatar: z.string().exactOptional(),
    share_with_displayname: z.string().exactOptional(),
    share_with_displayname_unique: z.string().nullable().exactOptional(),
    share_with_link: z.string().exactOptional(),
    status: z
      .object({
        clearAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable(),
        icon: z.string().nullable(),
        message: z.string().nullable(),
        status: z.string(),
      })
      .exactOptional(),
    stime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    storage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    storage_id: z.string(),
    token: z.string().nullable(),
    uid_file_owner: z.string(),
    uid_owner: z.string(),
    url: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Share' })

export type Share = z.infer<typeof ShareSchema>

export const ShareInfoSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    parentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    mtime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    name: z.string(),
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    mimetype: z.string(),
    size: z.union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.number(),
    ]),
    type: z.string(),
    etag: z.string(),
    children: z.array(z.record(z.string(), z.object({}))).exactOptional(),
  })
  .meta({ ref: 'ShareInfo' })

export type ShareInfo = z.infer<typeof ShareInfoSchema>

export const ShareeSchema = z.object({ label: z.string() }).meta({ ref: 'Sharee' })

export type Sharee = z.infer<typeof ShareeSchema>

export const ShareeValueSchema = z
  .object({
    shareType: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    shareWith: z.string(),
  })
  .meta({ ref: 'ShareeValue' })

export type ShareeValue = z.infer<typeof ShareeValueSchema>

export const ShareeCircleSchema = z
  .intersection(
    ShareeSchema,
    z.object({
      shareWithDescription: z.string(),
      value: z.intersection(ShareeValueSchema, z.object({ circle: z.string() })),
    }),
  )
  .meta({ ref: 'ShareeCircle' })

export type ShareeCircle = z.infer<typeof ShareeCircleSchema>

export const ShareeEmailSchema = z
  .intersection(
    ShareeSchema,
    z.object({
      uuid: z.string(),
      name: z.string(),
      type: z.string(),
      shareWithDisplayNameUnique: z.string(),
      value: ShareeValueSchema,
    }),
  )
  .meta({ ref: 'ShareeEmail' })

export type ShareeEmail = z.infer<typeof ShareeEmailSchema>

export const ShareeGroupSchema = z
  .intersection(ShareeSchema, z.object({ value: ShareeValueSchema }))
  .meta({ ref: 'ShareeGroup' })

export type ShareeGroup = z.infer<typeof ShareeGroupSchema>

export const ShareeLookupSchema = z
  .intersection(
    ShareeSchema,
    z.object({
      extra: z.object({
        federationId: z.string(),
        name: LookupSchema.nullable(),
        email: LookupSchema.nullable(),
        address: LookupSchema.nullable(),
        website: LookupSchema.nullable(),
        twitter: LookupSchema.nullable(),
        phone: LookupSchema.nullable(),
        twitter_signature: LookupSchema.nullable(),
        website_signature: LookupSchema.nullable(),
        userid: LookupSchema.nullable(),
      }),
      value: z.intersection(ShareeValueSchema, z.object({ globalScale: z.boolean() })),
    }),
  )
  .meta({ ref: 'ShareeLookup' })

export type ShareeLookup = z.infer<typeof ShareeLookupSchema>

export const ShareeRemoteSchema = z
  .intersection(
    ShareeSchema,
    z.object({
      uuid: z.string(),
      name: z.string(),
      type: z.string(),
      value: z.intersection(ShareeValueSchema, z.object({ server: z.string() })),
    }),
  )
  .meta({ ref: 'ShareeRemote' })

export type ShareeRemote = z.infer<typeof ShareeRemoteSchema>

export const ShareeRemoteGroupSchema = z
  .intersection(
    ShareeSchema,
    z.object({
      guid: z.string(),
      name: z.string(),
      value: z.intersection(ShareeValueSchema, z.object({ server: z.string() })),
    }),
  )
  .meta({ ref: 'ShareeRemoteGroup' })

export type ShareeRemoteGroup = z.infer<typeof ShareeRemoteGroupSchema>

export const ShareeRoomSchema = z
  .intersection(ShareeSchema, z.object({ value: ShareeValueSchema }))
  .meta({ ref: 'ShareeRoom' })

export type ShareeRoom = z.infer<typeof ShareeRoomSchema>

export const ShareeUserSchema = z
  .intersection(
    ShareeSchema,
    z.object({
      subline: z.string(),
      icon: z.string(),
      shareWithDisplayNameUnique: z.string(),
      status: z.object({
        status: z.string(),
        message: z.string(),
        icon: z.string(),
        clearAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable(),
      }),
      value: ShareeValueSchema,
    }),
  )
  .meta({ ref: 'ShareeUser' })

export type ShareeUser = z.infer<typeof ShareeUserSchema>

export const ShareesRecommendedResultSchema = z
  .object({
    exact: z.object({
      emails: z.array(ShareeEmailSchema),
      groups: z.array(ShareeGroupSchema),
      remote_groups: z.array(ShareeRemoteGroupSchema),
      remotes: z.array(ShareeRemoteSchema),
      users: z.array(ShareeUserSchema),
    }),
    emails: z.array(ShareeEmailSchema),
    groups: z.array(ShareeGroupSchema),
    remote_groups: z.array(ShareeRemoteGroupSchema),
    remotes: z.array(ShareeRemoteSchema),
    users: z.array(ShareeUserSchema),
  })
  .meta({ ref: 'ShareesRecommendedResult' })

export type ShareesRecommendedResult = z.infer<typeof ShareesRecommendedResultSchema>

export const ShareesSearchResultSchema = z
  .object({
    exact: z.object({
      circles: z.array(ShareeCircleSchema),
      emails: z.array(ShareeEmailSchema),
      groups: z.array(ShareeGroupSchema),
      remote_groups: z.array(ShareeRemoteGroupSchema),
      remotes: z.array(ShareeRemoteSchema),
      rooms: z.array(ShareeRoomSchema),
      users: z.array(ShareeUserSchema),
    }),
    circles: z.array(ShareeCircleSchema),
    emails: z.array(ShareeEmailSchema),
    groups: z.array(ShareeGroupSchema),
    lookup: z.array(ShareeLookupSchema),
    remote_groups: z.array(ShareeRemoteGroupSchema),
    remotes: z.array(ShareeRemoteSchema),
    rooms: z.array(ShareeRoomSchema),
    users: z.array(ShareeUserSchema),
    lookupEnabled: z.boolean(),
  })
  .meta({ ref: 'ShareesSearchResult' })

export type ShareesSearchResult = z.infer<typeof ShareesSearchResultSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
