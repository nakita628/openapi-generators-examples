import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const BlocksSchema = Schema.Array(Schema.Struct({ type: Schema.String })).annotate({
  description:
    "This is a very loose definition, in the future, we'll populate this with deeper schema in this definition namespace.",
})

export type Blocks = Schema.Schema.Type<typeof BlocksSchema>

export const DefsAppIdSchema = Schema.String.check(Schema.isPattern(/^A[A-Z0-9]{1,}$/))

export type DefsAppId = Schema.Schema.Type<typeof DefsAppIdSchema>

export const DefsBotIdSchema = Schema.String.check(Schema.isPattern(/^B[A-Z0-9]{8,}$/))

export type DefsBotId = Schema.Schema.Type<typeof DefsBotIdSchema>

export const DefsChannelSchema = Schema.String.check(Schema.isPattern(/^[CGD][A-Z0-9]{8,}$/))

export type DefsChannel = Schema.Schema.Type<typeof DefsChannelSchema>

export const DefsChannelIdSchema = Schema.String.check(Schema.isPattern(/^[C][A-Z0-9]{2,}$/))

export type DefsChannelId = Schema.Schema.Type<typeof DefsChannelIdSchema>

export const DefsChannelNameSchema = Schema.String

export type DefsChannelName = Schema.Schema.Type<typeof DefsChannelNameSchema>

export const DefsCommentIdSchema = Schema.String.check(Schema.isPattern(/^Fc[A-Z0-9]{8,}$/))

export type DefsCommentId = Schema.Schema.Type<typeof DefsCommentIdSchema>

export const DefsDmIdSchema = Schema.String.check(Schema.isPattern(/^[D][A-Z0-9]{8,}$/))

export type DefsDmId = Schema.Schema.Type<typeof DefsDmIdSchema>

export const DefsEnterpriseIdSchema = Schema.String.check(Schema.isPattern(/^[E][A-Z0-9]{8,}$/))

export type DefsEnterpriseId = Schema.Schema.Type<typeof DefsEnterpriseIdSchema>

export const DefsEnterpriseNameSchema = Schema.String

export type DefsEnterpriseName = Schema.Schema.Type<typeof DefsEnterpriseNameSchema>

export const DefsEnterpriseUserIdSchema = Schema.String.check(
  Schema.isPattern(/^[WU][A-Z0-9]{8,}$/),
)

export type DefsEnterpriseUserId = Schema.Schema.Type<typeof DefsEnterpriseUserIdSchema>

export const DefsFileIdSchema = Schema.String.check(Schema.isPattern(/^[F][A-Z0-9]{8,}$/))

export type DefsFileId = Schema.Schema.Type<typeof DefsFileIdSchema>

export const DefsGroupIdSchema = Schema.String.check(Schema.isPattern(/^[G][A-Z0-9]{8,}$/))

export type DefsGroupId = Schema.Schema.Type<typeof DefsGroupIdSchema>

export const DefsOkFalseSchema = Schema.Literal(false)

export type DefsOkFalse = Schema.Schema.Type<typeof DefsOkFalseSchema>

export const DefsOkTrueSchema = Schema.Literal(true)

export type DefsOkTrue = Schema.Schema.Type<typeof DefsOkTrueSchema>

export const DefsOptionalAppIdSchema = Schema.String.check(Schema.isPattern(/^(A[A-Z0-9]{1,})?$/))

export type DefsOptionalAppId = Schema.Schema.Type<typeof DefsOptionalAppIdSchema>

export const DefsPinnedInfoSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type DefsPinnedInfo = Schema.Schema.Type<typeof DefsPinnedInfoSchema>

export const DefsReminderIdSchema = Schema.String.check(Schema.isPattern(/^Rm[A-Z0-9]{8,}$/))

export type DefsReminderId = Schema.Schema.Type<typeof DefsReminderIdSchema>

export const DefsSubteamIdSchema = Schema.String.check(Schema.isPattern(/^S[A-Z0-9]{2,}$/))

export type DefsSubteamId = Schema.Schema.Type<typeof DefsSubteamIdSchema>

export const DefsTeamSchema = Schema.String.check(Schema.isPattern(/^[T][A-Z0-9]{2,}$/))

export type DefsTeam = Schema.Schema.Type<typeof DefsTeamSchema>

export const DefsTopicPurposeCreatorSchema = Schema.String.check(
  Schema.isPattern(/^[UW][A-Z0-9]{8,}$|^$/),
)

export type DefsTopicPurposeCreator = Schema.Schema.Type<typeof DefsTopicPurposeCreatorSchema>

export const DefsTsSchema = Schema.String.check(Schema.isPattern(/^\d{10}\.\d{6}$/))

export type DefsTs = Schema.Schema.Type<typeof DefsTsSchema>

export const DefsUserIdSchema = Schema.String.check(Schema.isPattern(/^[UW][A-Z0-9]{2,}$/))

export type DefsUserId = Schema.Schema.Type<typeof DefsUserIdSchema>

export const DefsWorkspaceIdSchema = Schema.String.check(Schema.isPattern(/^[TE][A-Z0-9]{8,}$/))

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['app_id', 'deleted', 'icons', 'id', 'name', 'team_id', 'updated'].includes(key),
    ),
  ),
)

export type ObjsBotProfile = Schema.Schema.Type<typeof ObjsBotProfileSchema>

export const ObjsReactionSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()),
  name: Schema.String,
  users: Schema.Array(DefsUserIdSchema),
})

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
).check(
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
).check(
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
).check(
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
).check(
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
).check(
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

export type ObjsChannel = Schema.Schema.Type<typeof ObjsChannelSchema>

export const ObjsCommentsSchema = Schema.Array(Schema.Unknown)

export type ObjsComments = Schema.Schema.Type<typeof ObjsCommentsSchema>

export const ObjsExternalOrgMigrationsSchema = Schema.Struct({
  current: Schema.Array(
    Schema.Struct({ date_started: Schema.Number.check(Schema.isInt()), team_id: Schema.String }),
  ),
  date_updated: Schema.Number.check(Schema.isInt()),
})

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
})

export type ObjsIcon = Schema.Schema.Type<typeof ObjsIconSchema>

export const ObjsPrimaryOwnerSchema = Schema.Struct({ email: Schema.String, id: Schema.String })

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
).check(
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

export type ObjsTeam = Schema.Schema.Type<typeof ObjsTeamSchema>

export const ObjsConversationSchema = Schema.Unknown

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['enterprise_id', 'enterprise_name', 'id', 'is_admin', 'is_owner', 'teams'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['count', 'page', 'pages', 'per_page', 'spill', 'total'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['complete_ts', 'creator', 'id', 'recurring', 'text', 'time', 'user'].includes(key),
    ),
  ),
)

export type ObjsReminder = Schema.Schema.Type<typeof ObjsReminderSchema>

export const ObjsResourcesSchema = Schema.StructWithRest(
  Schema.Struct({
    excluded_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    ids: Schema.Array(Schema.Unknown),
    wildcard: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['excluded_ids', 'ids', 'wildcard'].includes(key)),
  ),
)

export type ObjsResources = Schema.Schema.Type<typeof ObjsResourcesSchema>

export const ObjsResponseMetadataSchema = Schema.Unknown

export type ObjsResponseMetadata = Schema.Schema.Type<typeof ObjsResponseMetadataSchema>

export const ObjsScopesSchema = Schema.Array(Schema.String)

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
).check(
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

export type ObjsSubteam = Schema.Schema.Type<typeof ObjsSubteamSchema>

export const ObjsTeamProfileFieldOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    is_custom: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    is_multiple_entry: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    is_protected: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    is_scim: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['is_custom', 'is_multiple_entry', 'is_protected', 'is_scim'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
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

export type ObjsUserProfile = Schema.Schema.Type<typeof ObjsUserProfileSchema>

export const ObjsUserSchema = Schema.Unknown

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
      schema: Schema.Struct({
        invite_request_id: Schema.String.annotate({ description: 'ID of the request to invite.' }),
        team_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'ID for the workspace where the invite request was made.',
          }),
        ),
      }),
    },
  },
}

