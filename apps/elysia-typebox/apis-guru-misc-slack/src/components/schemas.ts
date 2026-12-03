import { t } from 'elysia'

export const BlocksSchema = t.Array(t.Object({ type: t.String() }), {
  title: 'Block Kit blocks',
  description:
    "This is a very loose definition, in the future, we'll populate this with deeper schema in this definition namespace.",
})

export const DefsAppIdSchema = t.String({ pattern: '^A[A-Z0-9]{1,}$', title: 'App ID' })

export const DefsBotIdSchema = t.String({ pattern: '^B[A-Z0-9]{8,}$', title: 'Bot User ID' })

export const DefsChannelSchema = t.String({
  pattern: '^[CGD][A-Z0-9]{8,}$',
  title: 'Channel-like conversation ID',
})

export const DefsChannelIdSchema = t.String({ pattern: '^[C][A-Z0-9]{2,}$', title: 'Channel ID' })

export const DefsChannelNameSchema = t.String({ title: 'Name of a channel' })

export const DefsCommentIdSchema = t.String({
  pattern: '^Fc[A-Z0-9]{8,}$',
  title: 'File Comment ID',
})

export const DefsDmIdSchema = t.String({
  pattern: '^[D][A-Z0-9]{8,}$',
  title: 'Direct Message Channel ID',
})

export const DefsEnterpriseIdSchema = t.String({
  pattern: '^[E][A-Z0-9]{8,}$',
  title: 'Enterprise ID',
})

export const DefsEnterpriseNameSchema = t.String({ title: 'Name of the enterprise org' })

export const DefsEnterpriseUserIdSchema = t.String({
  pattern: '^[WU][A-Z0-9]{8,}$',
  title: 'Enterprise User ID',
})

export const DefsFileIdSchema = t.String({ pattern: '^[F][A-Z0-9]{8,}$', title: 'File ID' })

export const DefsGroupIdSchema = t.String({
  pattern: '^[G][A-Z0-9]{8,}$',
  title: 'Private Channel ID',
})

export const DefsOkFalseSchema = t.Literal(false, { title: 'default failure response' })

export const DefsOkTrueSchema = t.Literal(true, { title: 'default success response' })

export const DefsOptionalAppIdSchema = t.String({
  pattern: '^(A[A-Z0-9]{1,})?$',
  title: 'App ID or empty string',
})

export const DefsPinnedInfoSchema = t.Object(
  {},
  { additionalProperties: false, title: 'Info for a pinned item' },
)

export const DefsReminderIdSchema = t.String({ pattern: '^Rm[A-Z0-9]{8,}$', title: 'Reminder ID' })

export const DefsSubteamIdSchema = t.String({ pattern: '^S[A-Z0-9]{2,}$', title: 'Subteam ID' })

export const DefsTeamSchema = t.String({ pattern: '^[T][A-Z0-9]{2,}$', title: 'Team ID' })

export const DefsTopicPurposeCreatorSchema = t.String({
  pattern: '^[UW][A-Z0-9]{8,}$|^$',
  title: 'User ID or empty string, used for topic and purpose creation',
})

export const DefsTsSchema = t.String({
  pattern: '^\\d{10}\\.\\d{6}$',
  title: 'Timestamp in format 0123456789.012345',
})

export const DefsUserIdSchema = t.String({ pattern: '^[UW][A-Z0-9]{2,}$', title: 'User ID' })

export const DefsWorkspaceIdSchema = t.String({
  pattern: '^[TE][A-Z0-9]{8,}$',
  title: 'Team or Enterprise ID',
})

export const ObjsBotProfileSchema = t.Object(
  {
    app_id: DefsAppIdSchema,
    deleted: t.Boolean(),
    icons: t.Object(
      {
        image_36: t.String({ format: 'uri' }),
        image_48: t.String({ format: 'uri' }),
        image_72: t.String({ format: 'uri' }),
      },
      { additionalProperties: false },
    ),
    id: DefsBotIdSchema,
    name: t.String(),
    team_id: DefsTeamSchema,
    updated: t.Integer({ maximum: 9007199254740991 }),
  },
  { additionalProperties: false, title: 'Bot Profile Object' },
)

export const ObjsReactionSchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991 }),
    name: t.String(),
    users: t.Array(DefsUserIdSchema),
  },
  { title: 'Reaction object' },
)

