import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const BlocksSchema = Type.Array(Type.Object({ type: Type.String() }), {
  ref: 'blocks',
  description:
    "This is a very loose definition, in the future, we'll populate this with deeper schema in this definition namespace.",
})

export type Blocks = Static<typeof BlocksSchema>

export const DefsAppIdSchema = Type.String({ ref: 'defs_app_id', pattern: '^A[A-Z0-9]{1,}$' })

export type DefsAppId = Static<typeof DefsAppIdSchema>

export const DefsBotIdSchema = Type.String({ ref: 'defs_bot_id', pattern: '^B[A-Z0-9]{8,}$' })

export type DefsBotId = Static<typeof DefsBotIdSchema>

export const DefsChannelSchema = Type.String({
  ref: 'defs_channel',
  pattern: '^[CGD][A-Z0-9]{8,}$',
})

export type DefsChannel = Static<typeof DefsChannelSchema>

export const DefsChannelIdSchema = Type.String({
  ref: 'defs_channel_id',
  pattern: '^[C][A-Z0-9]{2,}$',
})

export type DefsChannelId = Static<typeof DefsChannelIdSchema>

export const DefsChannelNameSchema = Type.String({ ref: 'defs_channel_name' })

export type DefsChannelName = Static<typeof DefsChannelNameSchema>

export const DefsCommentIdSchema = Type.String({
  ref: 'defs_comment_id',
  pattern: '^Fc[A-Z0-9]{8,}$',
})

export type DefsCommentId = Static<typeof DefsCommentIdSchema>

export const DefsDmIdSchema = Type.String({ ref: 'defs_dm_id', pattern: '^[D][A-Z0-9]{8,}$' })

export type DefsDmId = Static<typeof DefsDmIdSchema>

export const DefsEnterpriseIdSchema = Type.String({
  ref: 'defs_enterprise_id',
  pattern: '^[E][A-Z0-9]{8,}$',
})

export type DefsEnterpriseId = Static<typeof DefsEnterpriseIdSchema>

export const DefsEnterpriseNameSchema = Type.String({ ref: 'defs_enterprise_name' })

export type DefsEnterpriseName = Static<typeof DefsEnterpriseNameSchema>

export const DefsEnterpriseUserIdSchema = Type.String({
  ref: 'defs_enterprise_user_id',
  pattern: '^[WU][A-Z0-9]{8,}$',
})

export type DefsEnterpriseUserId = Static<typeof DefsEnterpriseUserIdSchema>

export const DefsFileIdSchema = Type.String({ ref: 'defs_file_id', pattern: '^[F][A-Z0-9]{8,}$' })

export type DefsFileId = Static<typeof DefsFileIdSchema>

export const DefsGroupIdSchema = Type.String({ ref: 'defs_group_id', pattern: '^[G][A-Z0-9]{8,}$' })

export type DefsGroupId = Static<typeof DefsGroupIdSchema>

export const DefsOkFalseSchema = Type.Literal(false, { ref: 'defs_ok_false' })

export type DefsOkFalse = Static<typeof DefsOkFalseSchema>

export const DefsOkTrueSchema = Type.Literal(true, { ref: 'defs_ok_true' })

export type DefsOkTrue = Static<typeof DefsOkTrueSchema>

export const DefsOptionalAppIdSchema = Type.String({
  ref: 'defs_optional_app_id',
  pattern: '^(A[A-Z0-9]{1,})?$',
})

export type DefsOptionalAppId = Static<typeof DefsOptionalAppIdSchema>

export const DefsPinnedInfoSchema = Type.Object(
  {},
  { ref: 'defs_pinned_info', additionalProperties: false },
)

export type DefsPinnedInfo = Static<typeof DefsPinnedInfoSchema>

export const DefsReminderIdSchema = Type.String({
  ref: 'defs_reminder_id',
  pattern: '^Rm[A-Z0-9]{8,}$',
})

export type DefsReminderId = Static<typeof DefsReminderIdSchema>

