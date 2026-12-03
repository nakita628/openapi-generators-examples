import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BlocksSchema = v.pipe(
  v.array(v.looseObject({ type: v.string() })),
  v.description(
    "This is a very loose definition, in the future, we'll populate this with deeper schema in this definition namespace.",
  ),
)

export type Blocks = v.InferOutput<typeof BlocksSchema>

export const DefsAppIdSchema = v.pipe(v.string(), v.regex(/^A[A-Z0-9]{1,}$/))

export type DefsAppId = v.InferOutput<typeof DefsAppIdSchema>

export const DefsBotIdSchema = v.pipe(v.string(), v.regex(/^B[A-Z0-9]{8,}$/))

export type DefsBotId = v.InferOutput<typeof DefsBotIdSchema>

export const DefsChannelSchema = v.pipe(v.string(), v.regex(/^[CGD][A-Z0-9]{8,}$/))

export type DefsChannel = v.InferOutput<typeof DefsChannelSchema>

export const DefsChannelIdSchema = v.pipe(v.string(), v.regex(/^[C][A-Z0-9]{2,}$/))

export type DefsChannelId = v.InferOutput<typeof DefsChannelIdSchema>

export const DefsChannelNameSchema = v.string()

export type DefsChannelName = v.InferOutput<typeof DefsChannelNameSchema>

export const DefsCommentIdSchema = v.pipe(v.string(), v.regex(/^Fc[A-Z0-9]{8,}$/))

export type DefsCommentId = v.InferOutput<typeof DefsCommentIdSchema>

export const DefsDmIdSchema = v.pipe(v.string(), v.regex(/^[D][A-Z0-9]{8,}$/))

export type DefsDmId = v.InferOutput<typeof DefsDmIdSchema>

export const DefsEnterpriseIdSchema = v.pipe(v.string(), v.regex(/^[E][A-Z0-9]{8,}$/))

export type DefsEnterpriseId = v.InferOutput<typeof DefsEnterpriseIdSchema>

export const DefsEnterpriseNameSchema = v.string()

export type DefsEnterpriseName = v.InferOutput<typeof DefsEnterpriseNameSchema>

export const DefsEnterpriseUserIdSchema = v.pipe(v.string(), v.regex(/^[WU][A-Z0-9]{8,}$/))

export type DefsEnterpriseUserId = v.InferOutput<typeof DefsEnterpriseUserIdSchema>

export const DefsFileIdSchema = v.pipe(v.string(), v.regex(/^[F][A-Z0-9]{8,}$/))

export type DefsFileId = v.InferOutput<typeof DefsFileIdSchema>

export const DefsGroupIdSchema = v.pipe(v.string(), v.regex(/^[G][A-Z0-9]{8,}$/))

export type DefsGroupId = v.InferOutput<typeof DefsGroupIdSchema>

export const DefsOkFalseSchema = v.literal(false)

export type DefsOkFalse = v.InferOutput<typeof DefsOkFalseSchema>

export const DefsOkTrueSchema = v.literal(true)

export type DefsOkTrue = v.InferOutput<typeof DefsOkTrueSchema>

export const DefsOptionalAppIdSchema = v.pipe(v.string(), v.regex(/^(A[A-Z0-9]{1,})?$/))

export type DefsOptionalAppId = v.InferOutput<typeof DefsOptionalAppIdSchema>

export const DefsPinnedInfoSchema = v.partial(v.strictObject({}))

export type DefsPinnedInfo = v.InferOutput<typeof DefsPinnedInfoSchema>

export const DefsReminderIdSchema = v.pipe(v.string(), v.regex(/^Rm[A-Z0-9]{8,}$/))

export type DefsReminderId = v.InferOutput<typeof DefsReminderIdSchema>

export const DefsSubteamIdSchema = v.pipe(v.string(), v.regex(/^S[A-Z0-9]{2,}$/))

export type DefsSubteamId = v.InferOutput<typeof DefsSubteamIdSchema>

export const DefsTeamSchema = v.pipe(v.string(), v.regex(/^[T][A-Z0-9]{2,}$/))

export type DefsTeam = v.InferOutput<typeof DefsTeamSchema>

export const DefsTopicPurposeCreatorSchema = v.pipe(v.string(), v.regex(/^[UW][A-Z0-9]{8,}$|^$/))

export type DefsTopicPurposeCreator = v.InferOutput<typeof DefsTopicPurposeCreatorSchema>

export const DefsTsSchema = v.pipe(v.string(), v.regex(/^\d{10}\.\d{6}$/))

export type DefsTs = v.InferOutput<typeof DefsTsSchema>

export const DefsUserIdSchema = v.pipe(v.string(), v.regex(/^[UW][A-Z0-9]{2,}$/))

export type DefsUserId = v.InferOutput<typeof DefsUserIdSchema>

export const DefsWorkspaceIdSchema = v.pipe(v.string(), v.regex(/^[TE][A-Z0-9]{8,}$/))

export type DefsWorkspaceId = v.InferOutput<typeof DefsWorkspaceIdSchema>

export const ObjsBotProfileSchema = v.strictObject({
  app_id: DefsAppIdSchema,
  deleted: v.boolean(),
  icons: v.strictObject({
    image_36: v.pipe(v.string(), v.url()),
    image_48: v.pipe(v.string(), v.url()),
    image_72: v.pipe(v.string(), v.url()),
  }),
  id: DefsBotIdSchema,
  name: v.string(),
  team_id: DefsTeamSchema,
  updated: v.pipe(v.number(), v.integer()),
})

export type ObjsBotProfile = v.InferOutput<typeof ObjsBotProfileSchema>

export const ObjsReactionSchema = v.looseObject({
  count: v.pipe(v.number(), v.integer()),
  name: v.string(),
  users: v.array(DefsUserIdSchema),
})

export type ObjsReaction = v.InferOutput<typeof ObjsReactionSchema>

export const ObjsCommentSchema = v.strictObject({
  comment: v.string(),
  created: v.pipe(v.number(), v.integer()),
  id: DefsCommentIdSchema,
  is_intro: v.boolean(),
  is_starred: v.optional(v.boolean()),
  num_stars: v.optional(v.pipe(v.number(), v.integer())),
  pinned_info: v.optional(DefsPinnedInfoSchema),
  pinned_to: v.optional(v.array(DefsChannelSchema)),
  reactions: v.optional(v.array(ObjsReactionSchema)),
  timestamp: v.pipe(v.number(), v.integer()),
  user: DefsUserIdSchema,
})

export type ObjsComment = v.InferOutput<typeof ObjsCommentSchema>