export const ObjsCommentSchema = t.Object(
  {
    comment: t.String(),
    created: t.Integer({ maximum: 9007199254740991 }),
    id: DefsCommentIdSchema,
    is_intro: t.Boolean(),
    is_starred: t.Optional(t.Boolean()),
    num_stars: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pinned_info: t.Optional(DefsPinnedInfoSchema),
    pinned_to: t.Optional(t.Array(DefsChannelSchema)),
    reactions: t.Optional(t.Array(ObjsReactionSchema)),
    timestamp: t.Integer({ maximum: 9007199254740991 }),
    user: DefsUserIdSchema,
  },
  { additionalProperties: false, title: 'File Comment Object' },
)

export const ObjsFileSchema = t.Object(
  {
    channels: t.Optional(t.Array(DefsChannelIdSchema, { uniqueItems: true })),
    comments_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    date_delete: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    display_as_bot: t.Optional(t.Boolean()),
    editable: t.Optional(t.Boolean()),
    editor: t.Optional(DefsUserIdSchema),
    external_id: t.Optional(t.String()),
    external_type: t.Optional(t.String()),
    external_url: t.Optional(t.String({ format: 'uri' })),
    filetype: t.Optional(t.String()),
    groups: t.Optional(t.Array(DefsGroupIdSchema, { uniqueItems: true })),
    has_rich_preview: t.Optional(t.Boolean()),
    id: t.Optional(DefsFileIdSchema),
    image_exif_rotation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ims: t.Optional(t.Array(DefsDmIdSchema, { uniqueItems: true })),
    is_external: t.Optional(t.Boolean()),
    is_public: t.Optional(t.Boolean()),
    is_starred: t.Optional(t.Boolean()),
    is_tombstoned: t.Optional(t.Boolean()),
    last_editor: t.Optional(DefsUserIdSchema),
    mimetype: t.Optional(t.String()),
    mode: t.Optional(t.String()),
    name: t.Optional(t.String()),
    non_owner_editable: t.Optional(t.Boolean()),
    num_stars: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    original_h: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    original_w: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    permalink: t.Optional(t.String({ format: 'uri' })),
    permalink_public: t.Optional(t.String({ format: 'uri' })),
    pinned_info: t.Optional(DefsPinnedInfoSchema),
    pinned_to: t.Optional(t.Array(DefsChannelSchema)),
    pretty_type: t.Optional(t.String()),
    preview: t.Optional(t.String()),
    public_url_shared: t.Optional(t.Boolean()),
    reactions: t.Optional(t.Array(ObjsReactionSchema)),
    shares: t.Optional(
      t.Object(
        {
          private: t.Optional(t.Object({}, { additionalProperties: false })),
          public: t.Optional(t.Object({}, { additionalProperties: false })),
        },
        { additionalProperties: false },
      ),
    ),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    source_team: t.Optional(DefsTeamSchema),
    state: t.Optional(t.String()),
    thumb_1024: t.Optional(t.String({ format: 'uri' })),
    thumb_1024_h: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    thumb_1024_w: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    thumb_160: t.Optional(t.String({ format: 'uri' })),
    thumb_360: t.Optional(t.String({ format: 'uri' })),
    thumb_360_h: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    thumb_360_w: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    thumb_480: t.Optional(t.String({ format: 'uri' })),
    thumb_480_h: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    thumb_480_w: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    thumb_64: t.Optional(t.String({ format: 'uri' })),
    thumb_720: t.Optional(t.String({ format: 'uri' })),
    thumb_720_h: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    thumb_720_w: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    thumb_80: t.Optional(t.String({ format: 'uri' })),
    thumb_800: t.Optional(t.String({ format: 'uri' })),
    thumb_800_h: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    thumb_800_w: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    thumb_960: t.Optional(t.String({ format: 'uri' })),
    thumb_960_h: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    thumb_960_w: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    thumb_tiny: t.Optional(t.String()),
    timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    title: t.Optional(t.String()),
    updated: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    url_private: t.Optional(t.String({ format: 'uri' })),
    url_private_download: t.Optional(t.String({ format: 'uri' })),
    user: t.Optional(t.String()),
    user_team: t.Optional(DefsTeamSchema),
    username: t.Optional(t.String()),
  },
  { additionalProperties: false, title: 'file object' },
)

export const ObjsUserProfileShortSchema = t.Object(
  {
    avatar_hash: t.String(),
    display_name: t.String(),
    display_name_normalized: t.Optional(t.String()),
    first_name: t.Union([t.String(), t.Null()]),
    image_72: t.String({ format: 'uri' }),
    is_restricted: t.Boolean(),
    is_ultra_restricted: t.Boolean(),
    name: t.String(),
    real_name: t.String(),
    real_name_normalized: t.Optional(t.String()),
    team: DefsWorkspaceIdSchema,
  },
  { additionalProperties: false },
)

