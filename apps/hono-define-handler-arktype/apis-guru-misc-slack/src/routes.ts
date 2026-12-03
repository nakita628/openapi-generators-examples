import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BlocksSchema = type(type({ type: 'string', '+': 'delete' }))
  .array()
  .describe(
    "This is a very loose definition, in the future, we'll populate this with deeper schema in this definition namespace.",
  )

export type Blocks = typeof BlocksSchema.infer

export const DefsAppIdSchema = type('string').and(/^A[A-Z0-9]{1,}$/)

export type DefsAppId = typeof DefsAppIdSchema.infer

export const DefsBotIdSchema = type('string').and(/^B[A-Z0-9]{8,}$/)

export type DefsBotId = typeof DefsBotIdSchema.infer

export const DefsChannelSchema = type('string').and(/^[CGD][A-Z0-9]{8,}$/)

export type DefsChannel = typeof DefsChannelSchema.infer

export const DefsChannelIdSchema = type('string').and(/^[C][A-Z0-9]{2,}$/)

export type DefsChannelId = typeof DefsChannelIdSchema.infer

export const DefsChannelNameSchema = type('string')

export type DefsChannelName = typeof DefsChannelNameSchema.infer

export const DefsCommentIdSchema = type('string').and(/^Fc[A-Z0-9]{8,}$/)

export type DefsCommentId = typeof DefsCommentIdSchema.infer

export const DefsDmIdSchema = type('string').and(/^[D][A-Z0-9]{8,}$/)

export type DefsDmId = typeof DefsDmIdSchema.infer

export const DefsEnterpriseIdSchema = type('string').and(/^[E][A-Z0-9]{8,}$/)

export type DefsEnterpriseId = typeof DefsEnterpriseIdSchema.infer

export const DefsEnterpriseNameSchema = type('string')

export type DefsEnterpriseName = typeof DefsEnterpriseNameSchema.infer

export const DefsEnterpriseUserIdSchema = type('string').and(/^[WU][A-Z0-9]{8,}$/)

export type DefsEnterpriseUserId = typeof DefsEnterpriseUserIdSchema.infer

export const DefsFileIdSchema = type('string').and(/^[F][A-Z0-9]{8,}$/)

export type DefsFileId = typeof DefsFileIdSchema.infer

export const DefsGroupIdSchema = type('string').and(/^[G][A-Z0-9]{8,}$/)

export type DefsGroupId = typeof DefsGroupIdSchema.infer

export const DefsOkFalseSchema = type('false')

export type DefsOkFalse = typeof DefsOkFalseSchema.infer

export const DefsOkTrueSchema = type('true')

export type DefsOkTrue = typeof DefsOkTrueSchema.infer

export const DefsOptionalAppIdSchema = type('string').and(/^(A[A-Z0-9]{1,})?$/)

export type DefsOptionalAppId = typeof DefsOptionalAppIdSchema.infer

export const DefsPinnedInfoSchema = type({ '+': 'reject' })

export type DefsPinnedInfo = typeof DefsPinnedInfoSchema.infer

export const DefsReminderIdSchema = type('string').and(/^Rm[A-Z0-9]{8,}$/)

export type DefsReminderId = typeof DefsReminderIdSchema.infer

export const DefsSubteamIdSchema = type('string').and(/^S[A-Z0-9]{2,}$/)

export type DefsSubteamId = typeof DefsSubteamIdSchema.infer

export const DefsTeamSchema = type('string').and(/^[T][A-Z0-9]{2,}$/)

export type DefsTeam = typeof DefsTeamSchema.infer

export const DefsTopicPurposeCreatorSchema = type('string').and(/^[UW][A-Z0-9]{8,}$|^$/)

export type DefsTopicPurposeCreator = typeof DefsTopicPurposeCreatorSchema.infer

export const DefsTsSchema = type('string').and(/^\d{10}\.\d{6}$/)

export type DefsTs = typeof DefsTsSchema.infer

export const DefsUserIdSchema = type('string').and(/^[UW][A-Z0-9]{2,}$/)

export type DefsUserId = typeof DefsUserIdSchema.infer

export const DefsWorkspaceIdSchema = type('string').and(/^[TE][A-Z0-9]{8,}$/)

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
})

export type ObjsBotProfile = typeof ObjsBotProfileSchema.infer

export const ObjsReactionSchema = type({
  count: 'number.integer',
  name: 'string',
  users: type(DefsUserIdSchema).array(),
  '+': 'delete',
})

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
})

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
})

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
})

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
})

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
})

export type ObjsChannel = typeof ObjsChannelSchema.infer

export const ObjsCommentsSchema = type('unknown[]')

export type ObjsComments = typeof ObjsCommentsSchema.infer

export const ObjsExternalOrgMigrationsSchema = type({
  current: type(type({ date_started: 'number.integer', team_id: 'string' })).array(),
  date_updated: 'number.integer',
})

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
})

export type ObjsIcon = typeof ObjsIconSchema.infer

export const ObjsPrimaryOwnerSchema = type({ email: 'string', id: 'string' })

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
})

export type ObjsTeam = typeof ObjsTeamSchema.infer

export const ObjsConversationSchema = type('unknown')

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
})

export type ObjsEnterpriseUser = typeof ObjsEnterpriseUserSchema.infer

export const ObjsPagingSchema = type({
  'count?': 'number.integer',
  page: 'number.integer',
  'pages?': 'number.integer',
  'per_page?': 'number.integer',
  'spill?': 'number.integer',
  total: 'number.integer',
  '+': 'reject',
})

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
})

export type ObjsReminder = typeof ObjsReminderSchema.infer

export const ObjsResourcesSchema = type({
  'excluded_ids?': 'unknown[]',
  ids: 'unknown[]',
  'wildcard?': 'boolean',
  '+': 'reject',
})

export type ObjsResources = typeof ObjsResourcesSchema.infer

export const ObjsResponseMetadataSchema = type('unknown')

export type ObjsResponseMetadata = typeof ObjsResponseMetadataSchema.infer

export const ObjsScopesSchema = type('string[]')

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
})

export type ObjsSubteam = typeof ObjsSubteamSchema.infer

export const ObjsTeamProfileFieldOptionSchema = type({
  'is_custom?': 'boolean | null',
  'is_multiple_entry?': 'boolean | null',
  'is_protected?': 'boolean | null',
  'is_scim?': 'boolean | null',
  '+': 'reject',
})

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
})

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
})

export type ObjsUserProfile = typeof ObjsUserProfileSchema.infer

export const ObjsUserSchema = type('unknown')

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
      schema: type({
        invite_request_id: type('string').describe('ID of the request to invite.'),
        'team_id?': type('string').describe(
          'ID for the workspace where the invite request was made.',
        ),
      }),
    },
  },
}

export const postAdminAppsApproveHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'app_id?': type('string').describe('The id of the app to approve.'),
      'request_id?': type('string').describe('The id of the request to approve.'),
      'team_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAdminAppsApprovedListHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
      'team_id?': 'string',
      'enterprise_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAdminAppsRequestsListHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
      'team_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminAppsRestrictHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'app_id?': type('string').describe('The id of the app to restrict.'),
      'request_id?': type('string').describe('The id of the request to restrict.'),
      'team_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAdminAppsRestrictedListHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
      'team_id?': 'string',
      'enterprise_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminConversationsArchiveHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({ channel_id: type('string').describe('The channel to archive.') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response of admin.conversations.archive',
    )['~standard'],
  },
})

export const postAdminConversationsConvertToPrivateHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      channel_id: type('string').describe('The channel to convert to private.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response of admin.conversations.convertToPrivate',
    )['~standard'],
  },
})

