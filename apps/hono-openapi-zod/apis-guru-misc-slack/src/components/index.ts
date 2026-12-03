import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const BlocksSchema = z
  .array(z.looseObject({ type: z.string() }))
  .meta({
    description:
      "This is a very loose definition, in the future, we'll populate this with deeper schema in this definition namespace.",
  })
  .meta({ ref: 'blocks' })

export type Blocks = z.infer<typeof BlocksSchema>

export const DefsAppIdSchema = z
  .string()
  .regex(/^A[A-Z0-9]{1,}$/)
  .meta({ ref: 'defs_app_id' })

export type DefsAppId = z.infer<typeof DefsAppIdSchema>

export const DefsBotIdSchema = z
  .string()
  .regex(/^B[A-Z0-9]{8,}$/)
  .meta({ ref: 'defs_bot_id' })

export type DefsBotId = z.infer<typeof DefsBotIdSchema>

export const DefsChannelSchema = z
  .string()
  .regex(/^[CGD][A-Z0-9]{8,}$/)
  .meta({ ref: 'defs_channel' })

export type DefsChannel = z.infer<typeof DefsChannelSchema>

export const DefsChannelIdSchema = z
  .string()
  .regex(/^[C][A-Z0-9]{2,}$/)
  .meta({ ref: 'defs_channel_id' })

export type DefsChannelId = z.infer<typeof DefsChannelIdSchema>

export const DefsChannelNameSchema = z.string().meta({ ref: 'defs_channel_name' })

export type DefsChannelName = z.infer<typeof DefsChannelNameSchema>

export const DefsCommentIdSchema = z
  .string()
  .regex(/^Fc[A-Z0-9]{8,}$/)
  .meta({ ref: 'defs_comment_id' })

export type DefsCommentId = z.infer<typeof DefsCommentIdSchema>

export const DefsDmIdSchema = z
  .string()
  .regex(/^[D][A-Z0-9]{8,}$/)
  .meta({ ref: 'defs_dm_id' })

export type DefsDmId = z.infer<typeof DefsDmIdSchema>

export const DefsEnterpriseIdSchema = z
  .string()
  .regex(/^[E][A-Z0-9]{8,}$/)
  .meta({ ref: 'defs_enterprise_id' })

export type DefsEnterpriseId = z.infer<typeof DefsEnterpriseIdSchema>

export const DefsEnterpriseNameSchema = z.string().meta({ ref: 'defs_enterprise_name' })

export type DefsEnterpriseName = z.infer<typeof DefsEnterpriseNameSchema>

export const DefsEnterpriseUserIdSchema = z
  .string()
  .regex(/^[WU][A-Z0-9]{8,}$/)
  .meta({ ref: 'defs_enterprise_user_id' })

export type DefsEnterpriseUserId = z.infer<typeof DefsEnterpriseUserIdSchema>

export const DefsFileIdSchema = z
  .string()
  .regex(/^[F][A-Z0-9]{8,}$/)
  .meta({ ref: 'defs_file_id' })

export type DefsFileId = z.infer<typeof DefsFileIdSchema>

export const DefsGroupIdSchema = z
  .string()
  .regex(/^[G][A-Z0-9]{8,}$/)
  .meta({ ref: 'defs_group_id' })

export type DefsGroupId = z.infer<typeof DefsGroupIdSchema>

export const DefsOkFalseSchema = z.literal(false).meta({ ref: 'defs_ok_false' })

export type DefsOkFalse = z.infer<typeof DefsOkFalseSchema>

export const DefsOkTrueSchema = z.literal(true).meta({ ref: 'defs_ok_true' })

export type DefsOkTrue = z.infer<typeof DefsOkTrueSchema>

export const DefsOptionalAppIdSchema = z
  .string()
  .regex(/^(A[A-Z0-9]{1,})?$/)
  .meta({ ref: 'defs_optional_app_id' })

export type DefsOptionalAppId = z.infer<typeof DefsOptionalAppIdSchema>

export const DefsPinnedInfoSchema = z.strictObject({}).meta({ ref: 'defs_pinned_info' })

export type DefsPinnedInfo = z.infer<typeof DefsPinnedInfoSchema>

export const DefsReminderIdSchema = z
  .string()
  .regex(/^Rm[A-Z0-9]{8,}$/)
  .meta({ ref: 'defs_reminder_id' })

