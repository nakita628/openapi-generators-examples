import { t } from 'elysia'

export const CaptchaFeatureSchema = t.Object(
  {
    enabled: t.Boolean({ description: 'Whether captcha is enabled' }),
    key: t.String({ description: 'Client key used for solving captcha' }),
  },
  { title: 'hCaptcha Configuration' },
)

export const FeatureSchema = t.Object(
  {
    enabled: t.Boolean({ description: 'Whether the service is enabled' }),
    url: t.String({ description: 'URL pointing to the service' }),
  },
  { title: 'Generic Service Configuration' },
)

export const VoiceNodeSchema = t.Object(
  {
    name: t.String(),
    lat: t.Number({ format: 'double' }),
    lon: t.Number({ format: 'double' }),
    public_url: t.String(),
  },
  { title: 'Information about a livekit node' },
)

export const VoiceFeatureSchema = t.Object(
  {
    enabled: t.Boolean({ description: 'Whether voice is enabled' }),
    nodes: t.Array(VoiceNodeSchema, { description: 'All livekit nodes' }),
  },
  { title: 'Voice Server Configuration' },
)

export const GlobalLimitsSchema = t.Object(
  {
    group_size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'max group size',
    }),
    message_embeds: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'max message embeds',
    }),
    message_replies: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'max replies',
    }),
    message_reactions: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'max reactions per message',
    }),
    server_emoji: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'max server emoji',
    }),
    server_roles: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'max server roles',
    }),
    server_channels: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'max server channels',
    }),
    body_limit_size: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    restrict_server_creation: t.Array(t.String(), {
      description:
        'restrict server creation to these users. if blank, all users can create servers',
    }),
    new_user_hours: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'New user hours',
    }),
    max_invite_duration_days: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of days after creation before an invite expires',
    }),
  },
  { title: 'Global limits' },
)

export const UserLimitsSchema = t.Object(
  {
    outgoing_friend_requests: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Max Outgoing Friend Requests',
    }),
    bots: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Max Owned Bots' }),
    message_length: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Max message content length',
    }),
    message_attachments: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'max message attachments',
    }),
    servers: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'max servers' }),
    voice_quality: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'max audio quality',
    }),
    video: t.Boolean({ description: 'video streaming enabled' }),
    video_resolution: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      minItems: 2,
      maxItems: 2,
      description: 'max video resolution (vertical, horizontal)',
    }),
    video_aspect_ratio: t.Array(t.Number({ format: 'double' }), {
      minItems: 2,
      maxItems: 2,
      description: 'min/max aspect ratios',
    }),
    file_upload_size_limits: t.Record(
      t.String(),
      t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    ),
  },
  { title: 'User Limits' },
)

export const LimitsConfigSchema = t.Object(
  { global: GlobalLimitsSchema, new_user: UserLimitsSchema, default: UserLimitsSchema },
  { title: 'Limits For Users' },
)

export const LegalLinksSchema = t.Object(
  {
    terms_of_service: t.String({ description: 'Terms of Service URL' }),
    privacy_policy: t.String({ description: 'Privacy Policy URL' }),
    guidelines: t.String({ description: 'Guidelines URL' }),
  },
  { title: 'Legal links' },
)

export const RevoltFeaturesSchema = t.Object(
  {
    captcha: CaptchaFeatureSchema,
    email: t.Boolean({ description: 'Whether email verification is enabled' }),
    invite_only: t.Boolean({ description: 'Whether this server is invite only' }),
    autumn: FeatureSchema,
    january: FeatureSchema,
    livekit: VoiceFeatureSchema,
    limits: LimitsConfigSchema,
    legal_links: LegalLinksSchema,
    assets: t.String({ description: 'Asset link' }),
  },
  { title: 'Feature Configuration' },
)

export const RevoltConfigSchema = t.Object(
  {
    stoat: t.String({ description: 'Stoat API Version' }),
    revolt: t.String(),
    features: RevoltFeaturesSchema,
    ws: t.String({ description: 'WebSocket URL' }),
    app: t.String({ description: 'URL pointing to the client serving this node' }),
    vapid: t.String({ description: 'Web Push VAPID public key' }),
  },
  { title: 'Server Configuration' },
)

export const ErrorSchema = t.Union(
  [
    t.Object({ type: t.Literal('LabelMe') }, { description: 'This error was not labeled :(' }),
    t.Object({ type: t.Literal('ContactSupport'), locale: t.String(), msg: t.String() }),
    t.Object({ type: t.Literal('AlreadyOnboarded') }),
    t.Object({ type: t.Literal('UsernameTaken') }),
    t.Object({ type: t.Literal('InvalidUsername') }),
    t.Object({ type: t.Literal('DiscriminatorChangeRatelimited') }),
    t.Object({ type: t.Literal('UnknownUser') }),
    t.Object({ type: t.Literal('AlreadyFriends') }),
    t.Object({ type: t.Literal('AlreadySentRequest') }),
    t.Object({ type: t.Literal('Blocked') }),
    t.Object({ type: t.Literal('BlockedByOther') }),
    t.Object({ type: t.Literal('NotFriends') }),
    t.Object({
      type: t.Literal('TooManyPendingFriendRequests'),
      max: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    }),
    t.Object({ type: t.Literal('UnknownChannel') }),
    t.Object({ type: t.Literal('UnknownAttachment') }),
    t.Object({ type: t.Literal('UnknownMessage') }),
    t.Object({ type: t.Literal('CannotDeleteMessage') }),
    t.Object({ type: t.Literal('CannotEditMessage') }),
    t.Object({ type: t.Literal('CannotJoinCall') }),
    t.Object({
      type: t.Literal('TooManyAttachments'),
      max: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    }),
    t.Object({
      type: t.Literal('TooManyEmbeds'),
      max: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    }),
    t.Object({
      type: t.Literal('TooManyReplies'),
      max: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    }),
    t.Object({
      type: t.Literal('TooManyChannels'),
      max: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    }),
    t.Object({ type: t.Literal('EmptyMessage') }),
    t.Object({ type: t.Literal('PayloadTooLarge') }),
    t.Object({ type: t.Literal('CannotRemoveYourself') }),
    t.Object({
      type: t.Literal('GroupTooLarge'),
      max: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    }),
    t.Object({ type: t.Literal('AlreadyInGroup') }),
    t.Object({ type: t.Literal('NotInGroup') }),
    t.Object({ type: t.Literal('AlreadyPinned') }),
    t.Object({ type: t.Literal('NotPinned') }),
    t.Object({
      type: t.Literal('InSlowmode'),
      retry_after: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
    }),
    t.Object({ type: t.Literal('CantCreateServers') }),
    t.Object({ type: t.Literal('UnknownServer') }),
    t.Object({ type: t.Literal('InvalidRole') }),
    t.Object({ type: t.Literal('Banned') }),
    t.Object({
      type: t.Literal('TooManyServers'),
      max: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    }),
    t.Object({
      type: t.Literal('TooManyEmoji'),
      max: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    }),
    t.Object({
      type: t.Literal('TooManyRoles'),
      max: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    }),
    t.Object({ type: t.Literal('AlreadyInServer') }),
    t.Object({ type: t.Literal('CannotTimeoutYourself') }),
    t.Object({ type: t.Literal('ReachedMaximumBots') }),
    t.Object({ type: t.Literal('IsBot') }),
    t.Object({ type: t.Literal('IsNotBot') }),
    t.Object({ type: t.Literal('BotIsPrivate') }),
    t.Object({ type: t.Literal('CannotReportYourself') }),
    t.Object({ type: t.Literal('MissingPermission'), permission: t.String() }),
    t.Object({ type: t.Literal('MissingUserPermission'), permission: t.String() }),
    t.Object({ type: t.Literal('NotElevated') }),
    t.Object({ type: t.Literal('NotPrivileged') }),
    t.Object({ type: t.Literal('CannotGiveMissingPermissions') }),
    t.Object({ type: t.Literal('NotOwner') }),
    t.Object({ type: t.Literal('IsElevated') }),
    t.Object({ type: t.Literal('CannotRemoveOwnChannelView') }),
    t.Object({ type: t.Literal('DatabaseError'), operation: t.String(), collection: t.String() }),
    t.Object({ type: t.Literal('InternalError') }),
    t.Object({ type: t.Literal('InvalidOperation') }),
    t.Object({ type: t.Literal('InvalidCredentials') }),
    t.Object({ type: t.Literal('InvalidProperty') }),
    t.Object({ type: t.Literal('InvalidSession') }),
    t.Object({ type: t.Literal('InvalidFlagValue') }),
    t.Object({ type: t.Literal('NotAuthenticated') }),
    t.Object({ type: t.Literal('DuplicateNonce') }),
    t.Object({ type: t.Literal('NotFound') }),
    t.Object({ type: t.Literal('NoEffect') }),
    t.Object({ type: t.Literal('FailedValidation'), error: t.String() }),
    t.Object({ type: t.Literal('HeaderTooLarge') }),
    t.Object({ type: t.Literal('OperationFailed') }),
    t.Object({ type: t.Literal('IncorrectData'), with: t.String() }),
    t.Object({ type: t.Literal('LiveKitUnavailable') }),
    t.Object({ type: t.Literal('NotAVoiceChannel') }),
    t.Object({ type: t.Literal('AlreadyConnected') }),
    t.Object({ type: t.Literal('NotConnected') }),
    t.Object({ type: t.Literal('UnknownNode') }),
    t.Object({ type: t.Literal('ProxyError') }),
    t.Object({ type: t.Literal('FileTooSmall') }),
    t.Object({
      type: t.Literal('FileTooLarge'),
      max: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    }),
    t.Object({ type: t.Literal('FileTypeNotAllowed') }),
    t.Object({ type: t.Literal('ImageProcessingFailed') }),
    t.Object({ type: t.Literal('ImageResolutionNotAllowed') }),
    t.Object({ type: t.Literal('NoEmbedData') }),
    t.Object({ type: t.Literal('VosoUnavailable') }),
    t.Object({ type: t.Literal('FeatureDisabled'), feature: t.String() }),
    t.Object({ type: t.Literal('RenderFail') }),
    t.Object({ type: t.Literal('MissingHeaders') }),
    t.Object({ type: t.Literal('CaptchaFailed') }),
    t.Object({ type: t.Literal('BlockedByShield') }),
    t.Object({ type: t.Literal('UnverifiedAccount') }),
    t.Object({ type: t.Literal('EmailFailed') }),
    t.Object({ type: t.Literal('InvalidToken') }),
    t.Object({ type: t.Literal('MissingInvite') }),
    t.Object({ type: t.Literal('InvalidInvite') }),
    t.Object({ type: t.Literal('CompromisedPassword') }),
    t.Object({ type: t.Literal('ShortPassword') }),
    t.Object({ type: t.Literal('Blacklisted') }),
    t.Object({ type: t.Literal('LockedOut') }),
    t.Object({ type: t.Literal('TotpAlreadyEnabled') }),
    t.Object({ type: t.Literal('DisallowedMFAMethod') }),
  ],
  { title: 'Error', description: 'Error information' },
)