export const postAdminAppsApproveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The id of the app to approve.' }),
      ),
      request_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The id of the request to approve.' }),
      ),
      team_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAdminAppsApprovedListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
      team_id: Schema.optionalKey(Schema.String),
      enterprise_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAdminAppsRequestsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
      team_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminAppsRestrictHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The id of the app to restrict.' }),
      ),
      request_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The id of the request to restrict.' }),
      ),
      team_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAdminAppsRestrictedListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
      team_id: Schema.optionalKey(Schema.String),
      enterprise_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminConversationsArchiveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.annotate({ description: 'The channel to archive.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response of admin.conversations.archive' }),
  ),
})

export const postAdminConversationsConvertToPrivateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.annotate({ description: 'The channel to convert to private.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({
        description: 'Schema for successful response of admin.conversations.convertToPrivate',
      }),
  ),
})

export const postAdminConversationsCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Description of the public or private channel to create.',
        }),
      ),
      is_private: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .annotate({
          description: 'When `true`, creates a private channel instead of a public channel',
        }),
      name: Schema.String.annotate({
        description: 'Name of the public or private channel to create.',
      }),
      org_wide: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'When `true`, the channel will be available org-wide. Note: if the channel is not `org_wide=true`, you must specify a `team_id` for this channel',
          }),
      ),
      team_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The workspace to create the channel in. Note: this argument is required unless you set `org_wide=true`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ channel_id: Schema.optionalKey(DefsChannelIdSchema), ok: DefsOkTrueSchema }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['channel_id', 'ok'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response of admin.conversations.create' }),
  ),
})

export const postAdminConversationsDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.annotate({ description: 'The channel to delete.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response of admin.conversations.delete' }),
  ),
})

export const postAdminConversationsDisconnectSharedHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.annotate({
        description: 'The channel to be disconnected from some workspaces.',
      }),
      leaving_team_ids: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The team to be removed from the channel. Currently only a single team id can be specified.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({
        description: 'Schema for successful response of admin.conversations.disconnectShared',
      }),
  ),
})

export const getAdminConversationsEkmListOriginalConnectedChannelInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      channel_ids: Schema.optionalKey(Schema.String),
      team_ids: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAdminConversationsGetConversationPrefsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        ok: DefsOkTrueSchema,
        prefs: Schema.optionalKey(
          Schema.Struct({
            can_thread: Schema.optionalKey(
              Schema.Struct({
                type: Schema.optionalKey(Schema.Array(Schema.String)),
                user: Schema.optionalKey(Schema.Array(Schema.String)),
              }),
            ),
            who_can_post: Schema.optionalKey(
              Schema.Struct({
                type: Schema.optionalKey(Schema.Array(Schema.String)),
                user: Schema.optionalKey(Schema.Array(Schema.String)),
              }),
            ),
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'prefs'].includes(key)),
        ),
      )
      .annotate({
        description: 'Schema for successful response of admin.conversations.getConversationPrefs',
      }),
  ),
})

export const getAdminConversationsGetTeamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String,
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        ok: DefsOkTrueSchema,
        response_metadata: Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({ next_cursor: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['next_cursor'].includes(key)),
            ),
          ),
        ),
        team_ids: Schema.Array(DefsTeamSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'response_metadata', 'team_ids'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response of admin.conversations.getTeams' }),
  ),
})

export const postAdminConversationsInviteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.annotate({
        description: 'The channel that the users will be invited to.',
      }),
      user_ids: Schema.String.annotate({ description: 'The users to invite.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response of admin.conversations.invite' }),
  ),
})

export const postAdminConversationsRenameHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.annotate({ description: 'The channel to rename.' }),
      name: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response of admin.conversations.rename' }),
  ),
})

export const postAdminConversationsRestrictAccessAddGroupHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.annotate({ description: 'The channel to link this group to.' }),
      group_id: Schema.String.annotate({
        description:
          'The [IDP Group](https://slack.com/help/articles/115001435788-Connect-identity-provider-groups-to-your-Enterprise-Grid-org) ID to be an allowlist for the private channel.',
      }),
      team_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The workspace where the channel exists. This argument is required for channels only tied to one workspace, and optional for channels that are shared across an organization.',
        }),
      ),
      token: Schema.String.annotate({
        description: 'Authentication token. Requires scope: `admin.conversations:write`',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAdminConversationsRestrictAccessListGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      channel_id: Schema.String,
      team_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminConversationsRestrictAccessRemoveGroupHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.annotate({
        description: 'The channel to remove the linked group from.',
      }),
      group_id: Schema.String.annotate({
        description:
          'The [IDP Group](https://slack.com/help/articles/115001435788-Connect-identity-provider-groups-to-your-Enterprise-Grid-org) ID to remove from the private channel.',
      }),
      team_id: Schema.String.annotate({
        description:
          'The workspace where the channel exists. This argument is required for channels only tied to one workspace, and optional for channels that are shared across an organization.',
      }),
      token: Schema.String.annotate({
        description: 'Authentication token. Requires scope: `admin.conversations:write`',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAdminConversationsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_ids: Schema.optionalKey(Schema.String),
      query: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
      search_channel_types: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      sort_dir: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ channels: Schema.Array(ObjsChannelSchema), next_cursor: Schema.String }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['channels', 'next_cursor'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response of admin.conversations.search' }),
  ),
})

export const postAdminConversationsSetConversationPrefsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.annotate({ description: 'The channel to set the prefs for' }),
      prefs: Schema.String.annotate({
        description: 'The prefs for this channel in a stringified JSON format.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({
        description: 'Schema for successful response of admin.conversations.setConversationPrefs',
      }),
  ),
})

export const postAdminConversationsSetTeamsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.annotate({
        description: 'The encoded `channel_id` to add or remove to workspaces.',
      }),
      org_channel: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'True if channel has to be converted to an org channel' }),
      ),
      target_team_ids: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma-separated list of workspaces to which the channel should be shared. Not required if the channel is being shared org-wide.',
        }),
      ),
      team_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The workspace to which the channel belongs. Omit this argument if the channel is a cross-workspace shared channel.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminConversationsUnarchiveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.annotate({ description: 'The channel to unarchive.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response of admin.conversations.unarchive' }),
  ),
})

