import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CapabilitiesSchema = z.object({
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

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const DeletedShareSchema = z.object({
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

export type DeletedShare = z.infer<typeof DeletedShareSchema>

export const LookupSchema = z.object({
  value: z.string(),
  verified: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type Lookup = z.infer<typeof LookupSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const RemoteShareSchema = z.object({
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

export type RemoteShare = z.infer<typeof RemoteShareSchema>

export const ShareSchema = z.object({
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

export type Share = z.infer<typeof ShareSchema>

export const ShareInfoSchema = z.object({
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

export type ShareInfo = z.infer<typeof ShareInfoSchema>

export const ShareeSchema = z.object({ label: z.string() })

export type Sharee = z.infer<typeof ShareeSchema>

export const ShareeValueSchema = z.object({
  shareType: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  shareWith: z.string(),
})

export type ShareeValue = z.infer<typeof ShareeValueSchema>

export const ShareeCircleSchema = z.intersection(
  ShareeSchema,
  z.object({
    shareWithDescription: z.string(),
    value: z.intersection(ShareeValueSchema, z.object({ circle: z.string() })),
  }),
)

export type ShareeCircle = z.infer<typeof ShareeCircleSchema>

export const ShareeEmailSchema = z.intersection(
  ShareeSchema,
  z.object({
    uuid: z.string(),
    name: z.string(),
    type: z.string(),
    shareWithDisplayNameUnique: z.string(),
    value: ShareeValueSchema,
  }),
)

export type ShareeEmail = z.infer<typeof ShareeEmailSchema>

export const ShareeGroupSchema = z.intersection(
  ShareeSchema,
  z.object({ value: ShareeValueSchema }),
)

export type ShareeGroup = z.infer<typeof ShareeGroupSchema>

export const ShareeLookupSchema = z.intersection(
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

export type ShareeLookup = z.infer<typeof ShareeLookupSchema>

export const ShareeRemoteSchema = z.intersection(
  ShareeSchema,
  z.object({
    uuid: z.string(),
    name: z.string(),
    type: z.string(),
    value: z.intersection(ShareeValueSchema, z.object({ server: z.string() })),
  }),
)

export type ShareeRemote = z.infer<typeof ShareeRemoteSchema>

export const ShareeRemoteGroupSchema = z.intersection(
  ShareeSchema,
  z.object({
    guid: z.string(),
    name: z.string(),
    value: z.intersection(ShareeValueSchema, z.object({ server: z.string() })),
  }),
)

export type ShareeRemoteGroup = z.infer<typeof ShareeRemoteGroupSchema>

export const ShareeRoomSchema = z.intersection(ShareeSchema, z.object({ value: ShareeValueSchema }))

export type ShareeRoom = z.infer<typeof ShareeRoomSchema>

export const ShareeUserSchema = z.intersection(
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

export type ShareeUser = z.infer<typeof ShareeUserSchema>

export const ShareesRecommendedResultSchema = z.object({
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

export type ShareesRecommendedResult = z.infer<typeof ShareesRecommendedResultSchema>

export const ShareesSearchResultSchema = z.object({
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

export type ShareesSearchResult = z.infer<typeof ShareesSearchResultSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpSTokenPreviewHandler = defineHandler({
  param: z.object({ token: z.string() }),
})

export const getIndexPhpAppsFilesSharingPublicpreviewTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  query: z.object({
    file: z.string().default('').exactOptional(),
    x: z.coerce.bigint().pipe(z.int64()).default(32n).exactOptional(),
    y: z.coerce.bigint().pipe(z.int64()).default(32n).exactOptional(),
    a: z.stringbool().default(false).exactOptional(),
    mimeFallback: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({ 'x-nc-preview': z.string().exactOptional() }),
})

export const postIndexPhpAppsFilesSharingShareinfoHandler = defineHandler({
  json: z.object({
    t: z.string().meta({ description: 'Token of the share' }),
    password: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Password of the share' })
      .exactOptional(),
    dir: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Subdirectory to get info about' })
      .exactOptional(),
    depth: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(-1n)
      .meta({ description: 'Maximum depth to get info about' })
      .exactOptional(),
  }),
  response: ShareInfoSchema,
})

export const getOcsV2PhpAppsFilesSharingApiV1SharesHandler = defineHandler({
  query: z.object({
    shared_with_me: z.string().default('false').exactOptional(),
    reshares: z.string().default('false').exactOptional(),
    subfiles: z.string().default('false').exactOptional(),
    path: z.string().default('').exactOptional(),
    include_tags: z.string().default('false').exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ShareSchema) }) }),
})

export const postOcsV2PhpAppsFilesSharingApiV1SharesHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    path: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Path of the share' })
      .exactOptional(),
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .default(null)
      .meta({ description: 'Permissions for the share' })
      .exactOptional(),
    shareType: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(-1n)
      .meta({ description: 'Type of the share' })
      .exactOptional(),
    shareWith: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'The entity this should be shared with' })
      .exactOptional(),
    publicUpload: z
      .enum(['true', 'false'])
      .nullable()
      .default(null)
      .meta({ description: 'If public uploading is allowed (deprecated)' })
      .exactOptional(),
    password: z
      .string()
      .default('')
      .meta({ description: 'Password for the share' })
      .exactOptional(),
    sendPasswordByTalk: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Send the password for the share over Talk' })
      .exactOptional(),
    expireDate: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          "The expiry date of the share in the user's timezone at 00:00. If $expireDate is not supplied or set to `null`, the system default will be used.",
      })
      .exactOptional(),
    note: z.string().default('').meta({ description: 'Note for the share' }).exactOptional(),
    label: z
      .string()
      .default('')
      .meta({ description: 'Label for the share (only used in link and email)' })
      .exactOptional(),
    attributes: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Additional attributes for the share' })
      .exactOptional(),
    sendMail: z
      .enum(['false', 'true'])
      .nullable()
      .default(null)
      .meta({ description: 'Send a mail to the recipient' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const getOcsV2PhpAppsFilesSharingApiV1SharesInheritedHandler = defineHandler({
  query: z.object({ path: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ShareSchema) }) }),
})

export const getOcsV2PhpAppsFilesSharingApiV1SharesPendingHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ShareSchema) }) }),
})

export const getOcsV2PhpAppsFilesSharingApiV1SharesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ include_tags: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ShareSchema) }) }),
})