export const MetadataSchema = t.Union(
  [
    t.Object(
      { type: t.Literal('File') },
      { description: 'File is just a generic uncategorised file' },
    ),
    t.Object(
      { type: t.Literal('Text') },
      { description: 'File contains textual data and should be displayed as such' },
    ),
    t.Object(
      {
        type: t.Literal('Image'),
        width: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
        height: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
        thumbhash: t.Optional(
          t.Union([
            t.Array(t.Integer({ format: 'uint8', minimum: 0, maximum: 9007199254740991 })),
            t.Null(),
          ]),
        ),
        animated: t.Optional(t.Union([t.Boolean(), t.Null()])),
      },
      { description: 'File is an image with specific dimensions, and may be animated' },
    ),
    t.Object(
      {
        type: t.Literal('Video'),
        width: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
        height: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
      },
      { description: 'File is a video with specific dimensions' },
    ),
    t.Object({ type: t.Literal('Audio') }, { description: 'File is audio' }),
  ],
  { description: 'Metadata associated with a file' },
)

export const FileSchema = t.Object(
  {
    _id: t.String({ description: 'Unique Id' }),
    tag: t.String({ description: 'Tag / bucket this file was uploaded to' }),
    filename: t.String({ description: 'Original filename' }),
    metadata: MetadataSchema,
    content_type: t.String({ description: 'Raw content type of this file' }),
    size: t.Integer({
      format: 'int',
      maximum: 9007199254740991,
      description: 'Size of this file (in bytes)',
    }),
    deleted: t.Optional(
      t.Union([t.Boolean({ description: 'Whether this file was deleted' }), t.Null()]),
    ),
    reported: t.Optional(
      t.Union([t.Boolean({ description: 'Whether this file was reported' }), t.Null()]),
    ),
    message_id: t.Optional(t.Union([t.String(), t.Null()])),
    user_id: t.Optional(t.Union([t.String(), t.Null()])),
    server_id: t.Optional(t.Union([t.String(), t.Null()])),
    object_id: t.Optional(
      t.Union([
        t.String({ description: 'Id of the object this file is associated with' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'File' },
)

export const RelationshipStatusSchema = t.Union(
  [
    t.Literal('None', { description: 'No relationship with other user' }),
    t.Literal('User', { description: 'Other user is us' }),
    t.Literal('Friend', { description: 'Friends with the other user' }),
    t.Literal('Outgoing', { description: 'Pending friend request to user' }),
    t.Literal('Incoming', { description: 'Incoming friend request from user' }),
    t.Literal('Blocked', { description: 'Blocked this user' }),
    t.Literal('BlockedOther', { description: 'Blocked by this user' }),
  ],
  { description: "User's relationship with another user (or themselves)" },
)

export const RelationshipSchema = t.Object(
  { _id: t.String({ description: "Other user's Id" }), status: RelationshipStatusSchema },
  { description: 'Relationship entry indicating current status with other user' },
)

export const PresenceSchema = t.Union(
  [
    t.Literal('Online', { description: 'User is online' }),
    t.Literal('Idle', { description: 'User is not currently available' }),
    t.Literal('Focus', { description: 'User is focusing / will only receive mentions' }),
    t.Literal('Busy', { description: 'User is busy / will not receive any notifications' }),
    t.Literal('Invisible', { description: 'User appears to be offline' }),
  ],
  { description: 'Presence status' },
)

export const UserStatusSchema = t.Object(
  {
    text: t.Optional(
      t.Union([
        t.String({ minLength: 0, maxLength: 128, description: 'Custom status text' }),
        t.Null(),
      ]),
    ),
    presence: t.Optional(t.Union([PresenceSchema, t.Null()])),
  },
  { description: "User's active status" },
)

export const BotInformationSchema = t.Object(
  { owner: t.String({ description: 'Id of the owner of this bot' }) },
  { description: 'Bot information for if the user is a bot' },
)

export const UserSchema = t.Object(
  {
    _id: t.String({ description: 'Unique Id' }),
    username: t.String({ description: 'Username' }),
    discriminator: t.String({ description: 'Discriminator' }),
    display_name: t.Optional(t.Union([t.String({ description: 'Display name' }), t.Null()])),
    pronouns: t.Optional(t.Union([t.String({ description: "User's pronouns" }), t.Null()])),
    avatar: t.Optional(t.Union([FileSchema, t.Null()])),
    relations: t.Optional(
      t.Array(RelationshipSchema, { description: 'Relationships with other users' }),
    ),
    badges: t.Optional(
      t.Integer({
        format: 'uint32',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Bitfield of user badges\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.UserBadges.html',
      }),
    ),
    status: t.Optional(t.Union([UserStatusSchema, t.Null()])),
    flags: t.Optional(
      t.Integer({
        format: 'uint32',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Enum of user flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.UserFlags.html',
      }),
    ),
    privileged: t.Optional(t.Boolean({ description: 'Whether this user is privileged' })),
    bot: t.Optional(t.Union([BotInformationSchema, t.Null()])),
    relationship: RelationshipStatusSchema,
    online: t.Boolean({ description: 'Whether this user is currently online' }),
  },
  { description: 'User' },
)

export const IdSchema = t.String()

export const FlagResponseSchema = t.Object(
  {
    flags: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Flags',
    }),
  },
  { description: 'User flag reponse' },
)

export const DataUserProfileSchema = t.Object(
  {
    content: t.Optional(
      t.Union([
        t.String({
          minLength: 0,
          maxLength: 2000,
          description: 'Text to set as user profile description',
        }),
        t.Null(),
      ]),
    ),
    background: t.Optional(
      t.Union([
        t.String({ minLength: 1, maxLength: 128, description: 'Attachment Id for background' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'New user profile data' },
)

export const FieldsUserSchema = t.Union(
  [
    t.UnionEnum(
      [
        'Avatar',
        'StatusText',
        'StatusPresence',
        'ProfileContent',
        'ProfileBackground',
        'DisplayName',
        'Pronouns',
      ],
      { default: undefined },
    ),
    t.Literal('Internal', { description: 'Internal field, ignore this.' }),
  ],
  { description: 'Optional fields on user object' },
)

export const DataEditUserSchema = t.Object(
  {
    display_name: t.Optional(
      t.Union([
        t.String({
          pattern: '^[^\\u200B\\n\\r]+$',
          minLength: 2,
          maxLength: 32,
          description: 'New display name',
        }),
        t.Null(),
      ]),
    ),
    pronouns: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 24, description: 'New pronouns' }), t.Null()]),
    ),
    avatar: t.Optional(
      t.Union([
        t.String({ minLength: 1, maxLength: 128, description: 'Attachment Id for avatar' }),
        t.Null(),
      ]),
    ),
    status: t.Optional(t.Union([UserStatusSchema, t.Null()])),
    profile: t.Optional(t.Union([DataUserProfileSchema, t.Null()])),
    badges: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Bitfield of user badges',
        }),
        t.Null(),
      ]),
    ),
    flags: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Enum of user flags',
        }),
        t.Null(),
      ]),
    ),
    remove: t.Optional(
      t.Array(FieldsUserSchema, { description: 'Fields to remove from user object', default: [] }),
    ),
  },
  { description: 'New user information' },
)

export const DataChangeUsernameSchema = t.Object(
  {
    username: t.String({
      pattern: '^(\\p{L}|[\\d_.-])+$',
      minLength: 2,
      maxLength: 32,
      description: 'New username',
    }),
    password: t.String({ minLength: 8, maxLength: 1024, description: 'Current account password' }),
  },
  { title: 'Username Information' },
)

export const UserProfileSchema = t.Object(
  {
    content: t.Optional(
      t.Union([
        t.String({ minLength: 0, maxLength: 2000, description: "Text content on user's profile" }),
        t.Null(),
      ]),
    ),
    background: t.Optional(t.Union([FileSchema, t.Null()])),
  },
  { description: "User's profile" },
)

export const OverrideFieldSchema = t.Object(
  {
    a: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Allow bit flags' }),
    d: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Disallow bit flags' }),
  },
  {
    description:
      'Representation of a single permission override as it appears on models and in the database',
  },
)

export const VoiceInformationSchema = t.Object(
  {
    max_users: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 1,
          maximum: 9007199254740991,
          description: 'Maximium amount of users allowed in the voice channel at once',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Voice information for a channel' },
)

export const ChannelSchema = t.Union(
  [
    t.Object(
      {
        channel_type: t.Literal('SavedMessages'),
        _id: t.String({ description: 'Unique Id' }),
        user: t.String({ description: 'Id of the user this channel belongs to' }),
      },
      { description: 'Personal "Saved Notes" channel which allows users to save messages' },
    ),
    t.Object(
      {
        channel_type: t.Literal('DirectMessage'),
        _id: t.String({ description: 'Unique Id' }),
        active: t.Boolean({
          description: 'Whether this direct message channel is currently open on both sides',
        }),
        recipients: t.Array(t.String(), {
          description: '2-tuple of user ids participating in direct message',
        }),
        last_message_id: t.Optional(
          t.Union([
            t.String({ description: 'Id of the last message sent in this channel' }),
            t.Null(),
          ]),
        ),
      },
      { description: 'Direct message channel between two users' },
    ),
    t.Object(
      {
        channel_type: t.Literal('Group'),
        _id: t.String({ description: 'Unique Id' }),
        name: t.String({ description: 'Display name of the channel' }),
        owner: t.String({ description: 'User id of the owner of the group' }),
        description: t.Optional(
          t.Union([t.String({ description: 'Channel description' }), t.Null()]),
        ),
        recipients: t.Array(t.String(), {
          description: 'Array of user ids participating in channel',
        }),
        icon: t.Optional(t.Union([FileSchema, t.Null()])),
        last_message_id: t.Optional(
          t.Union([
            t.String({ description: 'Id of the last message sent in this channel' }),
            t.Null(),
          ]),
        ),
        permissions: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'Permissions assigned to members of this group (does not apply to the owner of the group)',
            }),
            t.Null(),
          ]),
        ),
        nsfw: t.Optional(
          t.Boolean({ description: 'Whether this group is marked as not safe for work' }),
        ),
      },
      { description: 'Group channel between 1 or more participants' },
    ),
    t.Object(
      {
        channel_type: t.Literal('TextChannel'),
        _id: t.String({ description: 'Unique Id' }),
        server: t.String({ description: 'Id of the server this channel belongs to' }),
        name: t.String({ description: 'Display name of the channel' }),
        description: t.Optional(
          t.Union([t.String({ description: 'Channel description' }), t.Null()]),
        ),
        icon: t.Optional(t.Union([FileSchema, t.Null()])),
        last_message_id: t.Optional(
          t.Union([
            t.String({ description: 'Id of the last message sent in this channel' }),
            t.Null(),
          ]),
        ),
        default_permissions: t.Optional(t.Union([OverrideFieldSchema, t.Null()])),
        role_permissions: t.Optional(
          t.Record(t.String(), OverrideFieldSchema, {
            description: 'Permissions assigned based on role to this channel',
          }),
        ),
        nsfw: t.Optional(
          t.Boolean({ description: 'Whether this channel is marked as not safe for work' }),
        ),
        voice: t.Optional(t.Union([VoiceInformationSchema, t.Null()])),
        slowmode: t.Optional(
          t.Union([
            t.Integer({
              format: 'uint64',
              minimum: 0,
              maximum: 9007199254740991,
              description: "The channel's slowmode delay in seconds",
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'Text channel belonging to a server' },
    ),
  ],
  { description: 'Channel' },
)

export const MutualResponseSchema = t.Object(
  {
    users: t.Array(t.String(), {
      description: 'Array of mutual user IDs that both users are friends with',
    }),
    servers: t.Array(t.String(), {
      description: 'Array of mutual server IDs that both users are in',
    }),
    channels: t.Array(t.String(), {
      description: 'Array of mutual group and dm IDs that both users are in',
    }),
  },
  { description: 'Mutual friends, servers, groups and DMs response' },
)

export const DataSendFriendRequestSchema = t.Object(
  { username: t.String({ description: 'Username and discriminator combo separated by #' }) },
  { description: 'User lookup information' },
)

export const BotWithUserResponseSchema = t.Object(
  {
    user: UserSchema,
    _id: t.String({ description: 'Bot Id' }),
    owner: t.String({ description: 'User Id of the bot owner' }),
    token: t.String({ description: 'Token used to authenticate requests for this bot' }),
    public: t.Boolean({ description: 'Whether the bot is public (may be invited by anyone)' }),
    default_permissions: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The permissions the bot will ask to have upon being invited to a server,',
        }),
        t.Null(),
      ]),
    ),
    analytics: t.Optional(t.Boolean({ description: 'Whether to enable analytics' })),
    discoverable: t.Optional(
      t.Boolean({ description: 'Whether this bot should be publicly discoverable' }),
    ),
    interactions_url: t.Optional(
      t.String({ description: 'Reserved; URL for handling interactions' }),
    ),
    terms_of_service_url: t.Optional(t.String({ description: 'URL for terms of service' })),
    privacy_policy_url: t.Optional(t.String({ description: 'URL for privacy policy' })),
    flags: t.Optional(
      t.Integer({
        format: 'uint32',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Enum of bot flags',
      }),
    ),
  },
  { description: 'Bot with user response' },
)