export const ObjsFileSchema = v.partial(
  v.strictObject({
    channels: v.pipe(
      v.array(DefsChannelIdSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
    comments_count: v.pipe(v.number(), v.integer()),
    created: v.pipe(v.number(), v.integer()),
    date_delete: v.pipe(v.number(), v.integer()),
    display_as_bot: v.boolean(),
    editable: v.boolean(),
    editor: DefsUserIdSchema,
    external_id: v.string(),
    external_type: v.string(),
    external_url: v.pipe(v.string(), v.url()),
    filetype: v.string(),
    groups: v.pipe(
      v.array(DefsGroupIdSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
    has_rich_preview: v.boolean(),
    id: DefsFileIdSchema,
    image_exif_rotation: v.pipe(v.number(), v.integer()),
    ims: v.pipe(
      v.array(DefsDmIdSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
    is_external: v.boolean(),
    is_public: v.boolean(),
    is_starred: v.boolean(),
    is_tombstoned: v.boolean(),
    last_editor: DefsUserIdSchema,
    mimetype: v.string(),
    mode: v.string(),
    name: v.string(),
    non_owner_editable: v.boolean(),
    num_stars: v.pipe(v.number(), v.integer()),
    original_h: v.pipe(v.number(), v.integer()),
    original_w: v.pipe(v.number(), v.integer()),
    permalink: v.pipe(v.string(), v.url()),
    permalink_public: v.pipe(v.string(), v.url()),
    pinned_info: DefsPinnedInfoSchema,
    pinned_to: v.array(DefsChannelSchema),
    pretty_type: v.string(),
    preview: v.string(),
    public_url_shared: v.boolean(),
    reactions: v.array(ObjsReactionSchema),
    shares: v.partial(v.strictObject({ private: v.any(), public: v.any() })),
    size: v.pipe(v.number(), v.integer()),
    source_team: DefsTeamSchema,
    state: v.string(),
    thumb_1024: v.pipe(v.string(), v.url()),
    thumb_1024_h: v.pipe(v.number(), v.integer()),
    thumb_1024_w: v.pipe(v.number(), v.integer()),
    thumb_160: v.pipe(v.string(), v.url()),
    thumb_360: v.pipe(v.string(), v.url()),
    thumb_360_h: v.pipe(v.number(), v.integer()),
    thumb_360_w: v.pipe(v.number(), v.integer()),
    thumb_480: v.pipe(v.string(), v.url()),
    thumb_480_h: v.pipe(v.number(), v.integer()),
    thumb_480_w: v.pipe(v.number(), v.integer()),
    thumb_64: v.pipe(v.string(), v.url()),
    thumb_720: v.pipe(v.string(), v.url()),
    thumb_720_h: v.pipe(v.number(), v.integer()),
    thumb_720_w: v.pipe(v.number(), v.integer()),
    thumb_80: v.pipe(v.string(), v.url()),
    thumb_800: v.pipe(v.string(), v.url()),
    thumb_800_h: v.pipe(v.number(), v.integer()),
    thumb_800_w: v.pipe(v.number(), v.integer()),
    thumb_960: v.pipe(v.string(), v.url()),
    thumb_960_h: v.pipe(v.number(), v.integer()),
    thumb_960_w: v.pipe(v.number(), v.integer()),
    thumb_tiny: v.string(),
    timestamp: v.pipe(v.number(), v.integer()),
    title: v.string(),
    updated: v.pipe(v.number(), v.integer()),
    url_private: v.pipe(v.string(), v.url()),
    url_private_download: v.pipe(v.string(), v.url()),
    user: v.string(),
    user_team: DefsTeamSchema,
    username: v.string(),
  }),
)

export type ObjsFile = v.InferOutput<typeof ObjsFileSchema>

export const ObjsUserProfileShortSchema = v.strictObject({
  avatar_hash: v.string(),
  display_name: v.string(),
  display_name_normalized: v.optional(v.string()),
  first_name: v.nullable(v.string()),
  image_72: v.pipe(v.string(), v.url()),
  is_restricted: v.boolean(),
  is_ultra_restricted: v.boolean(),
  name: v.string(),
  real_name: v.string(),
  real_name_normalized: v.optional(v.string()),
  team: DefsWorkspaceIdSchema,
})

export type ObjsUserProfileShort = v.InferOutput<typeof ObjsUserProfileShortSchema>

export const ObjsMessageSchema = v.strictObject({
  attachments: v.optional(
    v.pipe(
      v.array(
        v.strictObject({
          fallback: v.optional(v.string()),
          id: v.pipe(v.number(), v.integer()),
          image_bytes: v.optional(v.pipe(v.number(), v.integer())),
          image_height: v.optional(v.pipe(v.number(), v.integer())),
          image_url: v.optional(v.string()),
          image_width: v.optional(v.pipe(v.number(), v.integer())),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  blocks: v.optional(BlocksSchema),
  bot_id: v.optional(v.any()),
  bot_profile: v.optional(ObjsBotProfileSchema),
  client_msg_id: v.optional(v.string()),
  comment: v.optional(ObjsCommentSchema),
  display_as_bot: v.optional(v.boolean()),
  file: v.optional(ObjsFileSchema),
  files: v.optional(
    v.pipe(
      v.array(ObjsFileSchema),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  icons: v.optional(
    v.partial(v.strictObject({ emoji: v.string(), image_64: v.pipe(v.string(), v.url()) })),
  ),
  inviter: v.optional(DefsUserIdSchema),
  is_delayed_message: v.optional(v.boolean()),
  is_intro: v.optional(v.boolean()),
  is_starred: v.optional(v.boolean()),
  last_read: v.optional(DefsTsSchema),
  latest_reply: v.optional(DefsTsSchema),
  name: v.optional(v.string()),
  old_name: v.optional(v.string()),
  parent_user_id: v.optional(DefsUserIdSchema),
  permalink: v.optional(v.pipe(v.string(), v.url())),
  pinned_to: v.optional(v.array(DefsChannelSchema)),
  purpose: v.optional(v.string()),
  reactions: v.optional(v.array(ObjsReactionSchema)),
  reply_count: v.optional(v.pipe(v.number(), v.integer())),
  reply_users: v.optional(
    v.pipe(
      v.array(DefsUserIdSchema),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  reply_users_count: v.optional(v.pipe(v.number(), v.integer())),
  source_team: v.optional(DefsWorkspaceIdSchema),
  subscribed: v.optional(v.boolean()),
  subtype: v.optional(v.string()),
  team: v.optional(DefsWorkspaceIdSchema),
  text: v.string(),
  thread_ts: v.optional(DefsTsSchema),
  topic: v.optional(v.string()),
  ts: DefsTsSchema,
  type: v.string(),
  unread_count: v.optional(v.pipe(v.number(), v.integer())),
  upload: v.optional(v.boolean()),
  user: v.optional(DefsUserIdSchema),
  user_profile: v.optional(ObjsUserProfileShortSchema),
  user_team: v.optional(DefsWorkspaceIdSchema),
  username: v.optional(v.string()),
})

export type ObjsMessage = v.InferOutput<typeof ObjsMessageSchema>

export const ObjsChannelSchema = v.strictObject({
  accepted_user: v.optional(DefsUserIdSchema),
  created: v.pipe(v.number(), v.integer()),
  creator: DefsUserIdSchema,
  id: DefsChannelIdSchema,
  is_archived: v.optional(v.boolean()),
  is_channel: v.boolean(),
  is_frozen: v.optional(v.boolean()),
  is_general: v.optional(v.boolean()),
  is_member: v.optional(v.boolean()),
  is_moved: v.optional(v.pipe(v.number(), v.integer())),
  is_mpim: v.boolean(),
  is_non_threadable: v.optional(v.boolean()),
  is_org_shared: v.boolean(),
  is_pending_ext_shared: v.optional(v.boolean()),
  is_private: v.boolean(),
  is_read_only: v.optional(v.boolean()),
  is_shared: v.boolean(),
  is_thread_only: v.optional(v.boolean()),
  last_read: v.optional(DefsTsSchema),
  latest: v.optional(v.any()),
  members: v.pipe(
    v.array(DefsUserIdSchema),
    v.minLength(0),
    v.check((input) => new Set(input).size === input.length),
  ),
  name: v.string(),
  name_normalized: v.string(),
  num_members: v.optional(v.pipe(v.number(), v.integer())),
  pending_shared: v.optional(
    v.pipe(
      v.array(DefsTeamSchema),
      v.minLength(0),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  previous_names: v.optional(
    v.pipe(
      v.array(DefsChannelNameSchema),
      v.minLength(0),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  priority: v.optional(v.number()),
  purpose: v.strictObject({
    creator: DefsTopicPurposeCreatorSchema,
    last_set: v.pipe(v.number(), v.integer()),
    value: v.string(),
  }),
  topic: v.strictObject({
    creator: DefsTopicPurposeCreatorSchema,
    last_set: v.pipe(v.number(), v.integer()),
    value: v.string(),
  }),
  unlinked: v.optional(v.pipe(v.number(), v.integer())),
  unread_count: v.optional(v.pipe(v.number(), v.integer())),
  unread_count_display: v.optional(v.pipe(v.number(), v.integer())),
})

export type ObjsChannel = v.InferOutput<typeof ObjsChannelSchema>

export const ObjsCommentsSchema = v.array(v.any())

export type ObjsComments = v.InferOutput<typeof ObjsCommentsSchema>

export const ObjsExternalOrgMigrationsSchema = v.object({
  current: v.array(
    v.object({ date_started: v.pipe(v.number(), v.integer()), team_id: v.string() }),
  ),
  date_updated: v.pipe(v.number(), v.integer()),
})

export type ObjsExternalOrgMigrations = v.InferOutput<typeof ObjsExternalOrgMigrationsSchema>

export const ObjsIconSchema = v.partial(
  v.object({
    image_102: v.string(),
    image_132: v.string(),
    image_230: v.string(),
    image_34: v.string(),
    image_44: v.string(),
    image_68: v.string(),
    image_88: v.string(),
    image_default: v.boolean(),
  }),
)

export type ObjsIcon = v.InferOutput<typeof ObjsIconSchema>

export const ObjsPrimaryOwnerSchema = v.object({ email: v.string(), id: v.string() })

export type ObjsPrimaryOwner = v.InferOutput<typeof ObjsPrimaryOwnerSchema>

export const ObjsTeamSchema = v.strictObject({
  archived: v.optional(v.boolean()),
  avatar_base_url: v.optional(v.pipe(v.string(), v.url())),
  created: v.optional(v.pipe(v.number(), v.integer())),
  date_create: v.optional(v.pipe(v.number(), v.integer())),
  deleted: v.optional(v.boolean()),
  description: v.optional(v.nullable(v.string())),
  discoverable: v.optional(v.any()),
  domain: v.string(),
  email_domain: v.string(),
  enterprise_id: v.optional(DefsEnterpriseIdSchema),
  enterprise_name: v.optional(DefsEnterpriseNameSchema),
  external_org_migrations: v.optional(ObjsExternalOrgMigrationsSchema),
  has_compliance_export: v.optional(v.boolean()),
  icon: ObjsIconSchema,
  id: DefsWorkspaceIdSchema,
  is_assigned: v.optional(v.boolean()),
  is_enterprise: v.optional(v.pipe(v.number(), v.integer())),
  is_over_storage_limit: v.optional(v.boolean()),
  limit_ts: v.optional(v.pipe(v.number(), v.integer())),
  locale: v.optional(v.string()),
  messages_count: v.optional(v.pipe(v.number(), v.integer())),
  msg_edit_window_mins: v.optional(v.pipe(v.number(), v.integer())),
  name: v.string(),
  over_integrations_limit: v.optional(v.boolean()),
  over_storage_limit: v.optional(v.boolean()),
  pay_prod_cur: v.optional(v.string()),
  plan: v.optional(v.picklist(['', 'std', 'plus', 'compliance', 'enterprise'])),
  primary_owner: v.optional(ObjsPrimaryOwnerSchema),
  sso_provider: v.optional(
    v.partial(v.object({ label: v.string(), name: v.string(), type: v.string() })),
  ),
})

export type ObjsTeam = v.InferOutput<typeof ObjsTeamSchema>

export const ObjsConversationSchema = v.any()

export type ObjsConversation = v.InferOutput<typeof ObjsConversationSchema>

export const ObjsEnterpriseUserSchema = v.strictObject({
  enterprise_id: DefsEnterpriseIdSchema,
  enterprise_name: DefsEnterpriseNameSchema,
  id: DefsEnterpriseUserIdSchema,
  is_admin: v.boolean(),
  is_owner: v.boolean(),
  teams: v.pipe(
    v.array(DefsTeamSchema),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type ObjsEnterpriseUser = v.InferOutput<typeof ObjsEnterpriseUserSchema>

export const ObjsPagingSchema = v.strictObject({
  count: v.optional(v.pipe(v.number(), v.integer())),
  page: v.pipe(v.number(), v.integer()),
  pages: v.optional(v.pipe(v.number(), v.integer())),
  per_page: v.optional(v.pipe(v.number(), v.integer())),
  spill: v.optional(v.pipe(v.number(), v.integer())),
  total: v.pipe(v.number(), v.integer()),
})

export type ObjsPaging = v.InferOutput<typeof ObjsPagingSchema>

export const ObjsReminderSchema = v.strictObject({
  complete_ts: v.optional(v.pipe(v.number(), v.integer())),
  creator: DefsUserIdSchema,
  id: DefsReminderIdSchema,
  recurring: v.boolean(),
  text: v.string(),
  time: v.optional(v.pipe(v.number(), v.integer())),
  user: DefsUserIdSchema,
})

export type ObjsReminder = v.InferOutput<typeof ObjsReminderSchema>

export const ObjsResourcesSchema = v.strictObject({
  excluded_ids: v.optional(v.array(v.any())),
  ids: v.array(v.any()),
  wildcard: v.optional(v.boolean()),
})

export type ObjsResources = v.InferOutput<typeof ObjsResourcesSchema>

export const ObjsResponseMetadataSchema = v.any()

export type ObjsResponseMetadata = v.InferOutput<typeof ObjsResponseMetadataSchema>

export const ObjsScopesSchema = v.array(v.string())

export type ObjsScopes = v.InferOutput<typeof ObjsScopesSchema>

export const ObjsSubteamSchema = v.strictObject({
  auto_provision: v.boolean(),
  auto_type: v.any(),
  channel_count: v.optional(v.pipe(v.number(), v.integer())),
  created_by: DefsUserIdSchema,
  date_create: v.pipe(v.number(), v.integer()),
  date_delete: v.pipe(v.number(), v.integer()),
  date_update: v.pipe(v.number(), v.integer()),
  deleted_by: v.any(),
  description: v.string(),
  enterprise_subteam_id: v.string(),
  handle: v.string(),
  id: DefsSubteamIdSchema,
  is_external: v.boolean(),
  is_subteam: v.boolean(),
  is_usergroup: v.boolean(),
  name: v.string(),
  prefs: v.strictObject({
    channels: v.array(DefsChannelIdSchema),
    groups: v.array(DefsGroupIdSchema),
  }),
  team_id: DefsTeamSchema,
  updated_by: DefsUserIdSchema,
  user_count: v.optional(v.pipe(v.number(), v.integer())),
  users: v.optional(v.array(DefsUserIdSchema)),
})

export type ObjsSubteam = v.InferOutput<typeof ObjsSubteamSchema>

export const ObjsTeamProfileFieldOptionSchema = v.partial(
  v.strictObject({
    is_custom: v.nullable(v.boolean()),
    is_multiple_entry: v.nullable(v.boolean()),
    is_protected: v.nullable(v.boolean()),
    is_scim: v.nullable(v.boolean()),
  }),
)

export type ObjsTeamProfileFieldOption = v.InferOutput<typeof ObjsTeamProfileFieldOptionSchema>

export const ObjsTeamProfileFieldSchema = v.strictObject({
  field_name: v.optional(v.nullable(v.string())),
  hint: v.string(),
  id: v.pipe(v.string(), v.regex(/^X[a-zA-Z0-9]{9,}$/)),
  is_hidden: v.optional(v.boolean()),
  label: v.string(),
  options: v.optional(v.any()),
  ordering: v.number(),
  possible_values: v.optional(v.nullable(v.array(v.string()))),
  type: v.picklist(['text', 'date', 'link', 'mailto', 'options_list', 'user']),
})

export type ObjsTeamProfileField = v.InferOutput<typeof ObjsTeamProfileFieldSchema>

export const ObjsUserProfileSchema = v.strictObject({
  always_active: v.optional(v.boolean()),
  api_app_id: v.optional(DefsOptionalAppIdSchema),
  avatar_hash: v.string(),
  bot_id: v.optional(DefsBotIdSchema),
  display_name: v.string(),
  display_name_normalized: v.string(),
  email: v.optional(v.nullable(v.pipe(v.string(), v.email()))),
  fields: v.nullable(v.union([v.object({}), v.array(v.any())])),
  first_name: v.optional(v.nullable(v.string())),
  guest_expiration_ts: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  guest_invited_by: v.optional(v.nullable(v.string())),
  image_1024: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
  image_192: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
  image_24: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
  image_32: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
  image_48: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
  image_512: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
  image_72: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
  image_original: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
  is_app_user: v.optional(v.boolean()),
  is_custom_image: v.optional(v.boolean()),
  is_restricted: v.optional(v.nullable(v.boolean())),
  is_ultra_restricted: v.optional(v.nullable(v.boolean())),
  last_avatar_image_hash: v.optional(v.string()),
  last_name: v.optional(v.nullable(v.string())),
  memberships_count: v.optional(v.pipe(v.number(), v.integer())),
  name: v.optional(v.nullable(v.string())),
  phone: v.string(),
  pronouns: v.optional(v.string()),
  real_name: v.string(),
  real_name_normalized: v.string(),
  skype: v.string(),
  status_default_emoji: v.optional(v.string()),
  status_default_text: v.optional(v.string()),
  status_default_text_canonical: v.optional(v.nullable(v.string())),
  status_emoji: v.string(),
  status_expiration: v.optional(v.pipe(v.number(), v.integer())),
  status_text: v.string(),
  status_text_canonical: v.optional(v.nullable(v.string())),
  team: v.optional(DefsWorkspaceIdSchema),
  title: v.string(),
  updated: v.optional(v.pipe(v.number(), v.integer())),
  user_id: v.optional(v.string()),
  username: v.optional(v.nullable(v.string())),
})

export type ObjsUserProfile = v.InferOutput<typeof ObjsUserProfileSchema>

export const ObjsUserSchema = v.any()

export type ObjsUser = v.InferOutput<typeof ObjsUserSchema>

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
      schema: v.object({
        invite_request_id: v.pipe(v.string(), v.description('ID of the request to invite.')),
        team_id: v.optional(
          v.pipe(
            v.string(),
            v.description('ID for the workspace where the invite request was made.'),
          ),
        ),
      }),
    },
  },
}

export const postAdminAppsApproveHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.partial(
    v.object({
      app_id: v.pipe(v.string(), v.description('The id of the app to approve.')),
      request_id: v.pipe(v.string(), v.description('The id of the request to approve.')),
      team_id: v.string(),
    }),
  ),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAdminAppsApprovedListHandler = defineHandler({
  query: v.object({
    token: v.string(),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    cursor: v.optional(v.string()),
    team_id: v.optional(v.string()),
    enterprise_id: v.optional(v.string()),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAdminAppsRequestsListHandler = defineHandler({
  query: v.object({
    token: v.string(),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    cursor: v.optional(v.string()),
    team_id: v.optional(v.string()),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminAppsRestrictHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.partial(
    v.object({
      app_id: v.pipe(v.string(), v.description('The id of the app to restrict.')),
      request_id: v.pipe(v.string(), v.description('The id of the request to restrict.')),
      team_id: v.string(),
    }),
  ),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAdminAppsRestrictedListHandler = defineHandler({
  query: v.object({
    token: v.string(),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    cursor: v.optional(v.string()),
    team_id: v.optional(v.string()),
    enterprise_id: v.optional(v.string()),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminConversationsArchiveHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({ channel_id: v.pipe(v.string(), v.description('The channel to archive.')) }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response of admin.conversations.archive'),
  ),
})

export const postAdminConversationsConvertToPrivateHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channel_id: v.pipe(v.string(), v.description('The channel to convert to private.')),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response of admin.conversations.convertToPrivate'),
  ),
})

export const postAdminConversationsCreateHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    description: v.optional(
      v.pipe(v.string(), v.description('Description of the public or private channel to create.')),
    ),
    is_private: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.description('When `true`, creates a private channel instead of a public channel'),
    ),
    name: v.pipe(v.string(), v.description('Name of the public or private channel to create.')),
    org_wide: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'When `true`, the channel will be available org-wide. Note: if the channel is not `org_wide=true`, you must specify a `team_id` for this channel',
        ),
      ),
    ),
    team_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The workspace to create the channel in. Note: this argument is required unless you set `org_wide=true`.',
        ),
      ),
    ),
  }),
  response: v.pipe(
    v.strictObject({ channel_id: v.optional(DefsChannelIdSchema), ok: DefsOkTrueSchema }),
    v.description('Schema for successful response of admin.conversations.create'),
  ),
})

export const postAdminConversationsDeleteHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({ channel_id: v.pipe(v.string(), v.description('The channel to delete.')) }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response of admin.conversations.delete'),
  ),
})

export const postAdminConversationsDisconnectSharedHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channel_id: v.pipe(
      v.string(),
      v.description('The channel to be disconnected from some workspaces.'),
    ),
    leaving_team_ids: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The team to be removed from the channel. Currently only a single team id can be specified.',
        ),
      ),
    ),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response of admin.conversations.disconnectShared'),
  ),
})

export const getAdminConversationsEkmListOriginalConnectedChannelInfoHandler = defineHandler({
  query: v.object({
    token: v.string(),
    channel_ids: v.optional(v.string()),
    team_ids: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    cursor: v.optional(v.string()),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAdminConversationsGetConversationPrefsHandler = defineHandler({
  query: v.object({ channel_id: v.string() }),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.strictObject({
      ok: DefsOkTrueSchema,
      prefs: v.optional(
        v.partial(
          v.object({
            can_thread: v.partial(
              v.object({ type: v.array(v.string()), user: v.array(v.string()) }),
            ),
            who_can_post: v.partial(
              v.object({ type: v.array(v.string()), user: v.array(v.string()) }),
            ),
          }),
        ),
      ),
    }),
    v.description('Schema for successful response of admin.conversations.getConversationPrefs'),
  ),
})

export const getAdminConversationsGetTeamsHandler = defineHandler({
  query: v.object({
    channel_id: v.string(),
    cursor: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.strictObject({
      ok: DefsOkTrueSchema,
      response_metadata: v.optional(v.strictObject({ next_cursor: v.string() })),
      team_ids: v.array(DefsTeamSchema),
    }),
    v.description('Schema for successful response of admin.conversations.getTeams'),
  ),
})

export const postAdminConversationsInviteHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channel_id: v.pipe(v.string(), v.description('The channel that the users will be invited to.')),
    user_ids: v.pipe(v.string(), v.description('The users to invite.')),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response of admin.conversations.invite'),
  ),
})

export const postAdminConversationsRenameHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channel_id: v.pipe(v.string(), v.description('The channel to rename.')),
    name: v.string(),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response of admin.conversations.rename'),
  ),
})

export const postAdminConversationsRestrictAccessAddGroupHandler = defineHandler({
  form: v.object({
    channel_id: v.pipe(v.string(), v.description('The channel to link this group to.')),
    group_id: v.pipe(
      v.string(),
      v.description(
        'The [IDP Group](https://slack.com/help/articles/115001435788-Connect-identity-provider-groups-to-your-Enterprise-Grid-org) ID to be an allowlist for the private channel.',
      ),
    ),
    team_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The workspace where the channel exists. This argument is required for channels only tied to one workspace, and optional for channels that are shared across an organization.',
        ),
      ),
    ),
    token: v.pipe(
      v.string(),
      v.description('Authentication token. Requires scope: `admin.conversations:write`'),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAdminConversationsRestrictAccessListGroupsHandler = defineHandler({
  query: v.object({ token: v.string(), channel_id: v.string(), team_id: v.optional(v.string()) }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminConversationsRestrictAccessRemoveGroupHandler = defineHandler({
  form: v.object({
    channel_id: v.pipe(v.string(), v.description('The channel to remove the linked group from.')),
    group_id: v.pipe(
      v.string(),
      v.description(
        'The [IDP Group](https://slack.com/help/articles/115001435788-Connect-identity-provider-groups-to-your-Enterprise-Grid-org) ID to remove from the private channel.',
      ),
    ),
    team_id: v.pipe(
      v.string(),
      v.description(
        'The workspace where the channel exists. This argument is required for channels only tied to one workspace, and optional for channels that are shared across an organization.',
      ),
    ),
    token: v.pipe(
      v.string(),
      v.description('Authentication token. Requires scope: `admin.conversations:write`'),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAdminConversationsSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      team_ids: v.string(),
      query: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor: v.string(),
      search_channel_types: v.string(),
      sort: v.string(),
      sort_dir: v.string(),
    }),
  ),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.strictObject({ channels: v.array(ObjsChannelSchema), next_cursor: v.string() }),
    v.description('Schema for successful response of admin.conversations.search'),
  ),
})

export const postAdminConversationsSetConversationPrefsHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channel_id: v.pipe(v.string(), v.description('The channel to set the prefs for')),
    prefs: v.pipe(
      v.string(),
      v.description('The prefs for this channel in a stringified JSON format.'),
    ),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response of admin.conversations.setConversationPrefs'),
  ),
})

export const postAdminConversationsSetTeamsHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channel_id: v.pipe(
      v.string(),
      v.description('The encoded `channel_id` to add or remove to workspaces.'),
    ),
    org_channel: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('True if channel has to be converted to an org channel'),
      ),
    ),
    target_team_ids: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A comma-separated list of workspaces to which the channel should be shared. Not required if the channel is being shared org-wide.',
        ),
      ),
    ),
    team_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The workspace to which the channel belongs. Omit this argument if the channel is a cross-workspace shared channel.',
        ),
      ),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminConversationsUnarchiveHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({ channel_id: v.pipe(v.string(), v.description('The channel to unarchive.')) }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response of admin.conversations.unarchive'),
  ),
})