export const DefsSubteamIdSchema = Type.String({
  ref: 'defs_subteam_id',
  pattern: '^S[A-Z0-9]{2,}$',
})

export type DefsSubteamId = Static<typeof DefsSubteamIdSchema>

export const DefsTeamSchema = Type.String({ ref: 'defs_team', pattern: '^[T][A-Z0-9]{2,}$' })

export type DefsTeam = Static<typeof DefsTeamSchema>

export const DefsTopicPurposeCreatorSchema = Type.String({
  ref: 'defs_topic_purpose_creator',
  pattern: '^[UW][A-Z0-9]{8,}$|^$',
})

export type DefsTopicPurposeCreator = Static<typeof DefsTopicPurposeCreatorSchema>

export const DefsTsSchema = Type.String({ ref: 'defs_ts', pattern: '^\\d{10}\\.\\d{6}$' })

export type DefsTs = Static<typeof DefsTsSchema>

export const DefsUserIdSchema = Type.String({ ref: 'defs_user_id', pattern: '^[UW][A-Z0-9]{2,}$' })

export type DefsUserId = Static<typeof DefsUserIdSchema>

export const DefsWorkspaceIdSchema = Type.String({
  ref: 'defs_workspace_id',
  pattern: '^[TE][A-Z0-9]{8,}$',
})

export type DefsWorkspaceId = Static<typeof DefsWorkspaceIdSchema>

export const ObjsBotProfileSchema = Type.Object(
  {
    app_id: DefsAppIdSchema,
    deleted: Type.Boolean(),
    icons: Type.Object(
      {
        image_36: Type.String({ format: 'uri' }),
        image_48: Type.String({ format: 'uri' }),
        image_72: Type.String({ format: 'uri' }),
      },
      { additionalProperties: false },
    ),
    id: DefsBotIdSchema,
    name: Type.String(),
    team_id: DefsTeamSchema,
    updated: Type.Integer(),
  },
  { ref: 'objs_bot_profile', additionalProperties: false },
)

export type ObjsBotProfile = Static<typeof ObjsBotProfileSchema>

export const ObjsReactionSchema = Type.Object(
  { count: Type.Integer(), name: Type.String(), users: Type.Array(DefsUserIdSchema) },
  { ref: 'objs_reaction' },
)

export type ObjsReaction = Static<typeof ObjsReactionSchema>

export const ObjsCommentSchema = Type.Object(
  {
    comment: Type.String(),
    created: Type.Integer(),
    id: DefsCommentIdSchema,
    is_intro: Type.Boolean(),
    is_starred: Type.Optional(Type.Boolean()),
    num_stars: Type.Optional(Type.Integer()),
    pinned_info: Type.Optional(DefsPinnedInfoSchema),
    pinned_to: Type.Optional(Type.Array(DefsChannelSchema)),
    reactions: Type.Optional(Type.Array(ObjsReactionSchema)),
    timestamp: Type.Integer(),
    user: DefsUserIdSchema,
  },
  { ref: 'objs_comment', additionalProperties: false },
)

export type ObjsComment = Static<typeof ObjsCommentSchema>