export const DataCreateBotSchema = t.Object(
  {
    name: t.String({
      pattern: '^(\\p{L}|[\\d_.-])+$',
      minLength: 2,
      maxLength: 32,
      description: 'Bot username',
    }),
  },
  { description: 'Bot Details' },
)

export const InviteBotDestinationSchema = t.Union(
  [
    t.Object(
      { server: t.String({ description: 'Server Id' }) },
      { description: 'Invite to a server' },
    ),
    t.Object(
      { group: t.String({ description: 'Group Id' }) },
      { description: 'Invite to a group' },
    ),
  ],
  { description: 'Where we are inviting a bot to' },
)

export const PublicBotSchema = t.Object(
  {
    _id: t.String({ description: 'Bot Id' }),
    username: t.String({ description: 'Bot Username' }),
    avatar: t.Optional(t.String({ description: 'Profile Avatar' })),
    description: t.Optional(t.String({ description: 'Profile Description' })),
    privacy_policy_url: t.Optional(t.String({ description: 'URL for privacy policy' })),
    terms_of_service_url: t.Optional(t.String({ description: 'URL for terms of service' })),
    default_permissions: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Permissions the bot will ask for',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Public Bot' },
)

export const BotSchema = t.Object(
  {
    _id: t.String({ description: 'Bot Id' }),
    owner: t.String({ description: 'User Id of the bot owner' }),
    token: t.String({ description: 'Token used to authenticate requests for this bot' }),
    public: t.Boolean({ description: 'Whether the bot is public (may be invited by anyone)' }),
    default_permissions: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The permissions the bot will ask to have upon being invited to a server,',
        }),
        t.Null(),
      ]),
    ),
    analytics: t.Optional(t.Boolean({ description: 'Whether to enable analytics' })),
    discoverable: t.Optional(
      t.Boolean({ description: 'Whether this bot should be publicly discoverable' }),
    ),
    interactions_url: t.Optional(
      t.String({ description: 'Reserved; URL for handling interactions' }),
    ),
    terms_of_service_url: t.Optional(t.String({ description: 'URL for terms of service' })),
    privacy_policy_url: t.Optional(t.String({ description: 'URL for privacy policy' })),
    flags: t.Optional(
      t.Integer({
        format: 'uint32',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Enum of bot flags',
      }),
    ),
  },
  { description: 'Bot' },
)

export const FetchBotResponseSchema = t.Object(
  { bot: BotSchema, user: UserSchema },
  { description: 'Bot Response' },
)

export const OwnedBotsResponseSchema = t.Object(
  {
    bots: t.Array(BotSchema, { description: 'Bot objects' }),
    users: t.Array(UserSchema, { description: 'User objects' }),
  },
  {
    description:
      'Owned Bots Response\n\nBoth lists are sorted by their IDs.\n\nTODO: user should be in bot object',
  },
)

export const FieldsBotSchema = t.UnionEnum(['Token', 'InteractionsURL'], {
  description: 'Optional fields on bot object',
  default: undefined,
})

export const DataEditBotSchema = t.Object(
  {
    name: t.Optional(
      t.Union([
        t.String({
          pattern: '^(\\p{L}|[\\d_.-])+$',
          minLength: 2,
          maxLength: 32,
          description: 'Bot username',
        }),
        t.Null(),
      ]),
    ),
    public: t.Optional(
      t.Union([t.Boolean({ description: 'Whether the bot can be added by anyone' }), t.Null()]),
    ),
    default_permissions: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The permissions the bot will ask to have upon being invited to a server,',
        }),
        t.Null(),
      ]),
    ),
    analytics: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Whether analytics should be gathered for this bot\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
        }),
        t.Null(),
      ]),
    ),
    interactions_url: t.Optional(
      t.Union([
        t.String({ minLength: 1, maxLength: 2048, description: 'Interactions URL' }),
        t.Null(),
      ]),
    ),
    remove: t.Optional(
      t.Array(FieldsBotSchema, { description: 'Fields to remove from bot object', default: [] }),
    ),
  },
  { description: 'New Bot Details' },
)

export const DiscoverRequestTypeSchema = t.UnionEnum(['Bot', 'Server'], { default: undefined })

export const DiscoverRequestStatusSchema = t.Union([
  t.UnionEnum(['Pending', 'UnderReview'], { default: undefined }),
  t.Object({ Removed: t.Union([t.String(), t.Null()]) }, { additionalProperties: false }),
  t.Object({ Denied: t.Union([t.String(), t.Null()]) }, { additionalProperties: false }),
  t.Object({ Approved: t.Union([t.String(), t.Null()]) }, { additionalProperties: false }),
])

export const DiscoverRequestSchema = t.Object(
  {
    type: DiscoverRequestTypeSchema,
    id: t.String({ description: 'The ID of the bot/server' }),
    status: DiscoverRequestStatusSchema,
  },
  { description: 'Discover request' },
)

export const FieldsChannelSchema = t.UnionEnum(
  ['Description', 'Icon', 'DefaultPermissions', 'Voice', 'Slowmode'],
  { description: 'Optional fields on channel object', default: undefined },
)

export const DataEditChannelSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 32, description: 'Channel name' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([
        t.String({ minLength: 0, maxLength: 1024, description: 'Channel description' }),
        t.Null(),
      ]),
    ),
    owner: t.Optional(t.Union([t.String({ description: 'Group owner' }), t.Null()])),
    icon: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 128,
          description: 'Icon\n\nProvide an Autumn attachment Id.',
        }),
        t.Null(),
      ]),
    ),
    nsfw: t.Optional(
      t.Union([t.Boolean({ description: 'Whether this channel is age-restricted' }), t.Null()]),
    ),
    archived: t.Optional(
      t.Union([t.Boolean({ description: 'Whether this channel is archived' }), t.Null()]),
    ),
    voice: t.Optional(t.Union([VoiceInformationSchema, t.Null()])),
    slowmode: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint64',
          minimum: 0,
          maximum: 21600,
          description: "The channel's slow mode delay in seconds, up to 6 hours",
        }),
        t.Null(),
      ]),
    ),
    remove: t.Optional(
      t.Array(FieldsChannelSchema, { description: 'Fields to remove from channel', default: [] }),
    ),
  },
  { description: 'New webhook information' },
)

export const ISO8601TimestampSchema = t.Date({
  example: '1970-01-01T00:00:00Z',
  description: 'ISO8601 formatted timestamp',
})

export const InviteSchema = t.Union(
  [
    t.Object(
      {
        type: t.Literal('Server'),
        _id: t.String({ description: 'Invite code' }),
        server: t.String({ description: 'Id of the server this invite points to' }),
        creator: t.String({ description: 'Id of user who created this invite' }),
        channel: t.String({ description: 'Id of the server channel this invite points to' }),
        max_uses: t.Optional(
          t.Union([
            t.Integer({
              format: 'uint64',
              minimum: 0,
              maximum: 9007199254740991,
              description: 'Maximum number of times this invite can be used',
            }),
            t.Null(),
          ]),
        ),
        uses: t.Integer({
          format: 'uint64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Number of times this invite has been used',
        }),
        expires: t.Optional(t.Union([ISO8601TimestampSchema, t.Null()])),
      },
      { description: 'Invite to a specific server channel' },
    ),
    t.Object(
      {
        type: t.Literal('Group'),
        _id: t.String({ description: 'Invite code' }),
        creator: t.String({ description: 'Id of user who created this invite' }),
        channel: t.String({ description: 'Id of the group channel this invite points to' }),
        max_uses: t.Optional(
          t.Union([
            t.Integer({
              format: 'uint64',
              minimum: 0,
              maximum: 9007199254740991,
              description: 'Maximum number of times this invite can be used',
            }),
            t.Null(),
          ]),
        ),
        uses: t.Integer({
          format: 'uint64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Number of times this invite has been used',
        }),
        expires: t.Optional(t.Union([ISO8601TimestampSchema, t.Null()])),
      },
      { description: 'Invite to a group channel' },
    ),
  ],
  { description: 'Invite' },
)

export const DataCreateInviteSchema = t.Object(
  {
    max_uses: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint64',
          minimum: 1,
          maximum: 100,
          description: 'Maximum number of times this invite can be used',
        }),
        t.Null(),
      ]),
    ),
    expires: t.Optional(t.Union([ISO8601TimestampSchema, t.Null()])),
  },
  { description: 'Create Invite' },
)

export const MemberCompositeKeySchema = t.Object(
  { server: t.String({ description: 'Server Id' }), user: t.String({ description: 'User Id' }) },
  { description: 'Composite primary key consisting of server and user id' },
)