export const postAdminEmojiAddHandler = defineHandler({
  form: v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      ),
    ),
    token: v.pipe(
      v.string(),
      v.description('Authentication token. Requires scope: `admin.teams:write`'),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'The URL of a file to use as an image for the emoji. Square images under 128KB and with transparent backgrounds work best.',
      ),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminEmojiAddAliasHandler = defineHandler({
  form: v.object({
    alias_for: v.pipe(v.string(), v.description('The alias of the emoji.')),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the emoji to be aliased. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      ),
    ),
    token: v.pipe(
      v.string(),
      v.description('Authentication token. Requires scope: `admin.teams:write`'),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAdminEmojiListHandler = defineHandler({
  query: v.object({
    token: v.string(),
    cursor: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminEmojiRemoveHandler = defineHandler({
  form: v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      ),
    ),
    token: v.pipe(
      v.string(),
      v.description('Authentication token. Requires scope: `admin.teams:write`'),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminEmojiRenameHandler = defineHandler({
  form: v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the emoji to be renamed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      ),
    ),
    new_name: v.pipe(v.string(), v.description('The new name of the emoji.')),
    token: v.pipe(
      v.string(),
      v.description('Authentication token. Requires scope: `admin.teams:write`'),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminInviteRequestsApproveHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    invite_request_id: v.pipe(v.string(), v.description('ID of the request to invite.')),
    team_id: v.optional(
      v.pipe(v.string(), v.description('ID for the workspace where the invite request was made.')),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAdminInviteRequestsApprovedListHandler = defineHandler({
  query: v.partial(
    v.object({
      team_id: v.string(),
      cursor: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAdminInviteRequestsDeniedListHandler = defineHandler({
  query: v.partial(
    v.object({
      team_id: v.string(),
      cursor: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminInviteRequestsDenyHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    invite_request_id: v.pipe(v.string(), v.description('ID of the request to invite.')),
    team_id: v.optional(
      v.pipe(v.string(), v.description('ID for the workspace where the invite request was made.')),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAdminInviteRequestsListHandler = defineHandler({
  query: v.partial(
    v.object({
      team_id: v.string(),
      cursor: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAdminTeamsAdminsListHandler = defineHandler({
  query: v.object({
    token: v.string(),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    cursor: v.optional(v.string()),
    team_id: v.string(),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminTeamsCreateHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    team_description: v.optional(v.pipe(v.string(), v.description('Description for the team.'))),
    team_discoverability: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Who can join the team. A team's discoverability can be `open`, `closed`, `invite_only`, or `unlisted`.",
        ),
      ),
    ),
    team_domain: v.pipe(v.string(), v.description('Team domain (for example, slacksoftballteam).')),
    team_name: v.pipe(v.string(), v.description('Team name (for example, Slack Softball Team).')),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAdminTeamsListHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor: v.string(),
    }),
  ),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAdminTeamsOwnersListHandler = defineHandler({
  query: v.object({
    token: v.string(),
    team_id: v.string(),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    cursor: v.optional(v.string()),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAdminTeamsSettingsInfoHandler = defineHandler({
  query: v.object({ team_id: v.string() }),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminTeamsSettingsSetDefaultChannelsHandler = defineHandler({
  form: v.object({
    channel_ids: v.pipe(v.string(), v.description('An array of channel IDs.')),
    team_id: v.pipe(
      v.string(),
      v.description('ID for the workspace to set the default channel for.'),
    ),
    token: v.pipe(
      v.string(),
      v.description('Authentication token. Requires scope: `admin.teams:write`'),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminTeamsSettingsSetDescriptionHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    description: v.pipe(v.string(), v.description('The new description for the workspace.')),
    team_id: v.pipe(v.string(), v.description('ID for the workspace to set the description for.')),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminTeamsSettingsSetDiscoverabilityHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    discoverability: v.pipe(
      v.string(),
      v.description(
        "This workspace's discovery setting. It must be set to one of `open`, `invite_only`, `closed`, or `unlisted`.",
      ),
    ),
    team_id: v.pipe(
      v.string(),
      v.description('The ID of the workspace to set discoverability on.'),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminTeamsSettingsSetIconHandler = defineHandler({
  form: v.object({
    image_url: v.pipe(v.string(), v.description('Image URL for the icon')),
    team_id: v.pipe(v.string(), v.description('ID for the workspace to set the icon for.')),
    token: v.pipe(
      v.string(),
      v.description('Authentication token. Requires scope: `admin.teams:write`'),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminTeamsSettingsSetNameHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    name: v.pipe(v.string(), v.description('The new name of the workspace.')),
    team_id: v.pipe(v.string(), v.description('ID for the workspace to set the name for.')),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminUsergroupsAddChannelsHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channel_ids: v.pipe(v.string(), v.description('Comma separated string of channel IDs.')),
    team_id: v.optional(
      v.pipe(v.string(), v.description('The workspace to add default channels in.')),
    ),
    usergroup_id: v.pipe(
      v.string(),
      v.description('ID of the IDP group to add default channels for.'),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminUsergroupsAddTeamsHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    auto_provision: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'When `true`, this method automatically creates new workspace accounts for the IDP group members.',
        ),
      ),
    ),
    team_ids: v.pipe(
      v.string(),
      v.description(
        'A comma separated list of encoded team (workspace) IDs. Each workspace *MUST* belong to the organization associated with the token.',
      ),
    ),
    usergroup_id: v.pipe(v.string(), v.description('An encoded usergroup (IDP Group) ID.')),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAdminUsergroupsListChannelsHandler = defineHandler({
  query: v.object({
    usergroup_id: v.string(),
    team_id: v.optional(v.string()),
    include_num_members: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminUsergroupsRemoveChannelsHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channel_ids: v.pipe(v.string(), v.description('Comma-separated string of channel IDs')),
    usergroup_id: v.pipe(v.string(), v.description('ID of the IDP Group')),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminUsersAssignHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channel_ids: v.optional(
      v.pipe(
        v.string(),
        v.description('Comma separated values of channel IDs to add user in the new workspace.'),
      ),
    ),
    is_restricted: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('True if user should be added to the workspace as a guest.'),
      ),
    ),
    is_ultra_restricted: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('True if user should be added to the workspace as a single-channel guest.'),
      ),
    ),
    team_id: v.pipe(v.string(), v.description('The ID (`T1234`) of the workspace.')),
    user_id: v.pipe(v.string(), v.description('The ID of the user to add to the workspace.')),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminUsersInviteHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channel_ids: v.pipe(
      v.string(),
      v.description(
        'A comma-separated list of `channel_id`s for this user to join. At least one channel is required.',
      ),
    ),
    custom_message: v.optional(
      v.pipe(
        v.string(),
        v.description('An optional message to send to the user in the invite email.'),
      ),
    ),
    email: v.pipe(v.string(), v.description('The email address of the person to invite.')),
    guest_expiration_ts: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Timestamp when guest account should be disabled. Only include this timestamp if you are inviting a guest user and you want their account to expire on a certain date.',
        ),
      ),
    ),
    is_restricted: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is this user a multi-channel guest user? (default: false)'),
      ),
    ),
    is_ultra_restricted: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is this user a single channel guest user? (default: false)'),
      ),
    ),
    real_name: v.optional(v.pipe(v.string(), v.description('Full name of the user.'))),
    resend: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Allow this invite to be resent in the future if a user has not signed up yet. (default: false)',
        ),
      ),
    ),
    team_id: v.pipe(v.string(), v.description('The ID (`T1234`) of the workspace.')),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAdminUsersListHandler = defineHandler({
  query: v.object({
    team_id: v.string(),
    cursor: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminUsersRemoveHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    team_id: v.pipe(v.string(), v.description('The ID (`T1234`) of the workspace.')),
    user_id: v.pipe(v.string(), v.description('The ID of the user to remove.')),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminUsersSessionInvalidateHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    session_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    team_id: v.pipe(v.string(), v.description('ID of the team that the session belongs to')),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminUsersSessionResetHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    mobile_only: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Only expire mobile sessions (default: false)'),
      ),
    ),
    user_id: v.pipe(v.string(), v.description('The ID of the user to wipe sessions for')),
    web_only: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Only expire web sessions (default: false)'),
      ),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminUsersSetAdminHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    team_id: v.pipe(v.string(), v.description('The ID (`T1234`) of the workspace.')),
    user_id: v.pipe(v.string(), v.description('The ID of the user to designate as an admin.')),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminUsersSetExpirationHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    expiration_ts: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('Timestamp when guest account should be disabled.'),
    ),
    team_id: v.pipe(v.string(), v.description('The ID (`T1234`) of the workspace.')),
    user_id: v.pipe(v.string(), v.description('The ID of the user to set an expiration for.')),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminUsersSetOwnerHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    team_id: v.pipe(v.string(), v.description('The ID (`T1234`) of the workspace.')),
    user_id: v.pipe(v.string(), v.description('Id of the user to promote to owner.')),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postAdminUsersSetRegularHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    team_id: v.pipe(v.string(), v.description('The ID (`T1234`) of the workspace.')),
    user_id: v.pipe(
      v.string(),
      v.description('The ID of the user to designate as a regular user.'),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getApiTestHandler = defineHandler({
  query: v.partial(v.object({ error: v.string(), foo: v.string() })),
  response: v.pipe(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) => ['ok'].includes(key) || v.safeParse(v.object({}), value).success,
        ),
      ),
    ),
    v.description('Schema for successful response api.test method'),
  ),
})

export const getAppsEventAuthorizationsListHandler = defineHandler({
  query: v.object({
    event_context: v.string(),
    cursor: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAppsPermissionsInfoHandler = defineHandler({
  query: v.partial(v.object({ token: v.string() })),
  response: v.pipe(
    v.strictObject({
      info: v.object({
        app_home: v.partial(v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema })),
        channel: v.partial(v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema })),
        group: v.partial(v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema })),
        im: v.partial(v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema })),
        mpim: v.partial(v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema })),
        team: v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
      }),
      ok: DefsOkTrueSchema,
    }),
    v.description('Schema for successful response from apps.permissions.info method'),
  ),
})

export const getAppsPermissionsRequestHandler = defineHandler({
  query: v.object({ token: v.string(), scopes: v.string(), trigger_id: v.string() }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from apps.permissions.request method'),
  ),
})

export const getAppsPermissionsResourcesListHandler = defineHandler({
  query: v.object({
    token: v.string(),
    cursor: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: v.pipe(
    v.looseObject({
      ok: DefsOkTrueSchema,
      resources: v.array(v.partial(v.object({ id: v.string(), type: v.string() }))),
      response_metadata: v.optional(v.strictObject({ next_cursor: v.string() })),
    }),
    v.description('Schema for successful response apps.permissions.resources.list method'),
  ),
})

export const getAppsPermissionsScopesListHandler = defineHandler({
  query: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({
      ok: DefsOkTrueSchema,
      scopes: v.partial(
        v.looseObject({
          app_home: ObjsScopesSchema,
          channel: ObjsScopesSchema,
          group: ObjsScopesSchema,
          im: ObjsScopesSchema,
          mpim: ObjsScopesSchema,
          team: ObjsScopesSchema,
          user: ObjsScopesSchema,
        }),
      ),
    }),
    v.description('Schema for successful response api.permissions.scopes.list method'),
  ),
})

export const getAppsPermissionsUsersListHandler = defineHandler({
  query: v.object({
    token: v.string(),
    cursor: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAppsPermissionsUsersRequestHandler = defineHandler({
  query: v.object({
    token: v.string(),
    scopes: v.string(),
    trigger_id: v.string(),
    user: v.string(),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getAppsUninstallHandler = defineHandler({
  query: v.partial(
    v.object({ token: v.string(), client_id: v.string(), client_secret: v.string() }),
  ),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from apps.uninstall method'),
  ),
})

export const getAuthRevokeHandler = defineHandler({
  query: v.object({
    token: v.string(),
    test: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema, revoked: v.boolean() }),
    v.description('Schema for successful response from auth.revoke method'),
  ),
})

export const getAuthTestHandler = defineHandler({
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.strictObject({
      bot_id: v.optional(DefsBotIdSchema),
      is_enterprise_install: v.optional(v.boolean()),
      ok: DefsOkTrueSchema,
      team: v.string(),
      team_id: DefsTeamSchema,
      url: v.string(),
      user: v.string(),
      user_id: DefsUserIdSchema,
    }),
    v.description('Schema for successful response auth.test method'),
  ),
})

export const getBotsInfoHandler = defineHandler({
  query: v.object({ token: v.string(), bot: v.optional(v.string()) }),
  response: v.pipe(
    v.strictObject({
      bot: v.strictObject({
        app_id: DefsAppIdSchema,
        deleted: v.boolean(),
        icons: v.strictObject({
          image_36: v.pipe(v.string(), v.url()),
          image_48: v.pipe(v.string(), v.url()),
          image_72: v.pipe(v.string(), v.url()),
        }),
        id: DefsBotIdSchema,
        name: v.string(),
        updated: v.pipe(v.number(), v.integer()),
        user_id: v.optional(DefsUserIdSchema),
      }),
      ok: DefsOkTrueSchema,
    }),
    v.description('Schema for successful response from bots.info method'),
  ),
})

export const postCallsAddHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    created_by: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The valid Slack user ID of the user who created this Call. When this method is called with a user token, the `created_by` field is optional and defaults to the authed user of the token. Otherwise, the field is required.',
        ),
      ),
    ),
    date_start: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Call start time in UTC UNIX timestamp format'),
      ),
    ),
    desktop_app_join_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
        ),
      ),
    ),
    external_display_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An optional, human-readable ID supplied by the 3rd-party Call provider. If supplied, this ID will be displayed in the Call object.',
        ),
      ),
    ),
    external_unique_id: v.pipe(
      v.string(),
      v.description(
        'An ID supplied by the 3rd-party Call provider. It must be unique across all Calls from that service.',
      ),
    ),
    join_url: v.pipe(v.string(), v.description('The URL required for a client to join the Call.')),
    title: v.optional(v.pipe(v.string(), v.description('The name of the Call.'))),
    users: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The list of users to register as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
        ),
      ),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postCallsEndHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    duration: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Call duration in seconds'),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        '`id` returned when registering the call using the [`calls.add`](/methods/calls.add) method.',
      ),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getCallsInfoHandler = defineHandler({
  query: v.object({ id: v.string() }),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postCallsParticipantsAddHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    id: v.pipe(
      v.string(),
      v.description('`id` returned by the [`calls.add`](/methods/calls.add) method.'),
    ),
    users: v.pipe(
      v.string(),
      v.description(
        'The list of users to add as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
      ),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postCallsParticipantsRemoveHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    id: v.pipe(
      v.string(),
      v.description('`id` returned by the [`calls.add`](/methods/calls.add) method.'),
    ),
    users: v.pipe(
      v.string(),
      v.description(
        'The list of users to remove as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
      ),
    ),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postCallsUpdateHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    desktop_app_join_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('`id` returned by the [`calls.add`](/methods/calls.add) method.'),
    ),
    join_url: v.optional(
      v.pipe(v.string(), v.description('The URL required for a client to join the Call.')),
    ),
    title: v.optional(v.pipe(v.string(), v.description('The name of the Call.'))),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postChatDeleteHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({
      as_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
        ),
      ),
      channel: v.pipe(v.string(), v.description('Channel containing the message to be deleted.')),
      ts: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Timestamp of the message to be deleted.'),
      ),
    }),
  ),
  response: v.pipe(
    v.strictObject({ channel: DefsChannelSchema, ok: DefsOkTrueSchema, ts: DefsTsSchema }),
    v.description('Schema for successful response of chat.delete method'),
  ),
})

export const postChatDeleteScheduledMessageHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    as_user: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
        ),
      ),
    ),
    channel: v.pipe(v.string(), v.description('The channel the scheduled_message is posting to')),
    scheduled_message_id: v.pipe(
      v.string(),
      v.description('`scheduled_message_id` returned from call to chat.scheduleMessage'),
    ),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from chat.deleteScheduledMessage method'),
  ),
})

export const getChatGetPermalinkHandler = defineHandler({
  query: v.object({ token: v.string(), channel: v.string(), message_ts: v.string() }),
  response: v.pipe(
    v.strictObject({
      channel: DefsChannelSchema,
      ok: DefsOkTrueSchema,
      permalink: v.pipe(v.string(), v.url()),
    }),
    v.description('Schema for successful response chat.getPermalink'),
  ),
})

export const postChatMeMessageHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({
      channel: v.pipe(
        v.string(),
        v.description(
          'Channel to send message to. Can be a public channel, private group or IM channel. Can be an encoded ID, or a name.',
        ),
      ),
      text: v.pipe(v.string(), v.description('Text of the message to send.')),
    }),
  ),
  response: v.pipe(
    v.strictObject({
      channel: v.optional(DefsChannelSchema),
      ok: DefsOkTrueSchema,
      ts: v.optional(DefsTsSchema),
    }),
    v.description('Schema for successful response from chat.meMessage method'),
  ),
})