export const ObjsMessageSchema = t.Object(
  {
    attachments: t.Optional(
      t.Array(
        t.Object(
          {
            fallback: t.Optional(t.String()),
            id: t.Integer({ maximum: 9007199254740991 }),
            image_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            image_height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            image_url: t.Optional(t.String()),
            image_width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          },
          { additionalProperties: false },
        ),
        { minItems: 1, uniqueItems: true },
      ),
    ),
    blocks: t.Optional(BlocksSchema),
    bot_id: t.Optional(t.Array(t.Union([DefsBotIdSchema, t.Unknown()]))),
    bot_profile: t.Optional(ObjsBotProfileSchema),
    client_msg_id: t.Optional(t.String()),
    comment: t.Optional(ObjsCommentSchema),
    display_as_bot: t.Optional(t.Boolean()),
    file: t.Optional(ObjsFileSchema),
    files: t.Optional(t.Array(ObjsFileSchema, { minItems: 1, uniqueItems: true })),
    icons: t.Optional(
      t.Object(
        { emoji: t.Optional(t.String()), image_64: t.Optional(t.String({ format: 'uri' })) },
        { additionalProperties: false },
      ),
    ),
    inviter: t.Optional(DefsUserIdSchema),
    is_delayed_message: t.Optional(t.Boolean()),
    is_intro: t.Optional(t.Boolean()),
    is_starred: t.Optional(t.Boolean()),
    last_read: t.Optional(DefsTsSchema),
    latest_reply: t.Optional(DefsTsSchema),
    name: t.Optional(t.String()),
    old_name: t.Optional(t.String()),
    parent_user_id: t.Optional(DefsUserIdSchema),
    permalink: t.Optional(t.String({ format: 'uri' })),
    pinned_to: t.Optional(t.Array(DefsChannelSchema)),
    purpose: t.Optional(t.String()),
    reactions: t.Optional(t.Array(ObjsReactionSchema)),
    reply_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reply_users: t.Optional(t.Array(DefsUserIdSchema, { minItems: 1, uniqueItems: true })),
    reply_users_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    source_team: t.Optional(DefsWorkspaceIdSchema),
    subscribed: t.Optional(t.Boolean()),
    subtype: t.Optional(t.String()),
    team: t.Optional(DefsWorkspaceIdSchema),
    text: t.String(),
    thread_ts: t.Optional(DefsTsSchema),
    topic: t.Optional(t.String()),
    ts: DefsTsSchema,
    type: t.String(),
    unread_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    upload: t.Optional(t.Boolean()),
    user: t.Optional(DefsUserIdSchema),
    user_profile: t.Optional(ObjsUserProfileShortSchema),
    user_team: t.Optional(DefsWorkspaceIdSchema),
    username: t.Optional(t.String()),
  },
  { additionalProperties: false, title: 'Message object' },
)

export const ObjsChannelSchema = t.Object(
  {
    accepted_user: t.Optional(DefsUserIdSchema),
    created: t.Integer({ maximum: 9007199254740991 }),
    creator: DefsUserIdSchema,
    id: DefsChannelIdSchema,
    is_archived: t.Optional(t.Boolean()),
    is_channel: t.Boolean(),
    is_frozen: t.Optional(t.Boolean()),
    is_general: t.Optional(t.Boolean()),
    is_member: t.Optional(t.Boolean()),
    is_moved: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_mpim: t.Boolean(),
    is_non_threadable: t.Optional(t.Boolean()),
    is_org_shared: t.Boolean(),
    is_pending_ext_shared: t.Optional(t.Boolean()),
    is_private: t.Boolean(),
    is_read_only: t.Optional(t.Boolean()),
    is_shared: t.Boolean(),
    is_thread_only: t.Optional(t.Boolean()),
    last_read: t.Optional(DefsTsSchema),
    latest: t.Optional(t.Array(t.Union([ObjsMessageSchema, t.Unknown()]))),
    members: t.Array(DefsUserIdSchema, { minItems: 0, uniqueItems: true }),
    name: t.String(),
    name_normalized: t.String(),
    num_members: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pending_shared: t.Optional(t.Array(DefsTeamSchema, { minItems: 0, uniqueItems: true })),
    previous_names: t.Optional(t.Array(DefsChannelNameSchema, { minItems: 0, uniqueItems: true })),
    priority: t.Optional(t.Number()),
    purpose: t.Object(
      {
        creator: DefsTopicPurposeCreatorSchema,
        last_set: t.Integer({ maximum: 9007199254740991 }),
        value: t.String(),
      },
      { additionalProperties: false },
    ),
    topic: t.Object(
      {
        creator: DefsTopicPurposeCreatorSchema,
        last_set: t.Integer({ maximum: 9007199254740991 }),
        value: t.String(),
      },
      { additionalProperties: false },
    ),
    unlinked: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Field to determine whether a channel has ever been shared/disconnected in the past',
      }),
    ),
    unread_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    unread_count_display: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { additionalProperties: false, title: 'Channel Object' },
)