export const ObjsFileSchema = Type.Object(
  {
    channels: Type.Optional(Type.Array(DefsChannelIdSchema, { uniqueItems: true })),
    comments_count: Type.Optional(Type.Integer()),
    created: Type.Optional(Type.Integer()),
    date_delete: Type.Optional(Type.Integer()),
    display_as_bot: Type.Optional(Type.Boolean()),
    editable: Type.Optional(Type.Boolean()),
    editor: Type.Optional(DefsUserIdSchema),
    external_id: Type.Optional(Type.String()),
    external_type: Type.Optional(Type.String()),
    external_url: Type.Optional(Type.String({ format: 'uri' })),
    filetype: Type.Optional(Type.String()),
    groups: Type.Optional(Type.Array(DefsGroupIdSchema, { uniqueItems: true })),
    has_rich_preview: Type.Optional(Type.Boolean()),
    id: Type.Optional(DefsFileIdSchema),
    image_exif_rotation: Type.Optional(Type.Integer()),
    ims: Type.Optional(Type.Array(DefsDmIdSchema, { uniqueItems: true })),
    is_external: Type.Optional(Type.Boolean()),
    is_public: Type.Optional(Type.Boolean()),
    is_starred: Type.Optional(Type.Boolean()),
    is_tombstoned: Type.Optional(Type.Boolean()),
    last_editor: Type.Optional(DefsUserIdSchema),
    mimetype: Type.Optional(Type.String()),
    mode: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    non_owner_editable: Type.Optional(Type.Boolean()),
    num_stars: Type.Optional(Type.Integer()),
    original_h: Type.Optional(Type.Integer()),
    original_w: Type.Optional(Type.Integer()),
    permalink: Type.Optional(Type.String({ format: 'uri' })),
    permalink_public: Type.Optional(Type.String({ format: 'uri' })),
    pinned_info: Type.Optional(DefsPinnedInfoSchema),
    pinned_to: Type.Optional(Type.Array(DefsChannelSchema)),
    pretty_type: Type.Optional(Type.String()),
    preview: Type.Optional(Type.String()),
    public_url_shared: Type.Optional(Type.Boolean()),
    reactions: Type.Optional(Type.Array(ObjsReactionSchema)),
    shares: Type.Optional(
      Type.Object(
        { private: Type.Optional(Type.Any()), public: Type.Optional(Type.Any()) },
        { additionalProperties: false },
      ),
    ),
    size: Type.Optional(Type.Integer()),
    source_team: Type.Optional(DefsTeamSchema),
    state: Type.Optional(Type.String()),
    thumb_1024: Type.Optional(Type.String({ format: 'uri' })),
    thumb_1024_h: Type.Optional(Type.Integer()),
    thumb_1024_w: Type.Optional(Type.Integer()),
    thumb_160: Type.Optional(Type.String({ format: 'uri' })),
    thumb_360: Type.Optional(Type.String({ format: 'uri' })),
    thumb_360_h: Type.Optional(Type.Integer()),
    thumb_360_w: Type.Optional(Type.Integer()),
    thumb_480: Type.Optional(Type.String({ format: 'uri' })),
    thumb_480_h: Type.Optional(Type.Integer()),
    thumb_480_w: Type.Optional(Type.Integer()),
    thumb_64: Type.Optional(Type.String({ format: 'uri' })),
    thumb_720: Type.Optional(Type.String({ format: 'uri' })),
    thumb_720_h: Type.Optional(Type.Integer()),
    thumb_720_w: Type.Optional(Type.Integer()),
    thumb_80: Type.Optional(Type.String({ format: 'uri' })),
    thumb_800: Type.Optional(Type.String({ format: 'uri' })),
    thumb_800_h: Type.Optional(Type.Integer()),
    thumb_800_w: Type.Optional(Type.Integer()),
    thumb_960: Type.Optional(Type.String({ format: 'uri' })),
    thumb_960_h: Type.Optional(Type.Integer()),
    thumb_960_w: Type.Optional(Type.Integer()),
    thumb_tiny: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    updated: Type.Optional(Type.Integer()),
    url_private: Type.Optional(Type.String({ format: 'uri' })),
    url_private_download: Type.Optional(Type.String({ format: 'uri' })),
    user: Type.Optional(Type.String()),
    user_team: Type.Optional(DefsTeamSchema),
    username: Type.Optional(Type.String()),
  },
  { ref: 'objs_file', additionalProperties: false },
)

export type ObjsFile = Static<typeof ObjsFileSchema>

export const ObjsUserProfileShortSchema = Type.Object(
  {
    avatar_hash: Type.String(),
    display_name: Type.String(),
    display_name_normalized: Type.Optional(Type.String()),
    first_name: Type.Union([Type.String(), Type.Null()]),
    image_72: Type.String({ format: 'uri' }),
    is_restricted: Type.Boolean(),
    is_ultra_restricted: Type.Boolean(),
    name: Type.String(),
    real_name: Type.String(),
    real_name_normalized: Type.Optional(Type.String()),
    team: DefsWorkspaceIdSchema,
  },
  { ref: 'objs_user_profile_short', additionalProperties: false },
)