export const postChatPostEphemeralHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    as_user: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Pass true to post the message as the authed user. Defaults to true if the chat:write:bot scope is not included. Otherwise, defaults to false.',
        ),
      ),
    ),
    attachments: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A JSON-based array of structured attachments, presented as a URL-encoded string.',
        ),
      ),
    ),
    blocks: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A JSON-based array of structured blocks, presented as a URL-encoded string.',
        ),
      ),
    ),
    channel: v.pipe(
      v.string(),
      v.description(
        'Channel, private group, or IM channel to send message to. Can be an encoded ID, or a name.',
      ),
    ),
    icon_emoji: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Emoji to use as the icon for this message. Overrides `icon_url`. Must be used in conjunction with `as_user` set to `false`, otherwise ignored. See [authorship](#authorship) below.',
        ),
      ),
    ),
    icon_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL to an image to use as the icon for this message. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.',
        ),
      ),
    ),
    link_names: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Find and link channel names and usernames.'),
      ),
    ),
    parse: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Change how messages are treated. Defaults to `none`. See [below](#formatting).',
        ),
      ),
    ),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
        ),
      ),
    ),
    thread_ts: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Provide another message's `ts` value to post this message in a thread. Avoid using a reply's `ts` value; use its parent's value instead. Ephemeral messages in threads are only shown if there is already an active thread.",
        ),
      ),
    ),
    user: v.pipe(
      v.string(),
      v.description(
        '`id` of the user who will receive the ephemeral message. The user should be in the channel specified by the `channel` argument.',
      ),
    ),
    username: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Set your bot's user name. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.",
        ),
      ),
    ),
  }),
  response: v.pipe(
    v.strictObject({ message_ts: DefsTsSchema, ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from chat.postEphemeral method'),
  ),
})

