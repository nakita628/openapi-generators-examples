import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const BlocksSchema = Schema.Array(Schema.Struct({ type: Schema.String }))
  .annotate({
    description:
      "This is a very loose definition, in the future, we'll populate this with deeper schema in this definition namespace.",
  })
  .annotate({ identifier: 'blocks' })

export type Blocks = Schema.Schema.Type<typeof BlocksSchema>

export const DefsAppIdSchema = Schema.String.check(Schema.isPattern(/^A[A-Z0-9]{1,}$/)).annotate({
  identifier: 'defs_app_id',
})

export type DefsAppId = Schema.Schema.Type<typeof DefsAppIdSchema>

export const DefsBotIdSchema = Schema.String.check(Schema.isPattern(/^B[A-Z0-9]{8,}$/)).annotate({
  identifier: 'defs_bot_id',
})

export type DefsBotId = Schema.Schema.Type<typeof DefsBotIdSchema>

export const DefsChannelSchema = Schema.String.check(
  Schema.isPattern(/^[CGD][A-Z0-9]{8,}$/),
).annotate({ identifier: 'defs_channel' })

export type DefsChannel = Schema.Schema.Type<typeof DefsChannelSchema>

export const DefsChannelIdSchema = Schema.String.check(
  Schema.isPattern(/^[C][A-Z0-9]{2,}$/),
).annotate({ identifier: 'defs_channel_id' })

export type DefsChannelId = Schema.Schema.Type<typeof DefsChannelIdSchema>

export const DefsChannelNameSchema = Schema.String.annotate({ identifier: 'defs_channel_name' })

export type DefsChannelName = Schema.Schema.Type<typeof DefsChannelNameSchema>

export const DefsCommentIdSchema = Schema.String.check(
  Schema.isPattern(/^Fc[A-Z0-9]{8,}$/),
).annotate({ identifier: 'defs_comment_id' })

export type DefsCommentId = Schema.Schema.Type<typeof DefsCommentIdSchema>

export const DefsDmIdSchema = Schema.String.check(Schema.isPattern(/^[D][A-Z0-9]{8,}$/)).annotate({
  identifier: 'defs_dm_id',
})

export type DefsDmId = Schema.Schema.Type<typeof DefsDmIdSchema>

export const DefsEnterpriseIdSchema = Schema.String.check(
  Schema.isPattern(/^[E][A-Z0-9]{8,}$/),
).annotate({ identifier: 'defs_enterprise_id' })

export type DefsEnterpriseId = Schema.Schema.Type<typeof DefsEnterpriseIdSchema>

export const DefsEnterpriseNameSchema = Schema.String.annotate({
  identifier: 'defs_enterprise_name',
})

export type DefsEnterpriseName = Schema.Schema.Type<typeof DefsEnterpriseNameSchema>

export const DefsEnterpriseUserIdSchema = Schema.String.check(
  Schema.isPattern(/^[WU][A-Z0-9]{8,}$/),
).annotate({ identifier: 'defs_enterprise_user_id' })

export type DefsEnterpriseUserId = Schema.Schema.Type<typeof DefsEnterpriseUserIdSchema>

export const DefsFileIdSchema = Schema.String.check(Schema.isPattern(/^[F][A-Z0-9]{8,}$/)).annotate(
  { identifier: 'defs_file_id' },
)

export type DefsFileId = Schema.Schema.Type<typeof DefsFileIdSchema>

export const DefsGroupIdSchema = Schema.String.check(
  Schema.isPattern(/^[G][A-Z0-9]{8,}$/),
).annotate({ identifier: 'defs_group_id' })

export type DefsGroupId = Schema.Schema.Type<typeof DefsGroupIdSchema>

export const DefsOkFalseSchema = Schema.Literal(false).annotate({ identifier: 'defs_ok_false' })

export type DefsOkFalse = Schema.Schema.Type<typeof DefsOkFalseSchema>

export const DefsOkTrueSchema = Schema.Literal(true).annotate({ identifier: 'defs_ok_true' })

export type DefsOkTrue = Schema.Schema.Type<typeof DefsOkTrueSchema>