export const postAdminEmojiAddHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description:
          'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      }),
      token: Schema.String.annotate({
        description: 'Authentication token. Requires scope: `admin.teams:write`',
      }),
      url: Schema.String.annotate({
        description:
          'The URL of a file to use as an image for the emoji. Square images under 128KB and with transparent backgrounds work best.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminEmojiAddAliasHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      alias_for: Schema.String.annotate({ description: 'The alias of the emoji.' }),
      name: Schema.String.annotate({
        description:
          'The name of the emoji to be aliased. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      }),
      token: Schema.String.annotate({
        description: 'Authentication token. Requires scope: `admin.teams:write`',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAdminEmojiListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminEmojiRemoveHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description:
          'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      }),
      token: Schema.String.annotate({
        description: 'Authentication token. Requires scope: `admin.teams:write`',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminEmojiRenameHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description:
          'The name of the emoji to be renamed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      }),
      new_name: Schema.String.annotate({ description: 'The new name of the emoji.' }),
      token: Schema.String.annotate({
        description: 'Authentication token. Requires scope: `admin.teams:write`',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminInviteRequestsApproveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      invite_request_id: Schema.String.annotate({ description: 'ID of the request to invite.' }),
      team_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'ID for the workspace where the invite request was made.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAdminInviteRequestsApprovedListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_id: Schema.optionalKey(Schema.String),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAdminInviteRequestsDeniedListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_id: Schema.optionalKey(Schema.String),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminInviteRequestsDenyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      invite_request_id: Schema.String.annotate({ description: 'ID of the request to invite.' }),
      team_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'ID for the workspace where the invite request was made.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAdminInviteRequestsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_id: Schema.optionalKey(Schema.String),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAdminTeamsAdminsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
      team_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminTeamsCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Description for the team.' }),
      ),
      team_discoverability: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Who can join the team. A team's discoverability can be `open`, `closed`, `invite_only`, or `unlisted`.",
        }),
      ),
      team_domain: Schema.String.annotate({
        description: 'Team domain (for example, slacksoftballteam).',
      }),
      team_name: Schema.String.annotate({
        description: 'Team name (for example, Slack Softball Team).',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAdminTeamsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAdminTeamsOwnersListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      team_id: Schema.String,
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAdminTeamsSettingsInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminTeamsSettingsSetDefaultChannelsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_ids: Schema.String.annotate({ description: 'An array of channel IDs.' }),
      team_id: Schema.String.annotate({
        description: 'ID for the workspace to set the default channel for.',
      }),
      token: Schema.String.annotate({
        description: 'Authentication token. Requires scope: `admin.teams:write`',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminTeamsSettingsSetDescriptionHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.String.annotate({
        description: 'The new description for the workspace.',
      }),
      team_id: Schema.String.annotate({
        description: 'ID for the workspace to set the description for.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminTeamsSettingsSetDiscoverabilityHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      discoverability: Schema.String.annotate({
        description:
          "This workspace's discovery setting. It must be set to one of `open`, `invite_only`, `closed`, or `unlisted`.",
      }),
      team_id: Schema.String.annotate({
        description: 'The ID of the workspace to set discoverability on.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminTeamsSettingsSetIconHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      image_url: Schema.String.annotate({ description: 'Image URL for the icon' }),
      team_id: Schema.String.annotate({ description: 'ID for the workspace to set the icon for.' }),
      token: Schema.String.annotate({
        description: 'Authentication token. Requires scope: `admin.teams:write`',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminTeamsSettingsSetNameHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'The new name of the workspace.' }),
      team_id: Schema.String.annotate({ description: 'ID for the workspace to set the name for.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminUsergroupsAddChannelsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_ids: Schema.String.annotate({
        description: 'Comma separated string of channel IDs.',
      }),
      team_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The workspace to add default channels in.' }),
      ),
      usergroup_id: Schema.String.annotate({
        description: 'ID of the IDP group to add default channels for.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminUsergroupsAddTeamsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      auto_provision: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'When `true`, this method automatically creates new workspace accounts for the IDP group members.',
          }),
      ),
      team_ids: Schema.String.annotate({
        description:
          'A comma separated list of encoded team (workspace) IDs. Each workspace *MUST* belong to the organization associated with the token.',
      }),
      usergroup_id: Schema.String.annotate({ description: 'An encoded usergroup (IDP Group) ID.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAdminUsergroupsListChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      usergroup_id: Schema.String,
      team_id: Schema.optionalKey(Schema.String),
      include_num_members: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminUsergroupsRemoveChannelsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_ids: Schema.String.annotate({ description: 'Comma-separated string of channel IDs' }),
      usergroup_id: Schema.String.annotate({ description: 'ID of the IDP Group' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminUsersAssignHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_ids: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Comma separated values of channel IDs to add user in the new workspace.',
        }),
      ),
      is_restricted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'True if user should be added to the workspace as a guest.' }),
      ),
      is_ultra_restricted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'True if user should be added to the workspace as a single-channel guest.',
          }),
      ),
      team_id: Schema.String.annotate({ description: 'The ID (`T1234`) of the workspace.' }),
      user_id: Schema.String.annotate({
        description: 'The ID of the user to add to the workspace.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminUsersInviteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_ids: Schema.String.annotate({
        description:
          'A comma-separated list of `channel_id`s for this user to join. At least one channel is required.',
      }),
      custom_message: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional message to send to the user in the invite email.',
        }),
      ),
      email: Schema.String.annotate({ description: 'The email address of the person to invite.' }),
      guest_expiration_ts: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Timestamp when guest account should be disabled. Only include this timestamp if you are inviting a guest user and you want their account to expire on a certain date.',
        }),
      ),
      is_restricted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Is this user a multi-channel guest user? (default: false)' }),
      ),
      is_ultra_restricted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Is this user a single channel guest user? (default: false)' }),
      ),
      real_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Full name of the user.' }),
      ),
      resend: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'Allow this invite to be resent in the future if a user has not signed up yet. (default: false)',
          }),
      ),
      team_id: Schema.String.annotate({ description: 'The ID (`T1234`) of the workspace.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAdminUsersListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_id: Schema.String,
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminUsersRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_id: Schema.String.annotate({ description: 'The ID (`T1234`) of the workspace.' }),
      user_id: Schema.String.annotate({ description: 'The ID of the user to remove.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminUsersSessionInvalidateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      session_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      team_id: Schema.String.annotate({
        description: 'ID of the team that the session belongs to',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminUsersSessionResetHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      mobile_only: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Only expire mobile sessions (default: false)' }),
      ),
      user_id: Schema.String.annotate({ description: 'The ID of the user to wipe sessions for' }),
      web_only: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Only expire web sessions (default: false)' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminUsersSetAdminHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_id: Schema.String.annotate({ description: 'The ID (`T1234`) of the workspace.' }),
      user_id: Schema.String.annotate({
        description: 'The ID of the user to designate as an admin.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminUsersSetExpirationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      expiration_ts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ description: 'Timestamp when guest account should be disabled.' }),
      team_id: Schema.String.annotate({ description: 'The ID (`T1234`) of the workspace.' }),
      user_id: Schema.String.annotate({
        description: 'The ID of the user to set an expiration for.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminUsersSetOwnerHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_id: Schema.String.annotate({ description: 'The ID (`T1234`) of the workspace.' }),
      user_id: Schema.String.annotate({ description: 'Id of the user to promote to owner.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postAdminUsersSetRegularHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_id: Schema.String.annotate({ description: 'The ID (`T1234`) of the workspace.' }),
      user_id: Schema.String.annotate({
        description: 'The ID of the user to designate as a regular user.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getApiTestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      error: Schema.optionalKey(Schema.String),
      foo: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['ok'].includes(key) || Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
          ),
        ),
      )
      .annotate({ description: 'Schema for successful response api.test method' }),
  ),
})

export const getAppsEventAuthorizationsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      event_context: Schema.String,
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAppsPermissionsInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        info: Schema.Struct({
          app_home: Schema.Struct({
            resources: Schema.optionalKey(ObjsResourcesSchema),
            scopes: Schema.optionalKey(ObjsScopesSchema),
          }),
          channel: Schema.Struct({
            resources: Schema.optionalKey(ObjsResourcesSchema),
            scopes: Schema.optionalKey(ObjsScopesSchema),
          }),
          group: Schema.Struct({
            resources: Schema.optionalKey(ObjsResourcesSchema),
            scopes: Schema.optionalKey(ObjsScopesSchema),
          }),
          im: Schema.Struct({
            resources: Schema.optionalKey(ObjsResourcesSchema),
            scopes: Schema.optionalKey(ObjsScopesSchema),
          }),
          mpim: Schema.Struct({
            resources: Schema.optionalKey(ObjsResourcesSchema),
            scopes: Schema.optionalKey(ObjsScopesSchema),
          }),
          team: Schema.Struct({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
        }),
        ok: DefsOkTrueSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['info', 'ok'].includes(key)),
        ),
      )
      .annotate({
        description: 'Schema for successful response from apps.permissions.info method',
      }),
  ),
})

export const getAppsPermissionsRequestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, scopes: Schema.String, trigger_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({
        description: 'Schema for successful response from apps.permissions.request method',
      }),
  ),
})

export const getAppsPermissionsResourcesListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ok: DefsOkTrueSchema,
      resources: Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
      response_metadata: Schema.optionalKey(
        Schema.StructWithRest(Schema.Struct({ next_cursor: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['next_cursor'].includes(key)),
          ),
        ),
      ),
    }).annotate({
      description: 'Schema for successful response apps.permissions.resources.list method',
    }),
  ),
})

export const getAppsPermissionsScopesListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ok: DefsOkTrueSchema,
      scopes: Schema.Struct({
        app_home: Schema.optionalKey(ObjsScopesSchema),
        channel: Schema.optionalKey(ObjsScopesSchema),
        group: Schema.optionalKey(ObjsScopesSchema),
        im: Schema.optionalKey(ObjsScopesSchema),
        mpim: Schema.optionalKey(ObjsScopesSchema),
        team: Schema.optionalKey(ObjsScopesSchema),
        user: Schema.optionalKey(ObjsScopesSchema),
      }),
    }).annotate({
      description: 'Schema for successful response api.permissions.scopes.list method',
    }),
  ),
})

export const getAppsPermissionsUsersListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAppsPermissionsUsersRequestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      scopes: Schema.String,
      trigger_id: Schema.String,
      user: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getAppsUninstallHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      client_id: Schema.optionalKey(Schema.String),
      client_secret: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response from apps.uninstall method' }),
  ),
})

export const getAuthRevokeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      test: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema, revoked: Schema.Boolean }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'revoked'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from auth.revoke method' }),
  ),
})