export const postChatPostMessageHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    as_user: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [authorship](#authorship) below.',
        ),
      ),
    ),
    attachments: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A JSON-based array of structured attachments, presented as a URL-encoded string.',
        ),
      ),
    ),
    blocks: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A JSON-based array of structured blocks, presented as a URL-encoded string.',
        ),
      ),
    ),
    channel: v.pipe(
      v.string(),
      v.description(
        'Channel, private group, or IM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
      ),
    ),
    icon_emoji: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Emoji to use as the icon for this message. Overrides `icon_url`. Must be used in conjunction with `as_user` set to `false`, otherwise ignored. See [authorship](#authorship) below.',
        ),
      ),
    ),
    icon_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL to an image to use as the icon for this message. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.',
        ),
      ),
    ),
    link_names: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Find and link channel names and usernames.'),
      ),
    ),
    mrkdwn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Disable Slack markup parsing by setting to `false`. Enabled by default.'),
      ),
    ),
    parse: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Change how messages are treated. Defaults to `none`. See [below](#formatting).',
        ),
      ),
    ),
    reply_broadcast: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Used in conjunction with `thread_ts` and indicates whether reply should be made visible to everyone in the channel or conversation. Defaults to `false`.',
        ),
      ),
    ),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
        ),
      ),
    ),
    thread_ts: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Provide another message's `ts` value to make this message a reply. Avoid using a reply's `ts` value; use its parent instead.",
        ),
      ),
    ),
    unfurl_links: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Pass true to enable unfurling of primarily text-based content.'),
      ),
    ),
    unfurl_media: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Pass false to disable unfurling of media content.'),
      ),
    ),
    username: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Set your bot's user name. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.",
        ),
      ),
    ),
  }),
  response: v.pipe(
    v.strictObject({
      channel: DefsChannelSchema,
      message: ObjsMessageSchema,
      ok: DefsOkTrueSchema,
      ts: DefsTsSchema,
    }),
    v.description('Schema for successful response of chat.postMessage method'),
  ),
})

export const postChatScheduleMessageHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({
      as_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [chat.postMessage](chat.postMessage#authorship).',
        ),
      ),
      attachments: v.pipe(
        v.string(),
        v.description(
          'A JSON-based array of structured attachments, presented as a URL-encoded string.',
        ),
      ),
      blocks: v.pipe(
        v.string(),
        v.description(
          'A JSON-based array of structured blocks, presented as a URL-encoded string.',
        ),
      ),
      channel: v.pipe(
        v.string(),
        v.description(
          'Channel, private group, or DM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
        ),
      ),
      link_names: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Find and link channel names and usernames.'),
      ),
      parse: v.pipe(
        v.string(),
        v.description(
          'Change how messages are treated. Defaults to `none`. See [chat.postMessage](chat.postMessage#formatting).',
        ),
      ),
      post_at: v.pipe(
        v.string(),
        v.description('Unix EPOCH timestamp of time in future to send the message.'),
      ),
      reply_broadcast: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Used in conjunction with `thread_ts` and indicates whether reply should be made visible to everyone in the channel or conversation. Defaults to `false`.',
        ),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
        ),
      ),
      thread_ts: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description(
          "Provide another message's `ts` value to make this message a reply. Avoid using a reply's `ts` value; use its parent instead.",
        ),
      ),
      unfurl_links: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Pass true to enable unfurling of primarily text-based content.'),
      ),
      unfurl_media: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Pass false to disable unfurling of media content.'),
      ),
    }),
  ),
  response: v.pipe(
    v.strictObject({
      channel: DefsChannelSchema,
      message: v.strictObject({
        bot_id: DefsBotIdSchema,
        bot_profile: v.optional(ObjsBotProfileSchema),
        team: DefsTeamSchema,
        text: v.string(),
        type: v.string(),
        user: DefsUserIdSchema,
        username: v.optional(v.string()),
      }),
      ok: DefsOkTrueSchema,
      post_at: v.pipe(v.number(), v.integer()),
      scheduled_message_id: v.pipe(v.string(), v.regex(/^[Q][A-Z0-9]{8,}$/)),
    }),
    v.description('Schema for successful response of chat.scheduleMessage method'),
  ),
})

export const getChatScheduledMessagesListHandler = defineHandler({
  query: v.partial(
    v.object({
      channel: v.string(),
      latest: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      oldest: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor: v.string(),
    }),
  ),
  header: v.partial(v.object({ token: v.string() })),
  response: v.pipe(
    v.strictObject({
      ok: DefsOkTrueSchema,
      response_metadata: v.strictObject({ next_cursor: v.string() }),
      scheduled_messages: v.array(
        v.strictObject({
          channel_id: DefsChannelIdSchema,
          date_created: v.pipe(v.number(), v.integer()),
          id: v.pipe(v.string(), v.regex(/^[Q][A-Z0-9]{8,}$/)),
          post_at: v.pipe(v.number(), v.integer()),
          text: v.optional(v.string()),
        }),
      ),
    }),
    v.description('Schema for successful response from chat.scheduledMessages.list method'),
  ),
})

export const postChatUnfurlHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channel: v.pipe(v.string(), v.description('Channel ID of the message')),
    ts: v.pipe(v.string(), v.description('Timestamp of the message to add unfurl behavior to.')),
    unfurls: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL-encoded JSON map with keys set to URLs featured in the the message, pointing to their unfurl blocks or message attachments.',
        ),
      ),
    ),
    user_auth_message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Provide a simply-formatted string to send as an ephemeral message to the user as invitation to authenticate further and enable full unfurling behavior',
        ),
      ),
    ),
    user_auth_required: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Set to `true` or `1` to indicate the user must install your Slack app to trigger unfurls for this domain',
        ),
      ),
    ),
    user_auth_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Send users to this custom URL where they will complete authentication in your app to fully trigger unfurling. Value should be properly URL-encoded.',
        ),
      ),
    ),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from chat.unfurl method'),
  ),
})

export const postChatUpdateHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    as_user: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Pass true to update the message as the authed user. [Bot users](/bot-users) in this context are considered authed users.',
        ),
      ),
    ),
    attachments: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A JSON-based array of structured attachments, presented as a URL-encoded string. This field is required when not presenting `text`. If you don't include this field, the message's previous `attachments` will be retained. To remove previous `attachments`, include an empty array for this field.",
        ),
      ),
    ),
    blocks: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A JSON-based array of [structured blocks](/block-kit/building), presented as a URL-encoded string. If you don't include this field, the message's previous `blocks` will be retained. To remove previous `blocks`, include an empty array for this field.",
        ),
      ),
    ),
    channel: v.pipe(v.string(), v.description('Channel containing the message to be updated.')),
    link_names: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Find and link channel names and usernames. Defaults to `none`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `none`.',
        ),
      ),
    ),
    parse: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Change how messages are treated. Defaults to `client`, unlike `chat.postMessage`. Accepts either `none` or `full`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `client`.',
        ),
      ),
    ),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "New text for the message, using the [default formatting rules](/reference/surfaces/formatting). It's not required when presenting `blocks` or `attachments`.",
        ),
      ),
    ),
    ts: v.pipe(v.string(), v.description('Timestamp of the message to be updated.')),
  }),
  response: v.pipe(
    v.strictObject({
      channel: v.string(),
      message: v.object({
        attachments: v.optional(v.array(v.object({}))),
        blocks: v.optional(v.object({})),
        text: v.string(),
      }),
      ok: DefsOkTrueSchema,
      text: v.string(),
      ts: v.string(),
    }),
    v.description('Schema for successful response of chat.update method'),
  ),
})

