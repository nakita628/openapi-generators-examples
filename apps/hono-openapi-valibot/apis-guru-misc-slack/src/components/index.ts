import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const BlocksSchema = v.pipe(
  v.pipe(
    v.array(v.looseObject({ type: v.string() })),
    v.description(
      "This is a very loose definition, in the future, we'll populate this with deeper schema in this definition namespace.",
    ),
  ),
  v.metadata({ ref: 'blocks' }),
)

export type Blocks = v.InferOutput<typeof BlocksSchema>

export const DefsAppIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^A[A-Z0-9]{1,}$/)),
  v.metadata({ ref: 'defs_app_id' }),
)

export type DefsAppId = v.InferOutput<typeof DefsAppIdSchema>

export const DefsBotIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^B[A-Z0-9]{8,}$/)),
  v.metadata({ ref: 'defs_bot_id' }),
)

export type DefsBotId = v.InferOutput<typeof DefsBotIdSchema>

export const DefsChannelSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[CGD][A-Z0-9]{8,}$/)),
  v.metadata({ ref: 'defs_channel' }),
)

export type DefsChannel = v.InferOutput<typeof DefsChannelSchema>

export const DefsChannelIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[C][A-Z0-9]{2,}$/)),
  v.metadata({ ref: 'defs_channel_id' }),
)

export type DefsChannelId = v.InferOutput<typeof DefsChannelIdSchema>

export const DefsChannelNameSchema = v.pipe(v.string(), v.metadata({ ref: 'defs_channel_name' }))

export type DefsChannelName = v.InferOutput<typeof DefsChannelNameSchema>

export const DefsCommentIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^Fc[A-Z0-9]{8,}$/)),
  v.metadata({ ref: 'defs_comment_id' }),
)

export type DefsCommentId = v.InferOutput<typeof DefsCommentIdSchema>

export const DefsDmIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[D][A-Z0-9]{8,}$/)),
  v.metadata({ ref: 'defs_dm_id' }),
)

export type DefsDmId = v.InferOutput<typeof DefsDmIdSchema>

export const DefsEnterpriseIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[E][A-Z0-9]{8,}$/)),
  v.metadata({ ref: 'defs_enterprise_id' }),
)

export type DefsEnterpriseId = v.InferOutput<typeof DefsEnterpriseIdSchema>

export const DefsEnterpriseNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'defs_enterprise_name' }),
)

export type DefsEnterpriseName = v.InferOutput<typeof DefsEnterpriseNameSchema>

export const DefsEnterpriseUserIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[WU][A-Z0-9]{8,}$/)),
  v.metadata({ ref: 'defs_enterprise_user_id' }),
)

export type DefsEnterpriseUserId = v.InferOutput<typeof DefsEnterpriseUserIdSchema>

export const DefsFileIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[F][A-Z0-9]{8,}$/)),
  v.metadata({ ref: 'defs_file_id' }),
)

export type DefsFileId = v.InferOutput<typeof DefsFileIdSchema>

export const DefsGroupIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[G][A-Z0-9]{8,}$/)),
  v.metadata({ ref: 'defs_group_id' }),
)

export type DefsGroupId = v.InferOutput<typeof DefsGroupIdSchema>

export const DefsOkFalseSchema = v.pipe(v.literal(false), v.metadata({ ref: 'defs_ok_false' }))

export type DefsOkFalse = v.InferOutput<typeof DefsOkFalseSchema>

export const DefsOkTrueSchema = v.pipe(v.literal(true), v.metadata({ ref: 'defs_ok_true' }))

export type DefsOkTrue = v.InferOutput<typeof DefsOkTrueSchema>

export const DefsOptionalAppIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(A[A-Z0-9]{1,})?$/)),
  v.metadata({ ref: 'defs_optional_app_id' }),
)

export type DefsOptionalAppId = v.InferOutput<typeof DefsOptionalAppIdSchema>

export const DefsPinnedInfoSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.metadata({ ref: 'defs_pinned_info' }),
)

export type DefsPinnedInfo = v.InferOutput<typeof DefsPinnedInfoSchema>

export const DefsReminderIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^Rm[A-Z0-9]{8,}$/)),
  v.metadata({ ref: 'defs_reminder_id' }),
)