export const DefsOptionalAppIdSchema = Schema.String.check(
  Schema.isPattern(/^(A[A-Z0-9]{1,})?$/),
).annotate({ identifier: 'defs_optional_app_id' })

export type DefsOptionalAppId = Schema.Schema.Type<typeof DefsOptionalAppIdSchema>

export const DefsPinnedInfoSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({ identifier: 'defs_pinned_info' })

export type DefsPinnedInfo = Schema.Schema.Type<typeof DefsPinnedInfoSchema>

export const DefsReminderIdSchema = Schema.String.check(
  Schema.isPattern(/^Rm[A-Z0-9]{8,}$/),
).annotate({ identifier: 'defs_reminder_id' })

export type DefsReminderId = Schema.Schema.Type<typeof DefsReminderIdSchema>

export const DefsSubteamIdSchema = Schema.String.check(
  Schema.isPattern(/^S[A-Z0-9]{2,}$/),
).annotate({ identifier: 'defs_subteam_id' })

export type DefsSubteamId = Schema.Schema.Type<typeof DefsSubteamIdSchema>

export const DefsTeamSchema = Schema.String.check(Schema.isPattern(/^[T][A-Z0-9]{2,}$/)).annotate({
  identifier: 'defs_team',
})

export type DefsTeam = Schema.Schema.Type<typeof DefsTeamSchema>

export const DefsTopicPurposeCreatorSchema = Schema.String.check(
  Schema.isPattern(/^[UW][A-Z0-9]{8,}$|^$/),
).annotate({ identifier: 'defs_topic_purpose_creator' })

export type DefsTopicPurposeCreator = Schema.Schema.Type<typeof DefsTopicPurposeCreatorSchema>

export const DefsTsSchema = Schema.String.check(Schema.isPattern(/^\d{10}\.\d{6}$/)).annotate({
  identifier: 'defs_ts',
})

export type DefsTs = Schema.Schema.Type<typeof DefsTsSchema>

export const DefsUserIdSchema = Schema.String.check(
  Schema.isPattern(/^[UW][A-Z0-9]{2,}$/),
).annotate({ identifier: 'defs_user_id' })

export type DefsUserId = Schema.Schema.Type<typeof DefsUserIdSchema>

export const DefsWorkspaceIdSchema = Schema.String.check(
  Schema.isPattern(/^[TE][A-Z0-9]{8,}$/),
).annotate({ identifier: 'defs_workspace_id' })

export type DefsWorkspaceId = Schema.Schema.Type<typeof DefsWorkspaceIdSchema>

export const ObjsBotProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    app_id: DefsAppIdSchema,
    deleted: Schema.Boolean,
    icons: Schema.StructWithRest(
      Schema.Struct({
        image_36: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        image_48: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        image_72: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['image_36', 'image_48', 'image_72'].includes(key)),
      ),
    ),
    id: DefsBotIdSchema,
    name: Schema.String,
    team_id: DefsTeamSchema,
    updated: Schema.Number.check(Schema.isInt()),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['app_id', 'deleted', 'icons', 'id', 'name', 'team_id', 'updated'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'objs_bot_profile' })

export type ObjsBotProfile = Schema.Schema.Type<typeof ObjsBotProfileSchema>

export const ObjsReactionSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()),
  name: Schema.String,
  users: Schema.Array(DefsUserIdSchema),
}).annotate({ identifier: 'objs_reaction' })

export type ObjsReaction = Schema.Schema.Type<typeof ObjsReactionSchema>