export const MemberSchema = t.Object(
  {
    _id: MemberCompositeKeySchema,
    joined_at: ISO8601TimestampSchema,
    nickname: t.Optional(t.Union([t.String({ description: "Member's nickname" }), t.Null()])),
    pronouns: t.Optional(t.Union([t.String({ description: "Member's pronouns" }), t.Null()])),
    avatar: t.Optional(t.Union([FileSchema, t.Null()])),
    roles: t.Optional(t.Array(t.String(), { description: "Member's roles" })),
    timeout: t.Optional(t.Union([ISO8601TimestampSchema, t.Null()])),
    can_publish: t.Optional(
      t.Boolean({ description: 'Whether the member is server-wide voice muted' }),
    ),
    can_receive: t.Optional(
      t.Boolean({ description: 'Whether the member is server-wide voice deafened' }),
    ),
  },
  { description: 'Server Member' },
)

export const MessageWebhookSchema = t.Object(
  { name: t.String(), avatar: t.Optional(t.Union([t.String(), t.Null()])) },
  { description: 'Information about the webhook bundled with Message' },
)

export const SystemMessageSchema = t.Union(
  [
    t.Object({ type: t.Literal('text'), content: t.String() }),
    t.Object({ type: t.Literal('user_added'), id: t.String(), by: t.String() }),
    t.Object({ type: t.Literal('user_remove'), id: t.String(), by: t.String() }),
    t.Object({ type: t.Literal('user_joined'), id: t.String() }),
    t.Object({ type: t.Literal('user_left'), id: t.String() }),
    t.Object({ type: t.Literal('user_kicked'), id: t.String() }),
    t.Object({ type: t.Literal('user_banned'), id: t.String() }),
    t.Object({ type: t.Literal('channel_renamed'), name: t.String(), by: t.String() }),
    t.Object({ type: t.Literal('channel_description_changed'), by: t.String() }),
    t.Object({ type: t.Literal('channel_icon_changed'), by: t.String() }),
    t.Object({ type: t.Literal('channel_ownership_changed'), from: t.String(), to: t.String() }),
    t.Object({ type: t.Literal('message_pinned'), id: t.String(), by: t.String() }),
    t.Object({ type: t.Literal('message_unpinned'), id: t.String(), by: t.String() }),
    t.Object({
      type: t.Literal('call_started'),
      by: t.String(),
      finished_at: t.Optional(t.Union([ISO8601TimestampSchema, t.Null()])),
    }),
  ],
  { description: 'System Event' },
)

export const LightspeedTypeSchema = t.Literal('Channel', {
  description: 'Type of remote Lightspeed.tv content',
})

export const TwitchTypeSchema = t.UnionEnum(['Channel', 'Video', 'Clip'], {
  description: 'Type of remote Twitch content',
  default: undefined,
})

export const BandcampTypeSchema = t.UnionEnum(['Album', 'Track'], {
  description: 'Type of remote Bandcamp content',
  default: undefined,
})

export const SpecialSchema = t.Union(
  [
    t.Object({ type: t.Literal('None') }, { description: 'No remote content' }),
    t.Object(
      { type: t.Literal('GIF') },
      {
        description:
          'Content hint that this contains a GIF\n\nUse metadata to find video or image to play',
      },
    ),
    t.Object(
      {
        type: t.Literal('YouTube'),
        id: t.String(),
        creator_name: t.Optional(t.Union([t.String(), t.Null()])),
        creator_url: t.Optional(t.Union([t.String(), t.Null()])),
        timestamp: t.Optional(t.Union([t.String(), t.Null()])),
      },
      { description: 'YouTube video' },
    ),
    t.Object(
      { type: t.Literal('Lightspeed'), content_type: LightspeedTypeSchema, id: t.String() },
      { description: 'Lightspeed.tv stream' },
    ),
    t.Object(
      { type: t.Literal('Twitch'), content_type: TwitchTypeSchema, id: t.String() },
      { description: 'Twitch stream or clip' },
    ),
    t.Object(
      {
        type: t.Literal('XApp'),
        id: t.String(),
        text: t.String(),
        author_name: t.String(),
        author_handle: t.String(),
        author_url: t.String(),
        author_avatar_url: t.Optional(t.Union([t.String(), t.Null()])),
        created_timestamp: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
        quote_id: t.Optional(t.Union([t.String(), t.Null()])),
        quote_text: t.Optional(t.Union([t.String(), t.Null()])),
        quote_author_handle: t.Optional(t.Union([t.String(), t.Null()])),
        quote_author_name: t.Optional(t.Union([t.String(), t.Null()])),
        quote_author_url: t.Optional(t.Union([t.String(), t.Null()])),
        replies: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
        reposts: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
        likes: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
        views: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
      },
      { description: 'X/Twitter post' },
    ),
    t.Object(
      { type: t.Literal('Spotify'), content_type: t.String(), id: t.String() },
      { description: 'Spotify track' },
    ),
    t.Object({ type: t.Literal('Soundcloud') }, { description: 'Soundcloud track' }),
    t.Object(
      { type: t.Literal('Bandcamp'), content_type: BandcampTypeSchema, id: t.String() },
      { description: 'Bandcamp track' },
    ),
    t.Object({
      type: t.Literal('AppleMusic'),
      album_id: t.String(),
      track_id: t.Optional(t.Union([t.String(), t.Null()])),
    }),
    t.Object(
      { type: t.Literal('Streamable'), id: t.String() },
      { description: 'Streamable Video' },
    ),
    t.Object(
      { type: t.Literal('Gifbox'), poster_url: t.Optional(t.Union([t.String(), t.Null()])) },
      { description: 'Gifbox' },
    ),
  ],
  { description: 'Information about special remote content' },
)

export const ImageSizeSchema = t.Union(
  [
    t.Literal('Large', { description: 'Show large preview at the bottom of the embed' }),
    t.Literal('Preview', { description: 'Show small preview to the side of the embed' }),
  ],
  { description: 'Image positioning and size' },
)

export const ImageSchema = t.Object(
  {
    url: t.String({ description: 'URL to the original image' }),
    width: t.Integer({
      format: 'uint',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Width of the image',
    }),
    height: t.Integer({
      format: 'uint',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Height of the image',
    }),
    size: ImageSizeSchema,
    animated: t.Optional(
      t.Boolean({
        description:
          'Whether the image is animated (GIF, APNG or animated WebP)\n\n`false` if this could not be determined',
        default: false,
      }),
    ),
  },
  { description: 'Image' },
)

export const VideoSchema = t.Object(
  {
    url: t.String({ description: 'URL to the original video' }),
    width: t.Integer({
      format: 'uint',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Width of the video',
    }),
    height: t.Integer({
      format: 'uint',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Height of the video',
    }),
  },
  { description: 'Video' },
)

export const EmbedSchema = t.Union(
  [
    t.Object(
      {
        type: t.Literal('Website'),
        url: t.Optional(t.Union([t.String({ description: 'Direct URL to web page' }), t.Null()])),
        original_url: t.Optional(
          t.Union([t.String({ description: 'Original direct URL' }), t.Null()]),
        ),
        special: t.Optional(t.Union([SpecialSchema, t.Null()])),
        title: t.Optional(t.Union([t.String({ description: 'Title of website' }), t.Null()])),
        description: t.Optional(
          t.Union([t.String({ description: 'Description of website' }), t.Null()]),
        ),
        image: t.Optional(t.Union([ImageSchema, t.Null()])),
        video: t.Optional(t.Union([VideoSchema, t.Null()])),
        site_name: t.Optional(t.Union([t.String({ description: 'Site name' }), t.Null()])),
        icon_url: t.Optional(t.Union([t.String({ description: 'URL to site icon' }), t.Null()])),
        colour: t.Optional(t.Union([t.String({ description: 'CSS Colour' }), t.Null()])),
      },
      { description: 'Website metadata' },
    ),
    t.Object(
      {
        type: t.Literal('Image'),
        url: t.String({ description: 'URL to the original image' }),
        width: t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Width of the image',
        }),
        height: t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Height of the image',
        }),
        size: ImageSizeSchema,
        animated: t.Optional(
          t.Boolean({
            description:
              'Whether the image is animated (GIF, APNG or animated WebP)\n\n`false` if this could not be determined',
            default: false,
          }),
        ),
      },
      { description: 'Image' },
    ),
    t.Object(
      {
        type: t.Literal('Video'),
        url: t.String({ description: 'URL to the original video' }),
        width: t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Width of the video',
        }),
        height: t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Height of the video',
        }),
      },
      { description: 'Video' },
    ),
    t.Object(
      {
        type: t.Literal('Text'),
        icon_url: t.Optional(t.Union([t.String({ description: 'URL to icon' }), t.Null()])),
        url: t.Optional(t.Union([t.String({ description: 'URL for title' }), t.Null()])),
        title: t.Optional(t.Union([t.String({ description: 'Title of text embed' }), t.Null()])),
        description: t.Optional(
          t.Union([t.String({ description: 'Description of text embed' }), t.Null()]),
        ),
        media: t.Optional(t.Union([FileSchema, t.Null()])),
        colour: t.Optional(t.Union([t.String({ description: 'CSS Colour' }), t.Null()])),
      },
      { description: 'Text Embed' },
    ),
    t.Object({ type: t.Literal('None') }),
  ],
  { description: 'Embed' },
)

export const InteractionsSchema = t.Object(
  {
    reactions: t.Optional(
      t.Union([
        t.Array(t.String(), {
          uniqueItems: true,
          description: 'Reactions which should always appear and be distinct',
        }),
        t.Null(),
      ]),
    ),
    restrict_reactions: t.Optional(
      t.Boolean({
        description:
          'Whether reactions should be restricted to the given list\n\nCan only be set to true if reactions list is of at least length 1',
      }),
    ),
  },
  { description: 'Information to guide interactions on this message' },
)

