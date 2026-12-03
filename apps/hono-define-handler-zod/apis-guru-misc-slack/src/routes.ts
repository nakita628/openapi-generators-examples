import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BlocksSchema = z
  .array(z.looseObject({ type: z.string() }))
  .meta({
    description:
      "This is a very loose definition, in the future, we'll populate this with deeper schema in this definition namespace.",
  })

export type Blocks = z.infer<typeof BlocksSchema>

export const DefsAppIdSchema = z.string().regex(/^A[A-Z0-9]{1,}$/)

export type DefsAppId = z.infer<typeof DefsAppIdSchema>

export const DefsBotIdSchema = z.string().regex(/^B[A-Z0-9]{8,}$/)

export type DefsBotId = z.infer<typeof DefsBotIdSchema>

export const DefsChannelSchema = z.string().regex(/^[CGD][A-Z0-9]{8,}$/)

export type DefsChannel = z.infer<typeof DefsChannelSchema>

export const DefsChannelIdSchema = z.string().regex(/^[C][A-Z0-9]{2,}$/)

export type DefsChannelId = z.infer<typeof DefsChannelIdSchema>

export const DefsChannelNameSchema = z.string()

export type DefsChannelName = z.infer<typeof DefsChannelNameSchema>

export const DefsCommentIdSchema = z.string().regex(/^Fc[A-Z0-9]{8,}$/)

export type DefsCommentId = z.infer<typeof DefsCommentIdSchema>

export const DefsDmIdSchema = z.string().regex(/^[D][A-Z0-9]{8,}$/)

export type DefsDmId = z.infer<typeof DefsDmIdSchema>

export const DefsEnterpriseIdSchema = z.string().regex(/^[E][A-Z0-9]{8,}$/)

export type DefsEnterpriseId = z.infer<typeof DefsEnterpriseIdSchema>

export const DefsEnterpriseNameSchema = z.string()

export type DefsEnterpriseName = z.infer<typeof DefsEnterpriseNameSchema>

export const DefsEnterpriseUserIdSchema = z.string().regex(/^[WU][A-Z0-9]{8,}$/)

export type DefsEnterpriseUserId = z.infer<typeof DefsEnterpriseUserIdSchema>

export const DefsFileIdSchema = z.string().regex(/^[F][A-Z0-9]{8,}$/)

export type DefsFileId = z.infer<typeof DefsFileIdSchema>

export const DefsGroupIdSchema = z.string().regex(/^[G][A-Z0-9]{8,}$/)

export type DefsGroupId = z.infer<typeof DefsGroupIdSchema>

export const DefsOkFalseSchema = z.literal(false)

export type DefsOkFalse = z.infer<typeof DefsOkFalseSchema>

export const DefsOkTrueSchema = z.literal(true)

export type DefsOkTrue = z.infer<typeof DefsOkTrueSchema>

export const DefsOptionalAppIdSchema = z.string().regex(/^(A[A-Z0-9]{1,})?$/)

export type DefsOptionalAppId = z.infer<typeof DefsOptionalAppIdSchema>

export const DefsPinnedInfoSchema = z.strictObject({})

export type DefsPinnedInfo = z.infer<typeof DefsPinnedInfoSchema>

export const DefsReminderIdSchema = z.string().regex(/^Rm[A-Z0-9]{8,}$/)

export type DefsReminderId = z.infer<typeof DefsReminderIdSchema>

export const DefsSubteamIdSchema = z.string().regex(/^S[A-Z0-9]{2,}$/)

export type DefsSubteamId = z.infer<typeof DefsSubteamIdSchema>

export const DefsTeamSchema = z.string().regex(/^[T][A-Z0-9]{2,}$/)

export type DefsTeam = z.infer<typeof DefsTeamSchema>

export const DefsTopicPurposeCreatorSchema = z.string().regex(/^[UW][A-Z0-9]{8,}$|^$/)

export type DefsTopicPurposeCreator = z.infer<typeof DefsTopicPurposeCreatorSchema>

export const DefsTsSchema = z.string().regex(/^\d{10}\.\d{6}$/)

export type DefsTs = z.infer<typeof DefsTsSchema>

export const DefsUserIdSchema = z.string().regex(/^[UW][A-Z0-9]{2,}$/)

export type DefsUserId = z.infer<typeof DefsUserIdSchema>

export const DefsWorkspaceIdSchema = z.string().regex(/^[TE][A-Z0-9]{8,}$/)

export type DefsWorkspaceId = z.infer<typeof DefsWorkspaceIdSchema>

export const ObjsBotProfileSchema = z.strictObject({
  app_id: DefsAppIdSchema,
  deleted: z.boolean(),
  icons: z.strictObject({ image_36: z.url(), image_48: z.url(), image_72: z.url() }),
  id: DefsBotIdSchema,
  name: z.string(),
  team_id: DefsTeamSchema,
  updated: z.int(),
})

export type ObjsBotProfile = z.infer<typeof ObjsBotProfileSchema>

export const ObjsReactionSchema = z.looseObject({
  count: z.int(),
  name: z.string(),
  users: z.array(DefsUserIdSchema),
})

export type ObjsReaction = z.infer<typeof ObjsReactionSchema>

export const ObjsCommentSchema = z.strictObject({
  comment: z.string(),
  created: z.int(),
  id: DefsCommentIdSchema,
  is_intro: z.boolean(),
  is_starred: z.boolean().exactOptional(),
  num_stars: z.int().exactOptional(),
  pinned_info: DefsPinnedInfoSchema.exactOptional(),
  pinned_to: z.array(DefsChannelSchema).exactOptional(),
  reactions: z.array(ObjsReactionSchema).exactOptional(),
  timestamp: z.int(),
  user: DefsUserIdSchema,
})

export type ObjsComment = z.infer<typeof ObjsCommentSchema>