export type DefsReminderId = v.InferOutput<typeof DefsReminderIdSchema>

export const DefsSubteamIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^S[A-Z0-9]{2,}$/)),
  v.metadata({ ref: 'defs_subteam_id' }),
)

export type DefsSubteamId = v.InferOutput<typeof DefsSubteamIdSchema>

export const DefsTeamSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[T][A-Z0-9]{2,}$/)),
  v.metadata({ ref: 'defs_team' }),
)

export type DefsTeam = v.InferOutput<typeof DefsTeamSchema>

export const DefsTopicPurposeCreatorSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[UW][A-Z0-9]{8,}$|^$/)),
  v.metadata({ ref: 'defs_topic_purpose_creator' }),
)

export type DefsTopicPurposeCreator = v.InferOutput<typeof DefsTopicPurposeCreatorSchema>

export const DefsTsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d{10}\.\d{6}$/)),
  v.metadata({ ref: 'defs_ts' }),
)

export type DefsTs = v.InferOutput<typeof DefsTsSchema>

export const DefsUserIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[UW][A-Z0-9]{2,}$/)),
  v.metadata({ ref: 'defs_user_id' }),
)

export type DefsUserId = v.InferOutput<typeof DefsUserIdSchema>

export const DefsWorkspaceIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[TE][A-Z0-9]{8,}$/)),
  v.metadata({ ref: 'defs_workspace_id' }),
)

export type DefsWorkspaceId = v.InferOutput<typeof DefsWorkspaceIdSchema>

export const ObjsBotProfileSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'objs_bot_profile' }),
)

export type ObjsBotProfile = v.InferOutput<typeof ObjsBotProfileSchema>

export const ObjsReactionSchema = v.pipe(
  v.looseObject({
    count: v.pipe(v.number(), v.integer()),
    name: v.string(),
    users: v.array(DefsUserIdSchema),
  }),
  v.metadata({ ref: 'objs_reaction' }),
)

export type ObjsReaction = v.InferOutput<typeof ObjsReactionSchema>

export const ObjsCommentSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'objs_comment' }),
)

export type ObjsComment = v.InferOutput<typeof ObjsCommentSchema>

export const ObjsFileSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'objs_file' }),
)

export type ObjsFile = v.InferOutput<typeof ObjsFileSchema>

export const ObjsUserProfileShortSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'objs_user_profile_short' }),
)

export type ObjsUserProfileShort = v.InferOutput<typeof ObjsUserProfileShortSchema>

export const ObjsMessageSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'objs_message' }),
)

export type ObjsMessage = v.InferOutput<typeof ObjsMessageSchema>

export const ObjsChannelSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'objs_channel' }),
)

export type ObjsChannel = v.InferOutput<typeof ObjsChannelSchema>

export const ObjsCommentsSchema = v.pipe(v.array(v.any()), v.metadata({ ref: 'objs_comments' }))

export type ObjsComments = v.InferOutput<typeof ObjsCommentsSchema>

export const ObjsExternalOrgMigrationsSchema = v.pipe(
  v.object({
    current: v.array(
      v.object({ date_started: v.pipe(v.number(), v.integer()), team_id: v.string() }),
    ),
    date_updated: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'objs_external_org_migrations' }),
)

export type ObjsExternalOrgMigrations = v.InferOutput<typeof ObjsExternalOrgMigrationsSchema>

export const ObjsIconSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'objs_icon' }),
)

export type ObjsIcon = v.InferOutput<typeof ObjsIconSchema>

export const ObjsPrimaryOwnerSchema = v.pipe(
  v.object({ email: v.string(), id: v.string() }),
  v.metadata({ ref: 'objs_primary_owner' }),
)

export type ObjsPrimaryOwner = v.InferOutput<typeof ObjsPrimaryOwnerSchema>

export const ObjsTeamSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'objs_team' }),
)

export type ObjsTeam = v.InferOutput<typeof ObjsTeamSchema>

export const ObjsConversationSchema = v.pipe(v.any(), v.metadata({ ref: 'objs_conversation' }))

export type ObjsConversation = v.InferOutput<typeof ObjsConversationSchema>