export const ObjsCommentSchema = Schema.StructWithRest(
  Schema.Struct({
    comment: Schema.String,
    created: Schema.Number.check(Schema.isInt()),
    id: DefsCommentIdSchema,
    is_intro: Schema.Boolean,
    is_starred: Schema.optionalKey(Schema.Boolean),
    num_stars: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    pinned_info: Schema.optionalKey(DefsPinnedInfoSchema),
    pinned_to: Schema.optionalKey(Schema.Array(DefsChannelSchema)),
    reactions: Schema.optionalKey(Schema.Array(ObjsReactionSchema)),
    timestamp: Schema.Number.check(Schema.isInt()),
    user: DefsUserIdSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'comment',
          'created',
          'id',
          'is_intro',
          'is_starred',
          'num_stars',
          'pinned_info',
          'pinned_to',
          'reactions',
          'timestamp',
          'user',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'objs_comment' })

export type ObjsComment = Schema.Schema.Type<typeof ObjsCommentSchema>

export const ObjsFileSchema = Schema.StructWithRest(
  Schema.Struct({
    channels: Schema.optionalKey(Schema.Array(DefsChannelIdSchema).check(Schema.isUnique())),
    comments_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    created: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    date_delete: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    display_as_bot: Schema.optionalKey(Schema.Boolean),
    editable: Schema.optionalKey(Schema.Boolean),
    editor: Schema.optionalKey(DefsUserIdSchema),
    external_id: Schema.optionalKey(Schema.String),
    external_type: Schema.optionalKey(Schema.String),
    external_url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    filetype: Schema.optionalKey(Schema.String),
    groups: Schema.optionalKey(Schema.Array(DefsGroupIdSchema).check(Schema.isUnique())),
    has_rich_preview: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(DefsFileIdSchema),
    image_exif_rotation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    ims: Schema.optionalKey(Schema.Array(DefsDmIdSchema).check(Schema.isUnique())),
    is_external: Schema.optionalKey(Schema.Boolean),
    is_public: Schema.optionalKey(Schema.Boolean),
    is_starred: Schema.optionalKey(Schema.Boolean),
    is_tombstoned: Schema.optionalKey(Schema.Boolean),
    last_editor: Schema.optionalKey(DefsUserIdSchema),
    mimetype: Schema.optionalKey(Schema.String),
    mode: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    non_owner_editable: Schema.optionalKey(Schema.Boolean),
    num_stars: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    original_h: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    original_w: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    permalink: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    permalink_public: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    pinned_info: Schema.optionalKey(DefsPinnedInfoSchema),
    pinned_to: Schema.optionalKey(Schema.Array(DefsChannelSchema)),
    pretty_type: Schema.optionalKey(Schema.String),
    preview: Schema.optionalKey(Schema.String),
    public_url_shared: Schema.optionalKey(Schema.Boolean),
    reactions: Schema.optionalKey(Schema.Array(ObjsReactionSchema)),
    shares: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          private: Schema.optionalKey(Schema.Unknown),
          public: Schema.optionalKey(Schema.Unknown),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['private', 'public'].includes(key)),
        ),
      ),
    ),
    size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    source_team: Schema.optionalKey(DefsTeamSchema),
    state: Schema.optionalKey(Schema.String),
    thumb_1024: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    thumb_1024_h: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    thumb_1024_w: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    thumb_160: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    thumb_360: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    thumb_360_h: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    thumb_360_w: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    thumb_480: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    thumb_480_h: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    thumb_480_w: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    thumb_64: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    thumb_720: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    thumb_720_h: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    thumb_720_w: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    thumb_80: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    thumb_800: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    thumb_800_h: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    thumb_800_w: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    thumb_960: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    thumb_960_h: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    thumb_960_w: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    thumb_tiny: Schema.optionalKey(Schema.String),
    timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    title: Schema.optionalKey(Schema.String),
    updated: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    url_private: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    url_private_download: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    user: Schema.optionalKey(Schema.String),
    user_team: Schema.optionalKey(DefsTeamSchema),
    username: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'channels',
          'comments_count',
          'created',
          'date_delete',
          'display_as_bot',
          'editable',
          'editor',
          'external_id',
          'external_type',
          'external_url',
          'filetype',
          'groups',
          'has_rich_preview',
          'id',
          'image_exif_rotation',
          'ims',
          'is_external',
          'is_public',
          'is_starred',
          'is_tombstoned',
          'last_editor',
          'mimetype',
          'mode',
          'name',
          'non_owner_editable',
          'num_stars',
          'original_h',
          'original_w',
          'permalink',
          'permalink_public',
          'pinned_info',
          'pinned_to',
          'pretty_type',
          'preview',
          'public_url_shared',
          'reactions',
          'shares',
          'size',
          'source_team',
          'state',
          'thumb_1024',
          'thumb_1024_h',
          'thumb_1024_w',
          'thumb_160',
          'thumb_360',
          'thumb_360_h',
          'thumb_360_w',
          'thumb_480',
          'thumb_480_h',
          'thumb_480_w',
          'thumb_64',
          'thumb_720',
          'thumb_720_h',
          'thumb_720_w',
          'thumb_80',
          'thumb_800',
          'thumb_800_h',
          'thumb_800_w',
          'thumb_960',
          'thumb_960_h',
          'thumb_960_w',
          'thumb_tiny',
          'timestamp',
          'title',
          'updated',
          'url_private',
          'url_private_download',
          'user',
          'user_team',
          'username',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'objs_file' })