export type ObjsUserProfileShort = Static<typeof ObjsUserProfileShortSchema>

export const ObjsMessageSchema = Type.Object(
  {
    attachments: Type.Optional(
      Type.Array(
        Type.Object(
          {
            fallback: Type.Optional(Type.String()),
            id: Type.Integer(),
            image_bytes: Type.Optional(Type.Integer()),
            image_height: Type.Optional(Type.Integer()),
            image_url: Type.Optional(Type.String()),
            image_width: Type.Optional(Type.Integer()),
          },
          { additionalProperties: false },
        ),
        { minItems: 1, uniqueItems: true },
      ),
    ),
    blocks: Type.Optional(BlocksSchema),
    bot_id: Type.Optional(Type.Any()),
    bot_profile: Type.Optional(ObjsBotProfileSchema),
    client_msg_id: Type.Optional(Type.String()),
    comment: Type.Optional(ObjsCommentSchema),
    display_as_bot: Type.Optional(Type.Boolean()),
    file: Type.Optional(ObjsFileSchema),
    files: Type.Optional(Type.Array(ObjsFileSchema, { minItems: 1, uniqueItems: true })),
    icons: Type.Optional(
      Type.Object(
        {
          emoji: Type.Optional(Type.String()),
          image_64: Type.Optional(Type.String({ format: 'uri' })),
        },
        { additionalProperties: false },
      ),
    ),
    inviter: Type.Optional(DefsUserIdSchema),
    is_delayed_message: Type.Optional(Type.Boolean()),
    is_intro: Type.Optional(Type.Boolean()),
    is_starred: Type.Optional(Type.Boolean()),
    last_read: Type.Optional(DefsTsSchema),
    latest_reply: Type.Optional(DefsTsSchema),
    name: Type.Optional(Type.String()),
    old_name: Type.Optional(Type.String()),
    parent_user_id: Type.Optional(DefsUserIdSchema),
    permalink: Type.Optional(Type.String({ format: 'uri' })),
    pinned_to: Type.Optional(Type.Array(DefsChannelSchema)),
    purpose: Type.Optional(Type.String()),
    reactions: Type.Optional(Type.Array(ObjsReactionSchema)),
    reply_count: Type.Optional(Type.Integer()),
    reply_users: Type.Optional(Type.Array(DefsUserIdSchema, { minItems: 1, uniqueItems: true })),
    reply_users_count: Type.Optional(Type.Integer()),
    source_team: Type.Optional(DefsWorkspaceIdSchema),
    subscribed: Type.Optional(Type.Boolean()),
    subtype: Type.Optional(Type.String()),
    team: Type.Optional(DefsWorkspaceIdSchema),
    text: Type.String(),
    thread_ts: Type.Optional(DefsTsSchema),
    topic: Type.Optional(Type.String()),
    ts: DefsTsSchema,
    type: Type.String(),
    unread_count: Type.Optional(Type.Integer()),
    upload: Type.Optional(Type.Boolean()),
    user: Type.Optional(DefsUserIdSchema),
    user_profile: Type.Optional(ObjsUserProfileShortSchema),
    user_team: Type.Optional(DefsWorkspaceIdSchema),
    username: Type.Optional(Type.String()),
  },
  { ref: 'objs_message', additionalProperties: false },
)

export type ObjsMessage = Static<typeof ObjsMessageSchema>