export const ObjsCommentsSchema = t.Array(t.Unknown(), { title: 'file comments object' })

export const ObjsExternalOrgMigrationsSchema = t.Object(
  {
    current: t.Array(
      t.Object({ date_started: t.Integer({ maximum: 9007199254740991 }), team_id: t.String() }),
    ),
    date_updated: t.Integer({ maximum: 9007199254740991 }),
  },
  { title: 'External Org Migrations' },
)

export const ObjsIconSchema = t.Object({
  image_102: t.Optional(t.String()),
  image_132: t.Optional(t.String()),
  image_230: t.Optional(t.String()),
  image_34: t.Optional(t.String()),
  image_44: t.Optional(t.String()),
  image_68: t.Optional(t.String()),
  image_88: t.Optional(t.String()),
  image_default: t.Optional(t.Boolean()),
})

export const ObjsPrimaryOwnerSchema = t.Object({ email: t.String(), id: t.String() })

export const ObjsTeamSchema = t.Object(
  {
    archived: t.Optional(t.Boolean()),
    avatar_base_url: t.Optional(t.String({ format: 'uri' })),
    created: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    date_create: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    deleted: t.Optional(t.Boolean()),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    discoverable: t.Optional(t.Array(t.Union([t.Unknown(), t.String()]))),
    domain: t.String(),
    email_domain: t.String(),
    enterprise_id: t.Optional(DefsEnterpriseIdSchema),
    enterprise_name: t.Optional(DefsEnterpriseNameSchema),
    external_org_migrations: t.Optional(ObjsExternalOrgMigrationsSchema),
    has_compliance_export: t.Optional(t.Boolean()),
    icon: ObjsIconSchema,
    id: DefsWorkspaceIdSchema,
    is_assigned: t.Optional(t.Boolean()),
    is_enterprise: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_over_storage_limit: t.Optional(t.Boolean()),
    limit_ts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    locale: t.Optional(t.String()),
    messages_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    msg_edit_window_mins: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.String(),
    over_integrations_limit: t.Optional(t.Boolean()),
    over_storage_limit: t.Optional(t.Boolean()),
    pay_prod_cur: t.Optional(t.String()),
    plan: t.Optional(
      t.UnionEnum(['', 'std', 'plus', 'compliance', 'enterprise'], { default: undefined }),
    ),
    primary_owner: t.Optional(ObjsPrimaryOwnerSchema),
    sso_provider: t.Optional(
      t.Object({
        label: t.Optional(t.String()),
        name: t.Optional(t.String()),
        type: t.Optional(t.String()),
      }),
    ),
  },
  { additionalProperties: false, title: 'Team Object' },
)