export const ObjsFileSchema = z.strictObject({
  channels: z
    .array(DefsChannelIdSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  comments_count: z.int().exactOptional(),
  created: z.int().exactOptional(),
  date_delete: z.int().exactOptional(),
  display_as_bot: z.boolean().exactOptional(),
  editable: z.boolean().exactOptional(),
  editor: DefsUserIdSchema.exactOptional(),
  external_id: z.string().exactOptional(),
  external_type: z.string().exactOptional(),
  external_url: z.url().exactOptional(),
  filetype: z.string().exactOptional(),
  groups: z
    .array(DefsGroupIdSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  has_rich_preview: z.boolean().exactOptional(),
  id: DefsFileIdSchema.exactOptional(),
  image_exif_rotation: z.int().exactOptional(),
  ims: z
    .array(DefsDmIdSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  is_external: z.boolean().exactOptional(),
  is_public: z.boolean().exactOptional(),
  is_starred: z.boolean().exactOptional(),
  is_tombstoned: z.boolean().exactOptional(),
  last_editor: DefsUserIdSchema.exactOptional(),
  mimetype: z.string().exactOptional(),
  mode: z.string().exactOptional(),
  name: z.string().exactOptional(),
  non_owner_editable: z.boolean().exactOptional(),
  num_stars: z.int().exactOptional(),
  original_h: z.int().exactOptional(),
  original_w: z.int().exactOptional(),
  permalink: z.url().exactOptional(),
  permalink_public: z.url().exactOptional(),
  pinned_info: DefsPinnedInfoSchema.exactOptional(),
  pinned_to: z.array(DefsChannelSchema).exactOptional(),
  pretty_type: z.string().exactOptional(),
  preview: z.string().exactOptional(),
  public_url_shared: z.boolean().exactOptional(),
  reactions: z.array(ObjsReactionSchema).exactOptional(),
  shares: z
    .strictObject({ private: z.any().exactOptional(), public: z.any().exactOptional() })
    .exactOptional(),
  size: z.int().exactOptional(),
  source_team: DefsTeamSchema.exactOptional(),
  state: z.string().exactOptional(),
  thumb_1024: z.url().exactOptional(),
  thumb_1024_h: z.int().exactOptional(),
  thumb_1024_w: z.int().exactOptional(),
  thumb_160: z.url().exactOptional(),
  thumb_360: z.url().exactOptional(),
  thumb_360_h: z.int().exactOptional(),
  thumb_360_w: z.int().exactOptional(),
  thumb_480: z.url().exactOptional(),
  thumb_480_h: z.int().exactOptional(),
  thumb_480_w: z.int().exactOptional(),
  thumb_64: z.url().exactOptional(),
  thumb_720: z.url().exactOptional(),
  thumb_720_h: z.int().exactOptional(),
  thumb_720_w: z.int().exactOptional(),
  thumb_80: z.url().exactOptional(),
  thumb_800: z.url().exactOptional(),
  thumb_800_h: z.int().exactOptional(),
  thumb_800_w: z.int().exactOptional(),
  thumb_960: z.url().exactOptional(),
  thumb_960_h: z.int().exactOptional(),
  thumb_960_w: z.int().exactOptional(),
  thumb_tiny: z.string().exactOptional(),
  timestamp: z.int().exactOptional(),
  title: z.string().exactOptional(),
  updated: z.int().exactOptional(),
  url_private: z.url().exactOptional(),
  url_private_download: z.url().exactOptional(),
  user: z.string().exactOptional(),
  user_team: DefsTeamSchema.exactOptional(),
  username: z.string().exactOptional(),
})

export type ObjsFile = z.infer<typeof ObjsFileSchema>

export const ObjsUserProfileShortSchema = z.strictObject({
  avatar_hash: z.string(),
  display_name: z.string(),
  display_name_normalized: z.string().exactOptional(),
  first_name: z.string().nullable(),
  image_72: z.url(),
  is_restricted: z.boolean(),
  is_ultra_restricted: z.boolean(),
  name: z.string(),
  real_name: z.string(),
  real_name_normalized: z.string().exactOptional(),
  team: DefsWorkspaceIdSchema,
})

export type ObjsUserProfileShort = z.infer<typeof ObjsUserProfileShortSchema>

export const ObjsMessageSchema = z.strictObject({
  attachments: z
    .array(
      z.strictObject({
        fallback: z.string().exactOptional(),
        id: z.int(),
        image_bytes: z.int().exactOptional(),
        image_height: z.int().exactOptional(),
        image_url: z.string().exactOptional(),
        image_width: z.int().exactOptional(),
      }),
    )
    .min(1)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  blocks: BlocksSchema.exactOptional(),
  bot_id: z.any().exactOptional(),
  bot_profile: ObjsBotProfileSchema.exactOptional(),
  client_msg_id: z.string().exactOptional(),
  comment: ObjsCommentSchema.exactOptional(),
  display_as_bot: z.boolean().exactOptional(),
  file: ObjsFileSchema.exactOptional(),
  files: z
    .array(ObjsFileSchema)
    .min(1)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  icons: z
    .strictObject({ emoji: z.string().exactOptional(), image_64: z.url().exactOptional() })
    .exactOptional(),
  inviter: DefsUserIdSchema.exactOptional(),
  is_delayed_message: z.boolean().exactOptional(),
  is_intro: z.boolean().exactOptional(),
  is_starred: z.boolean().exactOptional(),
  last_read: DefsTsSchema.exactOptional(),
  latest_reply: DefsTsSchema.exactOptional(),
  name: z.string().exactOptional(),
  old_name: z.string().exactOptional(),
  parent_user_id: DefsUserIdSchema.exactOptional(),
  permalink: z.url().exactOptional(),
  pinned_to: z.array(DefsChannelSchema).exactOptional(),
  purpose: z.string().exactOptional(),
  reactions: z.array(ObjsReactionSchema).exactOptional(),
  reply_count: z.int().exactOptional(),
  reply_users: z
    .array(DefsUserIdSchema)
    .min(1)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  reply_users_count: z.int().exactOptional(),
  source_team: DefsWorkspaceIdSchema.exactOptional(),
  subscribed: z.boolean().exactOptional(),
  subtype: z.string().exactOptional(),
  team: DefsWorkspaceIdSchema.exactOptional(),
  text: z.string(),
  thread_ts: DefsTsSchema.exactOptional(),
  topic: z.string().exactOptional(),
  ts: DefsTsSchema,
  type: z.string(),
  unread_count: z.int().exactOptional(),
  upload: z.boolean().exactOptional(),
  user: DefsUserIdSchema.exactOptional(),
  user_profile: ObjsUserProfileShortSchema.exactOptional(),
  user_team: DefsWorkspaceIdSchema.exactOptional(),
  username: z.string().exactOptional(),
})

export type ObjsMessage = z.infer<typeof ObjsMessageSchema>

export const ObjsChannelSchema = z.strictObject({
  accepted_user: DefsUserIdSchema.exactOptional(),
  created: z.int(),
  creator: DefsUserIdSchema,
  id: DefsChannelIdSchema,
  is_archived: z.boolean().exactOptional(),
  is_channel: z.boolean(),
  is_frozen: z.boolean().exactOptional(),
  is_general: z.boolean().exactOptional(),
  is_member: z.boolean().exactOptional(),
  is_moved: z.int().exactOptional(),
  is_mpim: z.boolean(),
  is_non_threadable: z.boolean().exactOptional(),
  is_org_shared: z.boolean(),
  is_pending_ext_shared: z.boolean().exactOptional(),
  is_private: z.boolean(),
  is_read_only: z.boolean().exactOptional(),
  is_shared: z.boolean(),
  is_thread_only: z.boolean().exactOptional(),
  last_read: DefsTsSchema.exactOptional(),
  latest: z.any().exactOptional(),
  members: z
    .array(DefsUserIdSchema)
    .min(0)
    .refine((val) => new Set(val).size === val.length),
  name: z.string(),
  name_normalized: z.string(),
  num_members: z.int().exactOptional(),
  pending_shared: z
    .array(DefsTeamSchema)
    .min(0)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  previous_names: z
    .array(DefsChannelNameSchema)
    .min(0)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  priority: z.number().exactOptional(),
  purpose: z.strictObject({
    creator: DefsTopicPurposeCreatorSchema,
    last_set: z.int(),
    value: z.string(),
  }),
  topic: z.strictObject({
    creator: DefsTopicPurposeCreatorSchema,
    last_set: z.int(),
    value: z.string(),
  }),
  unlinked: z.int().exactOptional(),
  unread_count: z.int().exactOptional(),
  unread_count_display: z.int().exactOptional(),
})

export type ObjsChannel = z.infer<typeof ObjsChannelSchema>

export const ObjsCommentsSchema = z.array(z.any())

export type ObjsComments = z.infer<typeof ObjsCommentsSchema>

export const ObjsExternalOrgMigrationsSchema = z.object({
  current: z.array(z.object({ date_started: z.int(), team_id: z.string() })),
  date_updated: z.int(),
})

export type ObjsExternalOrgMigrations = z.infer<typeof ObjsExternalOrgMigrationsSchema>

export const ObjsIconSchema = z.object({
  image_102: z.string().exactOptional(),
  image_132: z.string().exactOptional(),
  image_230: z.string().exactOptional(),
  image_34: z.string().exactOptional(),
  image_44: z.string().exactOptional(),
  image_68: z.string().exactOptional(),
  image_88: z.string().exactOptional(),
  image_default: z.boolean().exactOptional(),
})

export type ObjsIcon = z.infer<typeof ObjsIconSchema>

export const ObjsPrimaryOwnerSchema = z.object({ email: z.string(), id: z.string() })

export type ObjsPrimaryOwner = z.infer<typeof ObjsPrimaryOwnerSchema>

export const ObjsTeamSchema = z.strictObject({
  archived: z.boolean().exactOptional(),
  avatar_base_url: z.url().exactOptional(),
  created: z.int().exactOptional(),
  date_create: z.int().exactOptional(),
  deleted: z.boolean().exactOptional(),
  description: z.string().nullable().exactOptional(),
  discoverable: z.any().exactOptional(),
  domain: z.string(),
  email_domain: z.string(),
  enterprise_id: DefsEnterpriseIdSchema.exactOptional(),
  enterprise_name: DefsEnterpriseNameSchema.exactOptional(),
  external_org_migrations: ObjsExternalOrgMigrationsSchema.exactOptional(),
  has_compliance_export: z.boolean().exactOptional(),
  icon: ObjsIconSchema,
  id: DefsWorkspaceIdSchema,
  is_assigned: z.boolean().exactOptional(),
  is_enterprise: z.int().exactOptional(),
  is_over_storage_limit: z.boolean().exactOptional(),
  limit_ts: z.int().exactOptional(),
  locale: z.string().exactOptional(),
  messages_count: z.int().exactOptional(),
  msg_edit_window_mins: z.int().exactOptional(),
  name: z.string(),
  over_integrations_limit: z.boolean().exactOptional(),
  over_storage_limit: z.boolean().exactOptional(),
  pay_prod_cur: z.string().exactOptional(),
  plan: z.enum(['', 'std', 'plus', 'compliance', 'enterprise']).exactOptional(),
  primary_owner: ObjsPrimaryOwnerSchema.exactOptional(),
  sso_provider: z
    .object({
      label: z.string().exactOptional(),
      name: z.string().exactOptional(),
      type: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type ObjsTeam = z.infer<typeof ObjsTeamSchema>

export const ObjsConversationSchema = z.any()

export type ObjsConversation = z.infer<typeof ObjsConversationSchema>

export const ObjsEnterpriseUserSchema = z.strictObject({
  enterprise_id: DefsEnterpriseIdSchema,
  enterprise_name: DefsEnterpriseNameSchema,
  id: DefsEnterpriseUserIdSchema,
  is_admin: z.boolean(),
  is_owner: z.boolean(),
  teams: z.array(DefsTeamSchema).refine((val) => new Set(val).size === val.length),
})

export type ObjsEnterpriseUser = z.infer<typeof ObjsEnterpriseUserSchema>

export const ObjsPagingSchema = z.strictObject({
  count: z.int().exactOptional(),
  page: z.int(),
  pages: z.int().exactOptional(),
  per_page: z.int().exactOptional(),
  spill: z.int().exactOptional(),
  total: z.int(),
})

export type ObjsPaging = z.infer<typeof ObjsPagingSchema>

export const ObjsReminderSchema = z.strictObject({
  complete_ts: z.int().exactOptional(),
  creator: DefsUserIdSchema,
  id: DefsReminderIdSchema,
  recurring: z.boolean(),
  text: z.string(),
  time: z.int().exactOptional(),
  user: DefsUserIdSchema,
})

export type ObjsReminder = z.infer<typeof ObjsReminderSchema>

export const ObjsResourcesSchema = z.strictObject({
  excluded_ids: z.array(z.any()).exactOptional(),
  ids: z.array(z.any()),
  wildcard: z.boolean().exactOptional(),
})

export type ObjsResources = z.infer<typeof ObjsResourcesSchema>

export const ObjsResponseMetadataSchema = z.any()

export type ObjsResponseMetadata = z.infer<typeof ObjsResponseMetadataSchema>

export const ObjsScopesSchema = z.array(z.string())

export type ObjsScopes = z.infer<typeof ObjsScopesSchema>

export const ObjsSubteamSchema = z.strictObject({
  auto_provision: z.boolean(),
  auto_type: z.any(),
  channel_count: z.int().exactOptional(),
  created_by: DefsUserIdSchema,
  date_create: z.int(),
  date_delete: z.int(),
  date_update: z.int(),
  deleted_by: z.any(),
  description: z.string(),
  enterprise_subteam_id: z.string(),
  handle: z.string(),
  id: DefsSubteamIdSchema,
  is_external: z.boolean(),
  is_subteam: z.boolean(),
  is_usergroup: z.boolean(),
  name: z.string(),
  prefs: z.strictObject({
    channels: z.array(DefsChannelIdSchema),
    groups: z.array(DefsGroupIdSchema),
  }),
  team_id: DefsTeamSchema,
  updated_by: DefsUserIdSchema,
  user_count: z.int().exactOptional(),
  users: z.array(DefsUserIdSchema).exactOptional(),
})

export type ObjsSubteam = z.infer<typeof ObjsSubteamSchema>

export const ObjsTeamProfileFieldOptionSchema = z.strictObject({
  is_custom: z.boolean().nullable().exactOptional(),
  is_multiple_entry: z.boolean().nullable().exactOptional(),
  is_protected: z.boolean().nullable().exactOptional(),
  is_scim: z.boolean().nullable().exactOptional(),
})

export type ObjsTeamProfileFieldOption = z.infer<typeof ObjsTeamProfileFieldOptionSchema>

export const ObjsTeamProfileFieldSchema = z.strictObject({
  field_name: z.string().nullable().exactOptional(),
  hint: z.string(),
  id: z.string().regex(/^X[a-zA-Z0-9]{9,}$/),
  is_hidden: z.boolean().exactOptional(),
  label: z.string(),
  options: z.any().exactOptional(),
  ordering: z.number(),
  possible_values: z.array(z.string()).nullable().exactOptional(),
  type: z.enum(['text', 'date', 'link', 'mailto', 'options_list', 'user']),
})

export type ObjsTeamProfileField = z.infer<typeof ObjsTeamProfileFieldSchema>

export const ObjsUserProfileSchema = z.strictObject({
  always_active: z.boolean().exactOptional(),
  api_app_id: DefsOptionalAppIdSchema.exactOptional(),
  avatar_hash: z.string(),
  bot_id: DefsBotIdSchema.exactOptional(),
  display_name: z.string(),
  display_name_normalized: z.string(),
  email: z.email().nullable().exactOptional(),
  fields: z.xor([z.object({}), z.array(z.any())]).nullable(),
  first_name: z.string().nullable().exactOptional(),
  guest_expiration_ts: z.int().nullable().exactOptional(),
  guest_invited_by: z.string().nullable().exactOptional(),
  image_1024: z.url().nullable().exactOptional(),
  image_192: z.url().nullable().exactOptional(),
  image_24: z.url().nullable().exactOptional(),
  image_32: z.url().nullable().exactOptional(),
  image_48: z.url().nullable().exactOptional(),
  image_512: z.url().nullable().exactOptional(),
  image_72: z.url().nullable().exactOptional(),
  image_original: z.url().nullable().exactOptional(),
  is_app_user: z.boolean().exactOptional(),
  is_custom_image: z.boolean().exactOptional(),
  is_restricted: z.boolean().nullable().exactOptional(),
  is_ultra_restricted: z.boolean().nullable().exactOptional(),
  last_avatar_image_hash: z.string().exactOptional(),
  last_name: z.string().nullable().exactOptional(),
  memberships_count: z.int().exactOptional(),
  name: z.string().nullable().exactOptional(),
  phone: z.string(),
  pronouns: z.string().exactOptional(),
  real_name: z.string(),
  real_name_normalized: z.string(),
  skype: z.string(),
  status_default_emoji: z.string().exactOptional(),
  status_default_text: z.string().exactOptional(),
  status_default_text_canonical: z.string().nullable().exactOptional(),
  status_emoji: z.string(),
  status_expiration: z.int().exactOptional(),
  status_text: z.string(),
  status_text_canonical: z.string().nullable().exactOptional(),
  team: DefsWorkspaceIdSchema.exactOptional(),
  title: z.string(),
  updated: z.int().exactOptional(),
  user_id: z.string().exactOptional(),
  username: z.string().nullable().exactOptional(),
})

export type ObjsUserProfile = z.infer<typeof ObjsUserProfileSchema>

export const ObjsUserSchema = z.any()

export type ObjsUser = z.infer<typeof ObjsUserSchema>

export const SlackAuthSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://slack.com/oauth/authorize',
      scopes: {
        admin: 'admin',
        'admin.apps:read': 'admin.apps:read',
        'admin.apps:write': 'admin.apps:write',
        'admin.conversations:read': 'admin.conversations:read',
        'admin.conversations:write': 'admin.conversations:write',
        'admin.invites:read': 'admin.invites:read',
        'admin.invites:write': 'admin.invites:write',
        'admin.teams:read': 'admin.teams:read',
        'admin.teams:write': 'admin.teams:write',
        'admin.usergroups:read': 'admin.usergroups:read',
        'admin.usergroups:write': 'admin.usergroups:write',
        'admin.users:read': 'admin.users:read',
        'admin.users:write': 'admin.users:write',
        'authorizations:read': 'authorizations:read',
        bot: 'Bot user scope',
        'calls:read': 'calls:read',
        'calls:write': 'calls:write',
        'channels:history': 'channels:history',
        'channels:manage': 'channels:manage',
        'channels:read': 'channels:read',
        'channels:write': 'channels:write',
        'chat:write': 'chat:write',
        'chat:write:bot': 'Author messages as a bot',
        'chat:write:user': 'Author messages as a user',
        'conversations:history': 'conversations:history',
        'conversations:read': 'conversations:read',
        'conversations:write': 'conversations:write',
        'dnd:read': 'dnd:read',
        'dnd:write': 'dnd:write',
        'emoji:read': 'emoji:read',
        'files:read': 'files:read',
        'files:write:user': 'files:write:user',
        'groups:history': 'groups:history',
        'groups:read': 'groups:read',
        'groups:write': 'groups:write',
        'identity.basic': 'identity.basic',
        'im:history': 'im:history',
        'im:read': 'im:read',
        'im:write': 'im:write',
        'links:write': 'links:write',
        'mpim:history': 'mpim:history',
        'mpim:read': 'mpim:read',
        'mpim:write': 'mpim:write',
        none: 'No scope required',
        'pins:read': 'pins:read',
        'pins:write': 'pins:write',
        'reactions:read': 'reactions:read',
        'reactions:write': 'reactions:write',
        'reminders:read': 'reminders:read',
        'reminders:write': 'reminders:write',
        'remote_files:read': 'remote_files:read',
        'remote_files:share': 'remote_files:share',
        'remote_files:write': 'remote_files:write',
        'rtm:stream': 'rtm:stream',
        'search:read': 'search:read',
        'stars:read': 'stars:read',
        'stars:write': 'stars:write',
        'team:read': 'team:read',
        'tokens.basic': 'tokens.basic',
        'usergroups:read': 'usergroups:read',
        'usergroups:write': 'usergroups:write',
        'users.profile:read': 'users.profile:read',
        'users.profile:write': 'users.profile:write',
        'users:read': 'users:read',
        'users:read.email': 'users:read.email',
        'users:write': 'users:write',
        'workflow.steps:execute': 'workflow.steps:execute',
      },
      tokenUrl: 'https://slack.com/api/oauth.access',
    },
  },
  type: 'oauth2',
}

export const AdminInviteRequestsApproveRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: z.object({
        invite_request_id: z.string().meta({ description: 'ID of the request to invite.' }),
        team_id: z
          .string()
          .meta({ description: 'ID for the workspace where the invite request was made.' })
          .exactOptional(),
      }),
    },
  },
}

export const postAdminAppsApproveHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    app_id: z.string().meta({ description: 'The id of the app to approve.' }).exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'The id of the request to approve.' })
      .exactOptional(),
    team_id: z.string().exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAdminAppsApprovedListHandler = defineHandler({
  query: z.object({
    token: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    team_id: z.string().exactOptional(),
    enterprise_id: z.string().exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAdminAppsRequestsListHandler = defineHandler({
  query: z.object({
    token: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    team_id: z.string().exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminAppsRestrictHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    app_id: z.string().meta({ description: 'The id of the app to restrict.' }).exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'The id of the request to restrict.' })
      .exactOptional(),
    team_id: z.string().exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAdminAppsRestrictedListHandler = defineHandler({
  query: z.object({
    token: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    team_id: z.string().exactOptional(),
    enterprise_id: z.string().exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminConversationsArchiveHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({ channel_id: z.string().meta({ description: 'The channel to archive.' }) }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response of admin.conversations.archive' }),
})

export const postAdminConversationsConvertToPrivateHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel_id: z.string().meta({ description: 'The channel to convert to private.' }),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({
      description: 'Schema for successful response of admin.conversations.convertToPrivate',
    }),
})

export const postAdminConversationsCreateHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    description: z
      .string()
      .meta({ description: 'Description of the public or private channel to create.' })
      .exactOptional(),
    is_private: z
      .stringbool()
      .meta({ description: 'When `true`, creates a private channel instead of a public channel' }),
    name: z.string().meta({ description: 'Name of the public or private channel to create.' }),
    org_wide: z
      .stringbool()
      .meta({
        description:
          'When `true`, the channel will be available org-wide. Note: if the channel is not `org_wide=true`, you must specify a `team_id` for this channel',
      })
      .exactOptional(),
    team_id: z
      .string()
      .meta({
        description:
          'The workspace to create the channel in. Note: this argument is required unless you set `org_wide=true`.',
      })
      .exactOptional(),
  }),
  response: z
    .strictObject({ channel_id: DefsChannelIdSchema.exactOptional(), ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response of admin.conversations.create' }),
})

export const postAdminConversationsDeleteHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({ channel_id: z.string().meta({ description: 'The channel to delete.' }) }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response of admin.conversations.delete' }),
})

export const postAdminConversationsDisconnectSharedHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel_id: z
      .string()
      .meta({ description: 'The channel to be disconnected from some workspaces.' }),
    leaving_team_ids: z
      .string()
      .meta({
        description:
          'The team to be removed from the channel. Currently only a single team id can be specified.',
      })
      .exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({
      description: 'Schema for successful response of admin.conversations.disconnectShared',
    }),
})

export const getAdminConversationsEkmListOriginalConnectedChannelInfoHandler = defineHandler({
  query: z.object({
    token: z.string(),
    channel_ids: z.string().exactOptional(),
    team_ids: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAdminConversationsGetConversationPrefsHandler = defineHandler({
  query: z.object({ channel_id: z.string() }),
  header: z.object({ token: z.string() }),
  response: z
    .strictObject({
      ok: DefsOkTrueSchema,
      prefs: z
        .object({
          can_thread: z
            .object({
              type: z.array(z.string()).exactOptional(),
              user: z.array(z.string()).exactOptional(),
            })
            .exactOptional(),
          who_can_post: z
            .object({
              type: z.array(z.string()).exactOptional(),
              user: z.array(z.string()).exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .meta({
      description: 'Schema for successful response of admin.conversations.getConversationPrefs',
    }),
})

export const getAdminConversationsGetTeamsHandler = defineHandler({
  query: z.object({
    channel_id: z.string(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ token: z.string() }),
  response: z
    .strictObject({
      ok: DefsOkTrueSchema,
      response_metadata: z.strictObject({ next_cursor: z.string() }).exactOptional(),
      team_ids: z.array(DefsTeamSchema),
    })
    .meta({ description: 'Schema for successful response of admin.conversations.getTeams' }),
})

export const postAdminConversationsInviteHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel_id: z.string().meta({ description: 'The channel that the users will be invited to.' }),
    user_ids: z.string().meta({ description: 'The users to invite.' }),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response of admin.conversations.invite' }),
})

export const postAdminConversationsRenameHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel_id: z.string().meta({ description: 'The channel to rename.' }),
    name: z.string(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response of admin.conversations.rename' }),
})

export const postAdminConversationsRestrictAccessAddGroupHandler = defineHandler({
  form: z.object({
    channel_id: z.string().meta({ description: 'The channel to link this group to.' }),
    group_id: z
      .string()
      .meta({
        description:
          'The [IDP Group](https://slack.com/help/articles/115001435788-Connect-identity-provider-groups-to-your-Enterprise-Grid-org) ID to be an allowlist for the private channel.',
      }),
    team_id: z
      .string()
      .meta({
        description:
          'The workspace where the channel exists. This argument is required for channels only tied to one workspace, and optional for channels that are shared across an organization.',
      })
      .exactOptional(),
    token: z
      .string()
      .meta({ description: 'Authentication token. Requires scope: `admin.conversations:write`' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAdminConversationsRestrictAccessListGroupsHandler = defineHandler({
  query: z.object({
    token: z.string(),
    channel_id: z.string(),
    team_id: z.string().exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminConversationsRestrictAccessRemoveGroupHandler = defineHandler({
  form: z.object({
    channel_id: z.string().meta({ description: 'The channel to remove the linked group from.' }),
    group_id: z
      .string()
      .meta({
        description:
          'The [IDP Group](https://slack.com/help/articles/115001435788-Connect-identity-provider-groups-to-your-Enterprise-Grid-org) ID to remove from the private channel.',
      }),
    team_id: z
      .string()
      .meta({
        description:
          'The workspace where the channel exists. This argument is required for channels only tied to one workspace, and optional for channels that are shared across an organization.',
      }),
    token: z
      .string()
      .meta({ description: 'Authentication token. Requires scope: `admin.conversations:write`' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAdminConversationsSearchHandler = defineHandler({
  query: z.object({
    team_ids: z.string().exactOptional(),
    query: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    search_channel_types: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    sort_dir: z.string().exactOptional(),
  }),
  header: z.object({ token: z.string() }),
  response: z
    .strictObject({ channels: z.array(ObjsChannelSchema), next_cursor: z.string() })
    .meta({ description: 'Schema for successful response of admin.conversations.search' }),
})

export const postAdminConversationsSetConversationPrefsHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel_id: z.string().meta({ description: 'The channel to set the prefs for' }),
    prefs: z
      .string()
      .meta({ description: 'The prefs for this channel in a stringified JSON format.' }),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({
      description: 'Schema for successful response of admin.conversations.setConversationPrefs',
    }),
})

export const postAdminConversationsSetTeamsHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel_id: z
      .string()
      .meta({ description: 'The encoded `channel_id` to add or remove to workspaces.' }),
    org_channel: z
      .stringbool()
      .meta({ description: 'True if channel has to be converted to an org channel' })
      .exactOptional(),
    target_team_ids: z
      .string()
      .meta({
        description:
          'A comma-separated list of workspaces to which the channel should be shared. Not required if the channel is being shared org-wide.',
      })
      .exactOptional(),
    team_id: z
      .string()
      .meta({
        description:
          'The workspace to which the channel belongs. Omit this argument if the channel is a cross-workspace shared channel.',
      })
      .exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminConversationsUnarchiveHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({ channel_id: z.string().meta({ description: 'The channel to unarchive.' }) }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response of admin.conversations.unarchive' }),
})

export const postAdminEmojiAddHandler = defineHandler({
  form: z.object({
    name: z
      .string()
      .meta({
        description:
          'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      }),
    token: z
      .string()
      .meta({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
    url: z
      .string()
      .meta({
        description:
          'The URL of a file to use as an image for the emoji. Square images under 128KB and with transparent backgrounds work best.',
      }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminEmojiAddAliasHandler = defineHandler({
  form: z.object({
    alias_for: z.string().meta({ description: 'The alias of the emoji.' }),
    name: z
      .string()
      .meta({
        description:
          'The name of the emoji to be aliased. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      }),
    token: z
      .string()
      .meta({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAdminEmojiListHandler = defineHandler({
  query: z.object({
    token: z.string(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminEmojiRemoveHandler = defineHandler({
  form: z.object({
    name: z
      .string()
      .meta({
        description:
          'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      }),
    token: z
      .string()
      .meta({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminEmojiRenameHandler = defineHandler({
  form: z.object({
    name: z
      .string()
      .meta({
        description:
          'The name of the emoji to be renamed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      }),
    new_name: z.string().meta({ description: 'The new name of the emoji.' }),
    token: z
      .string()
      .meta({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminInviteRequestsApproveHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    invite_request_id: z.string().meta({ description: 'ID of the request to invite.' }),
    team_id: z
      .string()
      .meta({ description: 'ID for the workspace where the invite request was made.' })
      .exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAdminInviteRequestsApprovedListHandler = defineHandler({
  query: z.object({
    team_id: z.string().exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAdminInviteRequestsDeniedListHandler = defineHandler({
  query: z.object({
    team_id: z.string().exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminInviteRequestsDenyHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    invite_request_id: z.string().meta({ description: 'ID of the request to invite.' }),
    team_id: z
      .string()
      .meta({ description: 'ID for the workspace where the invite request was made.' })
      .exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAdminInviteRequestsListHandler = defineHandler({
  query: z.object({
    team_id: z.string().exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAdminTeamsAdminsListHandler = defineHandler({
  query: z.object({
    token: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    team_id: z.string(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminTeamsCreateHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    team_description: z.string().meta({ description: 'Description for the team.' }).exactOptional(),
    team_discoverability: z
      .string()
      .meta({
        description:
          "Who can join the team. A team's discoverability can be `open`, `closed`, `invite_only`, or `unlisted`.",
      })
      .exactOptional(),
    team_domain: z.string().meta({ description: 'Team domain (for example, slacksoftballteam).' }),
    team_name: z.string().meta({ description: 'Team name (for example, Slack Softball Team).' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAdminTeamsListHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  header: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAdminTeamsOwnersListHandler = defineHandler({
  query: z.object({
    token: z.string(),
    team_id: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAdminTeamsSettingsInfoHandler = defineHandler({
  query: z.object({ team_id: z.string() }),
  header: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminTeamsSettingsSetDefaultChannelsHandler = defineHandler({
  form: z.object({
    channel_ids: z.string().meta({ description: 'An array of channel IDs.' }),
    team_id: z
      .string()
      .meta({ description: 'ID for the workspace to set the default channel for.' }),
    token: z
      .string()
      .meta({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminTeamsSettingsSetDescriptionHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    description: z.string().meta({ description: 'The new description for the workspace.' }),
    team_id: z.string().meta({ description: 'ID for the workspace to set the description for.' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminTeamsSettingsSetDiscoverabilityHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    discoverability: z
      .string()
      .meta({
        description:
          "This workspace's discovery setting. It must be set to one of `open`, `invite_only`, `closed`, or `unlisted`.",
      }),
    team_id: z.string().meta({ description: 'The ID of the workspace to set discoverability on.' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminTeamsSettingsSetIconHandler = defineHandler({
  form: z.object({
    image_url: z.string().meta({ description: 'Image URL for the icon' }),
    team_id: z.string().meta({ description: 'ID for the workspace to set the icon for.' }),
    token: z
      .string()
      .meta({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminTeamsSettingsSetNameHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    name: z.string().meta({ description: 'The new name of the workspace.' }),
    team_id: z.string().meta({ description: 'ID for the workspace to set the name for.' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminUsergroupsAddChannelsHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel_ids: z.string().meta({ description: 'Comma separated string of channel IDs.' }),
    team_id: z
      .string()
      .meta({ description: 'The workspace to add default channels in.' })
      .exactOptional(),
    usergroup_id: z
      .string()
      .meta({ description: 'ID of the IDP group to add default channels for.' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminUsergroupsAddTeamsHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    auto_provision: z
      .stringbool()
      .meta({
        description:
          'When `true`, this method automatically creates new workspace accounts for the IDP group members.',
      })
      .exactOptional(),
    team_ids: z
      .string()
      .meta({
        description:
          'A comma separated list of encoded team (workspace) IDs. Each workspace *MUST* belong to the organization associated with the token.',
      }),
    usergroup_id: z.string().meta({ description: 'An encoded usergroup (IDP Group) ID.' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAdminUsergroupsListChannelsHandler = defineHandler({
  query: z.object({
    usergroup_id: z.string(),
    team_id: z.string().exactOptional(),
    include_num_members: z.stringbool().exactOptional(),
  }),
  header: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminUsergroupsRemoveChannelsHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel_ids: z.string().meta({ description: 'Comma-separated string of channel IDs' }),
    usergroup_id: z.string().meta({ description: 'ID of the IDP Group' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminUsersAssignHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel_ids: z
      .string()
      .meta({
        description: 'Comma separated values of channel IDs to add user in the new workspace.',
      })
      .exactOptional(),
    is_restricted: z
      .stringbool()
      .meta({ description: 'True if user should be added to the workspace as a guest.' })
      .exactOptional(),
    is_ultra_restricted: z
      .stringbool()
      .meta({
        description: 'True if user should be added to the workspace as a single-channel guest.',
      })
      .exactOptional(),
    team_id: z.string().meta({ description: 'The ID (`T1234`) of the workspace.' }),
    user_id: z.string().meta({ description: 'The ID of the user to add to the workspace.' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminUsersInviteHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel_ids: z
      .string()
      .meta({
        description:
          'A comma-separated list of `channel_id`s for this user to join. At least one channel is required.',
      }),
    custom_message: z
      .string()
      .meta({ description: 'An optional message to send to the user in the invite email.' })
      .exactOptional(),
    email: z.string().meta({ description: 'The email address of the person to invite.' }),
    guest_expiration_ts: z
      .string()
      .meta({
        description:
          'Timestamp when guest account should be disabled. Only include this timestamp if you are inviting a guest user and you want their account to expire on a certain date.',
      })
      .exactOptional(),
    is_restricted: z
      .stringbool()
      .meta({ description: 'Is this user a multi-channel guest user? (default: false)' })
      .exactOptional(),
    is_ultra_restricted: z
      .stringbool()
      .meta({ description: 'Is this user a single channel guest user? (default: false)' })
      .exactOptional(),
    real_name: z.string().meta({ description: 'Full name of the user.' }).exactOptional(),
    resend: z
      .stringbool()
      .meta({
        description:
          'Allow this invite to be resent in the future if a user has not signed up yet. (default: false)',
      })
      .exactOptional(),
    team_id: z.string().meta({ description: 'The ID (`T1234`) of the workspace.' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAdminUsersListHandler = defineHandler({
  query: z.object({
    team_id: z.string(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminUsersRemoveHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    team_id: z.string().meta({ description: 'The ID (`T1234`) of the workspace.' }),
    user_id: z.string().meta({ description: 'The ID of the user to remove.' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminUsersSessionInvalidateHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    session_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    team_id: z.string().meta({ description: 'ID of the team that the session belongs to' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminUsersSessionResetHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    mobile_only: z
      .stringbool()
      .meta({ description: 'Only expire mobile sessions (default: false)' })
      .exactOptional(),
    user_id: z.string().meta({ description: 'The ID of the user to wipe sessions for' }),
    web_only: z
      .stringbool()
      .meta({ description: 'Only expire web sessions (default: false)' })
      .exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminUsersSetAdminHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    team_id: z.string().meta({ description: 'The ID (`T1234`) of the workspace.' }),
    user_id: z.string().meta({ description: 'The ID of the user to designate as an admin.' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminUsersSetExpirationHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    expiration_ts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Timestamp when guest account should be disabled.' }),
    team_id: z.string().meta({ description: 'The ID (`T1234`) of the workspace.' }),
    user_id: z.string().meta({ description: 'The ID of the user to set an expiration for.' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminUsersSetOwnerHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    team_id: z.string().meta({ description: 'The ID (`T1234`) of the workspace.' }),
    user_id: z.string().meta({ description: 'Id of the user to promote to owner.' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postAdminUsersSetRegularHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    team_id: z.string().meta({ description: 'The ID (`T1234`) of the workspace.' }),
    user_id: z.string().meta({ description: 'The ID of the user to designate as a regular user.' }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getApiTestHandler = defineHandler({
  query: z.object({ error: z.string().exactOptional(), foo: z.string().exactOptional() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) => ['ok'].includes(key) || z.object({}).safeParse(value).success,
      ),
    )
    .meta({ description: 'Schema for successful response api.test method' }),
})

export const getAppsEventAuthorizationsListHandler = defineHandler({
  query: z.object({
    event_context: z.string(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAppsPermissionsInfoHandler = defineHandler({
  query: z.object({ token: z.string().exactOptional() }),
  response: z
    .strictObject({
      info: z.object({
        app_home: z.object({
          resources: ObjsResourcesSchema.exactOptional(),
          scopes: ObjsScopesSchema.exactOptional(),
        }),
        channel: z.object({
          resources: ObjsResourcesSchema.exactOptional(),
          scopes: ObjsScopesSchema.exactOptional(),
        }),
        group: z.object({
          resources: ObjsResourcesSchema.exactOptional(),
          scopes: ObjsScopesSchema.exactOptional(),
        }),
        im: z.object({
          resources: ObjsResourcesSchema.exactOptional(),
          scopes: ObjsScopesSchema.exactOptional(),
        }),
        mpim: z.object({
          resources: ObjsResourcesSchema.exactOptional(),
          scopes: ObjsScopesSchema.exactOptional(),
        }),
        team: z.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
      }),
      ok: DefsOkTrueSchema,
    })
    .meta({ description: 'Schema for successful response from apps.permissions.info method' }),
})

export const getAppsPermissionsRequestHandler = defineHandler({
  query: z.object({ token: z.string(), scopes: z.string(), trigger_id: z.string() }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from apps.permissions.request method' }),
})

export const getAppsPermissionsResourcesListHandler = defineHandler({
  query: z.object({
    token: z.string(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .looseObject({
      ok: DefsOkTrueSchema,
      resources: z.array(
        z.object({ id: z.string().exactOptional(), type: z.string().exactOptional() }),
      ),
      response_metadata: z.strictObject({ next_cursor: z.string() }).exactOptional(),
    })
    .meta({ description: 'Schema for successful response apps.permissions.resources.list method' }),
})

export const getAppsPermissionsScopesListHandler = defineHandler({
  query: z.object({ token: z.string() }),
  response: z
    .looseObject({
      ok: DefsOkTrueSchema,
      scopes: z.looseObject({
        app_home: ObjsScopesSchema.exactOptional(),
        channel: ObjsScopesSchema.exactOptional(),
        group: ObjsScopesSchema.exactOptional(),
        im: ObjsScopesSchema.exactOptional(),
        mpim: ObjsScopesSchema.exactOptional(),
        team: ObjsScopesSchema.exactOptional(),
        user: ObjsScopesSchema.exactOptional(),
      }),
    })
    .meta({ description: 'Schema for successful response api.permissions.scopes.list method' }),
})

export const getAppsPermissionsUsersListHandler = defineHandler({
  query: z.object({
    token: z.string(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAppsPermissionsUsersRequestHandler = defineHandler({
  query: z.object({
    token: z.string(),
    scopes: z.string(),
    trigger_id: z.string(),
    user: z.string(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getAppsUninstallHandler = defineHandler({
  query: z.object({
    token: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from apps.uninstall method' }),
})

export const getAuthRevokeHandler = defineHandler({
  query: z.object({ token: z.string(), test: z.stringbool().exactOptional() }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema, revoked: z.boolean() })
    .meta({ description: 'Schema for successful response from auth.revoke method' }),
})

export const getAuthTestHandler = defineHandler({
  header: z.object({ token: z.string() }),
  response: z
    .strictObject({
      bot_id: DefsBotIdSchema.exactOptional(),
      is_enterprise_install: z.boolean().exactOptional(),
      ok: DefsOkTrueSchema,
      team: z.string(),
      team_id: DefsTeamSchema,
      url: z.string(),
      user: z.string(),
      user_id: DefsUserIdSchema,
    })
    .meta({ description: 'Schema for successful response auth.test method' }),
})

export const getBotsInfoHandler = defineHandler({
  query: z.object({ token: z.string(), bot: z.string().exactOptional() }),
  response: z
    .strictObject({
      bot: z.strictObject({
        app_id: DefsAppIdSchema,
        deleted: z.boolean(),
        icons: z.strictObject({ image_36: z.url(), image_48: z.url(), image_72: z.url() }),
        id: DefsBotIdSchema,
        name: z.string(),
        updated: z.int(),
        user_id: DefsUserIdSchema.exactOptional(),
      }),
      ok: DefsOkTrueSchema,
    })
    .meta({ description: 'Schema for successful response from bots.info method' }),
})

export const postCallsAddHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    created_by: z
      .string()
      .meta({
        description:
          'The valid Slack user ID of the user who created this Call. When this method is called with a user token, the `created_by` field is optional and defaults to the authed user of the token. Otherwise, the field is required.',
      })
      .exactOptional(),
    date_start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Call start time in UTC UNIX timestamp format' })
      .exactOptional(),
    desktop_app_join_url: z
      .string()
      .meta({
        description:
          'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
      })
      .exactOptional(),
    external_display_id: z
      .string()
      .meta({
        description:
          'An optional, human-readable ID supplied by the 3rd-party Call provider. If supplied, this ID will be displayed in the Call object.',
      })
      .exactOptional(),
    external_unique_id: z
      .string()
      .meta({
        description:
          'An ID supplied by the 3rd-party Call provider. It must be unique across all Calls from that service.',
      }),
    join_url: z.string().meta({ description: 'The URL required for a client to join the Call.' }),
    title: z.string().meta({ description: 'The name of the Call.' }).exactOptional(),
    users: z
      .string()
      .meta({
        description:
          'The list of users to register as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
      })
      .exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postCallsEndHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    duration: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Call duration in seconds' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          '`id` returned when registering the call using the [`calls.add`](/methods/calls.add) method.',
      }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getCallsInfoHandler = defineHandler({
  query: z.object({ id: z.string() }),
  header: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postCallsParticipantsAddHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    id: z
      .string()
      .meta({ description: '`id` returned by the [`calls.add`](/methods/calls.add) method.' }),
    users: z
      .string()
      .meta({
        description:
          'The list of users to add as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
      }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postCallsParticipantsRemoveHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    id: z
      .string()
      .meta({ description: '`id` returned by the [`calls.add`](/methods/calls.add) method.' }),
    users: z
      .string()
      .meta({
        description:
          'The list of users to remove as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
      }),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postCallsUpdateHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    desktop_app_join_url: z
      .string()
      .meta({
        description:
          'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: '`id` returned by the [`calls.add`](/methods/calls.add) method.' }),
    join_url: z
      .string()
      .meta({ description: 'The URL required for a client to join the Call.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The name of the Call.' }).exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postChatDeleteHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    as_user: z
      .stringbool()
      .meta({
        description:
          'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
      })
      .exactOptional(),
    channel: z
      .string()
      .meta({ description: 'Channel containing the message to be deleted.' })
      .exactOptional(),
    ts: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Timestamp of the message to be deleted.' })
      .exactOptional(),
  }),
  response: z
    .strictObject({ channel: DefsChannelSchema, ok: DefsOkTrueSchema, ts: DefsTsSchema })
    .meta({ description: 'Schema for successful response of chat.delete method' }),
})

export const postChatDeleteScheduledMessageHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    as_user: z
      .stringbool()
      .meta({
        description:
          'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
      })
      .exactOptional(),
    channel: z.string().meta({ description: 'The channel the scheduled_message is posting to' }),
    scheduled_message_id: z
      .string()
      .meta({ description: '`scheduled_message_id` returned from call to chat.scheduleMessage' }),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({
      description: 'Schema for successful response from chat.deleteScheduledMessage method',
    }),
})

export const getChatGetPermalinkHandler = defineHandler({
  query: z.object({ token: z.string(), channel: z.string(), message_ts: z.string() }),
  response: z
    .strictObject({ channel: DefsChannelSchema, ok: DefsOkTrueSchema, permalink: z.url() })
    .meta({ description: 'Schema for successful response chat.getPermalink' }),
})

export const postChatMeMessageHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    channel: z
      .string()
      .meta({
        description:
          'Channel to send message to. Can be a public channel, private group or IM channel. Can be an encoded ID, or a name.',
      })
      .exactOptional(),
    text: z.string().meta({ description: 'Text of the message to send.' }).exactOptional(),
  }),
  response: z
    .strictObject({
      channel: DefsChannelSchema.exactOptional(),
      ok: DefsOkTrueSchema,
      ts: DefsTsSchema.exactOptional(),
    })
    .meta({ description: 'Schema for successful response from chat.meMessage method' }),
})

export const postChatPostEphemeralHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    as_user: z
      .stringbool()
      .meta({
        description:
          'Pass true to post the message as the authed user. Defaults to true if the chat:write:bot scope is not included. Otherwise, defaults to false.',
      })
      .exactOptional(),
    attachments: z
      .string()
      .meta({
        description:
          'A JSON-based array of structured attachments, presented as a URL-encoded string.',
      })
      .exactOptional(),
    blocks: z
      .string()
      .meta({
        description: 'A JSON-based array of structured blocks, presented as a URL-encoded string.',
      })
      .exactOptional(),
    channel: z
      .string()
      .meta({
        description:
          'Channel, private group, or IM channel to send message to. Can be an encoded ID, or a name.',
      }),
    icon_emoji: z
      .string()
      .meta({
        description:
          'Emoji to use as the icon for this message. Overrides `icon_url`. Must be used in conjunction with `as_user` set to `false`, otherwise ignored. See [authorship](#authorship) below.',
      })
      .exactOptional(),
    icon_url: z
      .string()
      .meta({
        description:
          'URL to an image to use as the icon for this message. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.',
      })
      .exactOptional(),
    link_names: z
      .stringbool()
      .meta({ description: 'Find and link channel names and usernames.' })
      .exactOptional(),
    parse: z
      .string()
      .meta({
        description:
          'Change how messages are treated. Defaults to `none`. See [below](#formatting).',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
      })
      .exactOptional(),
    thread_ts: z
      .string()
      .meta({
        description:
          "Provide another message's `ts` value to post this message in a thread. Avoid using a reply's `ts` value; use its parent's value instead. Ephemeral messages in threads are only shown if there is already an active thread.",
      })
      .exactOptional(),
    user: z
      .string()
      .meta({
        description:
          '`id` of the user who will receive the ephemeral message. The user should be in the channel specified by the `channel` argument.',
      }),
    username: z
      .string()
      .meta({
        description:
          "Set your bot's user name. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.",
      })
      .exactOptional(),
  }),
  response: z
    .strictObject({ message_ts: DefsTsSchema, ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from chat.postEphemeral method' }),
})

export const postChatPostMessageHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    as_user: z
      .string()
      .meta({
        description:
          'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [authorship](#authorship) below.',
      })
      .exactOptional(),
    attachments: z
      .string()
      .meta({
        description:
          'A JSON-based array of structured attachments, presented as a URL-encoded string.',
      })
      .exactOptional(),
    blocks: z
      .string()
      .meta({
        description: 'A JSON-based array of structured blocks, presented as a URL-encoded string.',
      })
      .exactOptional(),
    channel: z
      .string()
      .meta({
        description:
          'Channel, private group, or IM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
      }),
    icon_emoji: z
      .string()
      .meta({
        description:
          'Emoji to use as the icon for this message. Overrides `icon_url`. Must be used in conjunction with `as_user` set to `false`, otherwise ignored. See [authorship](#authorship) below.',
      })
      .exactOptional(),
    icon_url: z
      .string()
      .meta({
        description:
          'URL to an image to use as the icon for this message. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.',
      })
      .exactOptional(),
    link_names: z
      .stringbool()
      .meta({ description: 'Find and link channel names and usernames.' })
      .exactOptional(),
    mrkdwn: z
      .stringbool()
      .meta({
        description: 'Disable Slack markup parsing by setting to `false`. Enabled by default.',
      })
      .exactOptional(),
    parse: z
      .string()
      .meta({
        description:
          'Change how messages are treated. Defaults to `none`. See [below](#formatting).',
      })
      .exactOptional(),
    reply_broadcast: z
      .stringbool()
      .meta({
        description:
          'Used in conjunction with `thread_ts` and indicates whether reply should be made visible to everyone in the channel or conversation. Defaults to `false`.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
      })
      .exactOptional(),
    thread_ts: z
      .string()
      .meta({
        description:
          "Provide another message's `ts` value to make this message a reply. Avoid using a reply's `ts` value; use its parent instead.",
      })
      .exactOptional(),
    unfurl_links: z
      .stringbool()
      .meta({ description: 'Pass true to enable unfurling of primarily text-based content.' })
      .exactOptional(),
    unfurl_media: z
      .stringbool()
      .meta({ description: 'Pass false to disable unfurling of media content.' })
      .exactOptional(),
    username: z
      .string()
      .meta({
        description:
          "Set your bot's user name. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.",
      })
      .exactOptional(),
  }),
  response: z
    .strictObject({
      channel: DefsChannelSchema,
      message: ObjsMessageSchema,
      ok: DefsOkTrueSchema,
      ts: DefsTsSchema,
    })
    .meta({ description: 'Schema for successful response of chat.postMessage method' }),
})

export const postChatScheduleMessageHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    as_user: z
      .stringbool()
      .meta({
        description:
          'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [chat.postMessage](chat.postMessage#authorship).',
      })
      .exactOptional(),
    attachments: z
      .string()
      .meta({
        description:
          'A JSON-based array of structured attachments, presented as a URL-encoded string.',
      })
      .exactOptional(),
    blocks: z
      .string()
      .meta({
        description: 'A JSON-based array of structured blocks, presented as a URL-encoded string.',
      })
      .exactOptional(),
    channel: z
      .string()
      .meta({
        description:
          'Channel, private group, or DM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
      })
      .exactOptional(),
    link_names: z
      .stringbool()
      .meta({ description: 'Find and link channel names and usernames.' })
      .exactOptional(),
    parse: z
      .string()
      .meta({
        description:
          'Change how messages are treated. Defaults to `none`. See [chat.postMessage](chat.postMessage#formatting).',
      })
      .exactOptional(),
    post_at: z
      .string()
      .meta({ description: 'Unix EPOCH timestamp of time in future to send the message.' })
      .exactOptional(),
    reply_broadcast: z
      .stringbool()
      .meta({
        description:
          'Used in conjunction with `thread_ts` and indicates whether reply should be made visible to everyone in the channel or conversation. Defaults to `false`.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
      })
      .exactOptional(),
    thread_ts: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          "Provide another message's `ts` value to make this message a reply. Avoid using a reply's `ts` value; use its parent instead.",
      })
      .exactOptional(),
    unfurl_links: z
      .stringbool()
      .meta({ description: 'Pass true to enable unfurling of primarily text-based content.' })
      .exactOptional(),
    unfurl_media: z
      .stringbool()
      .meta({ description: 'Pass false to disable unfurling of media content.' })
      .exactOptional(),
  }),
  response: z
    .strictObject({
      channel: DefsChannelSchema,
      message: z.strictObject({
        bot_id: DefsBotIdSchema,
        bot_profile: ObjsBotProfileSchema.exactOptional(),
        team: DefsTeamSchema,
        text: z.string(),
        type: z.string(),
        user: DefsUserIdSchema,
        username: z.string().exactOptional(),
      }),
      ok: DefsOkTrueSchema,
      post_at: z.int(),
      scheduled_message_id: z.string().regex(/^[Q][A-Z0-9]{8,}$/),
    })
    .meta({ description: 'Schema for successful response of chat.scheduleMessage method' }),
})

export const getChatScheduledMessagesListHandler = defineHandler({
  query: z.object({
    channel: z.string().exactOptional(),
    latest: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    oldest: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  header: z.object({ token: z.string().exactOptional() }),
  response: z
    .strictObject({
      ok: DefsOkTrueSchema,
      response_metadata: z.strictObject({ next_cursor: z.string() }),
      scheduled_messages: z.array(
        z.strictObject({
          channel_id: DefsChannelIdSchema,
          date_created: z.int(),
          id: z.string().regex(/^[Q][A-Z0-9]{8,}$/),
          post_at: z.int(),
          text: z.string().exactOptional(),
        }),
      ),
    })
    .meta({
      description: 'Schema for successful response from chat.scheduledMessages.list method',
    }),
})

export const postChatUnfurlHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel: z.string().meta({ description: 'Channel ID of the message' }),
    ts: z.string().meta({ description: 'Timestamp of the message to add unfurl behavior to.' }),
    unfurls: z
      .string()
      .meta({
        description:
          'URL-encoded JSON map with keys set to URLs featured in the the message, pointing to their unfurl blocks or message attachments.',
      })
      .exactOptional(),
    user_auth_message: z
      .string()
      .meta({
        description:
          'Provide a simply-formatted string to send as an ephemeral message to the user as invitation to authenticate further and enable full unfurling behavior',
      })
      .exactOptional(),
    user_auth_required: z
      .stringbool()
      .meta({
        description:
          'Set to `true` or `1` to indicate the user must install your Slack app to trigger unfurls for this domain',
      })
      .exactOptional(),
    user_auth_url: z
      .string()
      .meta({
        description:
          'Send users to this custom URL where they will complete authentication in your app to fully trigger unfurling. Value should be properly URL-encoded.',
      })
      .exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from chat.unfurl method' }),
})

export const postChatUpdateHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    as_user: z
      .string()
      .meta({
        description:
          'Pass true to update the message as the authed user. [Bot users](/bot-users) in this context are considered authed users.',
      })
      .exactOptional(),
    attachments: z
      .string()
      .meta({
        description:
          "A JSON-based array of structured attachments, presented as a URL-encoded string. This field is required when not presenting `text`. If you don't include this field, the message's previous `attachments` will be retained. To remove previous `attachments`, include an empty array for this field.",
      })
      .exactOptional(),
    blocks: z
      .string()
      .meta({
        description:
          "A JSON-based array of [structured blocks](/block-kit/building), presented as a URL-encoded string. If you don't include this field, the message's previous `blocks` will be retained. To remove previous `blocks`, include an empty array for this field.",
      })
      .exactOptional(),
    channel: z.string().meta({ description: 'Channel containing the message to be updated.' }),
    link_names: z
      .string()
      .meta({
        description:
          'Find and link channel names and usernames. Defaults to `none`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `none`.',
      })
      .exactOptional(),
    parse: z
      .string()
      .meta({
        description:
          'Change how messages are treated. Defaults to `client`, unlike `chat.postMessage`. Accepts either `none` or `full`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `client`.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          "New text for the message, using the [default formatting rules](/reference/surfaces/formatting). It's not required when presenting `blocks` or `attachments`.",
      })
      .exactOptional(),
    ts: z.string().meta({ description: 'Timestamp of the message to be updated.' }),
  }),
  response: z
    .strictObject({
      channel: z.string(),
      message: z.object({
        attachments: z.array(z.object({})).exactOptional(),
        blocks: z.object({}).exactOptional(),
        text: z.string(),
      }),
      ok: DefsOkTrueSchema,
      text: z.string(),
      ts: z.string(),
    })
    .meta({ description: 'Schema for successful response of chat.update method' }),
})

export const postConversationsArchiveHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    channel: z.string().meta({ description: 'ID of conversation to archive' }).exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response conversations.archive method' }),
})

export const postConversationsCloseHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    channel: z.string().meta({ description: 'Conversation to close.' }).exactOptional(),
  }),
  response: z
    .strictObject({
      already_closed: z.boolean().exactOptional(),
      no_op: z.boolean().exactOptional(),
      ok: DefsOkTrueSchema,
    })
    .meta({ description: 'Schema for successful response conversations.close method' }),
})

export const postConversationsCreateHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    is_private: z
      .stringbool()
      .meta({ description: 'Create a private channel instead of a public one' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the public or private channel to create' })
      .exactOptional(),
  }),
  response: z
    .strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response conversations.create method' }),
})

export const getConversationsHistoryHandler = defineHandler({
  query: z.object({
    token: z.string().exactOptional(),
    channel: z.string().exactOptional(),
    latest: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    oldest: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    inclusive: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z
    .strictObject({
      channel_actions_count: z.int(),
      channel_actions_ts: z.any(),
      has_more: z.boolean(),
      messages: z
        .array(ObjsMessageSchema)
        .min(1)
        .refine((val) => new Set(val).size === val.length),
      ok: DefsOkTrueSchema,
      pin_count: z.int(),
    })
    .meta({ description: 'Schema for successful response from conversations.history method' }),
})

export const getConversationsInfoHandler = defineHandler({
  query: z.object({
    token: z.string().exactOptional(),
    channel: z.string().exactOptional(),
    include_locale: z.stringbool().exactOptional(),
    include_num_members: z.stringbool().exactOptional(),
  }),
  response: z
    .strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response conversations.info' }),
})

export const postConversationsInviteHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    channel: z
      .string()
      .meta({ description: 'The ID of the public or private channel to invite user(s) to.' })
      .exactOptional(),
    users: z
      .string()
      .meta({ description: 'A comma separated list of user IDs. Up to 1000 users may be listed.' })
      .exactOptional(),
  }),
  response: z
    .strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from conversations.invite method' }),
})

export const postConversationsJoinHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    channel: z.string().meta({ description: 'ID of conversation to join' }).exactOptional(),
  }),
  response: z
    .strictObject({
      channel: ObjsConversationSchema,
      ok: DefsOkTrueSchema,
      response_metadata: z
        .object({
          warnings: z
            .array(z.string())
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        })
        .exactOptional(),
      warning: z.string().exactOptional(),
    })
    .meta({ description: 'Schema for successful response from conversations.join method' }),
})

export const postConversationsKickHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    channel: z
      .string()
      .meta({ description: 'ID of conversation to remove user from.' })
      .exactOptional(),
    user: z.string().meta({ description: 'User ID to be removed.' }).exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response conversations.kick method' }),
})

export const postConversationsLeaveHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    channel: z.string().meta({ description: 'Conversation to leave' }).exactOptional(),
  }),
  response: z
    .strictObject({ not_in_channel: z.literal(true).exactOptional(), ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from conversations.leave method' }),
})

export const getConversationsListHandler = defineHandler({
  query: z.object({
    token: z.string().exactOptional(),
    exclude_archived: z.stringbool().exactOptional(),
    types: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z
    .strictObject({
      channels: z.array(ObjsConversationSchema).refine((val) => new Set(val).size === val.length),
      ok: DefsOkTrueSchema,
      response_metadata: z.strictObject({ next_cursor: z.string() }).exactOptional(),
    })
    .meta({ description: 'Schema for successful response from conversations.list method' }),
})

export const postConversationsMarkHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    channel: z
      .string()
      .meta({ description: 'Channel or conversation to set the read cursor for.' })
      .exactOptional(),
    ts: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          'Unique identifier of message you want marked as most recently seen in this conversation.',
      })
      .exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response conversations.mark method' }),
})

export const getConversationsMembersHandler = defineHandler({
  query: z.object({
    token: z.string().exactOptional(),
    channel: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z
    .strictObject({
      members: z
        .array(DefsUserIdSchema)
        .min(1)
        .refine((val) => new Set(val).size === val.length),
      ok: DefsOkTrueSchema,
      response_metadata: z.strictObject({ next_cursor: z.string() }),
    })
    .meta({ description: 'Schema for successful response conversations.members method' }),
})

export const postConversationsOpenHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    channel: z
      .string()
      .meta({
        description:
          "Resume a conversation by supplying an `im` or `mpim`'s ID. Or provide the `users` field instead.",
      })
      .exactOptional(),
    return_im: z
      .stringbool()
      .meta({
        description: 'Boolean, indicates you want the full IM channel definition in the response.',
      })
      .exactOptional(),
    users: z
      .string()
      .meta({
        description:
          'Comma separated lists of users. If only one user is included, this creates a 1:1 DM.  The ordering of the users is preserved whenever a multi-person direct message is returned. Supply a `channel` when not supplying `users`.',
      })
      .exactOptional(),
  }),
  response: z
    .strictObject({
      already_open: z.boolean().exactOptional(),
      channel: z.any(),
      no_op: z.boolean().exactOptional(),
      ok: DefsOkTrueSchema,
    })
    .meta({
      description:
        'Schema for successful response from conversations.open method when opening channels, ims, mpims',
    }),
})

export const postConversationsRenameHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    channel: z.string().meta({ description: 'ID of conversation to rename' }).exactOptional(),
    name: z.string().meta({ description: 'New name for conversation.' }).exactOptional(),
  }),
  response: z
    .strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from conversations.rename method' }),
})

export const getConversationsRepliesHandler = defineHandler({
  query: z.object({
    token: z.string().exactOptional(),
    channel: z.string().exactOptional(),
    ts: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    latest: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    oldest: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    inclusive: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z
    .strictObject({
      has_more: z.boolean().exactOptional(),
      messages: z.array(z.any()),
      ok: DefsOkTrueSchema,
    })
    .meta({ description: 'Schema for successful response from conversations.replies method' }),
})

export const postConversationsSetPurposeHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    channel: z.string().meta({ description: 'Conversation to set the purpose of' }).exactOptional(),
    purpose: z.string().meta({ description: 'A new, specialer purpose' }).exactOptional(),
  }),
  response: z
    .strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from conversations.setPurpose method' }),
})

export const postConversationsSetTopicHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    channel: z.string().meta({ description: 'Conversation to set the topic of' }).exactOptional(),
    topic: z
      .string()
      .meta({ description: 'The new topic string. Does not support formatting or linkification.' })
      .exactOptional(),
  }),
  response: z
    .strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from conversations.setTopic method' }),
})

export const postConversationsUnarchiveHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    channel: z.string().meta({ description: 'ID of conversation to unarchive' }).exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from conversations.unarchive method' }),
})

export const getDialogOpenHandler = defineHandler({
  query: z.object({ dialog: z.string(), trigger_id: z.string() }),
  header: z.object({ token: z.string() }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from dialog.open method' }),
})

export const postDndEndDndHandler = defineHandler({
  header: z.object({ token: z.string() }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from dnd.endDnd method' }),
})

export const postDndEndSnoozeHandler = defineHandler({
  header: z.object({ token: z.string() }),
  response: z
    .strictObject({
      dnd_enabled: z.boolean(),
      next_dnd_end_ts: z.int(),
      next_dnd_start_ts: z.int(),
      ok: DefsOkTrueSchema,
      snooze_enabled: z.boolean(),
    })
    .meta({ description: 'Schema for successful response from dnd.endSnooze method' }),
})

export const getDndInfoHandler = defineHandler({
  query: z.object({ token: z.string().exactOptional(), user: z.string().exactOptional() }),
  response: z
    .strictObject({
      dnd_enabled: z.boolean(),
      next_dnd_end_ts: z.int(),
      next_dnd_start_ts: z.int(),
      ok: DefsOkTrueSchema,
      snooze_enabled: z.boolean().exactOptional(),
      snooze_endtime: z.int().exactOptional(),
      snooze_remaining: z.int().exactOptional(),
    })
    .meta({ description: 'Schema for successful response from dnd.info method' }),
})

export const postDndSetSnoozeHandler = defineHandler({
  form: z.object({
    num_minutes: z.string().meta({ description: 'Number of minutes, from now, to snooze until.' }),
    token: z.string().meta({ description: 'Authentication token. Requires scope: `dnd:write`' }),
  }),
  response: z
    .strictObject({
      ok: DefsOkTrueSchema,
      snooze_enabled: z.boolean(),
      snooze_endtime: z.int(),
      snooze_remaining: z.int(),
    })
    .meta({ description: 'Schema for successful response from dnd.setSnooze method' }),
})

export const getDndTeamInfoHandler = defineHandler({
  query: z.object({ token: z.string().exactOptional(), users: z.string().exactOptional() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getEmojiListHandler = defineHandler({
  query: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postFilesCommentsDeleteHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    file: z.string().meta({ description: 'File to delete a comment from.' }).exactOptional(),
    id: z.string().meta({ description: 'The comment to delete.' }).exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response files.comments.delete method' }),
})

export const postFilesDeleteHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    file: z.string().meta({ description: 'ID of file to delete.' }).exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response files.delete method' }),
})

export const getFilesInfoHandler = defineHandler({
  query: z.object({
    token: z.string().exactOptional(),
    file: z.string().exactOptional(),
    count: z.string().exactOptional(),
    page: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z
    .strictObject({
      comments: ObjsCommentsSchema,
      content_html: z.any().nullable().exactOptional(),
      editor: DefsUserIdSchema.exactOptional(),
      file: ObjsFileSchema,
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema.exactOptional(),
      response_metadata: ObjsResponseMetadataSchema.exactOptional(),
    })
    .meta({ description: 'Schema for successful response from files.info method' }),
})

export const getFilesListHandler = defineHandler({
  query: z.object({
    token: z.string().exactOptional(),
    user: z.string().exactOptional(),
    channel: z.string().exactOptional(),
    ts_from: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    ts_to: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    types: z.string().exactOptional(),
    count: z.string().exactOptional(),
    page: z.string().exactOptional(),
    show_files_hidden_by_limit: z.stringbool().exactOptional(),
  }),
  response: z
    .strictObject({
      files: z
        .array(ObjsFileSchema)
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema,
    })
    .meta({ description: 'Schema for successful response from files.list method' }),
})

export const postFilesRemoteAddHandler = defineHandler({
  form: z.object({
    external_id: z
      .string()
      .meta({ description: 'Creator defined GUID for the file.' })
      .exactOptional(),
    external_url: z.string().meta({ description: 'URL of the remote file.' }).exactOptional(),
    filetype: z.string().meta({ description: 'type of file' }).exactOptional(),
    indexable_file_contents: z
      .string()
      .meta({
        description:
          'A text file (txt, pdf, doc, etc.) containing textual search terms that are used to improve discovery of the remote file.',
      })
      .exactOptional(),
    preview_image: z
      .string()
      .meta({ description: 'Preview of the document via `multipart/form-data`.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the file being shared.' }).exactOptional(),
    token: z
      .string()
      .meta({ description: 'Authentication token. Requires scope: `remote_files:write`' })
      .exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getFilesRemoteInfoHandler = defineHandler({
  query: z.object({
    token: z.string().exactOptional(),
    file: z.string().exactOptional(),
    external_id: z.string().exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getFilesRemoteListHandler = defineHandler({
  query: z.object({
    token: z.string().exactOptional(),
    channel: z.string().exactOptional(),
    ts_from: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    ts_to: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postFilesRemoteRemoveHandler = defineHandler({
  form: z.object({
    external_id: z
      .string()
      .meta({ description: 'Creator defined GUID for the file.' })
      .exactOptional(),
    file: z.string().meta({ description: 'Specify a file by providing its ID.' }).exactOptional(),
    token: z
      .string()
      .meta({ description: 'Authentication token. Requires scope: `remote_files:write`' })
      .exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getFilesRemoteShareHandler = defineHandler({
  query: z.object({
    token: z.string().exactOptional(),
    file: z.string().exactOptional(),
    external_id: z.string().exactOptional(),
    channels: z.string().exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postFilesRemoteUpdateHandler = defineHandler({
  form: z.object({
    external_id: z
      .string()
      .meta({ description: 'Creator defined GUID for the file.' })
      .exactOptional(),
    external_url: z.string().meta({ description: 'URL of the remote file.' }).exactOptional(),
    file: z.string().meta({ description: 'Specify a file by providing its ID.' }).exactOptional(),
    filetype: z.string().meta({ description: 'type of file' }).exactOptional(),
    indexable_file_contents: z
      .string()
      .meta({
        description:
          'File containing contents that can be used to improve searchability for the remote file.',
      })
      .exactOptional(),
    preview_image: z
      .string()
      .meta({ description: 'Preview of the document via `multipart/form-data`.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the file being shared.' }).exactOptional(),
    token: z
      .string()
      .meta({ description: 'Authentication token. Requires scope: `remote_files:write`' })
      .exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postFilesRevokePublicURLHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({ file: z.string().meta({ description: 'File to revoke' }).exactOptional() }),
  response: z
    .strictObject({ file: ObjsFileSchema, ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from files.revokePublicURL method' }),
})

export const postFilesSharedPublicURLHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({ file: z.string().meta({ description: 'File to share' }).exactOptional() }),
  response: z
    .strictObject({ file: ObjsFileSchema, ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from files.sharedPublicURL method' }),
})

export const postFilesUploadHandler = defineHandler({
  form: z.object({
    channels: z
      .string()
      .meta({
        description: 'Comma-separated list of channel names or IDs where the file will be shared.',
      })
      .exactOptional(),
    content: z
      .string()
      .meta({
        description:
          'File contents via a POST variable. If omitting this parameter, you must provide a `file`.',
      })
      .exactOptional(),
    file: z
      .string()
      .meta({
        description:
          'File contents via `multipart/form-data`. If omitting this parameter, you must submit `content`.',
      })
      .exactOptional(),
    filename: z.string().meta({ description: 'Filename of file.' }).exactOptional(),
    filetype: z
      .string()
      .meta({ description: 'A [file type](/types/file#file_types) identifier.' })
      .exactOptional(),
    initial_comment: z
      .string()
      .meta({ description: 'The message text introducing the file in specified `channels`.' })
      .exactOptional(),
    thread_ts: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          "Provide another message's `ts` value to upload this file as a reply. Never use a reply's `ts` value; use its parent instead.",
      })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of file.' }).exactOptional(),
    token: z
      .string()
      .meta({ description: 'Authentication token. Requires scope: `files:write:user`' })
      .exactOptional(),
  }),
  response: z
    .strictObject({ file: ObjsFileSchema, ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response files.upload method' }),
})

export const getMigrationExchangeHandler = defineHandler({
  query: z.object({
    token: z.string(),
    users: z.string(),
    team_id: z.string().exactOptional(),
    to_old: z.stringbool().exactOptional(),
  }),
  response: z
    .looseObject({
      enterprise_id: z.string(),
      invalid_user_ids: z.array(z.string()).exactOptional(),
      ok: DefsOkTrueSchema,
      team_id: DefsTeamSchema,
      user_id_map: z.any().exactOptional(),
    })
    .meta({ description: 'Schema for successful response from migration.exchange method' }),
})

export const getOauthAccessHandler = defineHandler({
  query: z.object({
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    code: z.string().exactOptional(),
    redirect_uri: z.string().exactOptional(),
    single_channel: z.stringbool().exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getOauthTokenHandler = defineHandler({
  query: z.object({
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    code: z.string().exactOptional(),
    redirect_uri: z.string().exactOptional(),
    single_channel: z.stringbool().exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getOauthV2AccessHandler = defineHandler({
  query: z.object({
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    code: z.string(),
    redirect_uri: z.string().exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postPinsAddHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel: z.string().meta({ description: 'Channel to pin the item in.' }),
    timestamp: z.string().meta({ description: 'Timestamp of the message to pin.' }).exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from pins.add method' }),
})

export const getPinsListHandler = defineHandler({
  query: z.object({ token: z.string(), channel: z.string() }),
  response: z.any().meta({ description: 'Schema for successful response from pins.list method' }),
})

export const postPinsRemoveHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel: z.string().meta({ description: 'Channel where the item is pinned to.' }),
    timestamp: z
      .string()
      .meta({ description: 'Timestamp of the message to un-pin.' })
      .exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from pins.remove method' }),
})

export const postReactionsAddHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel: z
      .string()
      .meta({ description: 'Channel where the message to add reaction to was posted.' }),
    name: z.string().meta({ description: 'Reaction (emoji) name.' }),
    timestamp: z.string().meta({ description: 'Timestamp of the message to add reaction to.' }),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from reactions.add method' }),
})

export const getReactionsGetHandler = defineHandler({
  query: z.object({
    token: z.string(),
    channel: z.string().exactOptional(),
    file: z.string().exactOptional(),
    file_comment: z.string().exactOptional(),
    full: z.stringbool().exactOptional(),
    timestamp: z.string().exactOptional(),
  }),
  response: z
    .object({})
    .meta({ description: 'Schema for successful response from reactions.get method' }),
})

export const getReactionsListHandler = defineHandler({
  query: z.object({
    token: z.string(),
    user: z.string().exactOptional(),
    full: z.stringbool().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .strictObject({
      items: z.array(z.any()),
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema.exactOptional(),
      response_metadata: ObjsResponseMetadataSchema.exactOptional(),
    })
    .meta({ description: 'Schema for successful response from reactions.list method' }),
})

export const postReactionsRemoveHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel: z
      .string()
      .meta({ description: 'Channel where the message to remove reaction from was posted.' })
      .exactOptional(),
    file: z.string().meta({ description: 'File to remove reaction from.' }).exactOptional(),
    file_comment: z
      .string()
      .meta({ description: 'File comment to remove reaction from.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Reaction (emoji) name.' }),
    timestamp: z
      .string()
      .meta({ description: 'Timestamp of the message to remove reaction from.' })
      .exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from reactions.remove method' }),
})

export const postRemindersAddHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    text: z.string().meta({ description: 'The content of the reminder' }),
    time: z
      .string()
      .meta({
        description:
          'When this reminder should happen: the Unix timestamp (up to five years from now), the number of seconds until the reminder (if within 24 hours), or a natural language description (Ex. "in 15 minutes," or "every Thursday")',
      }),
    user: z
      .string()
      .meta({
        description:
          'The user who will receive the reminder. If no user is specified, the reminder will go to user who created it.',
      })
      .exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema })
    .meta({ description: 'Schema for successful response from reminders.add method' }),
})

export const postRemindersCompleteHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    reminder: z
      .string()
      .meta({ description: 'The ID of the reminder to be marked as complete' })
      .exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from reminders.complete method' }),
})

export const postRemindersDeleteHandler = defineHandler({
  header: z.object({ token: z.string().exactOptional() }),
  form: z.object({
    reminder: z.string().meta({ description: 'The ID of the reminder' }).exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from reminders.delete method' }),
})

export const getRemindersInfoHandler = defineHandler({
  query: z.object({ token: z.string().exactOptional(), reminder: z.string().exactOptional() }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema })
    .meta({ description: 'Schema for successful response from reminders.info method' }),
})

export const getRemindersListHandler = defineHandler({
  query: z.object({ token: z.string().exactOptional() }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema, reminders: z.array(ObjsReminderSchema) })
    .meta({ description: 'Schema for successful response from reminders.list method' }),
})

export const getRtmConnectHandler = defineHandler({
  query: z.object({
    token: z.string(),
    batch_presence_aware: z.stringbool().exactOptional(),
    presence_sub: z.stringbool().exactOptional(),
  }),
  response: z
    .strictObject({
      ok: DefsOkTrueSchema,
      self: z.strictObject({ id: DefsUserIdSchema, name: z.string() }),
      team: z.strictObject({ domain: z.string(), id: DefsTeamSchema, name: z.string() }),
      url: z.url(),
    })
    .meta({ description: 'Schema for successful response from rtm.connect method' }),
})

export const getSearchMessagesHandler = defineHandler({
  query: z.object({
    token: z.string(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    highlight: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    query: z.string(),
    sort: z.string().exactOptional(),
    sort_dir: z.string().exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const postStarsAddHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel: z
      .string()
      .meta({
        description:
          'Channel to add star to, or channel where the message to add star to was posted (used with `timestamp`).',
      })
      .exactOptional(),
    file: z.string().meta({ description: 'File to add star to.' }).exactOptional(),
    file_comment: z.string().meta({ description: 'File comment to add star to.' }).exactOptional(),
    timestamp: z
      .string()
      .meta({ description: 'Timestamp of the message to add star to.' })
      .exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from stars.add method' }),
})

export const getStarsListHandler = defineHandler({
  query: z.object({
    token: z.string().exactOptional(),
    count: z.string().exactOptional(),
    page: z.string().exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z
    .strictObject({
      items: z.array(z.any()),
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema.exactOptional(),
    })
    .meta({ description: 'Schema for successful response from stars.list method' }),
})

export const postStarsRemoveHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channel: z
      .string()
      .meta({
        description:
          'Channel to remove star from, or channel where the message to remove star from was posted (used with `timestamp`).',
      })
      .exactOptional(),
    file: z.string().meta({ description: 'File to remove star from.' }).exactOptional(),
    file_comment: z
      .string()
      .meta({ description: 'File comment to remove star from.' })
      .exactOptional(),
    timestamp: z
      .string()
      .meta({ description: 'Timestamp of the message to remove star from.' })
      .exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from stars.remove method' }),
})

export const getTeamAccessLogsHandler = defineHandler({
  query: z.object({
    token: z.string(),
    before: z.string().exactOptional(),
    count: z.string().exactOptional(),
    page: z.string().exactOptional(),
  }),
  response: z
    .strictObject({
      logins: z
        .array(
          z.strictObject({
            count: z.int(),
            country: z.string().nullable(),
            date_first: z.int(),
            date_last: z.int(),
            ip: z.string().nullable(),
            isp: z.string().nullable(),
            region: z.string().nullable(),
            user_agent: z.string(),
            user_id: DefsUserIdSchema,
            username: z.string(),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema,
    })
    .meta({ description: 'Schema for successful response from team.accessLogs method' }),
})

export const getTeamBillableInfoHandler = defineHandler({
  query: z.object({ token: z.string(), user: z.string().exactOptional() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getTeamInfoHandler = defineHandler({
  query: z.object({ token: z.string(), team: z.string().exactOptional() }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema, team: ObjsTeamSchema })
    .meta({ description: 'Schema for successful response from team.info method' }),
})

export const getTeamIntegrationLogsHandler = defineHandler({
  query: z.object({
    token: z.string(),
    app_id: z.string().exactOptional(),
    change_type: z.string().exactOptional(),
    count: z.string().exactOptional(),
    page: z.string().exactOptional(),
    service_id: z.string().exactOptional(),
    user: z.string().exactOptional(),
  }),
  response: z
    .strictObject({
      logs: z
        .array(
          z.strictObject({
            admin_app_id: DefsAppIdSchema.exactOptional(),
            app_id: DefsAppIdSchema,
            app_type: z.string(),
            change_type: z.string(),
            channel: DefsChannelSchema.exactOptional(),
            date: z.string(),
            scope: z.string(),
            service_id: z.string().exactOptional(),
            service_type: z.string().exactOptional(),
            user_id: DefsUserIdSchema,
            user_name: z.string(),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema,
    })
    .meta({ description: 'Schema for successful response from team.integrationLogs method' }),
})

export const getTeamProfileGetHandler = defineHandler({
  query: z.object({ token: z.string(), visibility: z.string().exactOptional() }),
  response: z
    .strictObject({
      ok: DefsOkTrueSchema,
      profile: z.strictObject({
        fields: z
          .array(ObjsTeamProfileFieldSchema)
          .refine((val) => new Set(val).size === val.length),
      }),
    })
    .meta({ description: 'Schema for successful response from team.profile.get method' }),
})

export const postUsergroupsCreateHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channels: z
      .string()
      .meta({
        description:
          'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A short description of the User Group.' })
      .exactOptional(),
    handle: z
      .string()
      .meta({
        description: 'A mention handle. Must be unique among channels, users and User Groups.',
      })
      .exactOptional(),
    include_count: z
      .stringbool()
      .meta({ description: 'Include the number of users in each User Group.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'A name for the User Group. Must be unique among User Groups.' }),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema })
    .meta({ description: 'Schema for successful response from usergroups.create method' }),
})

export const postUsergroupsDisableHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    include_count: z
      .stringbool()
      .meta({ description: 'Include the number of users in the User Group.' })
      .exactOptional(),
    usergroup: z.string().meta({ description: 'The encoded ID of the User Group to disable.' }),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema })
    .meta({ description: 'Schema for successful response from usergroups.disable method' }),
})

export const postUsergroupsEnableHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    include_count: z
      .stringbool()
      .meta({ description: 'Include the number of users in the User Group.' })
      .exactOptional(),
    usergroup: z.string().meta({ description: 'The encoded ID of the User Group to enable.' }),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema })
    .meta({ description: 'Schema for successful response from usergroups.enable method' }),
})

export const getUsergroupsListHandler = defineHandler({
  query: z.object({
    include_users: z.stringbool().exactOptional(),
    token: z.string(),
    include_count: z.stringbool().exactOptional(),
    include_disabled: z.stringbool().exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema, usergroups: z.array(ObjsSubteamSchema) })
    .meta({ description: 'Schema for successful response from usergroups.list method' }),
})

export const postUsergroupsUpdateHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    channels: z
      .string()
      .meta({
        description:
          'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A short description of the User Group.' })
      .exactOptional(),
    handle: z
      .string()
      .meta({
        description: 'A mention handle. Must be unique among channels, users and User Groups.',
      })
      .exactOptional(),
    include_count: z
      .stringbool()
      .meta({ description: 'Include the number of users in the User Group.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'A name for the User Group. Must be unique among User Groups.' })
      .exactOptional(),
    usergroup: z.string().meta({ description: 'The encoded ID of the User Group to update.' }),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema })
    .meta({ description: 'Schema for successful response from usergroups.update method' }),
})

export const getUsergroupsUsersListHandler = defineHandler({
  query: z.object({
    token: z.string(),
    include_disabled: z.stringbool().exactOptional(),
    usergroup: z.string(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema, users: z.array(DefsUserIdSchema) })
    .meta({ description: 'Schema for successful response from usergroups.users.list method' }),
})

export const postUsergroupsUsersUpdateHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    include_count: z
      .stringbool()
      .meta({ description: 'Include the number of users in the User Group.' })
      .exactOptional(),
    usergroup: z.string().meta({ description: 'The encoded ID of the User Group to update.' }),
    users: z
      .string()
      .meta({
        description:
          'A comma separated string of encoded user IDs that represent the entire list of users for the User Group.',
      }),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema })
    .meta({ description: 'Schema for successful response from usergroups.users.update method' }),
})

export const getUsersConversationsHandler = defineHandler({
  query: z.object({
    token: z.string().exactOptional(),
    user: z.string().exactOptional(),
    types: z.string().exactOptional(),
    exclude_archived: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z
    .looseObject({
      channels: z.array(ObjsConversationSchema).refine((val) => new Set(val).size === val.length),
      ok: DefsOkTrueSchema,
      response_metadata: z.strictObject({ next_cursor: z.string() }).exactOptional(),
    })
    .meta({
      description:
        'Schema for successful response from users.conversations method. Returned conversation objects do not include `num_members` or `is_member`',
    }),
})

export const postUsersDeletePhotoHandler = defineHandler({
  form: z.object({
    token: z
      .string()
      .meta({ description: 'Authentication token. Requires scope: `users.profile:write`' }),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from users.deletePhoto method' }),
})

export const getUsersGetPresenceHandler = defineHandler({
  query: z.object({ token: z.string(), user: z.string().exactOptional() }),
  response: z
    .looseObject({
      auto_away: z.boolean().exactOptional(),
      connection_count: z.int().exactOptional(),
      last_activity: z.int().exactOptional(),
      manual_away: z.boolean().exactOptional(),
      ok: DefsOkTrueSchema,
      online: z.boolean().exactOptional(),
      presence: z.string(),
    })
    .meta({
      description:
        'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
    }),
})

export const getUsersIdentityHandler = defineHandler({
  query: z.object({ token: z.string().exactOptional() }),
  response: z
    .any()
    .meta({ description: 'Schema for successful response from users.identity method' }),
})

export const getUsersInfoHandler = defineHandler({
  query: z.object({
    token: z.string(),
    include_locale: z.stringbool().exactOptional(),
    user: z.string().exactOptional(),
  }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema, user: ObjsUserSchema })
    .meta({ description: 'Schema for successful response from users.info method' }),
})

export const getUsersListHandler = defineHandler({
  query: z.object({
    token: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    include_locale: z.stringbool().exactOptional(),
  }),
  response: z
    .strictObject({
      cache_ts: z.int(),
      members: z
        .array(ObjsUserSchema)
        .min(1)
        .refine((val) => new Set(val).size === val.length),
      ok: DefsOkTrueSchema,
      response_metadata: ObjsResponseMetadataSchema.exactOptional(),
    })
    .meta({ description: 'Schema for successful response from users.list method' }),
})

export const getUsersLookupByEmailHandler = defineHandler({
  query: z.object({ token: z.string(), email: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema, user: ObjsUserSchema })
    .meta({ description: 'Schema for successful response from users.lookupByEmail method' }),
})

export const getUsersProfileGetHandler = defineHandler({
  query: z.object({
    token: z.string(),
    include_labels: z.stringbool().exactOptional(),
    user: z.string().exactOptional(),
  }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema, profile: ObjsUserProfileSchema })
    .meta({ description: 'Schema for successful response from users.profile.get method' }),
})

export const postUsersProfileSetHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({
    name: z
      .string()
      .meta({ description: 'Name of a single key to set. Usable only if `profile` is not passed.' })
      .exactOptional(),
    profile: z
      .string()
      .meta({
        description:
          'Collection of key:value pairs presented as a URL-encoded JSON hash. At most 50 fields may be set. Each field name is limited to 255 characters.',
      })
      .exactOptional(),
    user: z
      .string()
      .meta({
        description:
          'ID of user to change. This argument may only be specified by team admins on paid teams.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'Value to set a single key to. Usable only if `profile` is not passed.',
      })
      .exactOptional(),
  }),
  response: z
    .strictObject({
      email_pending: z.email().exactOptional(),
      ok: DefsOkTrueSchema,
      profile: ObjsUserProfileSchema,
      username: z.string(),
    })
    .meta({ description: 'Schema for successful response from users.profile.set method' }),
})

export const postUsersSetActiveHandler = defineHandler({
  header: z.object({ token: z.string() }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from users.setActive method' }),
})

export const postUsersSetPhotoHandler = defineHandler({
  form: z.object({
    crop_w: z
      .string()
      .meta({ description: 'Width/height of crop box (always square)' })
      .exactOptional(),
    crop_x: z
      .string()
      .meta({ description: 'X coordinate of top-left corner of crop box' })
      .exactOptional(),
    crop_y: z
      .string()
      .meta({ description: 'Y coordinate of top-left corner of crop box' })
      .exactOptional(),
    image: z
      .string()
      .meta({ description: 'File contents via `multipart/form-data`.' })
      .exactOptional(),
    token: z
      .string()
      .meta({ description: 'Authentication token. Requires scope: `users.profile:write`' }),
  }),
  response: z
    .strictObject({
      ok: DefsOkTrueSchema,
      profile: z.strictObject({
        avatar_hash: z.string().regex(/^[0-9a-f]{12}$/),
        image_1024: z.url(),
        image_192: z.url(),
        image_24: z.url(),
        image_32: z.url(),
        image_48: z.url(),
        image_512: z.url(),
        image_72: z.url(),
        image_original: z.url(),
      }),
    })
    .meta({ description: 'Schema for successful response from users.setPhoto method' }),
})

export const postUsersSetPresenceHandler = defineHandler({
  header: z.object({ token: z.string() }),
  form: z.object({ presence: z.string().meta({ description: 'Either `auto` or `away`' }) }),
  response: z
    .strictObject({ ok: DefsOkTrueSchema })
    .meta({ description: 'Schema for successful response from users.setPresence method' }),
})

export const getViewsOpenHandler = defineHandler({
  query: z.object({ trigger_id: z.string(), view: z.string() }),
  header: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getViewsPublishHandler = defineHandler({
  query: z.object({ user_id: z.string(), view: z.string(), hash: z.string().exactOptional() }),
  header: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getViewsPushHandler = defineHandler({
  query: z.object({ trigger_id: z.string(), view: z.string() }),
  header: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getViewsUpdateHandler = defineHandler({
  query: z.object({
    view_id: z.string().exactOptional(),
    external_id: z.string().exactOptional(),
    view: z.string().exactOptional(),
    hash: z.string().exactOptional(),
  }),
  header: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getWorkflowsStepCompletedHandler = defineHandler({
  query: z.object({ workflow_step_execute_id: z.string(), outputs: z.string().exactOptional() }),
  header: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getWorkflowsStepFailedHandler = defineHandler({
  query: z.object({ workflow_step_execute_id: z.string(), error: z.string() }),
  header: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})

export const getWorkflowsUpdateStepHandler = defineHandler({
  query: z.object({
    workflow_step_edit_id: z.string(),
    inputs: z.string().exactOptional(),
    outputs: z.string().exactOptional(),
    step_name: z.string().exactOptional(),
    step_image_url: z.string().exactOptional(),
  }),
  header: z.object({ token: z.string() }),
  response: z
    .looseObject({ ok: DefsOkTrueSchema })
    .meta({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
})