export const MasqueradeSchema = t.Object(
  {
    name: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 32,
          description: 'Replace the display name shown on this message',
        }),
        t.Null(),
      ]),
    ),
    avatar: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'Replace the avatar shown on this message (URL to image file)',
        }),
        t.Null(),
      ]),
    ),
    colour: t.Optional(
      t.Union([
        t.String({
          pattern:
            '(?i)^(?:[a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\\(([a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+|\\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\\d{1,3}%|0))?(,[ ]*([a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+)([ ]+(\\d{1,3}%|0))?)+\\))$',
          minLength: 1,
          maxLength: 128,
          description:
            'Replace the display role colour shown on this message\n\nMust have `ManageRole` permission to use',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Name and / or avatar override information' },
)

export const MessageSchema = t.Object(
  {
    _id: t.String({ description: 'Unique Id' }),
    nonce: t.Optional(
      t.Union([
        t.String({ description: 'Unique value generated by client sending this message' }),
        t.Null(),
      ]),
    ),
    channel: t.String({ description: 'Id of the channel this message was sent in' }),
    author: t.String({ description: 'Id of the user or webhook that sent this message' }),
    user: t.Optional(t.Union([UserSchema, t.Null()])),
    member: t.Optional(t.Union([MemberSchema, t.Null()])),
    webhook: t.Optional(t.Union([MessageWebhookSchema, t.Null()])),
    content: t.Optional(t.Union([t.String({ description: 'Message content' }), t.Null()])),
    system: t.Optional(t.Union([SystemMessageSchema, t.Null()])),
    attachments: t.Optional(
      t.Union([t.Array(FileSchema, { description: 'Array of attachments' }), t.Null()]),
    ),
    edited: t.Optional(t.Union([ISO8601TimestampSchema, t.Null()])),
    embeds: t.Optional(
      t.Union([t.Array(EmbedSchema, { description: 'Attached embeds to this message' }), t.Null()]),
    ),
    mentions: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Array of user ids mentioned in this message' }),
        t.Null(),
      ]),
    ),
    role_mentions: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Array of role ids mentioned in this message' }),
        t.Null(),
      ]),
    ),
    replies: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Array of message ids this message is replying to' }),
        t.Null(),
      ]),
    ),
    reactions: t.Optional(
      t.Record(t.String(), t.Array(t.String(), { uniqueItems: true }), {
        description: 'Hashmap of emoji IDs to array of user IDs',
      }),
    ),
    interactions: t.Optional(InteractionsSchema),
    masquerade: t.Optional(t.Union([MasqueradeSchema, t.Null()])),
    pinned: t.Optional(
      t.Union([t.Boolean({ description: 'Whether or not the message in pinned' }), t.Null()]),
    ),
    flags: t.Optional(
      t.Integer({
        format: 'uint32',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
      }),
    ),
  },
  { description: 'Message' },
)

export const ReplyIntentSchema = t.Object(
  {
    id: t.String({ description: 'Message Id' }),
    mention: t.Boolean({ description: "Whether this reply should mention the message's author" }),
    fail_if_not_exists: t.Optional(
      t.Union([
        t.Boolean({
          description:
            "Whether to error if the referenced message doesn't exist. Otherwise, send a message without this reply. Default is true.",
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'What this message should reply to and how' },
)

export const SendableEmbedSchema = t.Object(
  {
    icon_url: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 256 }), t.Null()])),
    url: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 256 }), t.Null()])),
    title: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 100 }), t.Null()])),
    description: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 2000 }), t.Null()])),
    media: t.Optional(t.Union([t.String(), t.Null()])),
    colour: t.Optional(
      t.Union([
        t.String({
          pattern:
            '(?i)^(?:[a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\\(([a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+|\\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\\d{1,3}%|0))?(,[ ]*([a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+)([ ]+(\\d{1,3}%|0))?)+\\))$',
          minLength: 1,
          maxLength: 128,
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Representation of a text embed before it is sent.' },
)

export const DataMessageSendSchema = t.Object(
  {
    nonce: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 64,
          description:
            'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
        }),
        t.Null(),
      ]),
    ),
    content: t.Optional(
      t.Union([t.String({ minLength: 0, description: 'Message content to send' }), t.Null()]),
    ),
    attachments: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Attachments to include in message' }),
        t.Null(),
      ]),
    ),
    replies: t.Optional(
      t.Union([t.Array(ReplyIntentSchema, { description: 'Messages to reply to' }), t.Null()]),
    ),
    embeds: t.Optional(
      t.Union([
        t.Array(SendableEmbedSchema, {
          description:
            'Embeds to include in message\n\nText embed content contributes to the content length cap',
        }),
        t.Null(),
      ]),
    ),
    masquerade: t.Optional(t.Union([MasqueradeSchema, t.Null()])),
    interactions: t.Optional(t.Union([InteractionsSchema, t.Null()])),
    flags: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Message to send' },
)

export const BulkMessageResponseSchema = t.Union(
  [
    t.Array(MessageSchema),
    t.Object({
      messages: t.Array(MessageSchema, { description: 'List of messages' }),
      users: t.Array(UserSchema, { description: 'List of users' }),
      members: t.Optional(
        t.Union([t.Array(MemberSchema, { description: 'List of members' }), t.Null()]),
      ),
    }),
  ],
  { description: 'Bulk Message Response' },
)

export const MessageSortSchema = t.Union(
  [
    t.Literal('Relevance', { description: 'Sort by the most relevant messages' }),
    t.Literal('Latest', { description: 'Sort by the newest messages first' }),
    t.Literal('Oldest', { description: 'Sort by the oldest messages first' }),
  ],
  { description: 'Message Sort\n\nSort used for retrieving messages' },
)

export const DataMessageSearchSchema = t.Object(
  {
    query: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 64,
          description:
            'Full-text search query\n\nSee [MongoDB documentation](https://docs.mongodb.com/manual/text-search/#-text-operator) for more information.',
        }),
        t.Null(),
      ]),
    ),
    pinned: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Whether to only search for pinned messages, cannot be sent with `query`.',
        }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 100,
          description: 'Maximum number of messages to fetch',
        }),
        t.Null(),
      ]),
    ),
    before: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          description: 'Message id before which messages should be fetched',
        }),
        t.Null(),
      ]),
    ),
    after: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          description: 'Message id after which messages should be fetched',
        }),
        t.Null(),
      ]),
    ),
    sort: t.Optional(MessageSortSchema),
    include_users: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Whether to include user (and member, if server channel) objects',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Options for searching for messages' },
)

export const DataEditMessageSchema = t.Object(
  {
    content: t.Optional(
      t.Union([t.String({ minLength: 1, description: 'New message content' }), t.Null()]),
    ),
    embeds: t.Optional(
      t.Union([
        t.Array(SendableEmbedSchema, {
          minItems: 0,
          maxItems: 10,
          description: 'Embeds to include in the message',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Changes to make to message' },
)

export const OptionsBulkDeleteSchema = t.Object(
  { ids: t.Array(t.String(), { minItems: 1, maxItems: 100, description: 'Message IDs' }) },
  { description: 'Options for bulk deleting messages' },
)

export const DataCreateGroupSchema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 32, description: 'Group name' }),
    description: t.Optional(
      t.Union([
        t.String({ minLength: 0, maxLength: 1024, description: 'Group description' }),
        t.Null(),
      ]),
    ),
    icon: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 128, description: 'Group icon' }), t.Null()]),
    ),
    users: t.Optional(
      t.Array(t.String(), {
        minItems: 0,
        maxItems: 49,
        uniqueItems: true,
        description: 'Array of user IDs to add to the group\n\nMust be friends with these users.',
        default: [],
      }),
    ),
    nsfw: t.Optional(
      t.Union([t.Boolean({ description: 'Whether this group is age-restricted' }), t.Null()]),
    ),
  },
  { description: 'Create new group' },
)

export const CreateVoiceUserResponseSchema = t.Object(
  {
    token: t.String({ description: 'Token for authenticating with the voice server' }),
    url: t.String({ description: 'Url of the livekit server to connect to' }),
  },
  { description: 'Voice server token response' },
)

export const DataJoinCallSchema = t.Object(
  {
    node: t.Optional(t.Union([t.String({ description: 'Name of the node to join' }), t.Null()])),
    force_disconnect: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Whether to force disconnect any other existing voice connections\n\nUseful for disconnecting on another device and joining on a new.',
        }),
        t.Null(),
      ]),
    ),
    recipients: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Users which should be notified of the call starting\n\nOnly used when the user is the first one connected.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Join a voice channel' },
)

export const OverrideSchema = t.Object(
  {
    allow: t.Integer({
      format: 'uint64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Allow bit flags',
    }),
    deny: t.Integer({
      format: 'uint64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Disallow bit flags',
    }),
  },
  { description: 'Representation of a single permission override' },
)

export const DataSetRolePermissionsSchema = t.Object(
  { permissions: OverrideSchema },
  { description: 'New role permissions' },
)

export const DataDefaultChannelPermissionsSchema = t.Union(
  [
    t.Object({
      permissions: t.Integer({
        format: 'uint64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Permission values to set for members in a `Group`',
      }),
    }),
    t.Object({ permissions: OverrideSchema }),
  ],
  { description: 'New default permissions' },
)

export const WebhookSchema = t.Object(
  {
    id: t.String({ description: 'Webhook Id' }),
    name: t.String({ description: 'The name of the webhook' }),
    avatar: t.Optional(t.Union([FileSchema, t.Null()])),
    creator_id: t.String({ description: 'User that created this webhook' }),
    channel_id: t.String({ description: 'The channel this webhook belongs to' }),
    permissions: t.Integer({
      format: 'uint64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The permissions for the webhook',
    }),
    token: t.Optional(
      t.Union([t.String({ description: 'The private token for the webhook' }), t.Null()]),
    ),
  },
  { description: 'Webhook' },
)

export const CreateWebhookBodySchema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 32 }),
    avatar: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 128 }), t.Null()])),
  },
  { description: 'Information for the webhook' },
)

export const CategorySchema = t.Object(
  {
    id: t.String({ minLength: 1, maxLength: 32, description: 'Unique ID for this category' }),
    title: t.String({ minLength: 1, maxLength: 32, description: 'Title for this category' }),
    channels: t.Array(t.String(), { description: 'Channels in this category' }),
  },
  { description: 'Channel category' },
)