export type ObjsFile = Schema.Schema.Type<typeof ObjsFileSchema>

export const ObjsUserProfileShortSchema = Schema.StructWithRest(
  Schema.Struct({
    avatar_hash: Schema.String,
    display_name: Schema.String,
    display_name_normalized: Schema.optionalKey(Schema.String),
    first_name: Schema.NullOr(Schema.String),
    image_72: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    is_restricted: Schema.Boolean,
    is_ultra_restricted: Schema.Boolean,
    name: Schema.String,
    real_name: Schema.String,
    real_name_normalized: Schema.optionalKey(Schema.String),
    team: DefsWorkspaceIdSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'avatar_hash',
          'display_name',
          'display_name_normalized',
          'first_name',
          'image_72',
          'is_restricted',
          'is_ultra_restricted',
          'name',
          'real_name',
          'real_name_normalized',
          'team',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'objs_user_profile_short' })

export type ObjsUserProfileShort = Schema.Schema.Type<typeof ObjsUserProfileShortSchema>

export const ObjsMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    attachments: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            fallback: Schema.optionalKey(Schema.String),
            id: Schema.Number.check(Schema.isInt()),
            image_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            image_height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            image_url: Schema.optionalKey(Schema.String),
            image_width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'fallback',
                'id',
                'image_bytes',
                'image_height',
                'image_url',
                'image_width',
              ].includes(key),
            ),
          ),
        ),
      ).check(Schema.isMinLength(1), Schema.isUnique()),
    ),
    blocks: Schema.optionalKey(BlocksSchema),
    bot_id: Schema.optionalKey(Schema.Unknown),
    bot_profile: Schema.optionalKey(ObjsBotProfileSchema),
    client_msg_id: Schema.optionalKey(Schema.String),
    comment: Schema.optionalKey(ObjsCommentSchema),
    display_as_bot: Schema.optionalKey(Schema.Boolean),
    file: Schema.optionalKey(ObjsFileSchema),
    files: Schema.optionalKey(
      Schema.Array(ObjsFileSchema).check(Schema.isMinLength(1), Schema.isUnique()),
    ),
    icons: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          emoji: Schema.optionalKey(Schema.String),
          image_64: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['emoji', 'image_64'].includes(key)),
        ),
      ),
    ),
    inviter: Schema.optionalKey(DefsUserIdSchema),
    is_delayed_message: Schema.optionalKey(Schema.Boolean),
    is_intro: Schema.optionalKey(Schema.Boolean),
    is_starred: Schema.optionalKey(Schema.Boolean),
    last_read: Schema.optionalKey(DefsTsSchema),
    latest_reply: Schema.optionalKey(DefsTsSchema),
    name: Schema.optionalKey(Schema.String),
    old_name: Schema.optionalKey(Schema.String),
    parent_user_id: Schema.optionalKey(DefsUserIdSchema),
    permalink: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    pinned_to: Schema.optionalKey(Schema.Array(DefsChannelSchema)),
    purpose: Schema.optionalKey(Schema.String),
    reactions: Schema.optionalKey(Schema.Array(ObjsReactionSchema)),
    reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reply_users: Schema.optionalKey(
      Schema.Array(DefsUserIdSchema).check(Schema.isMinLength(1), Schema.isUnique()),
    ),
    reply_users_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    source_team: Schema.optionalKey(DefsWorkspaceIdSchema),
    subscribed: Schema.optionalKey(Schema.Boolean),
    subtype: Schema.optionalKey(Schema.String),
    team: Schema.optionalKey(DefsWorkspaceIdSchema),
    text: Schema.String,
    thread_ts: Schema.optionalKey(DefsTsSchema),
    topic: Schema.optionalKey(Schema.String),
    ts: DefsTsSchema,
    type: Schema.String,
    unread_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    upload: Schema.optionalKey(Schema.Boolean),
    user: Schema.optionalKey(DefsUserIdSchema),
    user_profile: Schema.optionalKey(ObjsUserProfileShortSchema),
    user_team: Schema.optionalKey(DefsWorkspaceIdSchema),
    username: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'attachments',
          'blocks',
          'bot_id',
          'bot_profile',
          'client_msg_id',
          'comment',
          'display_as_bot',
          'file',
          'files',
          'icons',
          'inviter',
          'is_delayed_message',
          'is_intro',
          'is_starred',
          'last_read',
          'latest_reply',
          'name',
          'old_name',
          'parent_user_id',
          'permalink',
          'pinned_to',
          'purpose',
          'reactions',
          'reply_count',
          'reply_users',
          'reply_users_count',
          'source_team',
          'subscribed',
          'subtype',
          'team',
          'text',
          'thread_ts',
          'topic',
          'ts',
          'type',
          'unread_count',
          'upload',
          'user',
          'user_profile',
          'user_team',
          'username',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'objs_message' })

