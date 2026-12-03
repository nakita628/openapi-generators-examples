import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const BlocksSchema = type(type({ type: 'string', '+': 'delete' }))
  .array()
  .describe(
    "This is a very loose definition, in the future, we'll populate this with deeper schema in this definition namespace.",
  )
  .configure({ ref: 'blocks' })

export type Blocks = typeof BlocksSchema.infer

export const DefsAppIdSchema = type('string')
  .and(/^A[A-Z0-9]{1,}$/)
  .configure({ ref: 'defs_app_id' })

export type DefsAppId = typeof DefsAppIdSchema.infer

export const DefsBotIdSchema = type('string')
  .and(/^B[A-Z0-9]{8,}$/)
  .configure({ ref: 'defs_bot_id' })

export type DefsBotId = typeof DefsBotIdSchema.infer

export const DefsChannelSchema = type('string')
  .and(/^[CGD][A-Z0-9]{8,}$/)
  .configure({ ref: 'defs_channel' })

export type DefsChannel = typeof DefsChannelSchema.infer

export const DefsChannelIdSchema = type('string')
  .and(/^[C][A-Z0-9]{2,}$/)
  .configure({ ref: 'defs_channel_id' })

export type DefsChannelId = typeof DefsChannelIdSchema.infer

export const DefsChannelNameSchema = type('string').configure({ ref: 'defs_channel_name' })

export type DefsChannelName = typeof DefsChannelNameSchema.infer

export const DefsCommentIdSchema = type('string')
  .and(/^Fc[A-Z0-9]{8,}$/)
  .configure({ ref: 'defs_comment_id' })

export type DefsCommentId = typeof DefsCommentIdSchema.infer

export const DefsDmIdSchema = type('string')
  .and(/^[D][A-Z0-9]{8,}$/)
  .configure({ ref: 'defs_dm_id' })

export type DefsDmId = typeof DefsDmIdSchema.infer

export const DefsEnterpriseIdSchema = type('string')
  .and(/^[E][A-Z0-9]{8,}$/)
  .configure({ ref: 'defs_enterprise_id' })

export type DefsEnterpriseId = typeof DefsEnterpriseIdSchema.infer

export const DefsEnterpriseNameSchema = type('string').configure({ ref: 'defs_enterprise_name' })

export type DefsEnterpriseName = typeof DefsEnterpriseNameSchema.infer

export const DefsEnterpriseUserIdSchema = type('string')
  .and(/^[WU][A-Z0-9]{8,}$/)
  .configure({ ref: 'defs_enterprise_user_id' })

export type DefsEnterpriseUserId = typeof DefsEnterpriseUserIdSchema.infer

export const DefsFileIdSchema = type('string')
  .and(/^[F][A-Z0-9]{8,}$/)
  .configure({ ref: 'defs_file_id' })

export type DefsFileId = typeof DefsFileIdSchema.infer

export const DefsGroupIdSchema = type('string')
  .and(/^[G][A-Z0-9]{8,}$/)
  .configure({ ref: 'defs_group_id' })

export type DefsGroupId = typeof DefsGroupIdSchema.infer

export const DefsOkFalseSchema = type('false').configure({ ref: 'defs_ok_false' })

export type DefsOkFalse = typeof DefsOkFalseSchema.infer

export const DefsOkTrueSchema = type('true').configure({ ref: 'defs_ok_true' })

export type DefsOkTrue = typeof DefsOkTrueSchema.infer

export const DefsOptionalAppIdSchema = type('string')
  .and(/^(A[A-Z0-9]{1,})?$/)
  .configure({ ref: 'defs_optional_app_id' })

export type DefsOptionalAppId = typeof DefsOptionalAppIdSchema.infer

export const DefsPinnedInfoSchema = type({ '+': 'reject' }).configure({ ref: 'defs_pinned_info' })

export type DefsPinnedInfo = typeof DefsPinnedInfoSchema.infer