export const getAuthTestHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        bot_id: Schema.optionalKey(DefsBotIdSchema),
        is_enterprise_install: Schema.optionalKey(Schema.Boolean),
        ok: DefsOkTrueSchema,
        team: Schema.String,
        team_id: DefsTeamSchema,
        url: Schema.String,
        user: Schema.String,
        user_id: DefsUserIdSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'bot_id',
              'is_enterprise_install',
              'ok',
              'team',
              'team_id',
              'url',
              'user',
              'user_id',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Schema for successful response auth.test method' }),
  ),
})

export const getBotsInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, bot: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        bot: Schema.StructWithRest(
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
                Object.keys(input).every((key) =>
                  ['image_36', 'image_48', 'image_72'].includes(key),
                ),
              ),
            ),
            id: DefsBotIdSchema,
            name: Schema.String,
            updated: Schema.Number.check(Schema.isInt()),
            user_id: Schema.optionalKey(DefsUserIdSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['app_id', 'deleted', 'icons', 'id', 'name', 'updated', 'user_id'].includes(key),
            ),
          ),
        ),
        ok: DefsOkTrueSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['bot', 'ok'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from bots.info method' }),
  ),
})

export const postCallsAddHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      created_by: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The valid Slack user ID of the user who created this Call. When this method is called with a user token, the `created_by` field is optional and defaults to the authed user of the token. Otherwise, the field is required.',
        }),
      ),
      date_start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Call start time in UTC UNIX timestamp format' }),
      ),
      desktop_app_join_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
        }),
      ),
      external_display_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An optional, human-readable ID supplied by the 3rd-party Call provider. If supplied, this ID will be displayed in the Call object.',
        }),
      ),
      external_unique_id: Schema.String.annotate({
        description:
          'An ID supplied by the 3rd-party Call provider. It must be unique across all Calls from that service.',
      }),
      join_url: Schema.String.annotate({
        description: 'The URL required for a client to join the Call.',
      }),
      title: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the Call.' })),
      users: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The list of users to register as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postCallsEndHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      duration: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Call duration in seconds' }),
      ),
      id: Schema.String.annotate({
        description:
          '`id` returned when registering the call using the [`calls.add`](/methods/calls.add) method.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getCallsInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postCallsParticipantsAddHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: '`id` returned by the [`calls.add`](/methods/calls.add) method.',
      }),
      users: Schema.String.annotate({
        description:
          'The list of users to add as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postCallsParticipantsRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: '`id` returned by the [`calls.add`](/methods/calls.add) method.',
      }),
      users: Schema.String.annotate({
        description:
          'The list of users to remove as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postCallsUpdateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      desktop_app_join_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
        }),
      ),
      id: Schema.String.annotate({
        description: '`id` returned by the [`calls.add`](/methods/calls.add) method.',
      }),
      join_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL required for a client to join the Call.' }),
      ),
      title: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the Call.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postChatDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      as_user: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
          }),
      ),
      channel: Schema.optionalKey(
        Schema.String.annotate({ description: 'Channel containing the message to be deleted.' }),
      ),
      ts: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Timestamp of the message to be deleted.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ channel: DefsChannelSchema, ok: DefsOkTrueSchema, ts: DefsTsSchema }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['channel', 'ok', 'ts'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response of chat.delete method' }),
  ),
})

export const postChatDeleteScheduledMessageHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      as_user: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
          }),
      ),
      channel: Schema.String.annotate({
        description: 'The channel the scheduled_message is posting to',
      }),
      scheduled_message_id: Schema.String.annotate({
        description: '`scheduled_message_id` returned from call to chat.scheduleMessage',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({
        description: 'Schema for successful response from chat.deleteScheduledMessage method',
      }),
  ),
})

export const getChatGetPermalinkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, channel: Schema.String, message_ts: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        channel: DefsChannelSchema,
        ok: DefsOkTrueSchema,
        permalink: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['channel', 'ok', 'permalink'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response chat.getPermalink' }),
  ),
})

export const postChatMeMessageHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Channel to send message to. Can be a public channel, private group or IM channel. Can be an encoded ID, or a name.',
        }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({ description: 'Text of the message to send.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        channel: Schema.optionalKey(DefsChannelSchema),
        ok: DefsOkTrueSchema,
        ts: Schema.optionalKey(DefsTsSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['channel', 'ok', 'ts'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from chat.meMessage method' }),
  ),
})

export const postChatPostEphemeralHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      as_user: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'Pass true to post the message as the authed user. Defaults to true if the chat:write:bot scope is not included. Otherwise, defaults to false.',
          }),
      ),
      attachments: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A JSON-based array of structured attachments, presented as a URL-encoded string.',
        }),
      ),
      blocks: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A JSON-based array of structured blocks, presented as a URL-encoded string.',
        }),
      ),
      channel: Schema.String.annotate({
        description:
          'Channel, private group, or IM channel to send message to. Can be an encoded ID, or a name.',
      }),
      icon_emoji: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Emoji to use as the icon for this message. Overrides `icon_url`. Must be used in conjunction with `as_user` set to `false`, otherwise ignored. See [authorship](#authorship) below.',
        }),
      ),
      icon_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'URL to an image to use as the icon for this message. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.',
        }),
      ),
      link_names: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Find and link channel names and usernames.' }),
      ),
      parse: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Change how messages are treated. Defaults to `none`. See [below](#formatting).',
        }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
        }),
      ),
      thread_ts: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Provide another message's `ts` value to post this message in a thread. Avoid using a reply's `ts` value; use its parent's value instead. Ephemeral messages in threads are only shown if there is already an active thread.",
        }),
      ),
      user: Schema.String.annotate({
        description:
          '`id` of the user who will receive the ephemeral message. The user should be in the channel specified by the `channel` argument.',
      }),
      username: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Set your bot's user name. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ message_ts: DefsTsSchema, ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['message_ts', 'ok'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from chat.postEphemeral method' }),
  ),
})

export const postChatPostMessageHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      as_user: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [authorship](#authorship) below.',
        }),
      ),
      attachments: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A JSON-based array of structured attachments, presented as a URL-encoded string.',
        }),
      ),
      blocks: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A JSON-based array of structured blocks, presented as a URL-encoded string.',
        }),
      ),
      channel: Schema.String.annotate({
        description:
          'Channel, private group, or IM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
      }),
      icon_emoji: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Emoji to use as the icon for this message. Overrides `icon_url`. Must be used in conjunction with `as_user` set to `false`, otherwise ignored. See [authorship](#authorship) below.',
        }),
      ),
      icon_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'URL to an image to use as the icon for this message. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.',
        }),
      ),
      link_names: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Find and link channel names and usernames.' }),
      ),
      mrkdwn: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'Disable Slack markup parsing by setting to `false`. Enabled by default.',
          }),
      ),
      parse: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Change how messages are treated. Defaults to `none`. See [below](#formatting).',
        }),
      ),
      reply_broadcast: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'Used in conjunction with `thread_ts` and indicates whether reply should be made visible to everyone in the channel or conversation. Defaults to `false`.',
          }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
        }),
      ),
      thread_ts: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Provide another message's `ts` value to make this message a reply. Avoid using a reply's `ts` value; use its parent instead.",
        }),
      ),
      unfurl_links: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'Pass true to enable unfurling of primarily text-based content.',
          }),
      ),
      unfurl_media: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Pass false to disable unfurling of media content.' }),
      ),
      username: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Set your bot's user name. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        channel: DefsChannelSchema,
        message: ObjsMessageSchema,
        ok: DefsOkTrueSchema,
        ts: DefsTsSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['channel', 'message', 'ok', 'ts'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response of chat.postMessage method' }),
  ),
})