export const ObjsConversationSchema = t.Array(
  t.Union([
    t.Object(
      {
        accepted_user: t.Optional(DefsUserIdSchema),
        connected_team_ids: t.Optional(
          t.Array(DefsWorkspaceIdSchema, { minItems: 0, uniqueItems: true }),
        ),
        conversation_host_id: t.Optional(DefsWorkspaceIdSchema),
        created: t.Integer({ maximum: 9007199254740991 }),
        creator: DefsUserIdSchema,
        display_counts: t.Optional(
          t.Object(
            {
              display_counts: t.Integer({ maximum: 9007199254740991 }),
              guest_counts: t.Integer({ maximum: 9007199254740991 }),
            },
            { additionalProperties: false },
          ),
        ),
        enterprise_id: t.Optional(DefsEnterpriseIdSchema),
        has_pins: t.Optional(t.Boolean()),
        id: DefsChannelSchema,
        internal_team_ids: t.Optional(t.Array(DefsTeamSchema, { minItems: 0, uniqueItems: true })),
        is_archived: t.Boolean(),
        is_channel: t.Boolean(),
        is_ext_shared: t.Optional(t.Boolean()),
        is_frozen: t.Optional(t.Boolean()),
        is_general: t.Boolean(),
        is_global_shared: t.Optional(t.Boolean()),
        is_group: t.Boolean(),
        is_im: t.Boolean(),
        is_member: t.Optional(t.Boolean()),
        is_moved: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        is_mpim: t.Literal(false),
        is_non_threadable: t.Optional(t.Boolean()),
        is_open: t.Optional(t.Boolean()),
        is_org_default: t.Optional(t.Boolean()),
        is_org_mandatory: t.Optional(t.Boolean()),
        is_org_shared: t.Boolean(),
        is_pending_ext_shared: t.Optional(t.Boolean()),
        is_private: t.Boolean(),
        is_read_only: t.Optional(t.Boolean()),
        is_shared: t.Boolean(),
        is_starred: t.Optional(t.Boolean()),
        is_thread_only: t.Optional(t.Boolean()),
        last_read: t.Optional(DefsTsSchema),
        latest: t.Optional(t.Array(t.Union([ObjsMessageSchema, t.Unknown()]))),
        members: t.Optional(t.Array(DefsUserIdSchema, { minItems: 0, uniqueItems: true })),
        name: t.String(),
        name_normalized: t.String(),
        num_members: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        parent_conversation: t.Optional(t.Array(t.Union([DefsChannelSchema, t.Unknown()]))),
        pending_connected_team_ids: t.Optional(
          t.Array(DefsTeamSchema, { minItems: 0, uniqueItems: true }),
        ),
        pending_shared: t.Optional(t.Array(DefsTeamSchema, { minItems: 0, uniqueItems: true })),
        pin_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        previous_names: t.Optional(
          t.Array(DefsChannelNameSchema, { minItems: 0, uniqueItems: true }),
        ),
        priority: t.Optional(t.Number()),
        purpose: t.Object(
          {
            creator: DefsTopicPurposeCreatorSchema,
            last_set: t.Integer({ maximum: 9007199254740991 }),
            value: t.String(),
          },
          { additionalProperties: false },
        ),
        shared_team_ids: t.Optional(t.Array(DefsTeamSchema, { minItems: 0, uniqueItems: true })),
        shares: t.Optional(
          t.Array(
            t.Object(
              {
                accepted_user: t.Optional(DefsUserIdSchema),
                is_active: t.Boolean(),
                team: ObjsTeamSchema,
                user: DefsUserIdSchema,
              },
              { additionalProperties: false },
            ),
            { minItems: 0, uniqueItems: true },
          ),
        ),
        timezone_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        topic: t.Object(
          {
            creator: DefsTopicPurposeCreatorSchema,
            last_set: t.Integer({ maximum: 9007199254740991 }),
            value: t.String(),
          },
          { additionalProperties: false },
        ),
        unlinked: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            title:
              'Field to determine whether a channel has ever been shared/disconnected in the past',
          }),
        ),
        unread_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        unread_count_display: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        use_case: t.Optional(t.String()),
        user: t.Optional(DefsUserIdSchema),
        version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      },
      { additionalProperties: false, title: 'Conversation object' },
    ),
    t.Object(
      {
        accepted_user: t.Optional(DefsUserIdSchema),
        connected_team_ids: t.Optional(t.Array(DefsTeamSchema, { minItems: 0, uniqueItems: true })),
        conversation_host_id: t.Optional(DefsWorkspaceIdSchema),
        created: t.Integer({ maximum: 9007199254740991 }),
        creator: DefsUserIdSchema,
        display_counts: t.Optional(
          t.Object(
            {
              display_counts: t.Integer({ maximum: 9007199254740991 }),
              guest_counts: t.Integer({ maximum: 9007199254740991 }),
            },
            { additionalProperties: false },
          ),
        ),
        id: DefsChannelSchema,
        internal_team_ids: t.Optional(t.Array(DefsTeamSchema, { minItems: 0, uniqueItems: true })),
        is_archived: t.Boolean(),
        is_channel: t.Boolean(),
        is_ext_shared: t.Optional(t.Boolean()),
        is_frozen: t.Optional(t.Boolean()),
        is_general: t.Boolean(),
        is_group: t.Boolean(),
        is_im: t.Boolean(),
        is_member: t.Optional(t.Boolean()),
        is_moved: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        is_mpim: t.Literal(true),
        is_non_threadable: t.Optional(t.Boolean()),
        is_open: t.Optional(t.Boolean()),
        is_org_shared: t.Boolean(),
        is_pending_ext_shared: t.Optional(t.Boolean()),
        is_private: t.Boolean(),
        is_read_only: t.Optional(t.Boolean()),
        is_shared: t.Boolean(),
        is_starred: t.Optional(t.Boolean()),
        is_thread_only: t.Optional(t.Boolean()),
        last_read: t.Optional(DefsTsSchema),
        latest: t.Optional(t.Array(t.Union([ObjsMessageSchema, t.Unknown()]))),
        members: t.Optional(t.Array(DefsUserIdSchema, { minItems: 0, uniqueItems: true })),
        name: t.String(),
        name_normalized: t.String(),
        num_members: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        parent_conversation: t.Optional(t.Array(t.Union([DefsChannelSchema, t.Unknown()]))),
        pending_connected_team_ids: t.Optional(
          t.Array(DefsTeamSchema, { minItems: 0, uniqueItems: true }),
        ),
        pending_shared: t.Optional(t.Array(DefsTeamSchema, { minItems: 0, uniqueItems: true })),
        pin_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        previous_names: t.Optional(
          t.Array(DefsChannelNameSchema, { minItems: 0, uniqueItems: true }),
        ),
        priority: t.Optional(t.Number()),
        purpose: t.Object(
          {
            creator: DefsTopicPurposeCreatorSchema,
            last_set: t.Integer({ maximum: 9007199254740991 }),
            value: t.String(),
          },
          { additionalProperties: false },
        ),
        shared_team_ids: t.Optional(t.Array(DefsTeamSchema, { minItems: 0, uniqueItems: true })),
        shares: t.Optional(
          t.Array(
            t.Object(
              {
                accepted_user: t.Optional(DefsUserIdSchema),
                is_active: t.Boolean(),
                team: ObjsTeamSchema,
                user: DefsUserIdSchema,
              },
              { additionalProperties: false },
            ),
            { minItems: 0, uniqueItems: true },
          ),
        ),
        timezone_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        topic: t.Object(
          {
            creator: DefsTopicPurposeCreatorSchema,
            last_set: t.Integer({ maximum: 9007199254740991 }),
            value: t.String(),
          },
          { additionalProperties: false },
        ),
        unlinked: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            title:
              'Field to determine whether a channel has ever been shared/disconnected in the past',
          }),
        ),
        unread_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        unread_count_display: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user: t.Optional(DefsUserIdSchema),
        version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      },
      { additionalProperties: false, title: 'Conversation MPIM Object' },
    ),
    t.Object(
      {
        created: t.Integer({ maximum: 9007199254740991 }),
        has_pins: t.Optional(t.Boolean()),
        id: DefsDmIdSchema,
        is_archived: t.Optional(t.Boolean()),
        is_ext_shared: t.Optional(t.Boolean()),
        is_frozen: t.Optional(t.Boolean()),
        is_im: t.Boolean(),
        is_open: t.Optional(t.Boolean()),
        is_org_shared: t.Boolean(),
        is_shared: t.Optional(t.Boolean()),
        is_starred: t.Optional(t.Boolean()),
        is_user_deleted: t.Optional(t.Boolean()),
        last_read: t.Optional(DefsTsSchema),
        latest: t.Optional(t.Array(t.Union([ObjsMessageSchema, t.Unknown()]))),
        parent_conversation: t.Optional(t.Array(t.Union([DefsChannelSchema, t.Unknown()]))),
        pin_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        priority: t.Number(),
        shares: t.Optional(
          t.Array(
            t.Object(
              {
                date_create: t.Integer({ maximum: 9007199254740991 }),
                id: DefsTeamSchema,
                is_active: t.Boolean(),
                name: t.String(),
                team: ObjsTeamSchema,
              },
              { additionalProperties: false },
            ),
            { minItems: 0, uniqueItems: true },
          ),
        ),
        unread_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        unread_count_display: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        user: DefsUserIdSchema,
        version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      },
      {
        additionalProperties: false,
        title: 'Conversation IM Channel Object from conversations.* methods',
      },
    ),
  ]),
)