export const DefsReminderIdSchema = type('string')
  .and(/^Rm[A-Z0-9]{8,}$/)
  .configure({ ref: 'defs_reminder_id' })

export type DefsReminderId = typeof DefsReminderIdSchema.infer

export const DefsSubteamIdSchema = type('string')
  .and(/^S[A-Z0-9]{2,}$/)
  .configure({ ref: 'defs_subteam_id' })

export type DefsSubteamId = typeof DefsSubteamIdSchema.infer

export const DefsTeamSchema = type('string')
  .and(/^[T][A-Z0-9]{2,}$/)
  .configure({ ref: 'defs_team' })

export type DefsTeam = typeof DefsTeamSchema.infer

export const DefsTopicPurposeCreatorSchema = type('string')
  .and(/^[UW][A-Z0-9]{8,}$|^$/)
  .configure({ ref: 'defs_topic_purpose_creator' })

export type DefsTopicPurposeCreator = typeof DefsTopicPurposeCreatorSchema.infer

export const DefsTsSchema = type('string')
  .and(/^\d{10}\.\d{6}$/)
  .configure({ ref: 'defs_ts' })

export type DefsTs = typeof DefsTsSchema.infer

export const DefsUserIdSchema = type('string')
  .and(/^[UW][A-Z0-9]{2,}$/)
  .configure({ ref: 'defs_user_id' })

export type DefsUserId = typeof DefsUserIdSchema.infer

export const DefsWorkspaceIdSchema = type('string')
  .and(/^[TE][A-Z0-9]{8,}$/)
  .configure({ ref: 'defs_workspace_id' })

export type DefsWorkspaceId = typeof DefsWorkspaceIdSchema.infer

export const ObjsBotProfileSchema = type({
  app_id: DefsAppIdSchema,
  deleted: 'boolean',
  icons: type({
    image_36: 'string.url',
    image_48: 'string.url',
    image_72: 'string.url',
    '+': 'reject',
  }),
  id: DefsBotIdSchema,
  name: 'string',
  team_id: DefsTeamSchema,
  updated: 'number.integer',
  '+': 'reject',
}).configure({ ref: 'objs_bot_profile' })

export type ObjsBotProfile = typeof ObjsBotProfileSchema.infer

export const ObjsReactionSchema = type({
  count: 'number.integer',
  name: 'string',
  users: type(DefsUserIdSchema).array(),
  '+': 'delete',
}).configure({ ref: 'objs_reaction' })

export type ObjsReaction = typeof ObjsReactionSchema.infer

export const ObjsCommentSchema = type({
  comment: 'string',
  created: 'number.integer',
  id: DefsCommentIdSchema,
  is_intro: 'boolean',
  'is_starred?': 'boolean',
  'num_stars?': 'number.integer',
  'pinned_info?': DefsPinnedInfoSchema,
  'pinned_to?': type(DefsChannelSchema).array(),
  'reactions?': type(ObjsReactionSchema).array(),
  timestamp: 'number.integer',
  user: DefsUserIdSchema,
  '+': 'reject',
}).configure({ ref: 'objs_comment' })

export type ObjsComment = typeof ObjsCommentSchema.infer