export const postChatScheduleMessageHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      as_user: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [chat.postMessage](chat.postMessage#authorship).',
          }),
      ),
      attachments: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A JSON-based array of structured attachments, presented as a URL-encoded string.',
        }),
      ),
      blocks: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A JSON-based array of structured blocks, presented as a URL-encoded string.',
        }),
      ),
      channel: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Channel, private group, or DM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
        }),
      ),
      link_names: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Find and link channel names and usernames.' }),
      ),
      parse: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Change how messages are treated. Defaults to `none`. See [chat.postMessage](chat.postMessage#formatting).',
        }),
      ),
      post_at: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Unix EPOCH timestamp of time in future to send the message.',
        }),
      ),
      reply_broadcast: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'Used in conjunction with `thread_ts` and indicates whether reply should be made visible to everyone in the channel or conversation. Defaults to `false`.',
          }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
        }),
      ),
      thread_ts: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              "Provide another message's `ts` value to make this message a reply. Avoid using a reply's `ts` value; use its parent instead.",
          }),
      ),
      unfurl_links: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'Pass true to enable unfurling of primarily text-based content.',
          }),
      ),
      unfurl_media: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Pass false to disable unfurling of media content.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        channel: DefsChannelSchema,
        message: Schema.StructWithRest(
          Schema.Struct({
            bot_id: DefsBotIdSchema,
            bot_profile: Schema.optionalKey(ObjsBotProfileSchema),
            team: DefsTeamSchema,
            text: Schema.String,
            type: Schema.String,
            user: DefsUserIdSchema,
            username: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['bot_id', 'bot_profile', 'team', 'text', 'type', 'user', 'username'].includes(key),
            ),
          ),
        ),
        ok: DefsOkTrueSchema,
        post_at: Schema.Number.check(Schema.isInt()),
        scheduled_message_id: Schema.String.check(Schema.isPattern(/^[Q][A-Z0-9]{8,}$/)),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['channel', 'message', 'ok', 'post_at', 'scheduled_message_id'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Schema for successful response of chat.scheduleMessage method' }),
  ),
})

export const getChatScheduledMessagesListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(Schema.String),
      latest: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      oldest: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        ok: DefsOkTrueSchema,
        response_metadata: Schema.StructWithRest(Schema.Struct({ next_cursor: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['next_cursor'].includes(key)),
          ),
        ),
        scheduled_messages: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              channel_id: DefsChannelIdSchema,
              date_created: Schema.Number.check(Schema.isInt()),
              id: Schema.String.check(Schema.isPattern(/^[Q][A-Z0-9]{8,}$/)),
              post_at: Schema.Number.check(Schema.isInt()),
              text: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['channel_id', 'date_created', 'id', 'post_at', 'text'].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['ok', 'response_metadata', 'scheduled_messages'].includes(key),
          ),
        ),
      )
      .annotate({
        description: 'Schema for successful response from chat.scheduledMessages.list method',
      }),
  ),
})

export const postChatUnfurlHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.String.annotate({ description: 'Channel ID of the message' }),
      ts: Schema.String.annotate({
        description: 'Timestamp of the message to add unfurl behavior to.',
      }),
      unfurls: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'URL-encoded JSON map with keys set to URLs featured in the the message, pointing to their unfurl blocks or message attachments.',
        }),
      ),
      user_auth_message: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a simply-formatted string to send as an ephemeral message to the user as invitation to authenticate further and enable full unfurling behavior',
        }),
      ),
      user_auth_required: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'Set to `true` or `1` to indicate the user must install your Slack app to trigger unfurls for this domain',
          }),
      ),
      user_auth_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Send users to this custom URL where they will complete authentication in your app to fully trigger unfurling. Value should be properly URL-encoded.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response from chat.unfurl method' }),
  ),
})

export const postChatUpdateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      as_user: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Pass true to update the message as the authed user. [Bot users](/bot-users) in this context are considered authed users.',
        }),
      ),
      attachments: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A JSON-based array of structured attachments, presented as a URL-encoded string. This field is required when not presenting `text`. If you don't include this field, the message's previous `attachments` will be retained. To remove previous `attachments`, include an empty array for this field.",
        }),
      ),
      blocks: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A JSON-based array of [structured blocks](/block-kit/building), presented as a URL-encoded string. If you don't include this field, the message's previous `blocks` will be retained. To remove previous `blocks`, include an empty array for this field.",
        }),
      ),
      channel: Schema.String.annotate({
        description: 'Channel containing the message to be updated.',
      }),
      link_names: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Find and link channel names and usernames. Defaults to `none`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `none`.',
        }),
      ),
      parse: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Change how messages are treated. Defaults to `client`, unlike `chat.postMessage`. Accepts either `none` or `full`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `client`.',
        }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "New text for the message, using the [default formatting rules](/reference/surfaces/formatting). It's not required when presenting `blocks` or `attachments`.",
        }),
      ),
      ts: Schema.String.annotate({ description: 'Timestamp of the message to be updated.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        channel: Schema.String,
        message: Schema.Struct({
          attachments: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          blocks: Schema.optionalKey(Schema.Struct({})),
          text: Schema.String,
        }),
        ok: DefsOkTrueSchema,
        text: Schema.String,
        ts: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['channel', 'message', 'ok', 'text', 'ts'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Schema for successful response of chat.update method' }),
  ),
})

export const postConversationsArchiveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.annotate({ description: 'ID of conversation to archive' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response conversations.archive method' }),
  ),
})

export const postConversationsCloseHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.annotate({ description: 'Conversation to close.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        already_closed: Schema.optionalKey(Schema.Boolean),
        no_op: Schema.optionalKey(Schema.Boolean),
        ok: DefsOkTrueSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['already_closed', 'no_op', 'ok'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response conversations.close method' }),
  ),
})

export const postConversationsCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      is_private: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Create a private channel instead of a public one' }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Name of the public or private channel to create' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['channel', 'ok'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response conversations.create method' }),
  ),
})

export const getConversationsHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      channel: Schema.optionalKey(Schema.String),
      latest: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      oldest: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      inclusive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        channel_actions_count: Schema.Number.check(Schema.isInt()),
        channel_actions_ts: Schema.Unknown,
        has_more: Schema.Boolean,
        messages: Schema.Array(ObjsMessageSchema).check(Schema.isMinLength(1), Schema.isUnique()),
        ok: DefsOkTrueSchema,
        pin_count: Schema.Number.check(Schema.isInt()),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'channel_actions_count',
              'channel_actions_ts',
              'has_more',
              'messages',
              'ok',
              'pin_count',
            ].includes(key),
          ),
        ),
      )
      .annotate({
        description: 'Schema for successful response from conversations.history method',
      }),
  ),
})

export const getConversationsInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      channel: Schema.optionalKey(Schema.String),
      include_locale: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include_num_members: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['channel', 'ok'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response conversations.info' }),
  ),
})

export const postConversationsInviteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the public or private channel to invite user(s) to.',
        }),
      ),
      users: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A comma separated list of user IDs. Up to 1000 users may be listed.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['channel', 'ok'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from conversations.invite method' }),
  ),
})

export const postConversationsJoinHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.annotate({ description: 'ID of conversation to join' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        channel: ObjsConversationSchema,
        ok: DefsOkTrueSchema,
        response_metadata: Schema.optionalKey(
          Schema.Struct({
            warnings: Schema.optionalKey(
              Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isUnique()),
            ),
          }),
        ),
        warning: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['channel', 'ok', 'response_metadata', 'warning'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Schema for successful response from conversations.join method' }),
  ),
})

export const postConversationsKickHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.annotate({ description: 'ID of conversation to remove user from.' }),
      ),
      user: Schema.optionalKey(Schema.String.annotate({ description: 'User ID to be removed.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response conversations.kick method' }),
  ),
})

export const postConversationsLeaveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(Schema.String.annotate({ description: 'Conversation to leave' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        not_in_channel: Schema.optionalKey(Schema.Literal(true)),
        ok: DefsOkTrueSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['not_in_channel', 'ok'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from conversations.leave method' }),
  ),
})

export const getConversationsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      exclude_archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      types: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        channels: Schema.Array(ObjsConversationSchema).check(Schema.isUnique()),
        ok: DefsOkTrueSchema,
        response_metadata: Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({ next_cursor: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['next_cursor'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['channels', 'ok', 'response_metadata'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from conversations.list method' }),
  ),
})

export const postConversationsMarkHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Channel or conversation to set the read cursor for.',
        }),
      ),
      ts: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              'Unique identifier of message you want marked as most recently seen in this conversation.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response conversations.mark method' }),
  ),
})

export const getConversationsMembersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      channel: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        members: Schema.Array(DefsUserIdSchema).check(Schema.isMinLength(1), Schema.isUnique()),
        ok: DefsOkTrueSchema,
        response_metadata: Schema.StructWithRest(Schema.Struct({ next_cursor: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['next_cursor'].includes(key)),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['members', 'ok', 'response_metadata'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response conversations.members method' }),
  ),
})