export const ObjsChannelSchema = Type.Object(
  {
    accepted_user: Type.Optional(DefsUserIdSchema),
    created: Type.Integer(),
    creator: DefsUserIdSchema,
    id: DefsChannelIdSchema,
    is_archived: Type.Optional(Type.Boolean()),
    is_channel: Type.Boolean(),
    is_frozen: Type.Optional(Type.Boolean()),
    is_general: Type.Optional(Type.Boolean()),
    is_member: Type.Optional(Type.Boolean()),
    is_moved: Type.Optional(Type.Integer()),
    is_mpim: Type.Boolean(),
    is_non_threadable: Type.Optional(Type.Boolean()),
    is_org_shared: Type.Boolean(),
    is_pending_ext_shared: Type.Optional(Type.Boolean()),
    is_private: Type.Boolean(),
    is_read_only: Type.Optional(Type.Boolean()),
    is_shared: Type.Boolean(),
    is_thread_only: Type.Optional(Type.Boolean()),
    last_read: Type.Optional(DefsTsSchema),
    latest: Type.Optional(Type.Any()),
    members: Type.Array(DefsUserIdSchema, { minItems: 0, uniqueItems: true }),
    name: Type.String(),
    name_normalized: Type.String(),
    num_members: Type.Optional(Type.Integer()),
    pending_shared: Type.Optional(Type.Array(DefsTeamSchema, { minItems: 0, uniqueItems: true })),
    previous_names: Type.Optional(
      Type.Array(DefsChannelNameSchema, { minItems: 0, uniqueItems: true }),
    ),
    priority: Type.Optional(Type.Number()),
    purpose: Type.Object(
      { creator: DefsTopicPurposeCreatorSchema, last_set: Type.Integer(), value: Type.String() },
      { additionalProperties: false },
    ),
    topic: Type.Object(
      { creator: DefsTopicPurposeCreatorSchema, last_set: Type.Integer(), value: Type.String() },
      { additionalProperties: false },
    ),
    unlinked: Type.Optional(Type.Integer()),
    unread_count: Type.Optional(Type.Integer()),
    unread_count_display: Type.Optional(Type.Integer()),
  },
  { ref: 'objs_channel', additionalProperties: false },
)

export type ObjsChannel = Static<typeof ObjsChannelSchema>

export const ObjsCommentsSchema = Type.Array(Type.Any(), { ref: 'objs_comments' })

export type ObjsComments = Static<typeof ObjsCommentsSchema>

export const ObjsExternalOrgMigrationsSchema = Type.Object(
  {
    current: Type.Array(Type.Object({ date_started: Type.Integer(), team_id: Type.String() })),
    date_updated: Type.Integer(),
  },
  { ref: 'objs_external_org_migrations' },
)

export type ObjsExternalOrgMigrations = Static<typeof ObjsExternalOrgMigrationsSchema>

export const ObjsIconSchema = Type.Object(
  {
    image_102: Type.Optional(Type.String()),
    image_132: Type.Optional(Type.String()),
    image_230: Type.Optional(Type.String()),
    image_34: Type.Optional(Type.String()),
    image_44: Type.Optional(Type.String()),
    image_68: Type.Optional(Type.String()),
    image_88: Type.Optional(Type.String()),
    image_default: Type.Optional(Type.Boolean()),
  },
  { ref: 'objs_icon' },
)

export type ObjsIcon = Static<typeof ObjsIconSchema>

export const ObjsPrimaryOwnerSchema = Type.Object(
  { email: Type.String(), id: Type.String() },
  { ref: 'objs_primary_owner' },
)

export type ObjsPrimaryOwner = Static<typeof ObjsPrimaryOwnerSchema>