export const ObjsEnterpriseUserSchema = t.Object(
  {
    enterprise_id: DefsEnterpriseIdSchema,
    enterprise_name: DefsEnterpriseNameSchema,
    id: DefsEnterpriseUserIdSchema,
    is_admin: t.Boolean(),
    is_owner: t.Boolean(),
    teams: t.Array(DefsTeamSchema, { uniqueItems: true }),
  },
  { additionalProperties: false },
)

export const ObjsPagingSchema = t.Object(
  {
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Integer({ maximum: 9007199254740991 }),
    pages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    spill: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Integer({ maximum: 9007199254740991 }),
  },
  { additionalProperties: false, title: 'paging object' },
)

export const ObjsReminderSchema = t.Object(
  {
    complete_ts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    creator: DefsUserIdSchema,
    id: DefsReminderIdSchema,
    recurring: t.Boolean(),
    text: t.String(),
    time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    user: DefsUserIdSchema,
  },
  { additionalProperties: false },
)

export const ObjsResourcesSchema = t.Object(
  {
    excluded_ids: t.Optional(t.Array(t.Array(t.Union([DefsChannelSchema, DefsTeamSchema])))),
    ids: t.Array(t.Array(t.Union([DefsChannelSchema, DefsTeamSchema]))),
    wildcard: t.Optional(t.Boolean()),
  },
  { additionalProperties: false, title: 'resources in info from apps.permissions.info' },
)