export const postConversationsOpenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Resume a conversation by supplying an `im` or `mpim`'s ID. Or provide the `users` field instead.",
        }),
      ),
      return_im: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'Boolean, indicates you want the full IM channel definition in the response.',
          }),
      ),
      users: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Comma separated lists of users. If only one user is included, this creates a 1:1 DM.  The ordering of the users is preserved whenever a multi-person direct message is returned. Supply a `channel` when not supplying `users`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        already_open: Schema.optionalKey(Schema.Boolean),
        channel: Schema.Unknown,
        no_op: Schema.optionalKey(Schema.Boolean),
        ok: DefsOkTrueSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['already_open', 'channel', 'no_op', 'ok'].includes(key),
          ),
        ),
      )
      .annotate({
        description:
          'Schema for successful response from conversations.open method when opening channels, ims, mpims',
      }),
  ),
})

export const postConversationsRenameHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.annotate({ description: 'ID of conversation to rename' }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'New name for conversation.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['channel', 'ok'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from conversations.rename method' }),
  ),
})

export const getConversationsRepliesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      channel: Schema.optionalKey(Schema.String),
      ts: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      latest: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      oldest: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      inclusive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        has_more: Schema.optionalKey(Schema.Boolean),
        messages: Schema.Array(Schema.Unknown),
        ok: DefsOkTrueSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['has_more', 'messages', 'ok'].includes(key)),
        ),
      )
      .annotate({
        description: 'Schema for successful response from conversations.replies method',
      }),
  ),
})

export const postConversationsSetPurposeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.annotate({ description: 'Conversation to set the purpose of' }),
      ),
      purpose: Schema.optionalKey(
        Schema.String.annotate({ description: 'A new, specialer purpose' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['channel', 'ok'].includes(key)),
        ),
      )
      .annotate({
        description: 'Schema for successful response from conversations.setPurpose method',
      }),
  ),
})

export const postConversationsSetTopicHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.annotate({ description: 'Conversation to set the topic of' }),
      ),
      topic: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The new topic string. Does not support formatting or linkification.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['channel', 'ok'].includes(key)),
        ),
      )
      .annotate({
        description: 'Schema for successful response from conversations.setTopic method',
      }),
  ),
})

export const postConversationsUnarchiveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.annotate({ description: 'ID of conversation to unarchive' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({
        description: 'Schema for successful response from conversations.unarchive method',
      }),
  ),
})

export const getDialogOpenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ dialog: Schema.String, trigger_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response from dialog.open method' }),
  ),
})

export const postDndEndDndHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response from dnd.endDnd method' }),
  ),
})

export const postDndEndSnoozeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        dnd_enabled: Schema.Boolean,
        next_dnd_end_ts: Schema.Number.check(Schema.isInt()),
        next_dnd_start_ts: Schema.Number.check(Schema.isInt()),
        ok: DefsOkTrueSchema,
        snooze_enabled: Schema.Boolean,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'dnd_enabled',
              'next_dnd_end_ts',
              'next_dnd_start_ts',
              'ok',
              'snooze_enabled',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Schema for successful response from dnd.endSnooze method' }),
  ),
})

export const getDndInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      user: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        dnd_enabled: Schema.Boolean,
        next_dnd_end_ts: Schema.Number.check(Schema.isInt()),
        next_dnd_start_ts: Schema.Number.check(Schema.isInt()),
        ok: DefsOkTrueSchema,
        snooze_enabled: Schema.optionalKey(Schema.Boolean),
        snooze_endtime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        snooze_remaining: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'dnd_enabled',
              'next_dnd_end_ts',
              'next_dnd_start_ts',
              'ok',
              'snooze_enabled',
              'snooze_endtime',
              'snooze_remaining',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Schema for successful response from dnd.info method' }),
  ),
})

export const postDndSetSnoozeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      num_minutes: Schema.String.annotate({
        description: 'Number of minutes, from now, to snooze until.',
      }),
      token: Schema.String.annotate({
        description: 'Authentication token. Requires scope: `dnd:write`',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        ok: DefsOkTrueSchema,
        snooze_enabled: Schema.Boolean,
        snooze_endtime: Schema.Number.check(Schema.isInt()),
        snooze_remaining: Schema.Number.check(Schema.isInt()),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['ok', 'snooze_enabled', 'snooze_endtime', 'snooze_remaining'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Schema for successful response from dnd.setSnooze method' }),
  ),
})

export const getDndTeamInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      users: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getEmojiListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postFilesCommentsDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.String.annotate({ description: 'File to delete a comment from.' }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ description: 'The comment to delete.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response files.comments.delete method' }),
  ),
})

export const postFilesDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(Schema.String.annotate({ description: 'ID of file to delete.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response files.delete method' }),
  ),
})

export const getFilesInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      file: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        comments: ObjsCommentsSchema,
        content_html: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
        editor: Schema.optionalKey(DefsUserIdSchema),
        file: ObjsFileSchema,
        ok: DefsOkTrueSchema,
        paging: Schema.optionalKey(ObjsPagingSchema),
        response_metadata: Schema.optionalKey(ObjsResponseMetadataSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'comments',
              'content_html',
              'editor',
              'file',
              'ok',
              'paging',
              'response_metadata',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Schema for successful response from files.info method' }),
  ),
})

export const getFilesListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      user: Schema.optionalKey(Schema.String),
      channel: Schema.optionalKey(Schema.String),
      ts_from: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      ts_to: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      types: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(Schema.String),
      show_files_hidden_by_limit: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        files: Schema.Array(ObjsFileSchema).check(Schema.isMinLength(0), Schema.isUnique()),
        ok: DefsOkTrueSchema,
        paging: ObjsPagingSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['files', 'ok', 'paging'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from files.list method' }),
  ),
})

export const postFilesRemoteAddHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      external_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Creator defined GUID for the file.' }),
      ),
      external_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'URL of the remote file.' }),
      ),
      filetype: Schema.optionalKey(Schema.String.annotate({ description: 'type of file' })),
      indexable_file_contents: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A text file (txt, pdf, doc, etc.) containing textual search terms that are used to improve discovery of the remote file.',
        }),
      ),
      preview_image: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Preview of the document via `multipart/form-data`.',
        }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({ description: 'Title of the file being shared.' }),
      ),
      token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Authentication token. Requires scope: `remote_files:write`',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getFilesRemoteInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      file: Schema.optionalKey(Schema.String),
      external_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getFilesRemoteListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      channel: Schema.optionalKey(Schema.String),
      ts_from: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      ts_to: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postFilesRemoteRemoveHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      external_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Creator defined GUID for the file.' }),
      ),
      file: Schema.optionalKey(
        Schema.String.annotate({ description: 'Specify a file by providing its ID.' }),
      ),
      token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Authentication token. Requires scope: `remote_files:write`',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getFilesRemoteShareHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      file: Schema.optionalKey(Schema.String),
      external_id: Schema.optionalKey(Schema.String),
      channels: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postFilesRemoteUpdateHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      external_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Creator defined GUID for the file.' }),
      ),
      external_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'URL of the remote file.' }),
      ),
      file: Schema.optionalKey(
        Schema.String.annotate({ description: 'Specify a file by providing its ID.' }),
      ),
      filetype: Schema.optionalKey(Schema.String.annotate({ description: 'type of file' })),
      indexable_file_contents: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'File containing contents that can be used to improve searchability for the remote file.',
        }),
      ),
      preview_image: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Preview of the document via `multipart/form-data`.',
        }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({ description: 'Title of the file being shared.' }),
      ),
      token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Authentication token. Requires scope: `remote_files:write`',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postFilesRevokePublicURLHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(Schema.String.annotate({ description: 'File to revoke' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ file: ObjsFileSchema, ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['file', 'ok'].includes(key)),
        ),
      )
      .annotate({
        description: 'Schema for successful response from files.revokePublicURL method',
      }),
  ),
})

export const postFilesSharedPublicURLHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(Schema.String.annotate({ description: 'File to share' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ file: ObjsFileSchema, ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['file', 'ok'].includes(key)),
        ),
      )
      .annotate({
        description: 'Schema for successful response from files.sharedPublicURL method',
      }),
  ),
})

export const postFilesUploadHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channels: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Comma-separated list of channel names or IDs where the file will be shared.',
        }),
      ),
      content: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'File contents via a POST variable. If omitting this parameter, you must provide a `file`.',
        }),
      ),
      file: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'File contents via `multipart/form-data`. If omitting this parameter, you must submit `content`.',
        }),
      ),
      filename: Schema.optionalKey(Schema.String.annotate({ description: 'Filename of file.' })),
      filetype: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A [file type](/types/file#file_types) identifier.',
        }),
      ),
      initial_comment: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The message text introducing the file in specified `channels`.',
        }),
      ),
      thread_ts: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              "Provide another message's `ts` value to upload this file as a reply. Never use a reply's `ts` value; use its parent instead.",
          }),
      ),
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of file.' })),
      token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Authentication token. Requires scope: `files:write:user`',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ file: ObjsFileSchema, ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['file', 'ok'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response files.upload method' }),
  ),
})