export type DefsReminderId = z.infer<typeof DefsReminderIdSchema>

export const DefsSubteamIdSchema = z
  .string()
  .regex(/^S[A-Z0-9]{2,}$/)
  .meta({ ref: 'defs_subteam_id' })

export type DefsSubteamId = z.infer<typeof DefsSubteamIdSchema>

export const DefsTeamSchema = z
  .string()
  .regex(/^[T][A-Z0-9]{2,}$/)
  .meta({ ref: 'defs_team' })

export type DefsTeam = z.infer<typeof DefsTeamSchema>

export const DefsTopicPurposeCreatorSchema = z
  .string()
  .regex(/^[UW][A-Z0-9]{8,}$|^$/)
  .meta({ ref: 'defs_topic_purpose_creator' })

export type DefsTopicPurposeCreator = z.infer<typeof DefsTopicPurposeCreatorSchema>

export const DefsTsSchema = z
  .string()
  .regex(/^\d{10}\.\d{6}$/)
  .meta({ ref: 'defs_ts' })

export type DefsTs = z.infer<typeof DefsTsSchema>

export const DefsUserIdSchema = z
  .string()
  .regex(/^[UW][A-Z0-9]{2,}$/)
  .meta({ ref: 'defs_user_id' })

export type DefsUserId = z.infer<typeof DefsUserIdSchema>

export const DefsWorkspaceIdSchema = z
  .string()
  .regex(/^[TE][A-Z0-9]{8,}$/)
  .meta({ ref: 'defs_workspace_id' })

export type DefsWorkspaceId = z.infer<typeof DefsWorkspaceIdSchema>

export const ObjsBotProfileSchema = z
  .strictObject({
    app_id: DefsAppIdSchema,
    deleted: z.boolean(),
    icons: z.strictObject({ image_36: z.url(), image_48: z.url(), image_72: z.url() }),
    id: DefsBotIdSchema,
    name: z.string(),
    team_id: DefsTeamSchema,
    updated: z.int(),
  })
  .meta({ ref: 'objs_bot_profile' })

export type ObjsBotProfile = z.infer<typeof ObjsBotProfileSchema>

export const ObjsReactionSchema = z
  .looseObject({ count: z.int(), name: z.string(), users: z.array(DefsUserIdSchema) })
  .meta({ ref: 'objs_reaction' })

export type ObjsReaction = z.infer<typeof ObjsReactionSchema>