export const ObjsResponseMetadataSchema = t.Array(
  t.Union([
    t.Object(
      { next_cursor: t.String() },
      { additionalProperties: false, title: 'new paging style' },
    ),
    t.Object(
      { messages: t.Array(t.String()), warnings: t.Array(t.Literal('method_deprecated')) },
      { additionalProperties: false, title: 'deprecation_warning' },
    ),
    t.Object(
      {
        messages: t.Array(t.String()),
        next_cursor: t.String(),
        warnings: t.Array(t.Literal('method_deprecated')),
      },
      { additionalProperties: false, title: 'deprecation_warning and paging style together' },
    ),
  ]),
)

export const ObjsScopesSchema = t.Array(t.String({ title: 'Named OAuth scopes' }))

export const ObjsSubteamSchema = t.Object(
  {
    auto_provision: t.Boolean(),
    auto_type: t.Array(
      t.Union([t.Unknown(), t.UnionEnum(['owner', 'admin'], { default: undefined })]),
    ),
    channel_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_by: DefsUserIdSchema,
    date_create: t.Integer({ maximum: 9007199254740991 }),
    date_delete: t.Integer({ maximum: 9007199254740991 }),
    date_update: t.Integer({ maximum: 9007199254740991 }),
    deleted_by: t.Array(t.Union([t.Unknown(), DefsUserIdSchema])),
    description: t.String(),
    enterprise_subteam_id: t.String(),
    handle: t.String(),
    id: DefsSubteamIdSchema,
    is_external: t.Boolean(),
    is_subteam: t.Boolean(),
    is_usergroup: t.Boolean(),
    name: t.String(),
    prefs: t.Object(
      { channels: t.Array(DefsChannelIdSchema), groups: t.Array(DefsGroupIdSchema) },
      { additionalProperties: false },
    ),
    team_id: DefsTeamSchema,
    updated_by: DefsUserIdSchema,
    user_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    users: t.Optional(t.Array(DefsUserIdSchema)),
  },
  { additionalProperties: false, title: 'Subteam/Usergroup Object' },
)