export const postAdminConversationsCreateHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'description?': type('string').describe(
        'Description of the public or private channel to create.',
      ),
      is_private: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true`, creates a private channel instead of a public channel'),
      name: type('string').describe('Name of the public or private channel to create.'),
      'org_wide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'When `true`, the channel will be available org-wide. Note: if the channel is not `org_wide=true`, you must specify a `team_id` for this channel',
        ),
      'team_id?': type('string').describe(
        'The workspace to create the channel in. Note: this argument is required unless you set `org_wide=true`.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'channel_id?': DefsChannelIdSchema,
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe('Schema for successful response of admin.conversations.create')['~standard'],
  },
})

export const postAdminConversationsDeleteHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({ channel_id: type('string').describe('The channel to delete.') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response of admin.conversations.delete',
    )['~standard'],
  },
})

export const postAdminConversationsDisconnectSharedHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      channel_id: type('string').describe('The channel to be disconnected from some workspaces.'),
      'leaving_team_ids?': type('string').describe(
        'The team to be removed from the channel. Currently only a single team id can be specified.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response of admin.conversations.disconnectShared',
    )['~standard'],
  },
})

export const getAdminConversationsEkmListOriginalConnectedChannelInfoHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'channel_ids?': 'string',
      'team_ids?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAdminConversationsGetConversationPrefsHandler = defineHandler({
  query: { '~standard': type({ channel_id: 'string' })['~standard'] },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      'prefs?': type({
        'can_thread?': type({ 'type?': 'string[]', 'user?': 'string[]' }),
        'who_can_post?': type({ 'type?': 'string[]', 'user?': 'string[]' }),
      }),
      '+': 'reject',
    }).describe('Schema for successful response of admin.conversations.getConversationPrefs')[
      '~standard'
    ],
  },
})

export const getAdminConversationsGetTeamsHandler = defineHandler({
  query: {
    '~standard': type({
      channel_id: 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      'response_metadata?': type({ next_cursor: 'string', '+': 'reject' }),
      team_ids: type(DefsTeamSchema).array(),
      '+': 'reject',
    }).describe('Schema for successful response of admin.conversations.getTeams')['~standard'],
  },
})

export const postAdminConversationsInviteHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      channel_id: type('string').describe('The channel that the users will be invited to.'),
      user_ids: type('string').describe('The users to invite.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response of admin.conversations.invite',
    )['~standard'],
  },
})

export const postAdminConversationsRenameHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      channel_id: type('string').describe('The channel to rename.'),
      name: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response of admin.conversations.rename',
    )['~standard'],
  },
})

export const postAdminConversationsRestrictAccessAddGroupHandler = defineHandler({
  form: {
    '~standard': type({
      channel_id: type('string').describe('The channel to link this group to.'),
      group_id: type('string').describe(
        'The [IDP Group](https://slack.com/help/articles/115001435788-Connect-identity-provider-groups-to-your-Enterprise-Grid-org) ID to be an allowlist for the private channel.',
      ),
      'team_id?': type('string').describe(
        'The workspace where the channel exists. This argument is required for channels only tied to one workspace, and optional for channels that are shared across an organization.',
      ),
      token: type('string').describe(
        'Authentication token. Requires scope: `admin.conversations:write`',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAdminConversationsRestrictAccessListGroupsHandler = defineHandler({
  query: {
    '~standard': type({ token: 'string', channel_id: 'string', 'team_id?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminConversationsRestrictAccessRemoveGroupHandler = defineHandler({
  form: {
    '~standard': type({
      channel_id: type('string').describe('The channel to remove the linked group from.'),
      group_id: type('string').describe(
        'The [IDP Group](https://slack.com/help/articles/115001435788-Connect-identity-provider-groups-to-your-Enterprise-Grid-org) ID to remove from the private channel.',
      ),
      team_id: type('string').describe(
        'The workspace where the channel exists. This argument is required for channels only tied to one workspace, and optional for channels that are shared across an organization.',
      ),
      token: type('string').describe(
        'Authentication token. Requires scope: `admin.conversations:write`',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAdminConversationsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'team_ids?': 'string',
      'query?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
      'search_channel_types?': 'string',
      'sort?': 'string',
      'sort_dir?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({
      channels: type(ObjsChannelSchema).array(),
      next_cursor: 'string',
      '+': 'reject',
    }).describe('Schema for successful response of admin.conversations.search')['~standard'],
  },
})

export const postAdminConversationsSetConversationPrefsHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      channel_id: type('string').describe('The channel to set the prefs for'),
      prefs: type('string').describe('The prefs for this channel in a stringified JSON format.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response of admin.conversations.setConversationPrefs',
    )['~standard'],
  },
})

export const postAdminConversationsSetTeamsHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      channel_id: type('string').describe(
        'The encoded `channel_id` to add or remove to workspaces.',
      ),
      'org_channel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('True if channel has to be converted to an org channel'),
      'target_team_ids?': type('string').describe(
        'A comma-separated list of workspaces to which the channel should be shared. Not required if the channel is being shared org-wide.',
      ),
      'team_id?': type('string').describe(
        'The workspace to which the channel belongs. Omit this argument if the channel is a cross-workspace shared channel.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminConversationsUnarchiveHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({ channel_id: type('string').describe('The channel to unarchive.') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response of admin.conversations.unarchive',
    )['~standard'],
  },
})

export const postAdminEmojiAddHandler = defineHandler({
  form: {
    '~standard': type({
      name: type('string').describe(
        'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      ),
      token: type('string').describe('Authentication token. Requires scope: `admin.teams:write`'),
      url: type('string').describe(
        'The URL of a file to use as an image for the emoji. Square images under 128KB and with transparent backgrounds work best.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminEmojiAddAliasHandler = defineHandler({
  form: {
    '~standard': type({
      alias_for: type('string').describe('The alias of the emoji.'),
      name: type('string').describe(
        'The name of the emoji to be aliased. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      ),
      token: type('string').describe('Authentication token. Requires scope: `admin.teams:write`'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAdminEmojiListHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminEmojiRemoveHandler = defineHandler({
  form: {
    '~standard': type({
      name: type('string').describe(
        'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      ),
      token: type('string').describe('Authentication token. Requires scope: `admin.teams:write`'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminEmojiRenameHandler = defineHandler({
  form: {
    '~standard': type({
      name: type('string').describe(
        'The name of the emoji to be renamed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      ),
      new_name: type('string').describe('The new name of the emoji.'),
      token: type('string').describe('Authentication token. Requires scope: `admin.teams:write`'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminInviteRequestsApproveHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      invite_request_id: type('string').describe('ID of the request to invite.'),
      'team_id?': type('string').describe(
        'ID for the workspace where the invite request was made.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAdminInviteRequestsApprovedListHandler = defineHandler({
  query: {
    '~standard': type({
      'team_id?': 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAdminInviteRequestsDeniedListHandler = defineHandler({
  query: {
    '~standard': type({
      'team_id?': 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminInviteRequestsDenyHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      invite_request_id: type('string').describe('ID of the request to invite.'),
      'team_id?': type('string').describe(
        'ID for the workspace where the invite request was made.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAdminInviteRequestsListHandler = defineHandler({
  query: {
    '~standard': type({
      'team_id?': 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAdminTeamsAdminsListHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
      team_id: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminTeamsCreateHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'team_description?': type('string').describe('Description for the team.'),
      'team_discoverability?': type('string').describe(
        "Who can join the team. A team's discoverability can be `open`, `closed`, `invite_only`, or `unlisted`.",
      ),
      team_domain: type('string').describe('Team domain (for example, slacksoftballteam).'),
      team_name: type('string').describe('Team name (for example, Slack Softball Team).'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAdminTeamsListHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAdminTeamsOwnersListHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      team_id: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAdminTeamsSettingsInfoHandler = defineHandler({
  query: { '~standard': type({ team_id: 'string' })['~standard'] },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminTeamsSettingsSetDefaultChannelsHandler = defineHandler({
  form: {
    '~standard': type({
      channel_ids: type('string').describe('An array of channel IDs.'),
      team_id: type('string').describe('ID for the workspace to set the default channel for.'),
      token: type('string').describe('Authentication token. Requires scope: `admin.teams:write`'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminTeamsSettingsSetDescriptionHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      description: type('string').describe('The new description for the workspace.'),
      team_id: type('string').describe('ID for the workspace to set the description for.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminTeamsSettingsSetDiscoverabilityHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      discoverability: type('string').describe(
        "This workspace's discovery setting. It must be set to one of `open`, `invite_only`, `closed`, or `unlisted`.",
      ),
      team_id: type('string').describe('The ID of the workspace to set discoverability on.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminTeamsSettingsSetIconHandler = defineHandler({
  form: {
    '~standard': type({
      image_url: type('string').describe('Image URL for the icon'),
      team_id: type('string').describe('ID for the workspace to set the icon for.'),
      token: type('string').describe('Authentication token. Requires scope: `admin.teams:write`'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminTeamsSettingsSetNameHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      name: type('string').describe('The new name of the workspace.'),
      team_id: type('string').describe('ID for the workspace to set the name for.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminUsergroupsAddChannelsHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      channel_ids: type('string').describe('Comma separated string of channel IDs.'),
      'team_id?': type('string').describe('The workspace to add default channels in.'),
      usergroup_id: type('string').describe('ID of the IDP group to add default channels for.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminUsergroupsAddTeamsHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'auto_provision?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'When `true`, this method automatically creates new workspace accounts for the IDP group members.',
        ),
      team_ids: type('string').describe(
        'A comma separated list of encoded team (workspace) IDs. Each workspace *MUST* belong to the organization associated with the token.',
      ),
      usergroup_id: type('string').describe('An encoded usergroup (IDP Group) ID.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAdminUsergroupsListChannelsHandler = defineHandler({
  query: {
    '~standard': type({
      usergroup_id: 'string',
      'team_id?': 'string',
      'include_num_members?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminUsergroupsRemoveChannelsHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      channel_ids: type('string').describe('Comma-separated string of channel IDs'),
      usergroup_id: type('string').describe('ID of the IDP Group'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminUsersAssignHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'channel_ids?': type('string').describe(
        'Comma separated values of channel IDs to add user in the new workspace.',
      ),
      'is_restricted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('True if user should be added to the workspace as a guest.'),
      'is_ultra_restricted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('True if user should be added to the workspace as a single-channel guest.'),
      team_id: type('string').describe('The ID (`T1234`) of the workspace.'),
      user_id: type('string').describe('The ID of the user to add to the workspace.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminUsersInviteHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      channel_ids: type('string').describe(
        'A comma-separated list of `channel_id`s for this user to join. At least one channel is required.',
      ),
      'custom_message?': type('string').describe(
        'An optional message to send to the user in the invite email.',
      ),
      email: type('string').describe('The email address of the person to invite.'),
      'guest_expiration_ts?': type('string').describe(
        'Timestamp when guest account should be disabled. Only include this timestamp if you are inviting a guest user and you want their account to expire on a certain date.',
      ),
      'is_restricted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is this user a multi-channel guest user? (default: false)'),
      'is_ultra_restricted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is this user a single channel guest user? (default: false)'),
      'real_name?': type('string').describe('Full name of the user.'),
      'resend?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Allow this invite to be resent in the future if a user has not signed up yet. (default: false)',
        ),
      team_id: type('string').describe('The ID (`T1234`) of the workspace.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAdminUsersListHandler = defineHandler({
  query: {
    '~standard': type({
      team_id: 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminUsersRemoveHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      team_id: type('string').describe('The ID (`T1234`) of the workspace.'),
      user_id: type('string').describe('The ID of the user to remove.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminUsersSessionInvalidateHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      session_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      team_id: type('string').describe('ID of the team that the session belongs to'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminUsersSessionResetHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'mobile_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Only expire mobile sessions (default: false)'),
      user_id: type('string').describe('The ID of the user to wipe sessions for'),
      'web_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Only expire web sessions (default: false)'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminUsersSetAdminHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      team_id: type('string').describe('The ID (`T1234`) of the workspace.'),
      user_id: type('string').describe('The ID of the user to designate as an admin.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminUsersSetExpirationHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      expiration_ts: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Timestamp when guest account should be disabled.'),
      team_id: type('string').describe('The ID (`T1234`) of the workspace.'),
      user_id: type('string').describe('The ID of the user to set an expiration for.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminUsersSetOwnerHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      team_id: type('string').describe('The ID (`T1234`) of the workspace.'),
      user_id: type('string').describe('Id of the user to promote to owner.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postAdminUsersSetRegularHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      team_id: type('string').describe('The ID (`T1234`) of the workspace.'),
      user_id: type('string').describe('The ID of the user to designate as a regular user.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getApiTestHandler = defineHandler({
  query: { '~standard': type({ 'error?': 'string', 'foo?': 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema })
      .narrow((data) =>
        Object.entries(data).every(
          ([key, value]) => ['ok'].includes(key) || type({}).allows(value),
        ),
      )
      .describe('Schema for successful response api.test method')['~standard'],
  },
})

export const getAppsEventAuthorizationsListHandler = defineHandler({
  query: {
    '~standard': type({
      event_context: 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAppsPermissionsInfoHandler = defineHandler({
  query: { '~standard': type({ 'token?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      info: type({
        app_home: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
        channel: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
        group: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
        im: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
        mpim: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
        team: type({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
      }),
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe('Schema for successful response from apps.permissions.info method')['~standard'],
  },
})

export const getAppsPermissionsRequestHandler = defineHandler({
  query: {
    '~standard': type({ token: 'string', scopes: 'string', trigger_id: 'string' })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from apps.permissions.request method',
    )['~standard'],
  },
})

export const getAppsPermissionsResourcesListHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      resources: type(type({ 'id?': 'string', 'type?': 'string' })).array(),
      'response_metadata?': type({ next_cursor: 'string', '+': 'reject' }),
      '+': 'delete',
    }).describe('Schema for successful response apps.permissions.resources.list method')[
      '~standard'
    ],
  },
})

export const getAppsPermissionsScopesListHandler = defineHandler({
  query: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      scopes: type({
        'app_home?': ObjsScopesSchema,
        'channel?': ObjsScopesSchema,
        'group?': ObjsScopesSchema,
        'im?': ObjsScopesSchema,
        'mpim?': ObjsScopesSchema,
        'team?': ObjsScopesSchema,
        'user?': ObjsScopesSchema,
        '+': 'delete',
      }),
      '+': 'delete',
    }).describe('Schema for successful response api.permissions.scopes.list method')['~standard'],
  },
})

export const getAppsPermissionsUsersListHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAppsPermissionsUsersRequestHandler = defineHandler({
  query: {
    '~standard': type({ token: 'string', scopes: 'string', trigger_id: 'string', user: 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getAppsUninstallHandler = defineHandler({
  query: {
    '~standard': type({ 'token?': 'string', 'client_id?': 'string', 'client_secret?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from apps.uninstall method',
    )['~standard'],
  },
})

export const getAuthRevokeHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'test?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, revoked: 'boolean', '+': 'reject' }).describe(
      'Schema for successful response from auth.revoke method',
    )['~standard'],
  },
})

export const getAuthTestHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'bot_id?': DefsBotIdSchema,
      'is_enterprise_install?': 'boolean',
      ok: DefsOkTrueSchema,
      team: 'string',
      team_id: DefsTeamSchema,
      url: 'string',
      user: 'string',
      user_id: DefsUserIdSchema,
      '+': 'reject',
    }).describe('Schema for successful response auth.test method')['~standard'],
  },
})

export const getBotsInfoHandler = defineHandler({
  query: { '~standard': type({ token: 'string', 'bot?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      bot: type({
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
        updated: 'number.integer',
        'user_id?': DefsUserIdSchema,
        '+': 'reject',
      }),
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe('Schema for successful response from bots.info method')['~standard'],
  },
})

export const postCallsAddHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'created_by?': type('string').describe(
        'The valid Slack user ID of the user who created this Call. When this method is called with a user token, the `created_by` field is optional and defaults to the authed user of the token. Otherwise, the field is required.',
      ),
      'date_start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Call start time in UTC UNIX timestamp format'),
      'desktop_app_join_url?': type('string').describe(
        'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
      ),
      'external_display_id?': type('string').describe(
        'An optional, human-readable ID supplied by the 3rd-party Call provider. If supplied, this ID will be displayed in the Call object.',
      ),
      external_unique_id: type('string').describe(
        'An ID supplied by the 3rd-party Call provider. It must be unique across all Calls from that service.',
      ),
      join_url: type('string').describe('The URL required for a client to join the Call.'),
      'title?': type('string').describe('The name of the Call.'),
      'users?': type('string').describe(
        'The list of users to register as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postCallsEndHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'duration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Call duration in seconds'),
      id: type('string').describe(
        '`id` returned when registering the call using the [`calls.add`](/methods/calls.add) method.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getCallsInfoHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postCallsParticipantsAddHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      id: type('string').describe('`id` returned by the [`calls.add`](/methods/calls.add) method.'),
      users: type('string').describe(
        'The list of users to add as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postCallsParticipantsRemoveHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      id: type('string').describe('`id` returned by the [`calls.add`](/methods/calls.add) method.'),
      users: type('string').describe(
        'The list of users to remove as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postCallsUpdateHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'desktop_app_join_url?': type('string').describe(
        'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
      ),
      id: type('string').describe('`id` returned by the [`calls.add`](/methods/calls.add) method.'),
      'join_url?': type('string').describe('The URL required for a client to join the Call.'),
      'title?': type('string').describe('The name of the Call.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postChatDeleteHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'as_user?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
        ),
      'channel?': type('string').describe('Channel containing the message to be deleted.'),
      'ts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Timestamp of the message to be deleted.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      channel: DefsChannelSchema,
      ok: DefsOkTrueSchema,
      ts: DefsTsSchema,
      '+': 'reject',
    }).describe('Schema for successful response of chat.delete method')['~standard'],
  },
})

export const postChatDeleteScheduledMessageHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'as_user?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
        ),
      channel: type('string').describe('The channel the scheduled_message is posting to'),
      scheduled_message_id: type('string').describe(
        '`scheduled_message_id` returned from call to chat.scheduleMessage',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from chat.deleteScheduledMessage method',
    )['~standard'],
  },
})

export const getChatGetPermalinkHandler = defineHandler({
  query: {
    '~standard': type({ token: 'string', channel: 'string', message_ts: 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      channel: DefsChannelSchema,
      ok: DefsOkTrueSchema,
      permalink: 'string.url',
      '+': 'reject',
    }).describe('Schema for successful response chat.getPermalink')['~standard'],
  },
})

export const postChatMeMessageHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'channel?': type('string').describe(
        'Channel to send message to. Can be a public channel, private group or IM channel. Can be an encoded ID, or a name.',
      ),
      'text?': type('string').describe('Text of the message to send.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'channel?': DefsChannelSchema,
      ok: DefsOkTrueSchema,
      'ts?': DefsTsSchema,
      '+': 'reject',
    }).describe('Schema for successful response from chat.meMessage method')['~standard'],
  },
})

export const postChatPostEphemeralHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'as_user?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Pass true to post the message as the authed user. Defaults to true if the chat:write:bot scope is not included. Otherwise, defaults to false.',
        ),
      'attachments?': type('string').describe(
        'A JSON-based array of structured attachments, presented as a URL-encoded string.',
      ),
      'blocks?': type('string').describe(
        'A JSON-based array of structured blocks, presented as a URL-encoded string.',
      ),
      channel: type('string').describe(
        'Channel, private group, or IM channel to send message to. Can be an encoded ID, or a name.',
      ),
      'icon_emoji?': type('string').describe(
        'Emoji to use as the icon for this message. Overrides `icon_url`. Must be used in conjunction with `as_user` set to `false`, otherwise ignored. See [authorship](#authorship) below.',
      ),
      'icon_url?': type('string').describe(
        'URL to an image to use as the icon for this message. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.',
      ),
      'link_names?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Find and link channel names and usernames.'),
      'parse?': type('string').describe(
        'Change how messages are treated. Defaults to `none`. See [below](#formatting).',
      ),
      'text?': type('string').describe(
        'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
      ),
      'thread_ts?': type('string').describe(
        "Provide another message's `ts` value to post this message in a thread. Avoid using a reply's `ts` value; use its parent's value instead. Ephemeral messages in threads are only shown if there is already an active thread.",
      ),
      user: type('string').describe(
        '`id` of the user who will receive the ephemeral message. The user should be in the channel specified by the `channel` argument.',
      ),
      'username?': type('string').describe(
        "Set your bot's user name. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ message_ts: DefsTsSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from chat.postEphemeral method',
    )['~standard'],
  },
})

export const postChatPostMessageHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'as_user?': type('string').describe(
        'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [authorship](#authorship) below.',
      ),
      'attachments?': type('string').describe(
        'A JSON-based array of structured attachments, presented as a URL-encoded string.',
      ),
      'blocks?': type('string').describe(
        'A JSON-based array of structured blocks, presented as a URL-encoded string.',
      ),
      channel: type('string').describe(
        'Channel, private group, or IM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
      ),
      'icon_emoji?': type('string').describe(
        'Emoji to use as the icon for this message. Overrides `icon_url`. Must be used in conjunction with `as_user` set to `false`, otherwise ignored. See [authorship](#authorship) below.',
      ),
      'icon_url?': type('string').describe(
        'URL to an image to use as the icon for this message. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.',
      ),
      'link_names?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Find and link channel names and usernames.'),
      'mrkdwn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Disable Slack markup parsing by setting to `false`. Enabled by default.'),
      'parse?': type('string').describe(
        'Change how messages are treated. Defaults to `none`. See [below](#formatting).',
      ),
      'reply_broadcast?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Used in conjunction with `thread_ts` and indicates whether reply should be made visible to everyone in the channel or conversation. Defaults to `false`.',
        ),
      'text?': type('string').describe(
        'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
      ),
      'thread_ts?': type('string').describe(
        "Provide another message's `ts` value to make this message a reply. Avoid using a reply's `ts` value; use its parent instead.",
      ),
      'unfurl_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass true to enable unfurling of primarily text-based content.'),
      'unfurl_media?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass false to disable unfurling of media content.'),
      'username?': type('string').describe(
        "Set your bot's user name. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      channel: DefsChannelSchema,
      message: ObjsMessageSchema,
      ok: DefsOkTrueSchema,
      ts: DefsTsSchema,
      '+': 'reject',
    }).describe('Schema for successful response of chat.postMessage method')['~standard'],
  },
})

export const postChatScheduleMessageHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'as_user?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [chat.postMessage](chat.postMessage#authorship).',
        ),
      'attachments?': type('string').describe(
        'A JSON-based array of structured attachments, presented as a URL-encoded string.',
      ),
      'blocks?': type('string').describe(
        'A JSON-based array of structured blocks, presented as a URL-encoded string.',
      ),
      'channel?': type('string').describe(
        'Channel, private group, or DM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
      ),
      'link_names?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Find and link channel names and usernames.'),
      'parse?': type('string').describe(
        'Change how messages are treated. Defaults to `none`. See [chat.postMessage](chat.postMessage#formatting).',
      ),
      'post_at?': type('string').describe(
        'Unix EPOCH timestamp of time in future to send the message.',
      ),
      'reply_broadcast?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Used in conjunction with `thread_ts` and indicates whether reply should be made visible to everyone in the channel or conversation. Defaults to `false`.',
        ),
      'text?': type('string').describe(
        'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
      ),
      'thread_ts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          "Provide another message's `ts` value to make this message a reply. Avoid using a reply's `ts` value; use its parent instead.",
        ),
      'unfurl_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass true to enable unfurling of primarily text-based content.'),
      'unfurl_media?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass false to disable unfurling of media content.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      channel: DefsChannelSchema,
      message: type({
        bot_id: DefsBotIdSchema,
        'bot_profile?': ObjsBotProfileSchema,
        team: DefsTeamSchema,
        text: 'string',
        type: 'string',
        user: DefsUserIdSchema,
        'username?': 'string',
        '+': 'reject',
      }),
      ok: DefsOkTrueSchema,
      post_at: 'number.integer',
      scheduled_message_id: type('string').and(/^[Q][A-Z0-9]{8,}$/),
      '+': 'reject',
    }).describe('Schema for successful response of chat.scheduleMessage method')['~standard'],
  },
})

export const getChatScheduledMessagesListHandler = defineHandler({
  query: {
    '~standard': type({
      'channel?': 'string',
      'latest?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'oldest?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      response_metadata: type({ next_cursor: 'string', '+': 'reject' }),
      scheduled_messages: type(
        type({
          channel_id: DefsChannelIdSchema,
          date_created: 'number.integer',
          id: type('string').and(/^[Q][A-Z0-9]{8,}$/),
          post_at: 'number.integer',
          'text?': 'string',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    }).describe('Schema for successful response from chat.scheduledMessages.list method')[
      '~standard'
    ],
  },
})

export const postChatUnfurlHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      channel: type('string').describe('Channel ID of the message'),
      ts: type('string').describe('Timestamp of the message to add unfurl behavior to.'),
      'unfurls?': type('string').describe(
        'URL-encoded JSON map with keys set to URLs featured in the the message, pointing to their unfurl blocks or message attachments.',
      ),
      'user_auth_message?': type('string').describe(
        'Provide a simply-formatted string to send as an ephemeral message to the user as invitation to authenticate further and enable full unfurling behavior',
      ),
      'user_auth_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Set to `true` or `1` to indicate the user must install your Slack app to trigger unfurls for this domain',
        ),
      'user_auth_url?': type('string').describe(
        'Send users to this custom URL where they will complete authentication in your app to fully trigger unfurling. Value should be properly URL-encoded.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from chat.unfurl method',
    )['~standard'],
  },
})

export const postChatUpdateHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'as_user?': type('string').describe(
        'Pass true to update the message as the authed user. [Bot users](/bot-users) in this context are considered authed users.',
      ),
      'attachments?': type('string').describe(
        "A JSON-based array of structured attachments, presented as a URL-encoded string. This field is required when not presenting `text`. If you don't include this field, the message's previous `attachments` will be retained. To remove previous `attachments`, include an empty array for this field.",
      ),
      'blocks?': type('string').describe(
        "A JSON-based array of [structured blocks](/block-kit/building), presented as a URL-encoded string. If you don't include this field, the message's previous `blocks` will be retained. To remove previous `blocks`, include an empty array for this field.",
      ),
      channel: type('string').describe('Channel containing the message to be updated.'),
      'link_names?': type('string').describe(
        'Find and link channel names and usernames. Defaults to `none`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `none`.',
      ),
      'parse?': type('string').describe(
        'Change how messages are treated. Defaults to `client`, unlike `chat.postMessage`. Accepts either `none` or `full`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `client`.',
      ),
      'text?': type('string').describe(
        "New text for the message, using the [default formatting rules](/reference/surfaces/formatting). It's not required when presenting `blocks` or `attachments`.",
      ),
      ts: type('string').describe('Timestamp of the message to be updated.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      channel: 'string',
      message: type({
        'attachments?': type(type({})).array(),
        'blocks?': type({}),
        text: 'string',
      }),
      ok: DefsOkTrueSchema,
      text: 'string',
      ts: 'string',
      '+': 'reject',
    }).describe('Schema for successful response of chat.update method')['~standard'],
  },
})

export const postConversationsArchiveHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({ 'channel?': type('string').describe('ID of conversation to archive') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response conversations.archive method',
    )['~standard'],
  },
})

export const postConversationsCloseHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({ 'channel?': type('string').describe('Conversation to close.') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'already_closed?': 'boolean',
      'no_op?': 'boolean',
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe('Schema for successful response conversations.close method')['~standard'],
  },
})

export const postConversationsCreateHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'is_private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Create a private channel instead of a public one'),
      'name?': type('string').describe('Name of the public or private channel to create'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      channel: ObjsConversationSchema,
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe('Schema for successful response conversations.create method')['~standard'],
  },
})

export const getConversationsHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      'token?': 'string',
      'channel?': 'string',
      'latest?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'oldest?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'inclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      channel_actions_count: 'number.integer',
      channel_actions_ts: 'unknown',
      has_more: 'boolean',
      messages: type(type(ObjsMessageSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ok: DefsOkTrueSchema,
      pin_count: 'number.integer',
      '+': 'reject',
    }).describe('Schema for successful response from conversations.history method')['~standard'],
  },
})

export const getConversationsInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'token?': 'string',
      'channel?': 'string',
      'include_locale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_num_members?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      channel: ObjsConversationSchema,
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe('Schema for successful response conversations.info')['~standard'],
  },
})

export const postConversationsInviteHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'channel?': type('string').describe(
        'The ID of the public or private channel to invite user(s) to.',
      ),
      'users?': type('string').describe(
        'A comma separated list of user IDs. Up to 1000 users may be listed.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      channel: ObjsConversationSchema,
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe('Schema for successful response from conversations.invite method')['~standard'],
  },
})

export const postConversationsJoinHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({ 'channel?': type('string').describe('ID of conversation to join') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      channel: ObjsConversationSchema,
      ok: DefsOkTrueSchema,
      'response_metadata?': type({
        'warnings?': type('string[]')
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
      'warning?': 'string',
      '+': 'reject',
    }).describe('Schema for successful response from conversations.join method')['~standard'],
  },
})

export const postConversationsKickHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'channel?': type('string').describe('ID of conversation to remove user from.'),
      'user?': type('string').describe('User ID to be removed.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response conversations.kick method',
    )['~standard'],
  },
})

export const postConversationsLeaveHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({ 'channel?': type('string').describe('Conversation to leave') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'not_in_channel?': 'true', ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from conversations.leave method',
    )['~standard'],
  },
})

export const getConversationsListHandler = defineHandler({
  query: {
    '~standard': type({
      'token?': 'string',
      'exclude_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'types?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      channels: type(ObjsConversationSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ok: DefsOkTrueSchema,
      'response_metadata?': type({ next_cursor: 'string', '+': 'reject' }),
      '+': 'reject',
    }).describe('Schema for successful response from conversations.list method')['~standard'],
  },
})

export const postConversationsMarkHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'channel?': type('string').describe('Channel or conversation to set the read cursor for.'),
      'ts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'Unique identifier of message you want marked as most recently seen in this conversation.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response conversations.mark method',
    )['~standard'],
  },
})

export const getConversationsMembersHandler = defineHandler({
  query: {
    '~standard': type({
      'token?': 'string',
      'channel?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      members: type(type(DefsUserIdSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ok: DefsOkTrueSchema,
      response_metadata: type({ next_cursor: 'string', '+': 'reject' }),
      '+': 'reject',
    }).describe('Schema for successful response conversations.members method')['~standard'],
  },
})

export const postConversationsOpenHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'channel?': type('string').describe(
        "Resume a conversation by supplying an `im` or `mpim`'s ID. Or provide the `users` field instead.",
      ),
      'return_im?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Boolean, indicates you want the full IM channel definition in the response.'),
      'users?': type('string').describe(
        'Comma separated lists of users. If only one user is included, this creates a 1:1 DM.  The ordering of the users is preserved whenever a multi-person direct message is returned. Supply a `channel` when not supplying `users`.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'already_open?': 'boolean',
      channel: 'unknown',
      'no_op?': 'boolean',
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe(
      'Schema for successful response from conversations.open method when opening channels, ims, mpims',
    )['~standard'],
  },
})

export const postConversationsRenameHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'channel?': type('string').describe('ID of conversation to rename'),
      'name?': type('string').describe('New name for conversation.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      channel: ObjsConversationSchema,
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe('Schema for successful response from conversations.rename method')['~standard'],
  },
})

export const getConversationsRepliesHandler = defineHandler({
  query: {
    '~standard': type({
      'token?': 'string',
      'channel?': 'string',
      'ts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'latest?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'oldest?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'inclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'has_more?': 'boolean',
      messages: 'unknown[]',
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe('Schema for successful response from conversations.replies method')['~standard'],
  },
})

export const postConversationsSetPurposeHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'channel?': type('string').describe('Conversation to set the purpose of'),
      'purpose?': type('string').describe('A new, specialer purpose'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      channel: ObjsConversationSchema,
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe('Schema for successful response from conversations.setPurpose method')['~standard'],
  },
})

export const postConversationsSetTopicHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'channel?': type('string').describe('Conversation to set the topic of'),
      'topic?': type('string').describe(
        'The new topic string. Does not support formatting or linkification.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      channel: ObjsConversationSchema,
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe('Schema for successful response from conversations.setTopic method')['~standard'],
  },
})

export const postConversationsUnarchiveHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({ 'channel?': type('string').describe('ID of conversation to unarchive') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from conversations.unarchive method',
    )['~standard'],
  },
})

export const getDialogOpenHandler = defineHandler({
  query: { '~standard': type({ dialog: 'string', trigger_id: 'string' })['~standard'] },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from dialog.open method',
    )['~standard'],
  },
})

export const postDndEndDndHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from dnd.endDnd method',
    )['~standard'],
  },
})

export const postDndEndSnoozeHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({
      dnd_enabled: 'boolean',
      next_dnd_end_ts: 'number.integer',
      next_dnd_start_ts: 'number.integer',
      ok: DefsOkTrueSchema,
      snooze_enabled: 'boolean',
      '+': 'reject',
    }).describe('Schema for successful response from dnd.endSnooze method')['~standard'],
  },
})

export const getDndInfoHandler = defineHandler({
  query: { '~standard': type({ 'token?': 'string', 'user?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      dnd_enabled: 'boolean',
      next_dnd_end_ts: 'number.integer',
      next_dnd_start_ts: 'number.integer',
      ok: DefsOkTrueSchema,
      'snooze_enabled?': 'boolean',
      'snooze_endtime?': 'number.integer',
      'snooze_remaining?': 'number.integer',
      '+': 'reject',
    }).describe('Schema for successful response from dnd.info method')['~standard'],
  },
})

export const postDndSetSnoozeHandler = defineHandler({
  form: {
    '~standard': type({
      num_minutes: type('string').describe('Number of minutes, from now, to snooze until.'),
      token: type('string').describe('Authentication token. Requires scope: `dnd:write`'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      snooze_enabled: 'boolean',
      snooze_endtime: 'number.integer',
      snooze_remaining: 'number.integer',
      '+': 'reject',
    }).describe('Schema for successful response from dnd.setSnooze method')['~standard'],
  },
})

export const getDndTeamInfoHandler = defineHandler({
  query: { '~standard': type({ 'token?': 'string', 'users?': 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getEmojiListHandler = defineHandler({
  query: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postFilesCommentsDeleteHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'file?': type('string').describe('File to delete a comment from.'),
      'id?': type('string').describe('The comment to delete.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response files.comments.delete method',
    )['~standard'],
  },
})

export const postFilesDeleteHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({ 'file?': type('string').describe('ID of file to delete.') })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response files.delete method',
    )['~standard'],
  },
})

export const getFilesInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'token?': 'string',
      'file?': 'string',
      'count?': 'string',
      'page?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      comments: ObjsCommentsSchema,
      'content_html?': 'unknown | null',
      'editor?': DefsUserIdSchema,
      file: ObjsFileSchema,
      ok: DefsOkTrueSchema,
      'paging?': ObjsPagingSchema,
      'response_metadata?': ObjsResponseMetadataSchema,
      '+': 'reject',
    }).describe('Schema for successful response from files.info method')['~standard'],
  },
})

export const getFilesListHandler = defineHandler({
  query: {
    '~standard': type({
      'token?': 'string',
      'user?': 'string',
      'channel?': 'string',
      'ts_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ts_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'types?': 'string',
      'count?': 'string',
      'page?': 'string',
      'show_files_hidden_by_limit?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: {
    '~standard': type({
      files: type(type(ObjsFileSchema).array())
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema,
      '+': 'reject',
    }).describe('Schema for successful response from files.list method')['~standard'],
  },
})

export const postFilesRemoteAddHandler = defineHandler({
  form: {
    '~standard': type({
      'external_id?': type('string').describe('Creator defined GUID for the file.'),
      'external_url?': type('string').describe('URL of the remote file.'),
      'filetype?': type('string').describe('type of file'),
      'indexable_file_contents?': type('string').describe(
        'A text file (txt, pdf, doc, etc.) containing textual search terms that are used to improve discovery of the remote file.',
      ),
      'preview_image?': type('string').describe(
        'Preview of the document via `multipart/form-data`.',
      ),
      'title?': type('string').describe('Title of the file being shared.'),
      'token?': type('string').describe(
        'Authentication token. Requires scope: `remote_files:write`',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getFilesRemoteInfoHandler = defineHandler({
  query: {
    '~standard': type({ 'token?': 'string', 'file?': 'string', 'external_id?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getFilesRemoteListHandler = defineHandler({
  query: {
    '~standard': type({
      'token?': 'string',
      'channel?': 'string',
      'ts_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ts_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postFilesRemoteRemoveHandler = defineHandler({
  form: {
    '~standard': type({
      'external_id?': type('string').describe('Creator defined GUID for the file.'),
      'file?': type('string').describe('Specify a file by providing its ID.'),
      'token?': type('string').describe(
        'Authentication token. Requires scope: `remote_files:write`',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getFilesRemoteShareHandler = defineHandler({
  query: {
    '~standard': type({
      'token?': 'string',
      'file?': 'string',
      'external_id?': 'string',
      'channels?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postFilesRemoteUpdateHandler = defineHandler({
  form: {
    '~standard': type({
      'external_id?': type('string').describe('Creator defined GUID for the file.'),
      'external_url?': type('string').describe('URL of the remote file.'),
      'file?': type('string').describe('Specify a file by providing its ID.'),
      'filetype?': type('string').describe('type of file'),
      'indexable_file_contents?': type('string').describe(
        'File containing contents that can be used to improve searchability for the remote file.',
      ),
      'preview_image?': type('string').describe(
        'Preview of the document via `multipart/form-data`.',
      ),
      'title?': type('string').describe('Title of the file being shared.'),
      'token?': type('string').describe(
        'Authentication token. Requires scope: `remote_files:write`',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postFilesRevokePublicURLHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: { '~standard': type({ 'file?': type('string').describe('File to revoke') })['~standard'] },
  response: {
    '~standard': type({ file: ObjsFileSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from files.revokePublicURL method',
    )['~standard'],
  },
})

export const postFilesSharedPublicURLHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: { '~standard': type({ 'file?': type('string').describe('File to share') })['~standard'] },
  response: {
    '~standard': type({ file: ObjsFileSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from files.sharedPublicURL method',
    )['~standard'],
  },
})

export const postFilesUploadHandler = defineHandler({
  form: {
    '~standard': type({
      'channels?': type('string').describe(
        'Comma-separated list of channel names or IDs where the file will be shared.',
      ),
      'content?': type('string').describe(
        'File contents via a POST variable. If omitting this parameter, you must provide a `file`.',
      ),
      'file?': type('string').describe(
        'File contents via `multipart/form-data`. If omitting this parameter, you must submit `content`.',
      ),
      'filename?': type('string').describe('Filename of file.'),
      'filetype?': type('string').describe('A [file type](/types/file#file_types) identifier.'),
      'initial_comment?': type('string').describe(
        'The message text introducing the file in specified `channels`.',
      ),
      'thread_ts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          "Provide another message's `ts` value to upload this file as a reply. Never use a reply's `ts` value; use its parent instead.",
        ),
      'title?': type('string').describe('Title of file.'),
      'token?': type('string').describe('Authentication token. Requires scope: `files:write:user`'),
    })['~standard'],
  },
  response: {
    '~standard': type({ file: ObjsFileSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response files.upload method',
    )['~standard'],
  },
})

export const getMigrationExchangeHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      users: 'string',
      'team_id?': 'string',
      'to_old?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      enterprise_id: 'string',
      'invalid_user_ids?': 'string[]',
      ok: DefsOkTrueSchema,
      team_id: DefsTeamSchema,
      'user_id_map?': 'unknown',
      '+': 'delete',
    }).describe('Schema for successful response from migration.exchange method')['~standard'],
  },
})

export const getOauthAccessHandler = defineHandler({
  query: {
    '~standard': type({
      'client_id?': 'string',
      'client_secret?': 'string',
      'code?': 'string',
      'redirect_uri?': 'string',
      'single_channel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getOauthTokenHandler = defineHandler({
  query: {
    '~standard': type({
      'client_id?': 'string',
      'client_secret?': 'string',
      'code?': 'string',
      'redirect_uri?': 'string',
      'single_channel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getOauthV2AccessHandler = defineHandler({
  query: {
    '~standard': type({
      'client_id?': 'string',
      'client_secret?': 'string',
      code: 'string',
      'redirect_uri?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postPinsAddHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      channel: type('string').describe('Channel to pin the item in.'),
      'timestamp?': type('string').describe('Timestamp of the message to pin.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from pins.add method',
    )['~standard'],
  },
})

export const getPinsListHandler = defineHandler({
  query: { '~standard': type({ token: 'string', channel: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('Schema for successful response from pins.list method')[
      '~standard'
    ],
  },
})

export const postPinsRemoveHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      channel: type('string').describe('Channel where the item is pinned to.'),
      'timestamp?': type('string').describe('Timestamp of the message to un-pin.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from pins.remove method',
    )['~standard'],
  },
})

export const postReactionsAddHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      channel: type('string').describe('Channel where the message to add reaction to was posted.'),
      name: type('string').describe('Reaction (emoji) name.'),
      timestamp: type('string').describe('Timestamp of the message to add reaction to.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from reactions.add method',
    )['~standard'],
  },
})

export const getReactionsGetHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'channel?': 'string',
      'file?': 'string',
      'file_comment?': 'string',
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'timestamp?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({}).describe('Schema for successful response from reactions.get method')[
      '~standard'
    ],
  },
})

export const getReactionsListHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'user?': 'string',
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      items: 'unknown[]',
      ok: DefsOkTrueSchema,
      'paging?': ObjsPagingSchema,
      'response_metadata?': ObjsResponseMetadataSchema,
      '+': 'reject',
    }).describe('Schema for successful response from reactions.list method')['~standard'],
  },
})

export const postReactionsRemoveHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'channel?': type('string').describe(
        'Channel where the message to remove reaction from was posted.',
      ),
      'file?': type('string').describe('File to remove reaction from.'),
      'file_comment?': type('string').describe('File comment to remove reaction from.'),
      name: type('string').describe('Reaction (emoji) name.'),
      'timestamp?': type('string').describe('Timestamp of the message to remove reaction from.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from reactions.remove method',
    )['~standard'],
  },
})

export const postRemindersAddHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      text: type('string').describe('The content of the reminder'),
      time: type('string').describe(
        'When this reminder should happen: the Unix timestamp (up to five years from now), the number of seconds until the reminder (if within 24 hours), or a natural language description (Ex. "in 15 minutes," or "every Thursday")',
      ),
      'user?': type('string').describe(
        'The user who will receive the reminder. If no user is specified, the reminder will go to user who created it.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      reminder: ObjsReminderSchema,
      '+': 'reject',
    }).describe('Schema for successful response from reminders.add method')['~standard'],
  },
})

export const postRemindersCompleteHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'reminder?': type('string').describe('The ID of the reminder to be marked as complete'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from reminders.complete method',
    )['~standard'],
  },
})

export const postRemindersDeleteHandler = defineHandler({
  header: { '~standard': type({ 'token?': 'string' })['~standard'] },
  form: {
    '~standard': type({ 'reminder?': type('string').describe('The ID of the reminder') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from reminders.delete method',
    )['~standard'],
  },
})

export const getRemindersInfoHandler = defineHandler({
  query: { '~standard': type({ 'token?': 'string', 'reminder?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      reminder: ObjsReminderSchema,
      '+': 'reject',
    }).describe('Schema for successful response from reminders.info method')['~standard'],
  },
})

export const getRemindersListHandler = defineHandler({
  query: { '~standard': type({ 'token?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      reminders: type(ObjsReminderSchema).array(),
      '+': 'reject',
    }).describe('Schema for successful response from reminders.list method')['~standard'],
  },
})

export const getRtmConnectHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'batch_presence_aware?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'presence_sub?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      self: type({ id: DefsUserIdSchema, name: 'string', '+': 'reject' }),
      team: type({ domain: 'string', id: DefsTeamSchema, name: 'string', '+': 'reject' }),
      url: 'string.url',
      '+': 'reject',
    }).describe('Schema for successful response from rtm.connect method')['~standard'],
  },
})

export const getSearchMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'highlight?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      query: 'string',
      'sort?': 'string',
      'sort_dir?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const postStarsAddHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'channel?': type('string').describe(
        'Channel to add star to, or channel where the message to add star to was posted (used with `timestamp`).',
      ),
      'file?': type('string').describe('File to add star to.'),
      'file_comment?': type('string').describe('File comment to add star to.'),
      'timestamp?': type('string').describe('Timestamp of the message to add star to.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from stars.add method',
    )['~standard'],
  },
})

export const getStarsListHandler = defineHandler({
  query: {
    '~standard': type({
      'token?': 'string',
      'count?': 'string',
      'page?': 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      items: 'unknown[]',
      ok: DefsOkTrueSchema,
      'paging?': ObjsPagingSchema,
      '+': 'reject',
    }).describe('Schema for successful response from stars.list method')['~standard'],
  },
})

export const postStarsRemoveHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'channel?': type('string').describe(
        'Channel to remove star from, or channel where the message to remove star from was posted (used with `timestamp`).',
      ),
      'file?': type('string').describe('File to remove star from.'),
      'file_comment?': type('string').describe('File comment to remove star from.'),
      'timestamp?': type('string').describe('Timestamp of the message to remove star from.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from stars.remove method',
    )['~standard'],
  },
})

export const getTeamAccessLogsHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'before?': 'string',
      'count?': 'string',
      'page?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      logins: type(
        type(
          type({
            count: 'number.integer',
            country: 'string | null',
            date_first: 'number.integer',
            date_last: 'number.integer',
            ip: 'string | null',
            isp: 'string | null',
            region: 'string | null',
            user_agent: 'string',
            user_id: DefsUserIdSchema,
            username: 'string',
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema,
      '+': 'reject',
    }).describe('Schema for successful response from team.accessLogs method')['~standard'],
  },
})

export const getTeamBillableInfoHandler = defineHandler({
  query: { '~standard': type({ token: 'string', 'user?': 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getTeamInfoHandler = defineHandler({
  query: { '~standard': type({ token: 'string', 'team?': 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, team: ObjsTeamSchema, '+': 'reject' }).describe(
      'Schema for successful response from team.info method',
    )['~standard'],
  },
})

export const getTeamIntegrationLogsHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'app_id?': 'string',
      'change_type?': 'string',
      'count?': 'string',
      'page?': 'string',
      'service_id?': 'string',
      'user?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      logs: type(
        type(
          type({
            'admin_app_id?': DefsAppIdSchema,
            app_id: DefsAppIdSchema,
            app_type: 'string',
            change_type: 'string',
            'channel?': DefsChannelSchema,
            date: 'string',
            scope: 'string',
            'service_id?': 'string',
            'service_type?': 'string',
            user_id: DefsUserIdSchema,
            user_name: 'string',
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema,
      '+': 'reject',
    }).describe('Schema for successful response from team.integrationLogs method')['~standard'],
  },
})

export const getTeamProfileGetHandler = defineHandler({
  query: { '~standard': type({ token: 'string', 'visibility?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      profile: type({
        fields: type(ObjsTeamProfileFieldSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '+': 'reject',
      }),
      '+': 'reject',
    }).describe('Schema for successful response from team.profile.get method')['~standard'],
  },
})

export const postUsergroupsCreateHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'channels?': type('string').describe(
        'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
      ),
      'description?': type('string').describe('A short description of the User Group.'),
      'handle?': type('string').describe(
        'A mention handle. Must be unique among channels, users and User Groups.',
      ),
      'include_count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include the number of users in each User Group.'),
      name: type('string').describe('A name for the User Group. Must be unique among User Groups.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      usergroup: ObjsSubteamSchema,
      '+': 'reject',
    }).describe('Schema for successful response from usergroups.create method')['~standard'],
  },
})

export const postUsergroupsDisableHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'include_count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include the number of users in the User Group.'),
      usergroup: type('string').describe('The encoded ID of the User Group to disable.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      usergroup: ObjsSubteamSchema,
      '+': 'reject',
    }).describe('Schema for successful response from usergroups.disable method')['~standard'],
  },
})

export const postUsergroupsEnableHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'include_count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include the number of users in the User Group.'),
      usergroup: type('string').describe('The encoded ID of the User Group to enable.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      usergroup: ObjsSubteamSchema,
      '+': 'reject',
    }).describe('Schema for successful response from usergroups.enable method')['~standard'],
  },
})

export const getUsergroupsListHandler = defineHandler({
  query: {
    '~standard': type({
      'include_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      token: 'string',
      'include_count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      usergroups: type(ObjsSubteamSchema).array(),
      '+': 'reject',
    }).describe('Schema for successful response from usergroups.list method')['~standard'],
  },
})

export const postUsergroupsUpdateHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'channels?': type('string').describe(
        'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
      ),
      'description?': type('string').describe('A short description of the User Group.'),
      'handle?': type('string').describe(
        'A mention handle. Must be unique among channels, users and User Groups.',
      ),
      'include_count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include the number of users in the User Group.'),
      'name?': type('string').describe(
        'A name for the User Group. Must be unique among User Groups.',
      ),
      usergroup: type('string').describe('The encoded ID of the User Group to update.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      usergroup: ObjsSubteamSchema,
      '+': 'reject',
    }).describe('Schema for successful response from usergroups.update method')['~standard'],
  },
})

export const getUsergroupsUsersListHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'include_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      usergroup: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      users: type(DefsUserIdSchema).array(),
      '+': 'reject',
    }).describe('Schema for successful response from usergroups.users.list method')['~standard'],
  },
})

export const postUsergroupsUsersUpdateHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'include_count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include the number of users in the User Group.'),
      usergroup: type('string').describe('The encoded ID of the User Group to update.'),
      users: type('string').describe(
        'A comma separated string of encoded user IDs that represent the entire list of users for the User Group.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      usergroup: ObjsSubteamSchema,
      '+': 'reject',
    }).describe('Schema for successful response from usergroups.users.update method')['~standard'],
  },
})

export const getUsersConversationsHandler = defineHandler({
  query: {
    '~standard': type({
      'token?': 'string',
      'user?': 'string',
      'types?': 'string',
      'exclude_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      channels: type(ObjsConversationSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ok: DefsOkTrueSchema,
      'response_metadata?': type({ next_cursor: 'string', '+': 'reject' }),
      '+': 'delete',
    }).describe(
      'Schema for successful response from users.conversations method. Returned conversation objects do not include `num_members` or `is_member`',
    )['~standard'],
  },
})

export const postUsersDeletePhotoHandler = defineHandler({
  form: {
    '~standard': type({
      token: type('string').describe('Authentication token. Requires scope: `users.profile:write`'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from users.deletePhoto method',
    )['~standard'],
  },
})

export const getUsersGetPresenceHandler = defineHandler({
  query: { '~standard': type({ token: 'string', 'user?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'auto_away?': 'boolean',
      'connection_count?': 'number.integer',
      'last_activity?': 'number.integer',
      'manual_away?': 'boolean',
      ok: DefsOkTrueSchema,
      'online?': 'boolean',
      presence: 'string',
      '+': 'delete',
    }).describe(
      'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
    )['~standard'],
  },
})

export const getUsersIdentityHandler = defineHandler({
  query: { '~standard': type({ 'token?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe(
      'Schema for successful response from users.identity method',
    )['~standard'],
  },
})

export const getUsersInfoHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'include_locale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'user?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, user: ObjsUserSchema, '+': 'delete' }).describe(
      'Schema for successful response from users.info method',
    )['~standard'],
  },
})

export const getUsersListHandler = defineHandler({
  query: {
    '~standard': type({
      'token?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
      'include_locale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      cache_ts: 'number.integer',
      members: type(type(ObjsUserSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ok: DefsOkTrueSchema,
      'response_metadata?': ObjsResponseMetadataSchema,
      '+': 'reject',
    }).describe('Schema for successful response from users.list method')['~standard'],
  },
})

export const getUsersLookupByEmailHandler = defineHandler({
  query: { '~standard': type({ token: 'string', email: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, user: ObjsUserSchema, '+': 'delete' }).describe(
      'Schema for successful response from users.lookupByEmail method',
    )['~standard'],
  },
})

export const getUsersProfileGetHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      'include_labels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'user?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      profile: ObjsUserProfileSchema,
      '+': 'reject',
    }).describe('Schema for successful response from users.profile.get method')['~standard'],
  },
})

export const postUsersProfileSetHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'name?': type('string').describe(
        'Name of a single key to set. Usable only if `profile` is not passed.',
      ),
      'profile?': type('string').describe(
        'Collection of key:value pairs presented as a URL-encoded JSON hash. At most 50 fields may be set. Each field name is limited to 255 characters.',
      ),
      'user?': type('string').describe(
        'ID of user to change. This argument may only be specified by team admins on paid teams.',
      ),
      'value?': type('string').describe(
        'Value to set a single key to. Usable only if `profile` is not passed.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'email_pending?': 'string.email',
      ok: DefsOkTrueSchema,
      profile: ObjsUserProfileSchema,
      username: 'string',
      '+': 'reject',
    }).describe('Schema for successful response from users.profile.set method')['~standard'],
  },
})

export const postUsersSetActiveHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from users.setActive method',
    )['~standard'],
  },
})

export const postUsersSetPhotoHandler = defineHandler({
  form: {
    '~standard': type({
      'crop_w?': type('string').describe('Width/height of crop box (always square)'),
      'crop_x?': type('string').describe('X coordinate of top-left corner of crop box'),
      'crop_y?': type('string').describe('Y coordinate of top-left corner of crop box'),
      'image?': type('string').describe('File contents via `multipart/form-data`.'),
      token: type('string').describe('Authentication token. Requires scope: `users.profile:write`'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ok: DefsOkTrueSchema,
      profile: type({
        avatar_hash: type('string').and(/^[0-9a-f]{12}$/),
        image_1024: 'string.url',
        image_192: 'string.url',
        image_24: 'string.url',
        image_32: 'string.url',
        image_48: 'string.url',
        image_512: 'string.url',
        image_72: 'string.url',
        image_original: 'string.url',
        '+': 'reject',
      }),
      '+': 'reject',
    }).describe('Schema for successful response from users.setPhoto method')['~standard'],
  },
})

export const postUsersSetPresenceHandler = defineHandler({
  header: { '~standard': type({ token: 'string' })['~standard'] },
  form: {
    '~standard': type({ presence: type('string').describe('Either `auto` or `away`') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from users.setPresence method',
    )['~standard'],
  },
})

export const getViewsOpenHandler = defineHandler({
  query: { '~standard': type({ trigger_id: 'string', view: 'string' })['~standard'] },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getViewsPublishHandler = defineHandler({
  query: {
    '~standard': type({ user_id: 'string', view: 'string', 'hash?': 'string' })['~standard'],
  },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getViewsPushHandler = defineHandler({
  query: { '~standard': type({ trigger_id: 'string', view: 'string' })['~standard'] },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getViewsUpdateHandler = defineHandler({
  query: {
    '~standard': type({
      'view_id?': 'string',
      'external_id?': 'string',
      'view?': 'string',
      'hash?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getWorkflowsStepCompletedHandler = defineHandler({
  query: {
    '~standard': type({ workflow_step_execute_id: 'string', 'outputs?': 'string' })['~standard'],
  },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getWorkflowsStepFailedHandler = defineHandler({
  query: {
    '~standard': type({ workflow_step_execute_id: 'string', error: 'string' })['~standard'],
  },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})

export const getWorkflowsUpdateStepHandler = defineHandler({
  query: {
    '~standard': type({
      workflow_step_edit_id: 'string',
      'inputs?': 'string',
      'outputs?': 'string',
      'step_name?': 'string',
      'step_image_url?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    )['~standard'],
  },
})