export const postConversationsArchiveHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({ channel: v.pipe(v.string(), v.description('ID of conversation to archive')) }),
  ),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response conversations.archive method'),
  ),
})

export const postConversationsCloseHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({ channel: v.pipe(v.string(), v.description('Conversation to close.')) }),
  ),
  response: v.pipe(
    v.strictObject({
      already_closed: v.optional(v.boolean()),
      no_op: v.optional(v.boolean()),
      ok: DefsOkTrueSchema,
    }),
    v.description('Schema for successful response conversations.close method'),
  ),
})

export const postConversationsCreateHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({
      is_private: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Create a private channel instead of a public one'),
      ),
      name: v.pipe(v.string(), v.description('Name of the public or private channel to create')),
    }),
  ),
  response: v.pipe(
    v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
    v.description('Schema for successful response conversations.create method'),
  ),
})

export const getConversationsHistoryHandler = defineHandler({
  query: v.partial(
    v.object({
      token: v.string(),
      channel: v.string(),
      latest: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      oldest: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      inclusive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor: v.string(),
    }),
  ),
  response: v.pipe(
    v.strictObject({
      channel_actions_count: v.pipe(v.number(), v.integer()),
      channel_actions_ts: v.any(),
      has_more: v.boolean(),
      messages: v.pipe(
        v.array(ObjsMessageSchema),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      ok: DefsOkTrueSchema,
      pin_count: v.pipe(v.number(), v.integer()),
    }),
    v.description('Schema for successful response from conversations.history method'),
  ),
})

export const getConversationsInfoHandler = defineHandler({
  query: v.partial(
    v.object({
      token: v.string(),
      channel: v.string(),
      include_locale: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_num_members: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
    v.description('Schema for successful response conversations.info'),
  ),
})

export const postConversationsInviteHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({
      channel: v.pipe(
        v.string(),
        v.description('The ID of the public or private channel to invite user(s) to.'),
      ),
      users: v.pipe(
        v.string(),
        v.description('A comma separated list of user IDs. Up to 1000 users may be listed.'),
      ),
    }),
  ),
  response: v.pipe(
    v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from conversations.invite method'),
  ),
})

export const postConversationsJoinHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({ channel: v.pipe(v.string(), v.description('ID of conversation to join')) }),
  ),
  response: v.pipe(
    v.strictObject({
      channel: ObjsConversationSchema,
      ok: DefsOkTrueSchema,
      response_metadata: v.optional(
        v.partial(
          v.object({
            warnings: v.pipe(
              v.array(v.string()),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
          }),
        ),
      ),
      warning: v.optional(v.string()),
    }),
    v.description('Schema for successful response from conversations.join method'),
  ),
})

export const postConversationsKickHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({
      channel: v.pipe(v.string(), v.description('ID of conversation to remove user from.')),
      user: v.pipe(v.string(), v.description('User ID to be removed.')),
    }),
  ),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response conversations.kick method'),
  ),
})

export const postConversationsLeaveHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({ channel: v.pipe(v.string(), v.description('Conversation to leave')) }),
  ),
  response: v.pipe(
    v.strictObject({ not_in_channel: v.optional(v.literal(true)), ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from conversations.leave method'),
  ),
})

export const getConversationsListHandler = defineHandler({
  query: v.partial(
    v.object({
      token: v.string(),
      exclude_archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      types: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor: v.string(),
    }),
  ),
  response: v.pipe(
    v.strictObject({
      channels: v.pipe(
        v.array(ObjsConversationSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
      ok: DefsOkTrueSchema,
      response_metadata: v.optional(v.strictObject({ next_cursor: v.string() })),
    }),
    v.description('Schema for successful response from conversations.list method'),
  ),
})

export const postConversationsMarkHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({
      channel: v.pipe(
        v.string(),
        v.description('Channel or conversation to set the read cursor for.'),
      ),
      ts: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description(
          'Unique identifier of message you want marked as most recently seen in this conversation.',
        ),
      ),
    }),
  ),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response conversations.mark method'),
  ),
})

export const getConversationsMembersHandler = defineHandler({
  query: v.partial(
    v.object({
      token: v.string(),
      channel: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor: v.string(),
    }),
  ),
  response: v.pipe(
    v.strictObject({
      members: v.pipe(
        v.array(DefsUserIdSchema),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      ok: DefsOkTrueSchema,
      response_metadata: v.strictObject({ next_cursor: v.string() }),
    }),
    v.description('Schema for successful response conversations.members method'),
  ),
})

export const postConversationsOpenHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({
      channel: v.pipe(
        v.string(),
        v.description(
          "Resume a conversation by supplying an `im` or `mpim`'s ID. Or provide the `users` field instead.",
        ),
      ),
      return_im: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Boolean, indicates you want the full IM channel definition in the response.',
        ),
      ),
      users: v.pipe(
        v.string(),
        v.description(
          'Comma separated lists of users. If only one user is included, this creates a 1:1 DM.  The ordering of the users is preserved whenever a multi-person direct message is returned. Supply a `channel` when not supplying `users`.',
        ),
      ),
    }),
  ),
  response: v.pipe(
    v.strictObject({
      already_open: v.optional(v.boolean()),
      channel: v.any(),
      no_op: v.optional(v.boolean()),
      ok: DefsOkTrueSchema,
    }),
    v.description(
      'Schema for successful response from conversations.open method when opening channels, ims, mpims',
    ),
  ),
})

export const postConversationsRenameHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({
      channel: v.pipe(v.string(), v.description('ID of conversation to rename')),
      name: v.pipe(v.string(), v.description('New name for conversation.')),
    }),
  ),
  response: v.pipe(
    v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from conversations.rename method'),
  ),
})

export const getConversationsRepliesHandler = defineHandler({
  query: v.partial(
    v.object({
      token: v.string(),
      channel: v.string(),
      ts: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      latest: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      oldest: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      inclusive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor: v.string(),
    }),
  ),
  response: v.pipe(
    v.strictObject({
      has_more: v.optional(v.boolean()),
      messages: v.array(v.any()),
      ok: DefsOkTrueSchema,
    }),
    v.description('Schema for successful response from conversations.replies method'),
  ),
})

export const postConversationsSetPurposeHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({
      channel: v.pipe(v.string(), v.description('Conversation to set the purpose of')),
      purpose: v.pipe(v.string(), v.description('A new, specialer purpose')),
    }),
  ),
  response: v.pipe(
    v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from conversations.setPurpose method'),
  ),
})

export const postConversationsSetTopicHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({
      channel: v.pipe(v.string(), v.description('Conversation to set the topic of')),
      topic: v.pipe(
        v.string(),
        v.description('The new topic string. Does not support formatting or linkification.'),
      ),
    }),
  ),
  response: v.pipe(
    v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from conversations.setTopic method'),
  ),
})

export const postConversationsUnarchiveHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({ channel: v.pipe(v.string(), v.description('ID of conversation to unarchive')) }),
  ),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from conversations.unarchive method'),
  ),
})

export const getDialogOpenHandler = defineHandler({
  query: v.object({ dialog: v.string(), trigger_id: v.string() }),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from dialog.open method'),
  ),
})

export const postDndEndDndHandler = defineHandler({
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from dnd.endDnd method'),
  ),
})

export const postDndEndSnoozeHandler = defineHandler({
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.strictObject({
      dnd_enabled: v.boolean(),
      next_dnd_end_ts: v.pipe(v.number(), v.integer()),
      next_dnd_start_ts: v.pipe(v.number(), v.integer()),
      ok: DefsOkTrueSchema,
      snooze_enabled: v.boolean(),
    }),
    v.description('Schema for successful response from dnd.endSnooze method'),
  ),
})

export const getDndInfoHandler = defineHandler({
  query: v.partial(v.object({ token: v.string(), user: v.string() })),
  response: v.pipe(
    v.strictObject({
      dnd_enabled: v.boolean(),
      next_dnd_end_ts: v.pipe(v.number(), v.integer()),
      next_dnd_start_ts: v.pipe(v.number(), v.integer()),
      ok: DefsOkTrueSchema,
      snooze_enabled: v.optional(v.boolean()),
      snooze_endtime: v.optional(v.pipe(v.number(), v.integer())),
      snooze_remaining: v.optional(v.pipe(v.number(), v.integer())),
    }),
    v.description('Schema for successful response from dnd.info method'),
  ),
})

export const postDndSetSnoozeHandler = defineHandler({
  form: v.object({
    num_minutes: v.pipe(v.string(), v.description('Number of minutes, from now, to snooze until.')),
    token: v.pipe(v.string(), v.description('Authentication token. Requires scope: `dnd:write`')),
  }),
  response: v.pipe(
    v.strictObject({
      ok: DefsOkTrueSchema,
      snooze_enabled: v.boolean(),
      snooze_endtime: v.pipe(v.number(), v.integer()),
      snooze_remaining: v.pipe(v.number(), v.integer()),
    }),
    v.description('Schema for successful response from dnd.setSnooze method'),
  ),
})

export const getDndTeamInfoHandler = defineHandler({
  query: v.partial(v.object({ token: v.string(), users: v.string() })),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getEmojiListHandler = defineHandler({
  query: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postFilesCommentsDeleteHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({
      file: v.pipe(v.string(), v.description('File to delete a comment from.')),
      id: v.pipe(v.string(), v.description('The comment to delete.')),
    }),
  ),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response files.comments.delete method'),
  ),
})

export const postFilesDeleteHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(v.object({ file: v.pipe(v.string(), v.description('ID of file to delete.')) })),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response files.delete method'),
  ),
})

export const getFilesInfoHandler = defineHandler({
  query: v.partial(
    v.object({
      token: v.string(),
      file: v.string(),
      count: v.string(),
      page: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor: v.string(),
    }),
  ),
  response: v.pipe(
    v.strictObject({
      comments: ObjsCommentsSchema,
      content_html: v.optional(v.nullable(v.any())),
      editor: v.optional(DefsUserIdSchema),
      file: ObjsFileSchema,
      ok: DefsOkTrueSchema,
      paging: v.optional(ObjsPagingSchema),
      response_metadata: v.optional(ObjsResponseMetadataSchema),
    }),
    v.description('Schema for successful response from files.info method'),
  ),
})