export const ObjsTeamSchema = Type.Object(
  {
    archived: Type.Optional(Type.Boolean()),
    avatar_base_url: Type.Optional(Type.String({ format: 'uri' })),
    created: Type.Optional(Type.Integer()),
    date_create: Type.Optional(Type.Integer()),
    deleted: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    discoverable: Type.Optional(Type.Any()),
    domain: Type.String(),
    email_domain: Type.String(),
    enterprise_id: Type.Optional(DefsEnterpriseIdSchema),
    enterprise_name: Type.Optional(DefsEnterpriseNameSchema),
    external_org_migrations: Type.Optional(ObjsExternalOrgMigrationsSchema),
    has_compliance_export: Type.Optional(Type.Boolean()),
    icon: ObjsIconSchema,
    id: DefsWorkspaceIdSchema,
    is_assigned: Type.Optional(Type.Boolean()),
    is_enterprise: Type.Optional(Type.Integer()),
    is_over_storage_limit: Type.Optional(Type.Boolean()),
    limit_ts: Type.Optional(Type.Integer()),
    locale: Type.Optional(Type.String()),
    messages_count: Type.Optional(Type.Integer()),
    msg_edit_window_mins: Type.Optional(Type.Integer()),
    name: Type.String(),
    over_integrations_limit: Type.Optional(Type.Boolean()),
    over_storage_limit: Type.Optional(Type.Boolean()),
    pay_prod_cur: Type.Optional(Type.String()),
    plan: Type.Optional(
      Type.Union([
        Type.Literal(''),
        Type.Literal('std'),
        Type.Literal('plus'),
        Type.Literal('compliance'),
        Type.Literal('enterprise'),
      ]),
    ),
    primary_owner: Type.Optional(ObjsPrimaryOwnerSchema),
    sso_provider: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'objs_team', additionalProperties: false },
)

export type ObjsTeam = Static<typeof ObjsTeamSchema>

export const ObjsConversationSchema = Type.Any({ ref: 'objs_conversation' })

export type ObjsConversation = Static<typeof ObjsConversationSchema>

export const ObjsEnterpriseUserSchema = Type.Object(
  {
    enterprise_id: DefsEnterpriseIdSchema,
    enterprise_name: DefsEnterpriseNameSchema,
    id: DefsEnterpriseUserIdSchema,
    is_admin: Type.Boolean(),
    is_owner: Type.Boolean(),
    teams: Type.Array(DefsTeamSchema, { uniqueItems: true }),
  },
  { ref: 'objs_enterprise_user', additionalProperties: false },
)

export type ObjsEnterpriseUser = Static<typeof ObjsEnterpriseUserSchema>

export const ObjsPagingSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    page: Type.Integer(),
    pages: Type.Optional(Type.Integer()),
    per_page: Type.Optional(Type.Integer()),
    spill: Type.Optional(Type.Integer()),
    total: Type.Integer(),
  },
  { ref: 'objs_paging', additionalProperties: false },
)

export type ObjsPaging = Static<typeof ObjsPagingSchema>

export const ObjsReminderSchema = Type.Object(
  {
    complete_ts: Type.Optional(Type.Integer()),
    creator: DefsUserIdSchema,
    id: DefsReminderIdSchema,
    recurring: Type.Boolean(),
    text: Type.String(),
    time: Type.Optional(Type.Integer()),
    user: DefsUserIdSchema,
  },
  { ref: 'objs_reminder', additionalProperties: false },
)

export type ObjsReminder = Static<typeof ObjsReminderSchema>

export const ObjsResourcesSchema = Type.Object(
  {
    excluded_ids: Type.Optional(Type.Array(Type.Any())),
    ids: Type.Array(Type.Any()),
    wildcard: Type.Optional(Type.Boolean()),
  },
  { ref: 'objs_resources', additionalProperties: false },
)

export type ObjsResources = Static<typeof ObjsResourcesSchema>

export const ObjsResponseMetadataSchema = Type.Any({ ref: 'objs_response_metadata' })

export type ObjsResponseMetadata = Static<typeof ObjsResponseMetadataSchema>

export const ObjsScopesSchema = Type.Array(Type.String(), { ref: 'objs_scopes' })

export type ObjsScopes = Static<typeof ObjsScopesSchema>

export const ObjsSubteamSchema = Type.Object(
  {
    auto_provision: Type.Boolean(),
    auto_type: Type.Any(),
    channel_count: Type.Optional(Type.Integer()),
    created_by: DefsUserIdSchema,
    date_create: Type.Integer(),
    date_delete: Type.Integer(),
    date_update: Type.Integer(),
    deleted_by: Type.Any(),
    description: Type.String(),
    enterprise_subteam_id: Type.String(),
    handle: Type.String(),
    id: DefsSubteamIdSchema,
    is_external: Type.Boolean(),
    is_subteam: Type.Boolean(),
    is_usergroup: Type.Boolean(),
    name: Type.String(),
    prefs: Type.Object(
      { channels: Type.Array(DefsChannelIdSchema), groups: Type.Array(DefsGroupIdSchema) },
      { additionalProperties: false },
    ),
    team_id: DefsTeamSchema,
    updated_by: DefsUserIdSchema,
    user_count: Type.Optional(Type.Integer()),
    users: Type.Optional(Type.Array(DefsUserIdSchema)),
  },
  { ref: 'objs_subteam', additionalProperties: false },
)