export const SystemMessageChannelsSchema = t.Object(
  {
    user_joined: t.Optional(
      t.Union([t.String({ description: 'ID of channel to send user join messages in' }), t.Null()]),
    ),
    user_left: t.Optional(
      t.Union([t.String({ description: 'ID of channel to send user left messages in' }), t.Null()]),
    ),
    user_kicked: t.Optional(
      t.Union([
        t.String({ description: 'ID of channel to send user kicked messages in' }),
        t.Null(),
      ]),
    ),
    user_banned: t.Optional(
      t.Union([
        t.String({ description: 'ID of channel to send user banned messages in' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'System message channel assignments' },
)

export const RoleSchema = t.Object(
  {
    _id: t.String({ description: 'Unique Id' }),
    name: t.String({ description: 'Role name' }),
    permissions: OverrideFieldSchema,
    colour: t.Optional(
      t.Union([
        t.String({ description: 'Colour used for this role\n\nThis can be any valid CSS colour' }),
        t.Null(),
      ]),
    ),
    hoist: t.Optional(
      t.Boolean({
        description: 'Whether this role should be shown separately on the member sidebar',
      }),
    ),
    rank: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Ranking of this role',
        default: 0,
      }),
    ),
    icon: t.Optional(t.Union([FileSchema, t.Null()])),
    owner: t.Optional(
      t.Union([
        t.String({ description: 'Id of the bot that owns this role, if it is a managed role' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Role' },
)

export const ServerSchema = t.Object(
  {
    _id: t.String({ description: 'Unique Id' }),
    owner: t.String({ description: 'User id of the owner' }),
    name: t.String({ description: 'Name of the server' }),
    description: t.Optional(
      t.Union([t.String({ description: 'Description for the server' }), t.Null()]),
    ),
    channels: t.Array(t.String(), { description: 'Channels within this server' }),
    categories: t.Optional(
      t.Union([t.Array(CategorySchema, { description: 'Categories for this server' }), t.Null()]),
    ),
    system_messages: t.Optional(t.Union([SystemMessageChannelsSchema, t.Null()])),
    roles: t.Optional(t.Record(t.String(), RoleSchema, { description: 'Roles for this server' })),
    default_permissions: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Default set of server and channel permissions',
    }),
    icon: t.Optional(t.Union([FileSchema, t.Null()])),
    banner: t.Optional(t.Union([FileSchema, t.Null()])),
    flags: t.Optional(
      t.Integer({
        format: 'uint32',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Bitfield of server flags',
      }),
    ),
    nsfw: t.Optional(
      t.Boolean({ description: 'Whether this server is flagged as not safe for work' }),
    ),
    analytics: t.Optional(t.Boolean({ description: 'Whether to enable analytics' })),
    discoverable: t.Optional(
      t.Boolean({ description: 'Whether this server should be publicly discoverable' }),
    ),
    approximate_member_count: t.Integer({
      format: 'uint',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Approximate amount of members in the server',
    }),
  },
  { description: 'Server' },
)

export const CreateServerLegacyResponseSchema = t.Object(
  { server: ServerSchema, channels: t.Array(ChannelSchema, { description: 'Default channels' }) },
  { description: 'Information returned when creating server' },
)

export const DataCreateServerSchema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 32, description: 'Server name' }),
    description: t.Optional(
      t.Union([
        t.String({ minLength: 0, maxLength: 1024, description: 'Server description' }),
        t.Null(),
      ]),
    ),
    nsfw: t.Optional(
      t.Union([t.Boolean({ description: 'Whether this server is age-restricted' }), t.Null()]),
    ),
  },
  { description: 'Information about new server to create' },
)

export const FetchServerResponseSchema = t.Union(
  [
    ServerSchema,
    t.Object(
      {
        channels: t.Array(t.String(), { description: 'Channels within this server' }),
        _id: t.String({ description: 'Unique Id' }),
        owner: t.String({ description: 'User id of the owner' }),
        name: t.String({ description: 'Name of the server' }),
        description: t.Optional(
          t.Union([t.String({ description: 'Description for the server' }), t.Null()]),
        ),
        categories: t.Optional(
          t.Union([
            t.Array(CategorySchema, { description: 'Categories for this server' }),
            t.Null(),
          ]),
        ),
        system_messages: t.Optional(t.Union([SystemMessageChannelsSchema, t.Null()])),
        roles: t.Optional(
          t.Record(t.String(), RoleSchema, { description: 'Roles for this server' }),
        ),
        default_permissions: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Default set of server and channel permissions',
        }),
        icon: t.Optional(t.Union([FileSchema, t.Null()])),
        banner: t.Optional(t.Union([FileSchema, t.Null()])),
        flags: t.Optional(
          t.Integer({
            format: 'uint32',
            minimum: 0,
            maximum: 9007199254740991,
            description: 'Bitfield of server flags',
          }),
        ),
        nsfw: t.Optional(
          t.Boolean({ description: 'Whether this server is flagged as not safe for work' }),
        ),
        analytics: t.Optional(t.Boolean({ description: 'Whether to enable analytics' })),
        discoverable: t.Optional(
          t.Boolean({ description: 'Whether this server should be publicly discoverable' }),
        ),
        approximate_member_count: t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Approximate amount of members in the server',
        }),
      },
      { description: 'Server' },
    ),
  ],
  { description: 'Fetch server information' },
)

export const FieldsServerSchema = t.UnionEnum(
  ['Description', 'Categories', 'SystemMessages', 'Icon', 'Banner'],
  { description: 'Optional fields on server object', default: undefined },
)

export const DataEditServerSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 32, description: 'Server name' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([
        t.String({ minLength: 0, maxLength: 1024, description: 'Server description' }),
        t.Null(),
      ]),
    ),
    icon: t.Optional(t.Union([t.String({ description: 'Attachment Id for icon' }), t.Null()])),
    banner: t.Optional(t.Union([t.String({ description: 'Attachment Id for banner' }), t.Null()])),
    categories: t.Optional(
      t.Union([
        t.Array(CategorySchema, { description: 'Category structure for server' }),
        t.Null(),
      ]),
    ),
    system_messages: t.Optional(t.Union([SystemMessageChannelsSchema, t.Null()])),
    flags: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Bitfield of server flags',
        }),
        t.Null(),
      ]),
    ),
    discoverable: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Whether this server is public and should show up on [Revolt Discover](https://rvlt.gg)',
        }),
        t.Null(),
      ]),
    ),
    analytics: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Whether analytics should be collected for this server\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
        }),
        t.Null(),
      ]),
    ),
    owner: t.Optional(t.Union([t.String({ description: 'User id of the new owner' }), t.Null()])),
    remove: t.Optional(
      t.Array(FieldsServerSchema, {
        description: 'Fields to remove from server object',
        default: [],
      }),
    ),
  },
  { description: 'New server information' },
)

export const LegacyServerChannelTypeSchema = t.Union(
  [
    t.Literal('Text', { description: 'Text Channel' }),
    t.Literal('Voice', { description: 'Voice Channel' }),
  ],
  { description: 'Server Channel Type' },
)

export const DataCreateServerChannelSchema = t.Object(
  {
    type: t.Optional(LegacyServerChannelTypeSchema),
    name: t.String({ minLength: 1, maxLength: 32, description: 'Channel name' }),
    description: t.Optional(
      t.Union([
        t.String({ minLength: 0, maxLength: 1024, description: 'Channel description' }),
        t.Null(),
      ]),
    ),
    nsfw: t.Optional(
      t.Union([t.Boolean({ description: 'Whether this channel is age restricted' }), t.Null()]),
    ),
    voice: t.Optional(t.Union([VoiceInformationSchema, t.Null()])),
  },
  { description: 'Create new server channel' },
)

export const AllMemberResponseSchema = t.Object(
  {
    members: t.Array(MemberSchema, { description: 'List of members' }),
    users: t.Array(UserSchema, { description: 'List of users' }),
  },
  { description: 'Response with all members' },
)

export const MemberResponseSchema = t.Union(
  [MemberSchema, t.Object({ member: MemberSchema, roles: t.Record(t.String(), RoleSchema) })],
  { description: 'Member response' },
)

export const FieldsMemberSchema = t.UnionEnum(
  [
    'Nickname',
    'Pronouns',
    'Avatar',
    'Roles',
    'Timeout',
    'CanReceive',
    'CanPublish',
    'JoinedAt',
    'VoiceChannel',
  ],
  { description: 'Optional fields on server member object', default: undefined },
)

export const DataMemberEditSchema = t.Object(
  {
    nickname: t.Optional(
      t.Union([
        t.String({ minLength: 1, maxLength: 32, description: 'Member nickname' }),
        t.Null(),
      ]),
    ),
    pronouns: t.Optional(
      t.Union([
        t.String({ minLength: 1, maxLength: 24, description: 'Member pronouns' }),
        t.Null(),
      ]),
    ),
    avatar: t.Optional(
      t.Union([t.String({ description: 'Attachment Id to set for avatar' }), t.Null()]),
    ),
    roles: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Array of role ids' }), t.Null()]),
    ),
    timeout: t.Optional(t.Union([ISO8601TimestampSchema, t.Null()])),
    can_publish: t.Optional(
      t.Union([t.Boolean({ description: 'server-wide voice muted' }), t.Null()]),
    ),
    can_receive: t.Optional(
      t.Union([t.Boolean({ description: 'server-wide voice deafened' }), t.Null()]),
    ),
    voice_channel: t.Optional(
      t.Union([
        t.String({ description: 'voice channel to move to if already in a voice channel' }),
        t.Null(),
      ]),
    ),
    remove: t.Optional(
      t.Array(FieldsMemberSchema, {
        description: 'Fields to remove from channel object',
        default: [],
      }),
    ),
  },
  { description: 'New member information' },
)

export const MemberQueryResponseSchema = t.Object(
  {
    members: t.Array(MemberSchema, { description: 'List of members' }),
    users: t.Array(UserSchema, { description: 'List of users' }),
  },
  { title: 'Query members by name' },
)

export const ServerBanSchema = t.Object(
  {
    _id: MemberCompositeKeySchema,
    reason: t.Optional(t.Union([t.String({ description: 'Reason for ban creation' }), t.Null()])),
  },
  { description: 'Server Ban' },
)

export const DataBanCreateSchema = t.Object(
  {
    reason: t.Optional(
      t.Union([t.String({ minLength: 0, maxLength: 1024, description: 'Ban reason' }), t.Null()]),
    ),
    delete_message_seconds: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 604800,
          description: 'Messages to delete in seconds',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Information for new server ban' },
)

export const BannedUserSchema = t.Object(
  {
    _id: t.String({ description: 'Id of the banned user' }),
    username: t.String({ description: 'Username of the banned user' }),
    discriminator: t.String({ description: 'Discriminator of the banned user' }),
    avatar: t.Optional(t.Union([FileSchema, t.Null()])),
  },
  { description: 'Just enough information to list a ban' },
)

export const BanListResultSchema = t.Object(
  {
    users: t.Array(BannedUserSchema, { description: 'Users objects' }),
    bans: t.Array(ServerBanSchema, { description: 'Ban objects' }),
  },
  { description: 'Ban list result' },
)

export const NewRoleResponseSchema = t.Object(
  { id: t.String({ description: 'Id of the role' }), role: RoleSchema },
  { description: 'Response after creating new role' },
)

export const DataCreateRoleSchema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 32, description: 'Role name' }),
    rank: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'Ranking position\n\nSmaller values take priority.\n\n**Removed** - no effect, use the edit server role positions route',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Information about new role to create' },
)

export const FieldsRoleSchema = t.UnionEnum(['Colour', 'Icon'], {
  description: 'Optional fields on server object',
  default: undefined,
})

export const DataEditRoleSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 32, description: 'Role name' }), t.Null()]),
    ),
    colour: t.Optional(
      t.Union([
        t.String({
          pattern:
            '(?i)^(?:[a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\\(([a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+|\\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\\d{1,3}%|0))?(,[ ]*([a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+)([ ]+(\\d{1,3}%|0))?)+\\))$',
          minLength: 1,
          maxLength: 128,
          description: 'Role colour',
        }),
        t.Null(),
      ]),
    ),
    hoist: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether this role should be displayed separately' }),
        t.Null(),
      ]),
    ),
    rank: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'Ranking position\n\n**Removed** - no effect, use the edit server role positions route',
        }),
        t.Null(),
      ]),
    ),
    icon: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 128,
          description: 'Role icon\n\nProvide an Autumn attachment Id.',
        }),
        t.Null(),
      ]),
    ),
    remove: t.Optional(
      t.Array(FieldsRoleSchema, { description: 'Fields to remove from role object', default: [] }),
    ),
  },
  { description: 'New role information' },
)