export const ObjsTeamProfileFieldOptionSchema = t.Object(
  {
    is_custom: t.Optional(t.Union([t.Boolean(), t.Null()])),
    is_multiple_entry: t.Optional(t.Union([t.Boolean(), t.Null()])),
    is_protected: t.Optional(t.Union([t.Boolean(), t.Null()])),
    is_scim: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ObjsTeamProfileFieldSchema = t.Object(
  {
    field_name: t.Optional(t.Union([t.String(), t.Null()])),
    hint: t.String(),
    id: t.String({ pattern: '^X[a-zA-Z0-9]{9,}$' }),
    is_hidden: t.Optional(t.Boolean()),
    label: t.String(),
    options: t.Optional(t.Array(t.Union([t.Unknown(), ObjsTeamProfileFieldOptionSchema]))),
    ordering: t.Number(),
    possible_values: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    type: t.UnionEnum(['text', 'date', 'link', 'mailto', 'options_list', 'user'], {
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const ObjsUserProfileSchema = t.Object(
  {
    always_active: t.Optional(t.Boolean()),
    api_app_id: t.Optional(DefsOptionalAppIdSchema),
    avatar_hash: t.String(),
    bot_id: t.Optional(DefsBotIdSchema),
    display_name: t.String(),
    display_name_normalized: t.String(),
    email: t.Optional(t.Union([t.String({ format: 'email' }), t.Null()])),
    fields: t.Union([t.Union([t.Object({}), t.Array(t.Unknown())]), t.Null()]),
    first_name: t.Optional(t.Union([t.String(), t.Null()])),
    guest_expiration_ts: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    guest_invited_by: t.Optional(t.Union([t.String(), t.Null()])),
    image_1024: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    image_192: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    image_24: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    image_32: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    image_48: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    image_512: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    image_72: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    image_original: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    is_app_user: t.Optional(t.Boolean()),
    is_custom_image: t.Optional(t.Boolean()),
    is_restricted: t.Optional(t.Union([t.Boolean(), t.Null()])),
    is_ultra_restricted: t.Optional(t.Union([t.Boolean(), t.Null()])),
    last_avatar_image_hash: t.Optional(t.String()),
    last_name: t.Optional(t.Union([t.String(), t.Null()])),
    memberships_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    phone: t.String(),
    pronouns: t.Optional(t.String()),
    real_name: t.String(),
    real_name_normalized: t.String(),
    skype: t.String(),
    status_default_emoji: t.Optional(t.String()),
    status_default_text: t.Optional(t.String()),
    status_default_text_canonical: t.Optional(t.Union([t.String(), t.Null()])),
    status_emoji: t.String(),
    status_expiration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    status_text: t.String(),
    status_text_canonical: t.Optional(t.Union([t.String(), t.Null()])),
    team: t.Optional(DefsWorkspaceIdSchema),
    title: t.String(),
    updated: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    user_id: t.Optional(t.String()),
    username: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false, title: 'User profile object' },
)

export const ObjsUserSchema = t.Array(
  t.Union([
    t.Object(
      {
        color: t.Optional(t.String({ pattern: '^[a-fA-F0-9]{6}$' })),
        deleted: t.Optional(t.Boolean()),
        enterprise_user: t.Optional(ObjsEnterpriseUserSchema),
        has_2fa: t.Optional(t.Boolean()),
        id: DefsUserIdSchema,
        is_admin: t.Optional(t.Boolean()),
        is_app_user: t.Boolean(),
        is_bot: t.Boolean(),
        is_external: t.Optional(t.Boolean()),
        is_forgotten: t.Optional(t.Boolean()),
        is_invited_user: t.Optional(t.Boolean()),
        is_owner: t.Optional(t.Boolean()),
        is_primary_owner: t.Optional(t.Boolean()),
        is_restricted: t.Optional(t.Boolean()),
        is_stranger: t.Optional(t.Boolean()),
        is_ultra_restricted: t.Optional(t.Boolean()),
        locale: t.Optional(t.String()),
        name: t.String(),
        presence: t.Optional(t.String()),
        profile: ObjsUserProfileSchema,
        real_name: t.Optional(t.String()),
        team: t.Optional(DefsWorkspaceIdSchema),
        team_id: t.Optional(DefsWorkspaceIdSchema),
        team_profile: t.Optional(
          t.Object(
            { fields: t.Array(ObjsTeamProfileFieldSchema, { minItems: 1, uniqueItems: true }) },
            { additionalProperties: false },
          ),
        ),
        two_factor_type: t.Optional(t.String()),
        tz: t.Optional(t.Array(t.Union([t.Unknown(), t.String()]))),
        tz_label: t.Optional(t.String()),
        tz_offset: t.Optional(t.Number()),
        updated: t.Number(),
      },
      { additionalProperties: false, description: 'user object for non enterprise type' },
    ),
    t.Object(
      {
        color: t.Optional(
          t.String({
            pattern: '^([a-fA-F0-9]{6})?$',
            description: 'refercing to bug: https://jira.tinyspeck.com/browse/EVALUE-1559',
          }),
        ),
        deleted: t.Optional(t.Boolean()),
        enterprise_user: t.Optional(ObjsEnterpriseUserSchema),
        has_2fa: t.Optional(t.Boolean()),
        id: DefsUserIdSchema,
        is_admin: t.Optional(t.Boolean()),
        is_app_user: t.Boolean(),
        is_bot: t.Boolean(),
        is_external: t.Optional(t.Boolean()),
        is_forgotten: t.Optional(t.Boolean()),
        is_owner: t.Optional(t.Boolean()),
        is_primary_owner: t.Optional(t.Boolean()),
        is_restricted: t.Optional(t.Boolean()),
        is_stranger: t.Optional(t.Boolean()),
        is_ultra_restricted: t.Optional(t.Boolean()),
        locale: t.Optional(t.String()),
        name: t.String(),
        presence: t.Optional(t.String()),
        profile: ObjsUserProfileSchema,
        real_name: t.Optional(t.String()),
        team_id: t.Optional(DefsWorkspaceIdSchema),
        team_profile: t.Optional(
          t.Object(
            { fields: t.Array(ObjsTeamProfileFieldSchema, { minItems: 1, uniqueItems: true }) },
            { additionalProperties: false },
          ),
        ),
        teams: t.Optional(t.Array(DefsWorkspaceIdSchema, { minItems: 1, uniqueItems: true })),
        two_factor_type: t.Optional(t.String()),
        tz: t.Optional(t.Array(t.Union([t.Unknown(), t.String()]))),
        tz_label: t.Optional(t.String()),
        tz_offset: t.Optional(t.Number()),
        updated: t.Number(),
      },
      { additionalProperties: false, description: 'enterprise user' },
    ),
  ]),
)