export const ObjsEnterpriseUserSchema = v.pipe(
  v.strictObject({
    enterprise_id: DefsEnterpriseIdSchema,
    enterprise_name: DefsEnterpriseNameSchema,
    id: DefsEnterpriseUserIdSchema,
    is_admin: v.boolean(),
    is_owner: v.boolean(),
    teams: v.pipe(
      v.array(DefsTeamSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
  v.metadata({ ref: 'objs_enterprise_user' }),
)

export type ObjsEnterpriseUser = v.InferOutput<typeof ObjsEnterpriseUserSchema>

export const ObjsPagingSchema = v.pipe(
  v.strictObject({
    count: v.optional(v.pipe(v.number(), v.integer())),
    page: v.pipe(v.number(), v.integer()),
    pages: v.optional(v.pipe(v.number(), v.integer())),
    per_page: v.optional(v.pipe(v.number(), v.integer())),
    spill: v.optional(v.pipe(v.number(), v.integer())),
    total: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'objs_paging' }),
)

export type ObjsPaging = v.InferOutput<typeof ObjsPagingSchema>

export const ObjsReminderSchema = v.pipe(
  v.strictObject({
    complete_ts: v.optional(v.pipe(v.number(), v.integer())),
    creator: DefsUserIdSchema,
    id: DefsReminderIdSchema,
    recurring: v.boolean(),
    text: v.string(),
    time: v.optional(v.pipe(v.number(), v.integer())),
    user: DefsUserIdSchema,
  }),
  v.metadata({ ref: 'objs_reminder' }),
)

export type ObjsReminder = v.InferOutput<typeof ObjsReminderSchema>

export const ObjsResourcesSchema = v.pipe(
  v.strictObject({
    excluded_ids: v.optional(v.array(v.any())),
    ids: v.array(v.any()),
    wildcard: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'objs_resources' }),
)

export type ObjsResources = v.InferOutput<typeof ObjsResourcesSchema>

export const ObjsResponseMetadataSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'objs_response_metadata' }),
)

export type ObjsResponseMetadata = v.InferOutput<typeof ObjsResponseMetadataSchema>

export const ObjsScopesSchema = v.pipe(v.array(v.string()), v.metadata({ ref: 'objs_scopes' }))

export type ObjsScopes = v.InferOutput<typeof ObjsScopesSchema>

export const ObjsSubteamSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'objs_subteam' }),
)

export type ObjsSubteam = v.InferOutput<typeof ObjsSubteamSchema>

export const ObjsTeamProfileFieldOptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      is_custom: v.nullable(v.boolean()),
      is_multiple_entry: v.nullable(v.boolean()),
      is_protected: v.nullable(v.boolean()),
      is_scim: v.nullable(v.boolean()),
    }),
  ),
  v.metadata({ ref: 'objs_team_profile_field_option' }),
)

export type ObjsTeamProfileFieldOption = v.InferOutput<typeof ObjsTeamProfileFieldOptionSchema>

export const ObjsTeamProfileFieldSchema = v.pipe(
  v.strictObject({
    field_name: v.optional(v.nullable(v.string())),
    hint: v.string(),
    id: v.pipe(v.string(), v.regex(/^X[a-zA-Z0-9]{9,}$/)),
    is_hidden: v.optional(v.boolean()),
    label: v.string(),
    options: v.optional(v.any()),
    ordering: v.number(),
    possible_values: v.optional(v.nullable(v.array(v.string()))),
    type: v.picklist(['text', 'date', 'link', 'mailto', 'options_list', 'user']),
  }),
  v.metadata({ ref: 'objs_team_profile_field' }),
)

export type ObjsTeamProfileField = v.InferOutput<typeof ObjsTeamProfileFieldSchema>

export const ObjsUserProfileSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'objs_user_profile' }),
)

export type ObjsUserProfile = v.InferOutput<typeof ObjsUserProfileSchema>

export const ObjsUserSchema = v.pipe(v.any(), v.metadata({ ref: 'objs_user' }))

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
      schema: resolver(
        v.object({
          invite_request_id: v.pipe(v.string(), v.description('ID of the request to invite.')),
          team_id: v.optional(
            v.pipe(
              v.string(),
              v.description('ID for the workspace where the invite request was made.'),
            ),
          ),
        }),
      ),
    },
  },
}