export const DataSetServerRolePermissionSchema = t.Object(
  { permissions: OverrideSchema },
  { description: 'New role permissions' },
)

export const DataPermissionsValueSchema = t.Object(
  { permissions: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }) },
  { description: 'Data permissions Value - contains allow' },
)

export const EmojiParentSchema = t.Union(
  [
    t.Object({ type: t.Literal('Server'), id: t.String() }),
    t.Object({ type: t.Literal('Detached') }),
  ],
  { description: 'Parent Id of the emoji' },
)

export const EmojiSchema = t.Object(
  {
    _id: t.String({ description: 'Unique Id' }),
    parent: EmojiParentSchema,
    creator_id: t.String({ description: 'Uploader user id' }),
    name: t.String({ description: 'Emoji name' }),
    animated: t.Optional(t.Boolean({ description: 'Whether the emoji is animated' })),
    nsfw: t.Optional(t.Boolean({ description: 'Whether the emoji is marked as nsfw' })),
  },
  { description: 'Emoji' },
)

export const DataEditRoleRanksSchema = t.Object(
  { ranks: t.Array(t.String()) },
  { description: 'New role positions' },
)

export const PartialChannelSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    owner: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    icon: t.Optional(t.Union([FileSchema, t.Null()])),
    nsfw: t.Optional(t.Union([t.Boolean(), t.Null()])),
    active: t.Optional(t.Union([t.Boolean(), t.Null()])),
    permissions: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    role_permissions: t.Optional(t.Union([t.Record(t.String(), OverrideFieldSchema), t.Null()])),
    default_permissions: t.Optional(t.Union([OverrideFieldSchema, t.Null()])),
    last_message_id: t.Optional(t.Union([t.String(), t.Null()])),
    voice: t.Optional(t.Union([VoiceInformationSchema, t.Null()])),
    slowmode: t.Optional(
      t.Union([t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
  },
  { description: 'Partial representation of a channel' },
)

export const PartialMemberSchema = t.Object({
  id: t.Optional(t.Union([MemberCompositeKeySchema, t.Null()])),
  joined_at: t.Optional(t.Union([ISO8601TimestampSchema, t.Null()])),
  nickname: t.Optional(t.Union([t.String(), t.Null()])),
  pronouns: t.Optional(t.Union([t.String(), t.Null()])),
  avatar: t.Optional(t.Union([FileSchema, t.Null()])),
  roles: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  timeout: t.Optional(t.Union([ISO8601TimestampSchema, t.Null()])),
  can_publish: t.Optional(t.Union([t.Boolean(), t.Null()])),
  can_receive: t.Optional(t.Union([t.Boolean(), t.Null()])),
})

export const PartialServerSchema = t.Object({
  id: t.Optional(t.Union([t.String(), t.Null()])),
  owner: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  channels: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  categories: t.Optional(t.Union([t.Array(CategorySchema), t.Null()])),
  system_messages: t.Optional(t.Union([SystemMessageChannelsSchema, t.Null()])),
  roles: t.Optional(t.Union([t.Record(t.String(), RoleSchema), t.Null()])),
  default_permissions: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  icon: t.Optional(t.Union([FileSchema, t.Null()])),
  banner: t.Optional(t.Union([FileSchema, t.Null()])),
  flags: t.Optional(
    t.Union([t.Integer({ format: 'uint32', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  nsfw: t.Optional(t.Union([t.Boolean(), t.Null()])),
  analytics: t.Optional(t.Union([t.Boolean(), t.Null()])),
  discoverable: t.Optional(t.Union([t.Boolean(), t.Null()])),
  approximate_member_count: t.Optional(
    t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
})

export const PartialRoleSchema = t.Object({
  id: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  permissions: t.Optional(t.Union([OverrideFieldSchema, t.Null()])),
  colour: t.Optional(t.Union([t.String(), t.Null()])),
  hoist: t.Optional(t.Union([t.Boolean(), t.Null()])),
  rank: t.Optional(t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()])),
  icon: t.Optional(t.Union([FileSchema, t.Null()])),
  owner: t.Optional(t.Union([t.String(), t.Null()])),
})

export const PartialEmojiSchema = t.Object(
  { name: t.Optional(t.Union([t.String(), t.Null()])) },
  { description: 'Partial emoji representation' },
)

export const AuditLogEntryActionSchema = t.Union(
  [
    t.Object({ type: t.Literal('MessageDelete'), author: t.String(), channel: t.String() }),
    t.Object({
      type: t.Literal('MessageBulkDelete'),
      channel: t.String(),
      count: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    }),
    t.Object({
      type: t.Literal('MessagePin'),
      message: t.String(),
      author: t.String(),
      channel: t.String(),
    }),
    t.Object({
      type: t.Literal('MessageUnpin'),
      message: t.String(),
      author: t.String(),
      channel: t.String(),
    }),
    t.Object({ type: t.Literal('BanCreate'), user: t.String() }),
    t.Object({ type: t.Literal('BanDelete'), user: t.String() }),
    t.Object({ type: t.Literal('ChannelCreate'), channel: t.String(), name: t.String() }),
    t.Object({
      type: t.Literal('ChannelEdit'),
      channel: t.String(),
      before: PartialChannelSchema,
      after: PartialChannelSchema,
    }),
    t.Object({
      type: t.Literal('ChannelRolePermissionsEdit'),
      channel: t.String(),
      role: t.String(),
      permissions: OverrideSchema,
    }),
    t.Object({ type: t.Literal('ChannelDelete'), channel: t.String(), name: t.String() }),
    t.Object({
      type: t.Literal('MemberEdit'),
      user: t.String(),
      before: PartialMemberSchema,
      after: PartialMemberSchema,
    }),
    t.Object({ type: t.Literal('MemberKick'), user: t.String() }),
    t.Object({
      type: t.Literal('ServerEdit'),
      before: PartialServerSchema,
      after: PartialServerSchema,
    }),
    t.Object({
      type: t.Literal('RoleEdit'),
      role: t.String(),
      before: PartialRoleSchema,
      after: PartialRoleSchema,
    }),
    t.Object({ type: t.Literal('RoleCreate'), role: t.String(), name: t.String() }),
    t.Object({ type: t.Literal('RoleDelete'), role: t.String(), name: t.String() }),
    t.Object({
      type: t.Literal('RolesReorder'),
      before: t.Array(t.String()),
      after: t.Array(t.String()),
    }),
    t.Object({ type: t.Literal('InviteCreate'), invite: t.String(), channel: t.String() }),
    t.Object({ type: t.Literal('InviteDelete'), invite: t.String(), channel: t.String() }),
    t.Object({
      type: t.Literal('WebhookCreate'),
      webhook: t.String(),
      name: t.String(),
      channel: t.String(),
    }),
    t.Object({
      type: t.Literal('WebhookDelete'),
      webhook: t.String(),
      name: t.String(),
      channel: t.String(),
    }),
    t.Object({ type: t.Literal('EmojiCreate'), emoji: t.String(), name: t.String() }),
    t.Object({
      type: t.Literal('EmojiUpdate'),
      emoji: t.String(),
      before: PartialEmojiSchema,
      after: PartialEmojiSchema,
    }),
    t.Object({ type: t.Literal('EmojiDelete'), emoji: t.String(), name: t.String() }),
  ],
  { description: 'Indivual action stored on the audit log' },
)

export const AuditLogEntrySchema = t.Object(
  {
    _id: t.String({ description: 'Unique ID' }),
    server: t.String({ description: 'The server the entry happened in' }),
    reason: t.Optional(t.Union([t.String({ description: 'User provided reason' }), t.Null()])),
    user: t.String({ description: 'User who ran the action' }),
    target: t.Optional(
      t.Union([t.String({ description: 'User this action is targetting' }), t.Null()]),
    ),
    action: AuditLogEntryActionSchema,
  },
  { description: 'Audit log entry' },
)

export const AuditLogQueryResponseSchema = t.Object(
  {
    audit_logs: t.Array(AuditLogEntrySchema, { description: 'List of audit logs' }),
    users: t.Array(UserSchema, { description: 'List of users' }),
    members: t.Array(MemberSchema, { description: 'List of members' }),
  },
  { description: 'Response containing the audit log entries and the users involved' },
)

export const InviteResponseSchema = t.Union(
  [
    t.Object(
      {
        type: t.Literal('Server'),
        code: t.String({ description: 'Invite code' }),
        server_id: t.String({ description: 'Id of the server' }),
        server_name: t.String({ description: 'Name of the server' }),
        server_icon: t.Optional(t.Union([FileSchema, t.Null()])),
        server_banner: t.Optional(t.Union([FileSchema, t.Null()])),
        server_flags: t.Optional(
          t.Union([
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Enum of server flags',
            }),
            t.Null(),
          ]),
        ),
        channel_id: t.String({ description: 'Id of server channel' }),
        channel_name: t.String({ description: 'Name of server channel' }),
        channel_description: t.Optional(
          t.Union([t.String({ description: 'Description of server channel' }), t.Null()]),
        ),
        user_name: t.String({ description: 'Name of user who created the invite' }),
        user_avatar: t.Optional(t.Union([FileSchema, t.Null()])),
        member_count: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of members in this server',
        }),
      },
      { description: 'Server channel invite' },
    ),
    t.Object(
      {
        type: t.Literal('Group'),
        code: t.String({ description: 'Invite code' }),
        channel_id: t.String({ description: 'Id of group channel' }),
        channel_name: t.String({ description: 'Name of group channel' }),
        channel_description: t.Optional(
          t.Union([t.String({ description: 'Description of group channel' }), t.Null()]),
        ),
        user_name: t.String({ description: 'Name of user who created the invite' }),
        user_avatar: t.Optional(t.Union([FileSchema, t.Null()])),
      },
      { description: 'Group channel invite' },
    ),
  ],
  { description: 'Public invite response' },
)

export const InviteJoinResponseSchema = t.Union(
  [
    t.Object({
      type: t.Literal('Server'),
      channels: t.Array(ChannelSchema, { description: 'Channels in the server' }),
      server: ServerSchema,
    }),
    t.Object({
      type: t.Literal('Group'),
      channel: ChannelSchema,
      users: t.Array(UserSchema, { description: 'Members of this group' }),
    }),
  ],
  { description: 'Invite join response' },
)

export const DataCreateEmojiSchema = t.Object(
  {
    name: t.String({
      pattern: '^[a-z0-9_]+$',
      minLength: 1,
      maxLength: 32,
      description: 'Server name',
    }),
    parent: EmojiParentSchema,
    nsfw: t.Optional(t.Boolean({ description: 'Whether the emoji is mature', default: false })),
  },
  { description: 'Create a new emoji' },
)

export const DataEditEmojiSchema = t.Object(
  {
    name: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-z0-9_]+$',
          minLength: 1,
          maxLength: 32,
          description: 'Emoji name',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Edit emoji information' },
)

export const ContentReportReasonSchema = t.Union(
  [
    t.Literal('NoneSpecified', { description: 'No reason has been specified' }),
    t.Literal('Illegal', { description: 'Illegal content catch-all reason' }),
    t.Literal('IllegalGoods', {
      description: 'Selling or facilitating use of drugs or other illegal goods',
    }),
    t.Literal('IllegalExtortion', { description: 'Extortion or blackmail' }),
    t.Literal('IllegalPornography', { description: 'Revenge or child pornography' }),
    t.Literal('IllegalHacking', { description: 'Illegal hacking activity' }),
    t.Literal('ExtremeViolence', {
      description:
        'Extreme violence, gore, or animal cruelty With exception to violence potrayed in media / creative arts',
    }),
    t.Literal('PromotesHarm', { description: 'Content that promotes harm to others / self' }),
    t.Literal('UnsolicitedSpam', { description: 'Unsolicited advertisements' }),
    t.Literal('Raid', { description: 'This is a raid' }),
    t.Literal('SpamAbuse', { description: 'Spam or platform abuse' }),
    t.Literal('ScamsFraud', { description: 'Scams or fraud' }),
    t.Literal('Malware', { description: 'Distribution of malware or malicious links' }),
    t.Literal('Harassment', { description: 'Harassment or abuse targeted at another user' }),
  ],
  { description: 'Reason for reporting content (message or server)' },
)

export const UserReportReasonSchema = t.Union(
  [
    t.Literal('NoneSpecified', { description: 'No reason has been specified' }),
    t.Literal('UnsolicitedSpam', { description: 'Unsolicited advertisements' }),
    t.Literal('SpamAbuse', {
      description: 'User is sending spam or otherwise abusing the platform',
    }),
    t.Literal('InappropriateProfile', {
      description: "User's profile contains inappropriate content for a general audience",
    }),
    t.Literal('Impersonation', { description: 'User is impersonating another user' }),
    t.Literal('BanEvasion', { description: 'User is evading a ban' }),
    t.Literal('Underage', { description: 'User is not of minimum age to use the platform' }),
  ],
  { description: 'Reason for reporting a user' },
)

export const ReportedContentSchema = t.Union(
  [
    t.Object(
      {
        type: t.Literal('Message'),
        id: t.String({ description: 'ID of the message' }),
        report_reason: ContentReportReasonSchema,
      },
      { description: 'Report a message' },
    ),
    t.Object(
      {
        type: t.Literal('Server'),
        id: t.String({ description: 'ID of the server' }),
        report_reason: ContentReportReasonSchema,
      },
      { description: 'Report a server' },
    ),
    t.Object(
      {
        type: t.Literal('User'),
        id: t.String({ description: 'ID of the user' }),
        report_reason: UserReportReasonSchema,
        message_id: t.Optional(t.Union([t.String({ description: 'Message context' }), t.Null()])),
      },
      { description: 'Report a user' },
    ),
  ],
  { description: 'The content being reported' },
)

export const DataReportContentSchema = t.Object(
  {
    content: ReportedContentSchema,
    additional_context: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1000,
        description: 'Additional report description',
        default: '',
      }),
    ),
  },
  { title: 'Report Data' },
)