export const getFilesListHandler = defineHandler({
  query: v.partial(
    v.object({
      token: v.string(),
      user: v.string(),
      channel: v.string(),
      ts_from: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      ts_to: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      types: v.string(),
      count: v.string(),
      page: v.string(),
      show_files_hidden_by_limit: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.strictObject({
      files: v.pipe(
        v.array(ObjsFileSchema),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema,
    }),
    v.description('Schema for successful response from files.list method'),
  ),
})

export const postFilesRemoteAddHandler = defineHandler({
  form: v.partial(
    v.object({
      external_id: v.pipe(v.string(), v.description('Creator defined GUID for the file.')),
      external_url: v.pipe(v.string(), v.description('URL of the remote file.')),
      filetype: v.pipe(v.string(), v.description('type of file')),
      indexable_file_contents: v.pipe(
        v.string(),
        v.description(
          'A text file (txt, pdf, doc, etc.) containing textual search terms that are used to improve discovery of the remote file.',
        ),
      ),
      preview_image: v.pipe(
        v.string(),
        v.description('Preview of the document via `multipart/form-data`.'),
      ),
      title: v.pipe(v.string(), v.description('Title of the file being shared.')),
      token: v.pipe(
        v.string(),
        v.description('Authentication token. Requires scope: `remote_files:write`'),
      ),
    }),
  ),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getFilesRemoteInfoHandler = defineHandler({
  query: v.partial(v.object({ token: v.string(), file: v.string(), external_id: v.string() })),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getFilesRemoteListHandler = defineHandler({
  query: v.partial(
    v.object({
      token: v.string(),
      channel: v.string(),
      ts_from: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      ts_to: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor: v.string(),
    }),
  ),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postFilesRemoteRemoveHandler = defineHandler({
  form: v.partial(
    v.object({
      external_id: v.pipe(v.string(), v.description('Creator defined GUID for the file.')),
      file: v.pipe(v.string(), v.description('Specify a file by providing its ID.')),
      token: v.pipe(
        v.string(),
        v.description('Authentication token. Requires scope: `remote_files:write`'),
      ),
    }),
  ),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getFilesRemoteShareHandler = defineHandler({
  query: v.partial(
    v.object({
      token: v.string(),
      file: v.string(),
      external_id: v.string(),
      channels: v.string(),
    }),
  ),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postFilesRemoteUpdateHandler = defineHandler({
  form: v.partial(
    v.object({
      external_id: v.pipe(v.string(), v.description('Creator defined GUID for the file.')),
      external_url: v.pipe(v.string(), v.description('URL of the remote file.')),
      file: v.pipe(v.string(), v.description('Specify a file by providing its ID.')),
      filetype: v.pipe(v.string(), v.description('type of file')),
      indexable_file_contents: v.pipe(
        v.string(),
        v.description(
          'File containing contents that can be used to improve searchability for the remote file.',
        ),
      ),
      preview_image: v.pipe(
        v.string(),
        v.description('Preview of the document via `multipart/form-data`.'),
      ),
      title: v.pipe(v.string(), v.description('Title of the file being shared.')),
      token: v.pipe(
        v.string(),
        v.description('Authentication token. Requires scope: `remote_files:write`'),
      ),
    }),
  ),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postFilesRevokePublicURLHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(v.object({ file: v.pipe(v.string(), v.description('File to revoke')) })),
  response: v.pipe(
    v.strictObject({ file: ObjsFileSchema, ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from files.revokePublicURL method'),
  ),
})

export const postFilesSharedPublicURLHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(v.object({ file: v.pipe(v.string(), v.description('File to share')) })),
  response: v.pipe(
    v.strictObject({ file: ObjsFileSchema, ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from files.sharedPublicURL method'),
  ),
})

export const postFilesUploadHandler = defineHandler({
  form: v.partial(
    v.object({
      channels: v.pipe(
        v.string(),
        v.description(
          'Comma-separated list of channel names or IDs where the file will be shared.',
        ),
      ),
      content: v.pipe(
        v.string(),
        v.description(
          'File contents via a POST variable. If omitting this parameter, you must provide a `file`.',
        ),
      ),
      file: v.pipe(
        v.string(),
        v.description(
          'File contents via `multipart/form-data`. If omitting this parameter, you must submit `content`.',
        ),
      ),
      filename: v.pipe(v.string(), v.description('Filename of file.')),
      filetype: v.pipe(
        v.string(),
        v.description('A [file type](/types/file#file_types) identifier.'),
      ),
      initial_comment: v.pipe(
        v.string(),
        v.description('The message text introducing the file in specified `channels`.'),
      ),
      thread_ts: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description(
          "Provide another message's `ts` value to upload this file as a reply. Never use a reply's `ts` value; use its parent instead.",
        ),
      ),
      title: v.pipe(v.string(), v.description('Title of file.')),
      token: v.pipe(
        v.string(),
        v.description('Authentication token. Requires scope: `files:write:user`'),
      ),
    }),
  ),
  response: v.pipe(
    v.strictObject({ file: ObjsFileSchema, ok: DefsOkTrueSchema }),
    v.description('Schema for successful response files.upload method'),
  ),
})

export const getMigrationExchangeHandler = defineHandler({
  query: v.object({
    token: v.string(),
    users: v.string(),
    team_id: v.optional(v.string()),
    to_old: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.pipe(
    v.looseObject({
      enterprise_id: v.string(),
      invalid_user_ids: v.optional(v.array(v.string())),
      ok: DefsOkTrueSchema,
      team_id: DefsTeamSchema,
      user_id_map: v.optional(v.any()),
    }),
    v.description('Schema for successful response from migration.exchange method'),
  ),
})

export const getOauthAccessHandler = defineHandler({
  query: v.partial(
    v.object({
      client_id: v.string(),
      client_secret: v.string(),
      code: v.string(),
      redirect_uri: v.string(),
      single_channel: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getOauthTokenHandler = defineHandler({
  query: v.partial(
    v.object({
      client_id: v.string(),
      client_secret: v.string(),
      code: v.string(),
      redirect_uri: v.string(),
      single_channel: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getOauthV2AccessHandler = defineHandler({
  query: v.object({
    client_id: v.optional(v.string()),
    client_secret: v.optional(v.string()),
    code: v.string(),
    redirect_uri: v.optional(v.string()),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postPinsAddHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channel: v.pipe(v.string(), v.description('Channel to pin the item in.')),
    timestamp: v.optional(v.pipe(v.string(), v.description('Timestamp of the message to pin.'))),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from pins.add method'),
  ),
})

export const getPinsListHandler = defineHandler({
  query: v.object({ token: v.string(), channel: v.string() }),
  response: v.pipe(v.any(), v.description('Schema for successful response from pins.list method')),
})

export const postPinsRemoveHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channel: v.pipe(v.string(), v.description('Channel where the item is pinned to.')),
    timestamp: v.optional(v.pipe(v.string(), v.description('Timestamp of the message to un-pin.'))),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from pins.remove method'),
  ),
})

export const postReactionsAddHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channel: v.pipe(
      v.string(),
      v.description('Channel where the message to add reaction to was posted.'),
    ),
    name: v.pipe(v.string(), v.description('Reaction (emoji) name.')),
    timestamp: v.pipe(v.string(), v.description('Timestamp of the message to add reaction to.')),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from reactions.add method'),
  ),
})

export const getReactionsGetHandler = defineHandler({
  query: v.object({
    token: v.string(),
    channel: v.optional(v.string()),
    file: v.optional(v.string()),
    file_comment: v.optional(v.string()),
    full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    timestamp: v.optional(v.string()),
  }),
  response: v.pipe(
    v.object({}),
    v.description('Schema for successful response from reactions.get method'),
  ),
})

export const getReactionsListHandler = defineHandler({
  query: v.object({
    token: v.string(),
    user: v.optional(v.string()),
    full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: v.pipe(
    v.strictObject({
      items: v.array(v.any()),
      ok: DefsOkTrueSchema,
      paging: v.optional(ObjsPagingSchema),
      response_metadata: v.optional(ObjsResponseMetadataSchema),
    }),
    v.description('Schema for successful response from reactions.list method'),
  ),
})

export const postReactionsRemoveHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channel: v.optional(
      v.pipe(
        v.string(),
        v.description('Channel where the message to remove reaction from was posted.'),
      ),
    ),
    file: v.optional(v.pipe(v.string(), v.description('File to remove reaction from.'))),
    file_comment: v.optional(
      v.pipe(v.string(), v.description('File comment to remove reaction from.')),
    ),
    name: v.pipe(v.string(), v.description('Reaction (emoji) name.')),
    timestamp: v.optional(
      v.pipe(v.string(), v.description('Timestamp of the message to remove reaction from.')),
    ),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from reactions.remove method'),
  ),
})

export const postRemindersAddHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    text: v.pipe(v.string(), v.description('The content of the reminder')),
    time: v.pipe(
      v.string(),
      v.description(
        'When this reminder should happen: the Unix timestamp (up to five years from now), the number of seconds until the reminder (if within 24 hours), or a natural language description (Ex. "in 15 minutes," or "every Thursday")',
      ),
    ),
    user: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user who will receive the reminder. If no user is specified, the reminder will go to user who created it.',
        ),
      ),
    ),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema }),
    v.description('Schema for successful response from reminders.add method'),
  ),
})

export const postRemindersCompleteHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({
      reminder: v.pipe(
        v.string(),
        v.description('The ID of the reminder to be marked as complete'),
      ),
    }),
  ),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from reminders.complete method'),
  ),
})

export const postRemindersDeleteHandler = defineHandler({
  header: v.partial(v.object({ token: v.string() })),
  form: v.partial(
    v.object({ reminder: v.pipe(v.string(), v.description('The ID of the reminder')) }),
  ),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from reminders.delete method'),
  ),
})

export const getRemindersInfoHandler = defineHandler({
  query: v.partial(v.object({ token: v.string(), reminder: v.string() })),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema }),
    v.description('Schema for successful response from reminders.info method'),
  ),
})

export const getRemindersListHandler = defineHandler({
  query: v.partial(v.object({ token: v.string() })),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema, reminders: v.array(ObjsReminderSchema) }),
    v.description('Schema for successful response from reminders.list method'),
  ),
})

export const getRtmConnectHandler = defineHandler({
  query: v.object({
    token: v.string(),
    batch_presence_aware: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    presence_sub: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.pipe(
    v.strictObject({
      ok: DefsOkTrueSchema,
      self: v.strictObject({ id: DefsUserIdSchema, name: v.string() }),
      team: v.strictObject({ domain: v.string(), id: DefsTeamSchema, name: v.string() }),
      url: v.pipe(v.string(), v.url()),
    }),
    v.description('Schema for successful response from rtm.connect method'),
  ),
})

export const getSearchMessagesHandler = defineHandler({
  query: v.object({
    token: v.string(),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    highlight: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    query: v.string(),
    sort: v.optional(v.string()),
    sort_dir: v.optional(v.string()),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const postStarsAddHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.partial(
    v.object({
      channel: v.pipe(
        v.string(),
        v.description(
          'Channel to add star to, or channel where the message to add star to was posted (used with `timestamp`).',
        ),
      ),
      file: v.pipe(v.string(), v.description('File to add star to.')),
      file_comment: v.pipe(v.string(), v.description('File comment to add star to.')),
      timestamp: v.pipe(v.string(), v.description('Timestamp of the message to add star to.')),
    }),
  ),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from stars.add method'),
  ),
})

export const getStarsListHandler = defineHandler({
  query: v.partial(
    v.object({
      token: v.string(),
      count: v.string(),
      page: v.string(),
      cursor: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.pipe(
    v.strictObject({
      items: v.array(v.any()),
      ok: DefsOkTrueSchema,
      paging: v.optional(ObjsPagingSchema),
    }),
    v.description('Schema for successful response from stars.list method'),
  ),
})

export const postStarsRemoveHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.partial(
    v.object({
      channel: v.pipe(
        v.string(),
        v.description(
          'Channel to remove star from, or channel where the message to remove star from was posted (used with `timestamp`).',
        ),
      ),
      file: v.pipe(v.string(), v.description('File to remove star from.')),
      file_comment: v.pipe(v.string(), v.description('File comment to remove star from.')),
      timestamp: v.pipe(v.string(), v.description('Timestamp of the message to remove star from.')),
    }),
  ),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from stars.remove method'),
  ),
})

export const getTeamAccessLogsHandler = defineHandler({
  query: v.object({
    token: v.string(),
    before: v.optional(v.string()),
    count: v.optional(v.string()),
    page: v.optional(v.string()),
  }),
  response: v.pipe(
    v.strictObject({
      logins: v.pipe(
        v.array(
          v.strictObject({
            count: v.pipe(v.number(), v.integer()),
            country: v.nullable(v.string()),
            date_first: v.pipe(v.number(), v.integer()),
            date_last: v.pipe(v.number(), v.integer()),
            ip: v.nullable(v.string()),
            isp: v.nullable(v.string()),
            region: v.nullable(v.string()),
            user_agent: v.string(),
            user_id: DefsUserIdSchema,
            username: v.string(),
          }),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema,
    }),
    v.description('Schema for successful response from team.accessLogs method'),
  ),
})

export const getTeamBillableInfoHandler = defineHandler({
  query: v.object({ token: v.string(), user: v.optional(v.string()) }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getTeamInfoHandler = defineHandler({
  query: v.object({ token: v.string(), team: v.optional(v.string()) }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema, team: ObjsTeamSchema }),
    v.description('Schema for successful response from team.info method'),
  ),
})

export const getTeamIntegrationLogsHandler = defineHandler({
  query: v.object({
    token: v.string(),
    app_id: v.optional(v.string()),
    change_type: v.optional(v.string()),
    count: v.optional(v.string()),
    page: v.optional(v.string()),
    service_id: v.optional(v.string()),
    user: v.optional(v.string()),
  }),
  response: v.pipe(
    v.strictObject({
      logs: v.pipe(
        v.array(
          v.strictObject({
            admin_app_id: v.optional(DefsAppIdSchema),
            app_id: DefsAppIdSchema,
            app_type: v.string(),
            change_type: v.string(),
            channel: v.optional(DefsChannelSchema),
            date: v.string(),
            scope: v.string(),
            service_id: v.optional(v.string()),
            service_type: v.optional(v.string()),
            user_id: DefsUserIdSchema,
            user_name: v.string(),
          }),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema,
    }),
    v.description('Schema for successful response from team.integrationLogs method'),
  ),
})

export const getTeamProfileGetHandler = defineHandler({
  query: v.object({ token: v.string(), visibility: v.optional(v.string()) }),
  response: v.pipe(
    v.strictObject({
      ok: DefsOkTrueSchema,
      profile: v.strictObject({
        fields: v.pipe(
          v.array(ObjsTeamProfileFieldSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    }),
    v.description('Schema for successful response from team.profile.get method'),
  ),
})

export const postUsergroupsCreateHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channels: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('A short description of the User Group.')),
    ),
    handle: v.optional(
      v.pipe(
        v.string(),
        v.description('A mention handle. Must be unique among channels, users and User Groups.'),
      ),
    ),
    include_count: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Include the number of users in each User Group.'),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('A name for the User Group. Must be unique among User Groups.'),
    ),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
    v.description('Schema for successful response from usergroups.create method'),
  ),
})

export const postUsergroupsDisableHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    include_count: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Include the number of users in the User Group.'),
      ),
    ),
    usergroup: v.pipe(v.string(), v.description('The encoded ID of the User Group to disable.')),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
    v.description('Schema for successful response from usergroups.disable method'),
  ),
})

export const postUsergroupsEnableHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    include_count: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Include the number of users in the User Group.'),
      ),
    ),
    usergroup: v.pipe(v.string(), v.description('The encoded ID of the User Group to enable.')),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
    v.description('Schema for successful response from usergroups.enable method'),
  ),
})