export const putOcsV2PhpAppsFilesSharingApiV1SharesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .default(null)
      .meta({ description: 'New permissions' })
      .exactOptional(),
    password: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'New password' })
      .exactOptional(),
    sendPasswordByTalk: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'New condition if the password should be send over Talk' })
      .exactOptional(),
    publicUpload: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'New condition if public uploading is allowed' })
      .exactOptional(),
    expireDate: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'New expiry date' })
      .exactOptional(),
    note: z.string().nullable().default(null).meta({ description: 'New note' }).exactOptional(),
    label: z.string().nullable().default(null).meta({ description: 'New label' }).exactOptional(),
    hideDownload: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'New condition if the download should be hidden' })
      .exactOptional(),
    attributes: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'New additional attributes' })
      .exactOptional(),
    sendMail: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'if the share should be send by mail. Considering the share already exists, no mail will be send after the share is updated. You will have to use the sendMail action to send the mail.',
      })
      .exactOptional(),
    token: z.string().nullable().default(null).meta({ description: 'New token' }).exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
})

export const deleteOcsV2PhpAppsFilesSharingApiV1SharesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpAppsFilesSharingApiV1SharesIdSendEmailHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    password: z
      .string()
      .default('')
      .meta({
        description: 'the password to check against. Necessary for password protected shares.',
      })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpAppsFilesSharingApiV1SharesPendingIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpAppsFilesSharingApiV1DeletedsharesHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(DeletedShareSchema) }) }),
})

export const postOcsV2PhpAppsFilesSharingApiV1DeletedsharesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpAppsFilesSharingApiV1ShareesHandler = defineHandler({
  query: z.object({
    search: z.string().default('').exactOptional(),
    itemType: z.string().nullable().default(null).exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    perPage: z.coerce.bigint().pipe(z.int64()).default(200n).exactOptional(),
    shareType: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.coerce.bigint().pipe(z.int64()),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.coerce.bigint().pipe(z.int64())),
            ),
          ])
          .nullable()
          .default(null),
      )
      .exactOptional(),
    lookup: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareesSearchResultSchema }) }),
})

export const getOcsV2PhpAppsFilesSharingApiV1ShareesRecommendedHandler = defineHandler({
  query: z.object({
    itemType: z.string(),
    shareType: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.coerce.bigint().pipe(z.int64()),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.coerce.bigint().pipe(z.int64())),
            ),
          ])
          .nullable()
          .default(null),
      )
      .exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: ShareesRecommendedResultSchema }),
  }),
})

export const getOcsV2PhpAppsFilesSharingApiV1RemoteSharesHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RemoteShareSchema) }) }),
})

export const getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RemoteShareSchema) }) }),
})

export const postOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RemoteShareSchema }) }),
})

export const deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpAppsFilesSharingApiV1TokenHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ token: z.string() }) }),
  }),
})