export const DataCreateAccountSchema = t.Object(
  {
    email: t.String({ description: 'Valid email address' }),
    password: t.String({ description: 'Password' }),
    invite: t.Optional(t.Union([t.String({ description: 'Invite code' }), t.Null()])),
    captcha: t.Optional(
      t.Union([t.String({ description: 'Captcha verification code' }), t.Null()]),
    ),
  },
  { title: 'Account Data' },
)

export const DataResendVerificationSchema = t.Object(
  {
    email: t.String({ description: 'Email associated with the account' }),
    captcha: t.Optional(
      t.Union([t.String({ description: 'Captcha verification code' }), t.Null()]),
    ),
  },
  { title: 'Resend Information' },
)

export const DataAccountDeletionSchema = t.Object(
  { token: t.String({ description: 'Deletion token' }) },
  { title: 'Account Deletion Token' },
)

export const AccountInfoSchema = t.Object({ _id: t.String(), email: t.String() })

export const DataChangePasswordSchema = t.Object(
  {
    password: t.String({ description: 'New password' }),
    current_password: t.String({ description: 'Current password' }),
  },
  { title: 'Change Data' },
)

export const DataChangeEmailSchema = t.Object(
  {
    email: t.String({ description: 'Valid email address' }),
    current_password: t.String({ description: 'Current password' }),
  },
  { title: 'Change Email Data' },
)

export const MFATicketSchema = t.Object({
  _id: t.String({ description: 'Unique Id' }),
  account_id: t.String({ description: 'Account Id' }),
  token: t.String({ description: 'Unique Token' }),
  validated: t.Boolean({
    description: 'Whether this ticket has been validated (can be used for account actions)',
  }),
  authorised: t.Boolean({
    description: 'Whether this ticket is authorised (can be used to log a user in)',
  }),
  last_totp_code: t.Optional(
    t.Union([t.String({ description: 'TOTP code at time of ticket creation' }), t.Null()]),
  ),
})

export const ResponseVerifySchema = t.Union([t.Null(), t.Object({ ticket: MFATicketSchema })])

export const DataPasswordResetSchema = t.Object(
  {
    token: t.String({ description: 'Reset token' }),
    password: t.String({ description: 'New password' }),
    remove_sessions: t.Optional(
      t.Boolean({ description: 'Whether to logout all sessions', default: false }),
    ),
  },
  { title: 'Password Reset' },
)

export const DataSendPasswordResetSchema = t.Object(
  {
    email: t.String({ description: 'Email associated with the account' }),
    captcha: t.Optional(
      t.Union([t.String({ description: 'Captcha verification code' }), t.Null()]),
    ),
  },
  { title: 'Reset Information' },
)

export const WebPushSubscriptionSchema = t.Object(
  { endpoint: t.String(), p256dh: t.String(), auth: t.String() },
  { description: 'Web Push subscription' },
)

export const MFAMethodSchema = t.UnionEnum(['Password', 'Recovery', 'Totp'], { default: undefined })

export const ResponseLoginSchema = t.Union([
  t.Object({
    result: t.Literal('Success'),
    _id: t.String({ description: 'Unique Id' }),
    user_id: t.String({ description: 'User Id' }),
    token: t.String({ description: 'Session token' }),
    name: t.String({ description: 'Display name' }),
    last_seen: ISO8601TimestampSchema,
    origin: t.Optional(
      t.Union([t.String({ description: 'Where the session is originating from' }), t.Null()]),
    ),
    subscription: t.Optional(t.Union([WebPushSubscriptionSchema, t.Null()])),
  }),
  t.Object({
    result: t.Literal('MFA'),
    ticket: t.String(),
    allowed_methods: t.Array(MFAMethodSchema),
  }),
  t.Object({ result: t.Literal('Disabled'), user_id: t.String() }),
])

export const MFAResponseSchema = t.Union(
  [
    t.Object({ password: t.String() }),
    t.Object({ recovery_code: t.String() }),
    t.Object({ totp_code: t.String() }),
  ],
  { description: 'MFA response' },
)

export const DataLoginSchema = t.Union(
  [
    t.Object({
      email: t.String({ description: 'Email' }),
      password: t.String({ description: 'Password' }),
      friendly_name: t.Optional(
        t.Union([t.String({ description: 'Friendly name used for the session' }), t.Null()]),
      ),
    }),
    t.Object({
      mfa_ticket: t.String({
        description: 'Unvalidated or authorised MFA ticket\n\nUsed to resolve the correct account',
      }),
      mfa_response: t.Optional(t.Union([MFAResponseSchema, t.Null()])),
      friendly_name: t.Optional(
        t.Union([t.String({ description: 'Friendly name used for the session' }), t.Null()]),
      ),
    }),
  ],
  { title: 'Login Data' },
)

export const SessionInfoSchema = t.Object({ _id: t.String(), name: t.String() })

export const DataEditSessionSchema = t.Object(
  { friendly_name: t.String({ description: 'Session friendly name' }) },
  { title: 'Edit Data' },
)

export const MultiFactorStatusSchema = t.Object({
  email_otp: t.Optional(t.Boolean()),
  trusted_handover: t.Optional(t.Boolean()),
  email_mfa: t.Optional(t.Boolean()),
  totp_mfa: t.Optional(t.Boolean()),
  security_key_mfa: t.Optional(t.Boolean()),
  recovery_active: t.Optional(t.Boolean()),
})

export const ResponseTotpSecretSchema = t.Object({ secret: t.String() }, { title: 'Totp Secret' })

export const DataHelloSchema = t.Object(
  { onboarding: t.Boolean({ description: 'Whether onboarding is required' }) },
  { title: 'Onboarding Status' },
)

export const DataOnboardSchema = t.Object(
  {
    username: t.String({
      pattern: '^(\\p{L}|[\\d_.-])+$',
      minLength: 2,
      maxLength: 32,
      description: 'New username which will be used to identify the user on the platform',
    }),
  },
  { title: 'New User Data' },
)

export const OptionsFetchSettingsSchema = t.Object(
  { keys: t.Array(t.String(), { description: 'Keys to fetch' }) },
  { description: 'Options for fetching settings' },
)

export const ChannelCompositeKeySchema = t.Object(
  { channel: t.String({ description: 'Channel Id' }), user: t.String({ description: 'User Id' }) },
  { description: 'Composite primary key consisting of channel and user id' },
)

export const ChannelUnreadSchema = t.Object(
  {
    _id: ChannelCompositeKeySchema,
    last_id: t.Optional(
      t.Union([
        t.String({ description: 'Id of the last message read in this channel by a user' }),
        t.Null(),
      ]),
    ),
    mentions: t.Optional(
      t.Array(t.String(), { description: 'Array of message ids that mention the user' }),
    ),
  },
  { description: 'Channel Unread' },
)

export const FieldsWebhookSchema = t.Literal('Avatar', {
  description: 'Optional fields on webhook object',
})

export const DataEditWebhookSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 32, description: 'Webhook name' }), t.Null()]),
    ),
    avatar: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 128, description: 'Avatar ID' }), t.Null()]),
    ),
    permissions: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Webhook permissions',
        }),
        t.Null(),
      ]),
    ),
    remove: t.Optional(
      t.Array(FieldsWebhookSchema, { description: 'Fields to remove from webhook', default: [] }),
    ),
  },
  { description: 'New webhook information' },
)

export const ResponseWebhookSchema = t.Object(
  {
    id: t.String({ description: 'Webhook Id' }),
    name: t.String({ description: 'Webhook name' }),
    avatar: t.Optional(t.Union([t.String({ description: 'Avatar ID' }), t.Null()])),
    channel_id: t.String({ description: 'The channel this webhook belongs to' }),
    permissions: t.Integer({
      format: 'uint64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The permissions for the webhook',
    }),
  },
  { description: 'Webhook information' },
)