export const ObjsFileSchema = type({
  'channels?': type(DefsChannelIdSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'comments_count?': 'number.integer',
  'created?': 'number.integer',
  'date_delete?': 'number.integer',
  'display_as_bot?': 'boolean',
  'editable?': 'boolean',
  'editor?': DefsUserIdSchema,
  'external_id?': 'string',
  'external_type?': 'string',
  'external_url?': 'string.url',
  'filetype?': 'string',
  'groups?': type(DefsGroupIdSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'has_rich_preview?': 'boolean',
  'id?': DefsFileIdSchema,
  'image_exif_rotation?': 'number.integer',
  'ims?': type(DefsDmIdSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'is_external?': 'boolean',
  'is_public?': 'boolean',
  'is_starred?': 'boolean',
  'is_tombstoned?': 'boolean',
  'last_editor?': DefsUserIdSchema,
  'mimetype?': 'string',
  'mode?': 'string',
  'name?': 'string',
  'non_owner_editable?': 'boolean',
  'num_stars?': 'number.integer',
  'original_h?': 'number.integer',
  'original_w?': 'number.integer',
  'permalink?': 'string.url',
  'permalink_public?': 'string.url',
  'pinned_info?': DefsPinnedInfoSchema,
  'pinned_to?': type(DefsChannelSchema).array(),
  'pretty_type?': 'string',
  'preview?': 'string',
  'public_url_shared?': 'boolean',
  'reactions?': type(ObjsReactionSchema).array(),
  'shares?': type({ 'private?': 'unknown', 'public?': 'unknown', '+': 'reject' }),
  'size?': 'number.integer',
  'source_team?': DefsTeamSchema,
  'state?': 'string',
  'thumb_1024?': 'string.url',
  'thumb_1024_h?': 'number.integer',
  'thumb_1024_w?': 'number.integer',
  'thumb_160?': 'string.url',
  'thumb_360?': 'string.url',
  'thumb_360_h?': 'number.integer',
  'thumb_360_w?': 'number.integer',
  'thumb_480?': 'string.url',
  'thumb_480_h?': 'number.integer',
  'thumb_480_w?': 'number.integer',
  'thumb_64?': 'string.url',
  'thumb_720?': 'string.url',
  'thumb_720_h?': 'number.integer',
  'thumb_720_w?': 'number.integer',
  'thumb_80?': 'string.url',
  'thumb_800?': 'string.url',
  'thumb_800_h?': 'number.integer',
  'thumb_800_w?': 'number.integer',
  'thumb_960?': 'string.url',
  'thumb_960_h?': 'number.integer',
  'thumb_960_w?': 'number.integer',
  'thumb_tiny?': 'string',
  'timestamp?': 'number.integer',
  'title?': 'string',
  'updated?': 'number.integer',
  'url_private?': 'string.url',
  'url_private_download?': 'string.url',
  'user?': 'string',
  'user_team?': DefsTeamSchema,
  'username?': 'string',
  '+': 'reject',
}).configure({ ref: 'objs_file' })

export type ObjsFile = typeof ObjsFileSchema.infer

export const ObjsUserProfileShortSchema = type({
  avatar_hash: 'string',
  display_name: 'string',
  'display_name_normalized?': 'string',
  first_name: 'string | null',
  image_72: 'string.url',
  is_restricted: 'boolean',
  is_ultra_restricted: 'boolean',
  name: 'string',
  real_name: 'string',
  'real_name_normalized?': 'string',
  team: DefsWorkspaceIdSchema,
  '+': 'reject',
}).configure({ ref: 'objs_user_profile_short' })

export type ObjsUserProfileShort = typeof ObjsUserProfileShortSchema.infer

export const ObjsMessageSchema = type({
  'attachments?': type(
    type(
      type({
        'fallback?': 'string',
        id: 'number.integer',
        'image_bytes?': 'number.integer',
        'image_height?': 'number.integer',
        'image_url?': 'string',
        'image_width?': 'number.integer',
        '+': 'reject',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'blocks?': BlocksSchema,
  'bot_id?': 'unknown',
  'bot_profile?': ObjsBotProfileSchema,
  'client_msg_id?': 'string',
  'comment?': ObjsCommentSchema,
  'display_as_bot?': 'boolean',
  'file?': ObjsFileSchema,
  'files?': type(type(ObjsFileSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'icons?': type({ 'emoji?': 'string', 'image_64?': 'string.url', '+': 'reject' }),
  'inviter?': DefsUserIdSchema,
  'is_delayed_message?': 'boolean',
  'is_intro?': 'boolean',
  'is_starred?': 'boolean',
  'last_read?': DefsTsSchema,
  'latest_reply?': DefsTsSchema,
  'name?': 'string',
  'old_name?': 'string',
  'parent_user_id?': DefsUserIdSchema,
  'permalink?': 'string.url',
  'pinned_to?': type(DefsChannelSchema).array(),
  'purpose?': 'string',
  'reactions?': type(ObjsReactionSchema).array(),
  'reply_count?': 'number.integer',
  'reply_users?': type(type(DefsUserIdSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'reply_users_count?': 'number.integer',
  'source_team?': DefsWorkspaceIdSchema,
  'subscribed?': 'boolean',
  'subtype?': 'string',
  'team?': DefsWorkspaceIdSchema,
  text: 'string',
  'thread_ts?': DefsTsSchema,
  'topic?': 'string',
  ts: DefsTsSchema,
  type: 'string',
  'unread_count?': 'number.integer',
  'upload?': 'boolean',
  'user?': DefsUserIdSchema,
  'user_profile?': ObjsUserProfileShortSchema,
  'user_team?': DefsWorkspaceIdSchema,
  'username?': 'string',
  '+': 'reject',
}).configure({ ref: 'objs_message' })

export type ObjsMessage = typeof ObjsMessageSchema.infer

export const ObjsChannelSchema = type({
  'accepted_user?': DefsUserIdSchema,
  created: 'number.integer',
  creator: DefsUserIdSchema,
  id: DefsChannelIdSchema,
  'is_archived?': 'boolean',
  is_channel: 'boolean',
  'is_frozen?': 'boolean',
  'is_general?': 'boolean',
  'is_member?': 'boolean',
  'is_moved?': 'number.integer',
  is_mpim: 'boolean',
  'is_non_threadable?': 'boolean',
  is_org_shared: 'boolean',
  'is_pending_ext_shared?': 'boolean',
  is_private: 'boolean',
  'is_read_only?': 'boolean',
  is_shared: 'boolean',
  'is_thread_only?': 'boolean',
  'last_read?': DefsTsSchema,
  'latest?': 'unknown',
  members: type(type(DefsUserIdSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  name: 'string',
  name_normalized: 'string',
  'num_members?': 'number.integer',
  'pending_shared?': type(type(DefsTeamSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'previous_names?': type(type(DefsChannelNameSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'priority?': 'number',
  purpose: type({
    creator: DefsTopicPurposeCreatorSchema,
    last_set: 'number.integer',
    value: 'string',
    '+': 'reject',
  }),
  topic: type({
    creator: DefsTopicPurposeCreatorSchema,
    last_set: 'number.integer',
    value: 'string',
    '+': 'reject',
  }),
  'unlinked?': 'number.integer',
  'unread_count?': 'number.integer',
  'unread_count_display?': 'number.integer',
  '+': 'reject',
}).configure({ ref: 'objs_channel' })

export type ObjsChannel = typeof ObjsChannelSchema.infer

export const ObjsCommentsSchema = type('unknown[]').configure({ ref: 'objs_comments' })

export type ObjsComments = typeof ObjsCommentsSchema.infer

export const ObjsExternalOrgMigrationsSchema = type({
  current: type(type({ date_started: 'number.integer', team_id: 'string' })).array(),
  date_updated: 'number.integer',
}).configure({ ref: 'objs_external_org_migrations' })

export type ObjsExternalOrgMigrations = typeof ObjsExternalOrgMigrationsSchema.infer

export const ObjsIconSchema = type({
  'image_102?': 'string',
  'image_132?': 'string',
  'image_230?': 'string',
  'image_34?': 'string',
  'image_44?': 'string',
  'image_68?': 'string',
  'image_88?': 'string',
  'image_default?': 'boolean',
}).configure({ ref: 'objs_icon' })

export type ObjsIcon = typeof ObjsIconSchema.infer

export const ObjsPrimaryOwnerSchema = type({ email: 'string', id: 'string' }).configure({
  ref: 'objs_primary_owner',
})

export type ObjsPrimaryOwner = typeof ObjsPrimaryOwnerSchema.infer

export const ObjsTeamSchema = type({
  'archived?': 'boolean',
  'avatar_base_url?': 'string.url',
  'created?': 'number.integer',
  'date_create?': 'number.integer',
  'deleted?': 'boolean',
  'description?': 'string | null',
  'discoverable?': 'unknown',
  domain: 'string',
  email_domain: 'string',
  'enterprise_id?': DefsEnterpriseIdSchema,
  'enterprise_name?': DefsEnterpriseNameSchema,
  'external_org_migrations?': ObjsExternalOrgMigrationsSchema,
  'has_compliance_export?': 'boolean',
  icon: ObjsIconSchema,
  id: DefsWorkspaceIdSchema,
  'is_assigned?': 'boolean',
  'is_enterprise?': 'number.integer',
  'is_over_storage_limit?': 'boolean',
  'limit_ts?': 'number.integer',
  'locale?': 'string',
  'messages_count?': 'number.integer',
  'msg_edit_window_mins?': 'number.integer',
  name: 'string',
  'over_integrations_limit?': 'boolean',
  'over_storage_limit?': 'boolean',
  'pay_prod_cur?': 'string',
  'plan?': "'' | 'std' | 'plus' | 'compliance' | 'enterprise'",
  'primary_owner?': ObjsPrimaryOwnerSchema,
  'sso_provider?': type({ 'label?': 'string', 'name?': 'string', 'type?': 'string' }),
  '+': 'reject',
}).configure({ ref: 'objs_team' })

export type ObjsTeam = typeof ObjsTeamSchema.infer

export const ObjsConversationSchema = type('unknown').configure({ ref: 'objs_conversation' })

export type ObjsConversation = typeof ObjsConversationSchema.infer

export const ObjsEnterpriseUserSchema = type({
  enterprise_id: DefsEnterpriseIdSchema,
  enterprise_name: DefsEnterpriseNameSchema,
  id: DefsEnterpriseUserIdSchema,
  is_admin: 'boolean',
  is_owner: 'boolean',
  teams: type(DefsTeamSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
}).configure({ ref: 'objs_enterprise_user' })

export type ObjsEnterpriseUser = typeof ObjsEnterpriseUserSchema.infer

export const ObjsPagingSchema = type({
  'count?': 'number.integer',
  page: 'number.integer',
  'pages?': 'number.integer',
  'per_page?': 'number.integer',
  'spill?': 'number.integer',
  total: 'number.integer',
  '+': 'reject',
}).configure({ ref: 'objs_paging' })

export type ObjsPaging = typeof ObjsPagingSchema.infer

export const ObjsReminderSchema = type({
  'complete_ts?': 'number.integer',
  creator: DefsUserIdSchema,
  id: DefsReminderIdSchema,
  recurring: 'boolean',
  text: 'string',
  'time?': 'number.integer',
  user: DefsUserIdSchema,
  '+': 'reject',
}).configure({ ref: 'objs_reminder' })

export type ObjsReminder = typeof ObjsReminderSchema.infer

export const ObjsResourcesSchema = type({
  'excluded_ids?': 'unknown[]',
  ids: 'unknown[]',
  'wildcard?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'objs_resources' })

export type ObjsResources = typeof ObjsResourcesSchema.infer

export const ObjsResponseMetadataSchema = type('unknown').configure({
  ref: 'objs_response_metadata',
})

export type ObjsResponseMetadata = typeof ObjsResponseMetadataSchema.infer

export const ObjsScopesSchema = type('string[]').configure({ ref: 'objs_scopes' })

export type ObjsScopes = typeof ObjsScopesSchema.infer

export const ObjsSubteamSchema = type({
  auto_provision: 'boolean',
  auto_type: 'unknown',
  'channel_count?': 'number.integer',
  created_by: DefsUserIdSchema,
  date_create: 'number.integer',
  date_delete: 'number.integer',
  date_update: 'number.integer',
  deleted_by: 'unknown',
  description: 'string',
  enterprise_subteam_id: 'string',
  handle: 'string',
  id: DefsSubteamIdSchema,
  is_external: 'boolean',
  is_subteam: 'boolean',
  is_usergroup: 'boolean',
  name: 'string',
  prefs: type({
    channels: type(DefsChannelIdSchema).array(),
    groups: type(DefsGroupIdSchema).array(),
    '+': 'reject',
  }),
  team_id: DefsTeamSchema,
  updated_by: DefsUserIdSchema,
  'user_count?': 'number.integer',
  'users?': type(DefsUserIdSchema).array(),
  '+': 'reject',
}).configure({ ref: 'objs_subteam' })

export type ObjsSubteam = typeof ObjsSubteamSchema.infer

export const ObjsTeamProfileFieldOptionSchema = type({
  'is_custom?': 'boolean | null',
  'is_multiple_entry?': 'boolean | null',
  'is_protected?': 'boolean | null',
  'is_scim?': 'boolean | null',
  '+': 'reject',
}).configure({ ref: 'objs_team_profile_field_option' })

export type ObjsTeamProfileFieldOption = typeof ObjsTeamProfileFieldOptionSchema.infer

export const ObjsTeamProfileFieldSchema = type({
  'field_name?': 'string | null',
  hint: 'string',
  id: type('string').and(/^X[a-zA-Z0-9]{9,}$/),
  'is_hidden?': 'boolean',
  label: 'string',
  'options?': 'unknown',
  ordering: 'number',
  'possible_values?': 'string[] | null',
  type: "'text' | 'date' | 'link' | 'mailto' | 'options_list' | 'user'",
  '+': 'reject',
}).configure({ ref: 'objs_team_profile_field' })

export type ObjsTeamProfileField = typeof ObjsTeamProfileFieldSchema.infer

export const ObjsUserProfileSchema = type({
  'always_active?': 'boolean',
  'api_app_id?': DefsOptionalAppIdSchema,
  avatar_hash: 'string',
  'bot_id?': DefsBotIdSchema,
  display_name: 'string',
  display_name_normalized: 'string',
  'email?': 'string.email | null',
  fields: type(type(type({})).or('unknown[]')).or('null'),
  'first_name?': 'string | null',
  'guest_expiration_ts?': 'number.integer | null',
  'guest_invited_by?': 'string | null',
  'image_1024?': 'string.url | null',
  'image_192?': 'string.url | null',
  'image_24?': 'string.url | null',
  'image_32?': 'string.url | null',
  'image_48?': 'string.url | null',
  'image_512?': 'string.url | null',
  'image_72?': 'string.url | null',
  'image_original?': 'string.url | null',
  'is_app_user?': 'boolean',
  'is_custom_image?': 'boolean',
  'is_restricted?': 'boolean | null',
  'is_ultra_restricted?': 'boolean | null',
  'last_avatar_image_hash?': 'string',
  'last_name?': 'string | null',
  'memberships_count?': 'number.integer',
  'name?': 'string | null',
  phone: 'string',
  'pronouns?': 'string',
  real_name: 'string',
  real_name_normalized: 'string',
  skype: 'string',
  'status_default_emoji?': 'string',
  'status_default_text?': 'string',
  'status_default_text_canonical?': 'string | null',
  status_emoji: 'string',
  'status_expiration?': 'number.integer',
  status_text: 'string',
  'status_text_canonical?': 'string | null',
  'team?': DefsWorkspaceIdSchema,
  title: 'string',
  'updated?': 'number.integer',
  'user_id?': 'string',
  'username?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'objs_user_profile' })

export type ObjsUserProfile = typeof ObjsUserProfileSchema.infer

export const ObjsUserSchema = type('unknown').configure({ ref: 'objs_user' })

export type ObjsUser = typeof ObjsUserSchema.infer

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
      schema: resolver(
        type({
          invite_request_id: type('string').describe('ID of the request to invite.'),
          'team_id?': type('string').describe(
            'ID for the workspace where the invite request was made.',
          ),
        }),
      ),
    },
  },
}