export type ObjsMessage = Schema.Schema.Type<typeof ObjsMessageSchema>

export const ObjsChannelSchema = Schema.StructWithRest(
  Schema.Struct({
    accepted_user: Schema.optionalKey(DefsUserIdSchema),
    created: Schema.Number.check(Schema.isInt()),
    creator: DefsUserIdSchema,
    id: DefsChannelIdSchema,
    is_archived: Schema.optionalKey(Schema.Boolean),
    is_channel: Schema.Boolean,
    is_frozen: Schema.optionalKey(Schema.Boolean),
    is_general: Schema.optionalKey(Schema.Boolean),
    is_member: Schema.optionalKey(Schema.Boolean),
    is_moved: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    is_mpim: Schema.Boolean,
    is_non_threadable: Schema.optionalKey(Schema.Boolean),
    is_org_shared: Schema.Boolean,
    is_pending_ext_shared: Schema.optionalKey(Schema.Boolean),
    is_private: Schema.Boolean,
    is_read_only: Schema.optionalKey(Schema.Boolean),
    is_shared: Schema.Boolean,
    is_thread_only: Schema.optionalKey(Schema.Boolean),
    last_read: Schema.optionalKey(DefsTsSchema),
    latest: Schema.optionalKey(Schema.Unknown),
    members: Schema.Array(DefsUserIdSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    name: Schema.String,
    name_normalized: Schema.String,
    num_members: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    pending_shared: Schema.optionalKey(
      Schema.Array(DefsTeamSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
    previous_names: Schema.optionalKey(
      Schema.Array(DefsChannelNameSchema).check(Schema.isMinLength(0), Schema.isUnique()),
    ),
    priority: Schema.optionalKey(Schema.Number),
    purpose: Schema.StructWithRest(
      Schema.Struct({
        creator: DefsTopicPurposeCreatorSchema,
        last_set: Schema.Number.check(Schema.isInt()),
        value: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['creator', 'last_set', 'value'].includes(key)),
      ),
    ),
    topic: Schema.StructWithRest(
      Schema.Struct({
        creator: DefsTopicPurposeCreatorSchema,
        last_set: Schema.Number.check(Schema.isInt()),
        value: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['creator', 'last_set', 'value'].includes(key)),
      ),
    ),
    unlinked: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    unread_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    unread_count_display: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accepted_user',
          'created',
          'creator',
          'id',
          'is_archived',
          'is_channel',
          'is_frozen',
          'is_general',
          'is_member',
          'is_moved',
          'is_mpim',
          'is_non_threadable',
          'is_org_shared',
          'is_pending_ext_shared',
          'is_private',
          'is_read_only',
          'is_shared',
          'is_thread_only',
          'last_read',
          'latest',
          'members',
          'name',
          'name_normalized',
          'num_members',
          'pending_shared',
          'previous_names',
          'priority',
          'purpose',
          'topic',
          'unlinked',
          'unread_count',
          'unread_count_display',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'objs_channel' })

export type ObjsChannel = Schema.Schema.Type<typeof ObjsChannelSchema>

export const ObjsCommentsSchema = Schema.Array(Schema.Unknown).annotate({
  identifier: 'objs_comments',
})

export type ObjsComments = Schema.Schema.Type<typeof ObjsCommentsSchema>

export const ObjsExternalOrgMigrationsSchema = Schema.Struct({
  current: Schema.Array(
    Schema.Struct({ date_started: Schema.Number.check(Schema.isInt()), team_id: Schema.String }),
  ),
  date_updated: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'objs_external_org_migrations' })

export type ObjsExternalOrgMigrations = Schema.Schema.Type<typeof ObjsExternalOrgMigrationsSchema>

export const ObjsIconSchema = Schema.Struct({
  image_102: Schema.optionalKey(Schema.String),
  image_132: Schema.optionalKey(Schema.String),
  image_230: Schema.optionalKey(Schema.String),
  image_34: Schema.optionalKey(Schema.String),
  image_44: Schema.optionalKey(Schema.String),
  image_68: Schema.optionalKey(Schema.String),
  image_88: Schema.optionalKey(Schema.String),
  image_default: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'objs_icon' })

export type ObjsIcon = Schema.Schema.Type<typeof ObjsIconSchema>

export const ObjsPrimaryOwnerSchema = Schema.Struct({
  email: Schema.String,
  id: Schema.String,
}).annotate({ identifier: 'objs_primary_owner' })

export type ObjsPrimaryOwner = Schema.Schema.Type<typeof ObjsPrimaryOwnerSchema>

export const ObjsTeamSchema = Schema.StructWithRest(
  Schema.Struct({
    archived: Schema.optionalKey(Schema.Boolean),
    avatar_base_url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    created: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    date_create: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    deleted: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    discoverable: Schema.optionalKey(Schema.Unknown),
    domain: Schema.String,
    email_domain: Schema.String,
    enterprise_id: Schema.optionalKey(DefsEnterpriseIdSchema),
    enterprise_name: Schema.optionalKey(DefsEnterpriseNameSchema),
    external_org_migrations: Schema.optionalKey(ObjsExternalOrgMigrationsSchema),
    has_compliance_export: Schema.optionalKey(Schema.Boolean),
    icon: ObjsIconSchema,
    id: DefsWorkspaceIdSchema,
    is_assigned: Schema.optionalKey(Schema.Boolean),
    is_enterprise: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    is_over_storage_limit: Schema.optionalKey(Schema.Boolean),
    limit_ts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    locale: Schema.optionalKey(Schema.String),
    messages_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    msg_edit_window_mins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    name: Schema.String,
    over_integrations_limit: Schema.optionalKey(Schema.Boolean),
    over_storage_limit: Schema.optionalKey(Schema.Boolean),
    pay_prod_cur: Schema.optionalKey(Schema.String),
    plan: Schema.optionalKey(Schema.Literals(['', 'std', 'plus', 'compliance', 'enterprise'])),
    primary_owner: Schema.optionalKey(ObjsPrimaryOwnerSchema),
    sso_provider: Schema.optionalKey(
      Schema.Struct({
        label: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'archived',
          'avatar_base_url',
          'created',
          'date_create',
          'deleted',
          'description',
          'discoverable',
          'domain',
          'email_domain',
          'enterprise_id',
          'enterprise_name',
          'external_org_migrations',
          'has_compliance_export',
          'icon',
          'id',
          'is_assigned',
          'is_enterprise',
          'is_over_storage_limit',
          'limit_ts',
          'locale',
          'messages_count',
          'msg_edit_window_mins',
          'name',
          'over_integrations_limit',
          'over_storage_limit',
          'pay_prod_cur',
          'plan',
          'primary_owner',
          'sso_provider',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'objs_team' })

export type ObjsTeam = Schema.Schema.Type<typeof ObjsTeamSchema>

export const ObjsConversationSchema = Schema.Unknown.annotate({ identifier: 'objs_conversation' })

export type ObjsConversation = Schema.Schema.Type<typeof ObjsConversationSchema>

export const ObjsEnterpriseUserSchema = Schema.StructWithRest(
  Schema.Struct({
    enterprise_id: DefsEnterpriseIdSchema,
    enterprise_name: DefsEnterpriseNameSchema,
    id: DefsEnterpriseUserIdSchema,
    is_admin: Schema.Boolean,
    is_owner: Schema.Boolean,
    teams: Schema.Array(DefsTeamSchema).check(Schema.isUnique()),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['enterprise_id', 'enterprise_name', 'id', 'is_admin', 'is_owner', 'teams'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'objs_enterprise_user' })

export type ObjsEnterpriseUser = Schema.Schema.Type<typeof ObjsEnterpriseUserSchema>

export const ObjsPagingSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    page: Schema.Number.check(Schema.isInt()),
    pages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    spill: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    total: Schema.Number.check(Schema.isInt()),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'page', 'pages', 'per_page', 'spill', 'total'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'objs_paging' })

export type ObjsPaging = Schema.Schema.Type<typeof ObjsPagingSchema>

export const ObjsReminderSchema = Schema.StructWithRest(
  Schema.Struct({
    complete_ts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    creator: DefsUserIdSchema,
    id: DefsReminderIdSchema,
    recurring: Schema.Boolean,
    text: Schema.String,
    time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    user: DefsUserIdSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['complete_ts', 'creator', 'id', 'recurring', 'text', 'time', 'user'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'objs_reminder' })

export type ObjsReminder = Schema.Schema.Type<typeof ObjsReminderSchema>

export const ObjsResourcesSchema = Schema.StructWithRest(
  Schema.Struct({
    excluded_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    ids: Schema.Array(Schema.Unknown),
    wildcard: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['excluded_ids', 'ids', 'wildcard'].includes(key)),
    ),
  )
  .annotate({ identifier: 'objs_resources' })

export type ObjsResources = Schema.Schema.Type<typeof ObjsResourcesSchema>

export const ObjsResponseMetadataSchema = Schema.Unknown.annotate({
  identifier: 'objs_response_metadata',
})

export type ObjsResponseMetadata = Schema.Schema.Type<typeof ObjsResponseMetadataSchema>

export const ObjsScopesSchema = Schema.Array(Schema.String).annotate({ identifier: 'objs_scopes' })

export type ObjsScopes = Schema.Schema.Type<typeof ObjsScopesSchema>

export const ObjsSubteamSchema = Schema.StructWithRest(
  Schema.Struct({
    auto_provision: Schema.Boolean,
    auto_type: Schema.Unknown,
    channel_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    created_by: DefsUserIdSchema,
    date_create: Schema.Number.check(Schema.isInt()),
    date_delete: Schema.Number.check(Schema.isInt()),
    date_update: Schema.Number.check(Schema.isInt()),
    deleted_by: Schema.Unknown,
    description: Schema.String,
    enterprise_subteam_id: Schema.String,
    handle: Schema.String,
    id: DefsSubteamIdSchema,
    is_external: Schema.Boolean,
    is_subteam: Schema.Boolean,
    is_usergroup: Schema.Boolean,
    name: Schema.String,
    prefs: Schema.StructWithRest(
      Schema.Struct({
        channels: Schema.Array(DefsChannelIdSchema),
        groups: Schema.Array(DefsGroupIdSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['channels', 'groups'].includes(key)),
      ),
    ),
    team_id: DefsTeamSchema,
    updated_by: DefsUserIdSchema,
    user_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    users: Schema.optionalKey(Schema.Array(DefsUserIdSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'auto_provision',
          'auto_type',
          'channel_count',
          'created_by',
          'date_create',
          'date_delete',
          'date_update',
          'deleted_by',
          'description',
          'enterprise_subteam_id',
          'handle',
          'id',
          'is_external',
          'is_subteam',
          'is_usergroup',
          'name',
          'prefs',
          'team_id',
          'updated_by',
          'user_count',
          'users',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'objs_subteam' })

export type ObjsSubteam = Schema.Schema.Type<typeof ObjsSubteamSchema>

export const ObjsTeamProfileFieldOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    is_custom: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    is_multiple_entry: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    is_protected: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    is_scim: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['is_custom', 'is_multiple_entry', 'is_protected', 'is_scim'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'objs_team_profile_field_option' })

export type ObjsTeamProfileFieldOption = Schema.Schema.Type<typeof ObjsTeamProfileFieldOptionSchema>

export const ObjsTeamProfileFieldSchema = Schema.StructWithRest(
  Schema.Struct({
    field_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hint: Schema.String,
    id: Schema.String.check(Schema.isPattern(/^X[a-zA-Z0-9]{9,}$/)),
    is_hidden: Schema.optionalKey(Schema.Boolean),
    label: Schema.String,
    options: Schema.optionalKey(Schema.Unknown),
    ordering: Schema.Number,
    possible_values: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    type: Schema.Literals(['text', 'date', 'link', 'mailto', 'options_list', 'user']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'field_name',
          'hint',
          'id',
          'is_hidden',
          'label',
          'options',
          'ordering',
          'possible_values',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'objs_team_profile_field' })

export type ObjsTeamProfileField = Schema.Schema.Type<typeof ObjsTeamProfileFieldSchema>

export const ObjsUserProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    always_active: Schema.optionalKey(Schema.Boolean),
    api_app_id: Schema.optionalKey(DefsOptionalAppIdSchema),
    avatar_hash: Schema.String,
    bot_id: Schema.optionalKey(DefsBotIdSchema),
    display_name: Schema.String,
    display_name_normalized: Schema.String,
    email: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ),
    ),
    fields: Schema.NullOr(Schema.Union([Schema.Struct({}), Schema.Array(Schema.Unknown)])),
    first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    guest_expiration_ts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    guest_invited_by: Schema.optionalKey(Schema.NullOr(Schema.String)),
    image_1024: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    image_192: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    image_24: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    image_32: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    image_48: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    image_512: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    image_72: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    image_original: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    is_app_user: Schema.optionalKey(Schema.Boolean),
    is_custom_image: Schema.optionalKey(Schema.Boolean),
    is_restricted: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    is_ultra_restricted: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    last_avatar_image_hash: Schema.optionalKey(Schema.String),
    last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    memberships_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phone: Schema.String,
    pronouns: Schema.optionalKey(Schema.String),
    real_name: Schema.String,
    real_name_normalized: Schema.String,
    skype: Schema.String,
    status_default_emoji: Schema.optionalKey(Schema.String),
    status_default_text: Schema.optionalKey(Schema.String),
    status_default_text_canonical: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status_emoji: Schema.String,
    status_expiration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    status_text: Schema.String,
    status_text_canonical: Schema.optionalKey(Schema.NullOr(Schema.String)),
    team: Schema.optionalKey(DefsWorkspaceIdSchema),
    title: Schema.String,
    updated: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    user_id: Schema.optionalKey(Schema.String),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'always_active',
          'api_app_id',
          'avatar_hash',
          'bot_id',
          'display_name',
          'display_name_normalized',
          'email',
          'fields',
          'first_name',
          'guest_expiration_ts',
          'guest_invited_by',
          'image_1024',
          'image_192',
          'image_24',
          'image_32',
          'image_48',
          'image_512',
          'image_72',
          'image_original',
          'is_app_user',
          'is_custom_image',
          'is_restricted',
          'is_ultra_restricted',
          'last_avatar_image_hash',
          'last_name',
          'memberships_count',
          'name',
          'phone',
          'pronouns',
          'real_name',
          'real_name_normalized',
          'skype',
          'status_default_emoji',
          'status_default_text',
          'status_default_text_canonical',
          'status_emoji',
          'status_expiration',
          'status_text',
          'status_text_canonical',
          'team',
          'title',
          'updated',
          'user_id',
          'username',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'objs_user_profile' })

export type ObjsUserProfile = Schema.Schema.Type<typeof ObjsUserProfileSchema>

export const ObjsUserSchema = Schema.Unknown.annotate({ identifier: 'objs_user' })

export type ObjsUser = Schema.Schema.Type<typeof ObjsUserSchema>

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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            invite_request_id: Schema.String.annotate({
              description: 'ID of the request to invite.',
            }),
            team_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'ID for the workspace where the invite request was made.',
              }),
            ),
          }),
        ),
      ),
    },
  },
}