export type ObjsSubteam = Static<typeof ObjsSubteamSchema>

export const ObjsTeamProfileFieldOptionSchema = Type.Object(
  {
    is_custom: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    is_multiple_entry: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    is_protected: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    is_scim: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'objs_team_profile_field_option', additionalProperties: false },
)

export type ObjsTeamProfileFieldOption = Static<typeof ObjsTeamProfileFieldOptionSchema>

export const ObjsTeamProfileFieldSchema = Type.Object(
  {
    field_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hint: Type.String(),
    id: Type.String({ pattern: '^X[a-zA-Z0-9]{9,}$' }),
    is_hidden: Type.Optional(Type.Boolean()),
    label: Type.String(),
    options: Type.Optional(Type.Any()),
    ordering: Type.Number(),
    possible_values: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    type: Type.Union([
      Type.Literal('text'),
      Type.Literal('date'),
      Type.Literal('link'),
      Type.Literal('mailto'),
      Type.Literal('options_list'),
      Type.Literal('user'),
    ]),
  },
  { ref: 'objs_team_profile_field', additionalProperties: false },
)

export type ObjsTeamProfileField = Static<typeof ObjsTeamProfileFieldSchema>

export const ObjsUserProfileSchema = Type.Object(
  {
    always_active: Type.Optional(Type.Boolean()),
    api_app_id: Type.Optional(DefsOptionalAppIdSchema),
    avatar_hash: Type.String(),
    bot_id: Type.Optional(DefsBotIdSchema),
    display_name: Type.String(),
    display_name_normalized: Type.String(),
    email: Type.Optional(Type.Union([Type.String({ format: 'email' }), Type.Null()])),
    fields: Type.Union([Type.Union([Type.Object({}), Type.Array(Type.Any())]), Type.Null()]),
    first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    guest_expiration_ts: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    guest_invited_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    image_1024: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    image_192: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    image_24: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    image_32: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    image_48: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    image_512: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    image_72: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    image_original: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    is_app_user: Type.Optional(Type.Boolean()),
    is_custom_image: Type.Optional(Type.Boolean()),
    is_restricted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    is_ultra_restricted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    last_avatar_image_hash: Type.Optional(Type.String()),
    last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memberships_count: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phone: Type.String(),
    pronouns: Type.Optional(Type.String()),
    real_name: Type.String(),
    real_name_normalized: Type.String(),
    skype: Type.String(),
    status_default_emoji: Type.Optional(Type.String()),
    status_default_text: Type.Optional(Type.String()),
    status_default_text_canonical: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status_emoji: Type.String(),
    status_expiration: Type.Optional(Type.Integer()),
    status_text: Type.String(),
    status_text_canonical: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    team: Type.Optional(DefsWorkspaceIdSchema),
    title: Type.String(),
    updated: Type.Optional(Type.Integer()),
    user_id: Type.Optional(Type.String()),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'objs_user_profile', additionalProperties: false },
)

export type ObjsUserProfile = Static<typeof ObjsUserProfileSchema>

export const ObjsUserSchema = Type.Any({ ref: 'objs_user' })

export type ObjsUser = Static<typeof ObjsUserSchema>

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
        toStandardSchemaV1(
          Type.Object({
            invite_request_id: Type.String({ description: 'ID of the request to invite.' }),
            team_id: Type.Optional(
              Type.String({
                description: 'ID for the workspace where the invite request was made.',
              }),
            ),
          }),
        ),
      ),
    },
  },
}