export const getMigrationExchangeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      users: Schema.String,
      team_id: Schema.optionalKey(Schema.String),
      to_old: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      enterprise_id: Schema.String,
      invalid_user_ids: Schema.optionalKey(Schema.Array(Schema.String)),
      ok: DefsOkTrueSchema,
      team_id: DefsTeamSchema,
      user_id_map: Schema.optionalKey(Schema.Unknown),
    }).annotate({ description: 'Schema for successful response from migration.exchange method' }),
  ),
})

export const getOauthAccessHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String),
      client_secret: Schema.optionalKey(Schema.String),
      code: Schema.optionalKey(Schema.String),
      redirect_uri: Schema.optionalKey(Schema.String),
      single_channel: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getOauthTokenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String),
      client_secret: Schema.optionalKey(Schema.String),
      code: Schema.optionalKey(Schema.String),
      redirect_uri: Schema.optionalKey(Schema.String),
      single_channel: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getOauthV2AccessHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String),
      client_secret: Schema.optionalKey(Schema.String),
      code: Schema.String,
      redirect_uri: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postPinsAddHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.String.annotate({ description: 'Channel to pin the item in.' }),
      timestamp: Schema.optionalKey(
        Schema.String.annotate({ description: 'Timestamp of the message to pin.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response from pins.add method' }),
  ),
})

export const getPinsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, channel: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Schema for successful response from pins.list method',
    }),
  ),
})

export const postPinsRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.String.annotate({ description: 'Channel where the item is pinned to.' }),
      timestamp: Schema.optionalKey(
        Schema.String.annotate({ description: 'Timestamp of the message to un-pin.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response from pins.remove method' }),
  ),
})

export const postReactionsAddHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.String.annotate({
        description: 'Channel where the message to add reaction to was posted.',
      }),
      name: Schema.String.annotate({ description: 'Reaction (emoji) name.' }),
      timestamp: Schema.String.annotate({
        description: 'Timestamp of the message to add reaction to.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response from reactions.add method' }),
  ),
})

export const getReactionsGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      channel: Schema.optionalKey(Schema.String),
      file: Schema.optionalKey(Schema.String),
      file_comment: Schema.optionalKey(Schema.String),
      full: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      timestamp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({
      description: 'Schema for successful response from reactions.get method',
    }),
  ),
})

export const getReactionsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      user: Schema.optionalKey(Schema.String),
      full: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        items: Schema.Array(Schema.Unknown),
        ok: DefsOkTrueSchema,
        paging: Schema.optionalKey(ObjsPagingSchema),
        response_metadata: Schema.optionalKey(ObjsResponseMetadataSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['items', 'ok', 'paging', 'response_metadata'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Schema for successful response from reactions.list method' }),
  ),
})

export const postReactionsRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Channel where the message to remove reaction from was posted.',
        }),
      ),
      file: Schema.optionalKey(
        Schema.String.annotate({ description: 'File to remove reaction from.' }),
      ),
      file_comment: Schema.optionalKey(
        Schema.String.annotate({ description: 'File comment to remove reaction from.' }),
      ),
      name: Schema.String.annotate({ description: 'Reaction (emoji) name.' }),
      timestamp: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Timestamp of the message to remove reaction from.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response from reactions.remove method' }),
  ),
})

export const postRemindersAddHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.String.annotate({ description: 'The content of the reminder' }),
      time: Schema.String.annotate({
        description:
          'When this reminder should happen: the Unix timestamp (up to five years from now), the number of seconds until the reminder (if within 24 hours), or a natural language description (Ex. "in 15 minutes," or "every Thursday")',
      }),
      user: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The user who will receive the reminder. If no user is specified, the reminder will go to user who created it.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'reminder'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from reminders.add method' }),
  ),
})

export const postRemindersCompleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      reminder: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ID of the reminder to be marked as complete' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response from reminders.complete method' }),
  ),
})

export const postRemindersDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      reminder: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ID of the reminder' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response from reminders.delete method' }),
  ),
})

export const getRemindersInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      reminder: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'reminder'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from reminders.info method' }),
  ),
})

export const getRemindersListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ ok: DefsOkTrueSchema, reminders: Schema.Array(ObjsReminderSchema) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'reminders'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from reminders.list method' }),
  ),
})

export const getRtmConnectHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      batch_presence_aware: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      presence_sub: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        ok: DefsOkTrueSchema,
        self: Schema.StructWithRest(Schema.Struct({ id: DefsUserIdSchema, name: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'name'].includes(key)),
          ),
        ),
        team: Schema.StructWithRest(
          Schema.Struct({ domain: Schema.String, id: DefsTeamSchema, name: Schema.String }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['domain', 'id', 'name'].includes(key)),
          ),
        ),
        url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'self', 'team', 'url'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from rtm.connect method' }),
  ),
})

export const getSearchMessagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      highlight: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      query: Schema.String,
      sort: Schema.optionalKey(Schema.String),
      sort_dir: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const postStarsAddHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Channel to add star to, or channel where the message to add star to was posted (used with `timestamp`).',
        }),
      ),
      file: Schema.optionalKey(Schema.String.annotate({ description: 'File to add star to.' })),
      file_comment: Schema.optionalKey(
        Schema.String.annotate({ description: 'File comment to add star to.' }),
      ),
      timestamp: Schema.optionalKey(
        Schema.String.annotate({ description: 'Timestamp of the message to add star to.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response from stars.add method' }),
  ),
})

export const getStarsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(Schema.String),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        items: Schema.Array(Schema.Unknown),
        ok: DefsOkTrueSchema,
        paging: Schema.optionalKey(ObjsPagingSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['items', 'ok', 'paging'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from stars.list method' }),
  ),
})

export const postStarsRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Channel to remove star from, or channel where the message to remove star from was posted (used with `timestamp`).',
        }),
      ),
      file: Schema.optionalKey(
        Schema.String.annotate({ description: 'File to remove star from.' }),
      ),
      file_comment: Schema.optionalKey(
        Schema.String.annotate({ description: 'File comment to remove star from.' }),
      ),
      timestamp: Schema.optionalKey(
        Schema.String.annotate({ description: 'Timestamp of the message to remove star from.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response from stars.remove method' }),
  ),
})

export const getTeamAccessLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      before: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        logins: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              count: Schema.Number.check(Schema.isInt()),
              country: Schema.NullOr(Schema.String),
              date_first: Schema.Number.check(Schema.isInt()),
              date_last: Schema.Number.check(Schema.isInt()),
              ip: Schema.NullOr(Schema.String),
              isp: Schema.NullOr(Schema.String),
              region: Schema.NullOr(Schema.String),
              user_agent: Schema.String,
              user_id: DefsUserIdSchema,
              username: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'count',
                  'country',
                  'date_first',
                  'date_last',
                  'ip',
                  'isp',
                  'region',
                  'user_agent',
                  'user_id',
                  'username',
                ].includes(key),
              ),
            ),
          ),
        ).check(Schema.isMinLength(1), Schema.isUnique()),
        ok: DefsOkTrueSchema,
        paging: ObjsPagingSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['logins', 'ok', 'paging'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from team.accessLogs method' }),
  ),
})

export const getTeamBillableInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, user: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getTeamInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, team: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema, team: ObjsTeamSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'team'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from team.info method' }),
  ),
})

export const getTeamIntegrationLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      app_id: Schema.optionalKey(Schema.String),
      change_type: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(Schema.String),
      service_id: Schema.optionalKey(Schema.String),
      user: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        logs: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              admin_app_id: Schema.optionalKey(DefsAppIdSchema),
              app_id: DefsAppIdSchema,
              app_type: Schema.String,
              change_type: Schema.String,
              channel: Schema.optionalKey(DefsChannelSchema),
              date: Schema.String,
              scope: Schema.String,
              service_id: Schema.optionalKey(Schema.String),
              service_type: Schema.optionalKey(Schema.String),
              user_id: DefsUserIdSchema,
              user_name: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'admin_app_id',
                  'app_id',
                  'app_type',
                  'change_type',
                  'channel',
                  'date',
                  'scope',
                  'service_id',
                  'service_type',
                  'user_id',
                  'user_name',
                ].includes(key),
              ),
            ),
          ),
        ).check(Schema.isMinLength(1), Schema.isUnique()),
        ok: DefsOkTrueSchema,
        paging: ObjsPagingSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['logs', 'ok', 'paging'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from team.integrationLogs method' }),
  ),
})