export const ObjsCommentSchema = z
  .strictObject({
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
  .meta({ ref: 'objs_comment' })

export type ObjsComment = z.infer<typeof ObjsCommentSchema>

export const ObjsFileSchema = z
  .strictObject({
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
  .meta({ ref: 'objs_file' })

export type ObjsFile = z.infer<typeof ObjsFileSchema>

export const ObjsUserProfileShortSchema = z
  .strictObject({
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
  .meta({ ref: 'objs_user_profile_short' })

export type ObjsUserProfileShort = z.infer<typeof ObjsUserProfileShortSchema>

export const ObjsMessageSchema = z
  .strictObject({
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
  .meta({ ref: 'objs_message' })

export type ObjsMessage = z.infer<typeof ObjsMessageSchema>

export const ObjsChannelSchema = z
  .strictObject({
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
  .meta({ ref: 'objs_channel' })

export type ObjsChannel = z.infer<typeof ObjsChannelSchema>

export const ObjsCommentsSchema = z.array(z.any()).meta({ ref: 'objs_comments' })

export type ObjsComments = z.infer<typeof ObjsCommentsSchema>

export const ObjsExternalOrgMigrationsSchema = z
  .object({
    current: z.array(z.object({ date_started: z.int(), team_id: z.string() })),
    date_updated: z.int(),
  })
  .meta({ ref: 'objs_external_org_migrations' })

export type ObjsExternalOrgMigrations = z.infer<typeof ObjsExternalOrgMigrationsSchema>

export const ObjsIconSchema = z
  .object({
    image_102: z.string().exactOptional(),
    image_132: z.string().exactOptional(),
    image_230: z.string().exactOptional(),
    image_34: z.string().exactOptional(),
    image_44: z.string().exactOptional(),
    image_68: z.string().exactOptional(),
    image_88: z.string().exactOptional(),
    image_default: z.boolean().exactOptional(),
  })
  .meta({ ref: 'objs_icon' })

export type ObjsIcon = z.infer<typeof ObjsIconSchema>

export const ObjsPrimaryOwnerSchema = z
  .object({ email: z.string(), id: z.string() })
  .meta({ ref: 'objs_primary_owner' })

export type ObjsPrimaryOwner = z.infer<typeof ObjsPrimaryOwnerSchema>

export const ObjsTeamSchema = z
  .strictObject({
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
  .meta({ ref: 'objs_team' })

export type ObjsTeam = z.infer<typeof ObjsTeamSchema>

export const ObjsConversationSchema = z.any().meta({ ref: 'objs_conversation' })

export type ObjsConversation = z.infer<typeof ObjsConversationSchema>

export const ObjsEnterpriseUserSchema = z
  .strictObject({
    enterprise_id: DefsEnterpriseIdSchema,
    enterprise_name: DefsEnterpriseNameSchema,
    id: DefsEnterpriseUserIdSchema,
    is_admin: z.boolean(),
    is_owner: z.boolean(),
    teams: z.array(DefsTeamSchema).refine((val) => new Set(val).size === val.length),
  })
  .meta({ ref: 'objs_enterprise_user' })

export type ObjsEnterpriseUser = z.infer<typeof ObjsEnterpriseUserSchema>

export const ObjsPagingSchema = z
  .strictObject({
    count: z.int().exactOptional(),
    page: z.int(),
    pages: z.int().exactOptional(),
    per_page: z.int().exactOptional(),
    spill: z.int().exactOptional(),
    total: z.int(),
  })
  .meta({ ref: 'objs_paging' })

export type ObjsPaging = z.infer<typeof ObjsPagingSchema>

export const ObjsReminderSchema = z
  .strictObject({
    complete_ts: z.int().exactOptional(),
    creator: DefsUserIdSchema,
    id: DefsReminderIdSchema,
    recurring: z.boolean(),
    text: z.string(),
    time: z.int().exactOptional(),
    user: DefsUserIdSchema,
  })
  .meta({ ref: 'objs_reminder' })

export type ObjsReminder = z.infer<typeof ObjsReminderSchema>

export const ObjsResourcesSchema = z
  .strictObject({
    excluded_ids: z.array(z.any()).exactOptional(),
    ids: z.array(z.any()),
    wildcard: z.boolean().exactOptional(),
  })
  .meta({ ref: 'objs_resources' })

export type ObjsResources = z.infer<typeof ObjsResourcesSchema>

export const ObjsResponseMetadataSchema = z.any().meta({ ref: 'objs_response_metadata' })

export type ObjsResponseMetadata = z.infer<typeof ObjsResponseMetadataSchema>

export const ObjsScopesSchema = z.array(z.string()).meta({ ref: 'objs_scopes' })

export type ObjsScopes = z.infer<typeof ObjsScopesSchema>

export const ObjsSubteamSchema = z
  .strictObject({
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
  .meta({ ref: 'objs_subteam' })

export type ObjsSubteam = z.infer<typeof ObjsSubteamSchema>

export const ObjsTeamProfileFieldOptionSchema = z
  .strictObject({
    is_custom: z.boolean().nullable().exactOptional(),
    is_multiple_entry: z.boolean().nullable().exactOptional(),
    is_protected: z.boolean().nullable().exactOptional(),
    is_scim: z.boolean().nullable().exactOptional(),
  })
  .meta({ ref: 'objs_team_profile_field_option' })

export type ObjsTeamProfileFieldOption = z.infer<typeof ObjsTeamProfileFieldOptionSchema>

export const ObjsTeamProfileFieldSchema = z
  .strictObject({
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
  .meta({ ref: 'objs_team_profile_field' })

export type ObjsTeamProfileField = z.infer<typeof ObjsTeamProfileFieldSchema>

export const ObjsUserProfileSchema = z
  .strictObject({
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
  .meta({ ref: 'objs_user_profile' })

export type ObjsUserProfile = z.infer<typeof ObjsUserProfileSchema>

export const ObjsUserSchema = z.any().meta({ ref: 'objs_user' })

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
      schema: resolver(
        z.object({
          invite_request_id: z.string().meta({ description: 'ID of the request to invite.' }),
          team_id: z
            .string()
            .meta({ description: 'ID for the workspace where the invite request was made.' })
            .exactOptional(),
        }),
      ),
    },
  },
}