export const getUsergroupsListHandler = defineHandler({
  query: v.object({
    include_users: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    token: v.string(),
    include_count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include_disabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema, usergroups: v.array(ObjsSubteamSchema) }),
    v.description('Schema for successful response from usergroups.list method'),
  ),
})

export const postUsergroupsUpdateHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    channels: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('A short description of the User Group.')),
    ),
    handle: v.optional(
      v.pipe(
        v.string(),
        v.description('A mention handle. Must be unique among channels, users and User Groups.'),
      ),
    ),
    include_count: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Include the number of users in the User Group.'),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('A name for the User Group. Must be unique among User Groups.'),
      ),
    ),
    usergroup: v.pipe(v.string(), v.description('The encoded ID of the User Group to update.')),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
    v.description('Schema for successful response from usergroups.update method'),
  ),
})

export const getUsergroupsUsersListHandler = defineHandler({
  query: v.object({
    token: v.string(),
    include_disabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    usergroup: v.string(),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema, users: v.array(DefsUserIdSchema) }),
    v.description('Schema for successful response from usergroups.users.list method'),
  ),
})

export const postUsergroupsUsersUpdateHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({
    include_count: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Include the number of users in the User Group.'),
      ),
    ),
    usergroup: v.pipe(v.string(), v.description('The encoded ID of the User Group to update.')),
    users: v.pipe(
      v.string(),
      v.description(
        'A comma separated string of encoded user IDs that represent the entire list of users for the User Group.',
      ),
    ),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
    v.description('Schema for successful response from usergroups.users.update method'),
  ),
})

export const getUsersConversationsHandler = defineHandler({
  query: v.partial(
    v.object({
      token: v.string(),
      user: v.string(),
      types: v.string(),
      exclude_archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor: v.string(),
    }),
  ),
  response: v.pipe(
    v.looseObject({
      channels: v.pipe(
        v.array(ObjsConversationSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
      ok: DefsOkTrueSchema,
      response_metadata: v.optional(v.strictObject({ next_cursor: v.string() })),
    }),
    v.description(
      'Schema for successful response from users.conversations method. Returned conversation objects do not include `num_members` or `is_member`',
    ),
  ),
})

export const postUsersDeletePhotoHandler = defineHandler({
  form: v.object({
    token: v.pipe(
      v.string(),
      v.description('Authentication token. Requires scope: `users.profile:write`'),
    ),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from users.deletePhoto method'),
  ),
})

export const getUsersGetPresenceHandler = defineHandler({
  query: v.object({ token: v.string(), user: v.optional(v.string()) }),
  response: v.pipe(
    v.looseObject({
      auto_away: v.optional(v.boolean()),
      connection_count: v.optional(v.pipe(v.number(), v.integer())),
      last_activity: v.optional(v.pipe(v.number(), v.integer())),
      manual_away: v.optional(v.boolean()),
      ok: DefsOkTrueSchema,
      online: v.optional(v.boolean()),
      presence: v.string(),
    }),
    v.description(
      'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
    ),
  ),
})

export const getUsersIdentityHandler = defineHandler({
  query: v.partial(v.object({ token: v.string() })),
  response: v.pipe(
    v.any(),
    v.description('Schema for successful response from users.identity method'),
  ),
})

export const getUsersInfoHandler = defineHandler({
  query: v.object({
    token: v.string(),
    include_locale: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    user: v.optional(v.string()),
  }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema, user: ObjsUserSchema }),
    v.description('Schema for successful response from users.info method'),
  ),
})

export const getUsersListHandler = defineHandler({
  query: v.partial(
    v.object({
      token: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor: v.string(),
      include_locale: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.strictObject({
      cache_ts: v.pipe(v.number(), v.integer()),
      members: v.pipe(
        v.array(ObjsUserSchema),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      ok: DefsOkTrueSchema,
      response_metadata: v.optional(ObjsResponseMetadataSchema),
    }),
    v.description('Schema for successful response from users.list method'),
  ),
})

export const getUsersLookupByEmailHandler = defineHandler({
  query: v.object({ token: v.string(), email: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema, user: ObjsUserSchema }),
    v.description('Schema for successful response from users.lookupByEmail method'),
  ),
})

export const getUsersProfileGetHandler = defineHandler({
  query: v.object({
    token: v.string(),
    include_labels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    user: v.optional(v.string()),
  }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema, profile: ObjsUserProfileSchema }),
    v.description('Schema for successful response from users.profile.get method'),
  ),
})

export const postUsersProfileSetHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of a single key to set. Usable only if `profile` is not passed.'),
      ),
      profile: v.pipe(
        v.string(),
        v.description(
          'Collection of key:value pairs presented as a URL-encoded JSON hash. At most 50 fields may be set. Each field name is limited to 255 characters.',
        ),
      ),
      user: v.pipe(
        v.string(),
        v.description(
          'ID of user to change. This argument may only be specified by team admins on paid teams.',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description('Value to set a single key to. Usable only if `profile` is not passed.'),
      ),
    }),
  ),
  response: v.pipe(
    v.strictObject({
      email_pending: v.optional(v.pipe(v.string(), v.email())),
      ok: DefsOkTrueSchema,
      profile: ObjsUserProfileSchema,
      username: v.string(),
    }),
    v.description('Schema for successful response from users.profile.set method'),
  ),
})

export const postUsersSetActiveHandler = defineHandler({
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from users.setActive method'),
  ),
})

export const postUsersSetPhotoHandler = defineHandler({
  form: v.object({
    crop_w: v.optional(
      v.pipe(v.string(), v.description('Width/height of crop box (always square)')),
    ),
    crop_x: v.optional(
      v.pipe(v.string(), v.description('X coordinate of top-left corner of crop box')),
    ),
    crop_y: v.optional(
      v.pipe(v.string(), v.description('Y coordinate of top-left corner of crop box')),
    ),
    image: v.optional(
      v.pipe(v.string(), v.description('File contents via `multipart/form-data`.')),
    ),
    token: v.pipe(
      v.string(),
      v.description('Authentication token. Requires scope: `users.profile:write`'),
    ),
  }),
  response: v.pipe(
    v.strictObject({
      ok: DefsOkTrueSchema,
      profile: v.strictObject({
        avatar_hash: v.pipe(v.string(), v.regex(/^[0-9a-f]{12}$/)),
        image_1024: v.pipe(v.string(), v.url()),
        image_192: v.pipe(v.string(), v.url()),
        image_24: v.pipe(v.string(), v.url()),
        image_32: v.pipe(v.string(), v.url()),
        image_48: v.pipe(v.string(), v.url()),
        image_512: v.pipe(v.string(), v.url()),
        image_72: v.pipe(v.string(), v.url()),
        image_original: v.pipe(v.string(), v.url()),
      }),
    }),
    v.description('Schema for successful response from users.setPhoto method'),
  ),
})

export const postUsersSetPresenceHandler = defineHandler({
  header: v.object({ token: v.string() }),
  form: v.object({ presence: v.pipe(v.string(), v.description('Either `auto` or `away`')) }),
  response: v.pipe(
    v.strictObject({ ok: DefsOkTrueSchema }),
    v.description('Schema for successful response from users.setPresence method'),
  ),
})

export const getViewsOpenHandler = defineHandler({
  query: v.object({ trigger_id: v.string(), view: v.string() }),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getViewsPublishHandler = defineHandler({
  query: v.object({ user_id: v.string(), view: v.string(), hash: v.optional(v.string()) }),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getViewsPushHandler = defineHandler({
  query: v.object({ trigger_id: v.string(), view: v.string() }),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getViewsUpdateHandler = defineHandler({
  query: v.partial(
    v.object({ view_id: v.string(), external_id: v.string(), view: v.string(), hash: v.string() }),
  ),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getWorkflowsStepCompletedHandler = defineHandler({
  query: v.object({ workflow_step_execute_id: v.string(), outputs: v.optional(v.string()) }),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getWorkflowsStepFailedHandler = defineHandler({
  query: v.object({ workflow_step_execute_id: v.string(), error: v.string() }),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})

export const getWorkflowsUpdateStepHandler = defineHandler({
  query: v.object({
    workflow_step_edit_id: v.string(),
    inputs: v.optional(v.string()),
    outputs: v.optional(v.string()),
    step_name: v.optional(v.string()),
    step_image_url: v.optional(v.string()),
  }),
  header: v.object({ token: v.string() }),
  response: v.pipe(
    v.looseObject({ ok: DefsOkTrueSchema }),
    v.description(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  ),
})