export const getTeamProfileGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, visibility: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        ok: DefsOkTrueSchema,
        profile: Schema.StructWithRest(
          Schema.Struct({
            fields: Schema.Array(ObjsTeamProfileFieldSchema).check(Schema.isUnique()),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['fields'].includes(key))),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'profile'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from team.profile.get method' }),
  ),
})

export const postUsergroupsCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channels: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'A short description of the User Group.' }),
      ),
      handle: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A mention handle. Must be unique among channels, users and User Groups.',
        }),
      ),
      include_count: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Include the number of users in each User Group.' }),
      ),
      name: Schema.String.annotate({
        description: 'A name for the User Group. Must be unique among User Groups.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'usergroup'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from usergroups.create method' }),
  ),
})

export const postUsergroupsDisableHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_count: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Include the number of users in the User Group.' }),
      ),
      usergroup: Schema.String.annotate({
        description: 'The encoded ID of the User Group to disable.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'usergroup'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from usergroups.disable method' }),
  ),
})

export const postUsergroupsEnableHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_count: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Include the number of users in the User Group.' }),
      ),
      usergroup: Schema.String.annotate({
        description: 'The encoded ID of the User Group to enable.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'usergroup'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from usergroups.enable method' }),
  ),
})

export const getUsergroupsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_users: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      token: Schema.String,
      include_count: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include_disabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ ok: DefsOkTrueSchema, usergroups: Schema.Array(ObjsSubteamSchema) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'usergroups'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from usergroups.list method' }),
  ),
})

export const postUsergroupsUpdateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      channels: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'A short description of the User Group.' }),
      ),
      handle: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A mention handle. Must be unique among channels, users and User Groups.',
        }),
      ),
      include_count: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Include the number of users in the User Group.' }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A name for the User Group. Must be unique among User Groups.',
        }),
      ),
      usergroup: Schema.String.annotate({
        description: 'The encoded ID of the User Group to update.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'usergroup'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from usergroups.update method' }),
  ),
})

export const getUsergroupsUsersListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      include_disabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      usergroup: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ ok: DefsOkTrueSchema, users: Schema.Array(DefsUserIdSchema) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'users'].includes(key)),
        ),
      )
      .annotate({
        description: 'Schema for successful response from usergroups.users.list method',
      }),
  ),
})

export const postUsergroupsUsersUpdateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_count: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Include the number of users in the User Group.' }),
      ),
      usergroup: Schema.String.annotate({
        description: 'The encoded ID of the User Group to update.',
      }),
      users: Schema.String.annotate({
        description:
          'A comma separated string of encoded user IDs that represent the entire list of users for the User Group.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'usergroup'].includes(key)),
        ),
      )
      .annotate({
        description: 'Schema for successful response from usergroups.users.update method',
      }),
  ),
})

export const getUsersConversationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      user: Schema.optionalKey(Schema.String),
      types: Schema.optionalKey(Schema.String),
      exclude_archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channels: Schema.Array(ObjsConversationSchema).check(Schema.isUnique()),
      ok: DefsOkTrueSchema,
      response_metadata: Schema.optionalKey(
        Schema.StructWithRest(Schema.Struct({ next_cursor: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['next_cursor'].includes(key)),
          ),
        ),
      ),
    }).annotate({
      description:
        'Schema for successful response from users.conversations method. Returned conversation objects do not include `num_members` or `is_member`',
    }),
  ),
})

export const postUsersDeletePhotoHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.annotate({
        description: 'Authentication token. Requires scope: `users.profile:write`',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response from users.deletePhoto method' }),
  ),
})

export const getUsersGetPresenceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, user: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      auto_away: Schema.optionalKey(Schema.Boolean),
      connection_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      last_activity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      manual_away: Schema.optionalKey(Schema.Boolean),
      ok: DefsOkTrueSchema,
      online: Schema.optionalKey(Schema.Boolean),
      presence: Schema.String,
    }).annotate({
      description:
        'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
    }),
  ),
})

export const getUsersIdentityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Schema for successful response from users.identity method',
    }),
  ),
})

export const getUsersInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      include_locale: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      user: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema, user: ObjsUserSchema }).annotate({
      description: 'Schema for successful response from users.info method',
    }),
  ),
})

export const getUsersListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
      include_locale: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        cache_ts: Schema.Number.check(Schema.isInt()),
        members: Schema.Array(ObjsUserSchema).check(Schema.isMinLength(1), Schema.isUnique()),
        ok: DefsOkTrueSchema,
        response_metadata: Schema.optionalKey(ObjsResponseMetadataSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['cache_ts', 'members', 'ok', 'response_metadata'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Schema for successful response from users.list method' }),
  ),
})

export const getUsersLookupByEmailHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, email: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema, user: ObjsUserSchema }).annotate({
      description: 'Schema for successful response from users.lookupByEmail method',
    }),
  ),
})

export const getUsersProfileGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      include_labels: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      user: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema, profile: ObjsUserProfileSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'profile'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from users.profile.get method' }),
  ),
})

export const postUsersProfileSetHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of a single key to set. Usable only if `profile` is not passed.',
        }),
      ),
      profile: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Collection of key:value pairs presented as a URL-encoded JSON hash. At most 50 fields may be set. Each field name is limited to 255 characters.',
        }),
      ),
      user: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'ID of user to change. This argument may only be specified by team admins on paid teams.',
        }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Value to set a single key to. Usable only if `profile` is not passed.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        email_pending: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
        ),
        ok: DefsOkTrueSchema,
        profile: ObjsUserProfileSchema,
        username: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['email_pending', 'ok', 'profile', 'username'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Schema for successful response from users.profile.set method' }),
  ),
})

export const postUsersSetActiveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response from users.setActive method' }),
  ),
})

export const postUsersSetPhotoHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      crop_w: Schema.optionalKey(
        Schema.String.annotate({ description: 'Width/height of crop box (always square)' }),
      ),
      crop_x: Schema.optionalKey(
        Schema.String.annotate({ description: 'X coordinate of top-left corner of crop box' }),
      ),
      crop_y: Schema.optionalKey(
        Schema.String.annotate({ description: 'Y coordinate of top-left corner of crop box' }),
      ),
      image: Schema.optionalKey(
        Schema.String.annotate({ description: 'File contents via `multipart/form-data`.' }),
      ),
      token: Schema.String.annotate({
        description: 'Authentication token. Requires scope: `users.profile:write`',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        ok: DefsOkTrueSchema,
        profile: Schema.StructWithRest(
          Schema.Struct({
            avatar_hash: Schema.String.check(Schema.isPattern(/^[0-9a-f]{12}$/)),
            image_1024: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            image_192: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            image_24: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            image_32: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            image_48: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            image_512: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            image_72: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            image_original: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'avatar_hash',
                'image_1024',
                'image_192',
                'image_24',
                'image_32',
                'image_48',
                'image_512',
                'image_72',
                'image_original',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['ok', 'profile'].includes(key)),
        ),
      )
      .annotate({ description: 'Schema for successful response from users.setPhoto method' }),
  ),
})

export const postUsersSetPresenceHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ presence: Schema.String.annotate({ description: 'Either `auto` or `away`' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))))
      .annotate({ description: 'Schema for successful response from users.setPresence method' }),
  ),
})

export const getViewsOpenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ trigger_id: Schema.String, view: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getViewsPublishHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String,
      view: Schema.String,
      hash: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getViewsPushHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ trigger_id: Schema.String, view: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getViewsUpdateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      view_id: Schema.optionalKey(Schema.String),
      external_id: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.String),
      hash: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getWorkflowsStepCompletedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workflow_step_execute_id: Schema.String,
      outputs: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getWorkflowsStepFailedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ workflow_step_execute_id: Schema.String, error: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})

export const getWorkflowsUpdateStepHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workflow_step_edit_id: Schema.String,
      inputs: Schema.optionalKey(Schema.String),
      outputs: Schema.optionalKey(Schema.String),
      step_name: Schema.optionalKey(Schema.String),
      step_image_url: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    }),
  ),
})
