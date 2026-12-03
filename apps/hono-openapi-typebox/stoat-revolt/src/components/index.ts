import { Type, type Static } from 'typebox'

export const CaptchaFeatureSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether captcha is enabled' }),
    key: Type.String({ description: 'Client key used for solving captcha' }),
  },
  { ref: 'CaptchaFeature' },
)

export type CaptchaFeature = Static<typeof CaptchaFeatureSchema>

export const FeatureSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether the service is enabled' }),
    url: Type.String({ description: 'URL pointing to the service' }),
  },
  { ref: 'Feature' },
)

export type Feature = Static<typeof FeatureSchema>

export const VoiceNodeSchema = Type.Object(
  { name: Type.String(), lat: Type.Number(), lon: Type.Number(), public_url: Type.String() },
  { ref: 'VoiceNode' },
)

export type VoiceNode = Static<typeof VoiceNodeSchema>

export const VoiceFeatureSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether voice is enabled' }),
    nodes: Type.Array(VoiceNodeSchema, { description: 'All livekit nodes' }),
  },
  { ref: 'VoiceFeature' },
)

export type VoiceFeature = Static<typeof VoiceFeatureSchema>

export const GlobalLimitsSchema = Type.Object(
  {
    group_size: Type.Integer({ description: 'max group size' }),
    message_embeds: Type.Integer({ description: 'max message embeds' }),
    message_replies: Type.Integer({ description: 'max replies' }),
    message_reactions: Type.Integer({ description: 'max reactions per message' }),
    server_emoji: Type.Integer({ description: 'max server emoji' }),
    server_roles: Type.Integer({ description: 'max server roles' }),
    server_channels: Type.Integer({ description: 'max server channels' }),
    body_limit_size: Type.Integer(),
    restrict_server_creation: Type.Array(Type.String(), {
      description:
        'restrict server creation to these users. if blank, all users can create servers',
    }),
    new_user_hours: Type.Integer({ description: 'New user hours' }),
    max_invite_duration_days: Type.Integer({
      description: 'Number of days after creation before an invite expires',
    }),
  },
  { ref: 'GlobalLimits' },
)

export type GlobalLimits = Static<typeof GlobalLimitsSchema>

export const UserLimitsSchema = Type.Object(
  {
    outgoing_friend_requests: Type.Integer({ description: 'Max Outgoing Friend Requests' }),
    bots: Type.Integer({ description: 'Max Owned Bots' }),
    message_length: Type.Integer({ description: 'Max message content length' }),
    message_attachments: Type.Integer({ description: 'max message attachments' }),
    servers: Type.Integer({ description: 'max servers' }),
    voice_quality: Type.Integer({ description: 'max audio quality' }),
    video: Type.Boolean({ description: 'video streaming enabled' }),
    video_resolution: Type.Array(Type.Integer(), {
      minItems: 2,
      maxItems: 2,
      description: 'max video resolution (vertical, horizontal)',
    }),
    video_aspect_ratio: Type.Array(Type.Number(), {
      minItems: 2,
      maxItems: 2,
      description: 'min/max aspect ratios',
    }),
    file_upload_size_limits: Type.Record(Type.String(), Type.Integer({ minimum: 0 })),
  },
  { ref: 'UserLimits' },
)

export type UserLimits = Static<typeof UserLimitsSchema>

export const LimitsConfigSchema = Type.Object(
  { global: GlobalLimitsSchema, new_user: UserLimitsSchema, default: UserLimitsSchema },
  { ref: 'LimitsConfig' },
)

export type LimitsConfig = Static<typeof LimitsConfigSchema>

export const LegalLinksSchema = Type.Object(
  {
    terms_of_service: Type.String({ description: 'Terms of Service URL' }),
    privacy_policy: Type.String({ description: 'Privacy Policy URL' }),
    guidelines: Type.String({ description: 'Guidelines URL' }),
  },
  { ref: 'LegalLinks' },
)

export type LegalLinks = Static<typeof LegalLinksSchema>

export const RevoltFeaturesSchema = Type.Object(
  {
    captcha: CaptchaFeatureSchema,
    email: Type.Boolean({ description: 'Whether email verification is enabled' }),
    invite_only: Type.Boolean({ description: 'Whether this server is invite only' }),
    autumn: FeatureSchema,
    january: FeatureSchema,
    livekit: VoiceFeatureSchema,
    limits: LimitsConfigSchema,
    legal_links: LegalLinksSchema,
    assets: Type.String({ description: 'Asset link' }),
  },
  { ref: 'RevoltFeatures' },
)

export type RevoltFeatures = Static<typeof RevoltFeaturesSchema>

export const RevoltConfigSchema = Type.Object(
  {
    stoat: Type.String({ description: 'Stoat API Version' }),
    revolt: Type.String(),
    features: RevoltFeaturesSchema,
    ws: Type.String({ description: 'WebSocket URL' }),
    app: Type.String({ description: 'URL pointing to the client serving this node' }),
    vapid: Type.String({ description: 'Web Push VAPID public key' }),
  },
  { ref: 'RevoltConfig' },
)

export type RevoltConfig = Static<typeof RevoltConfigSchema>

export const ErrorSchema = Type.Union(
  [
    Type.Object(
      { type: Type.Literal('LabelMe') },
      { description: 'This error was not labeled :(' },
    ),
    Type.Object({
      type: Type.Literal('ContactSupport'),
      locale: Type.String(),
      msg: Type.String(),
    }),
    Type.Object({ type: Type.Literal('AlreadyOnboarded') }),
    Type.Object({ type: Type.Literal('UsernameTaken') }),
    Type.Object({ type: Type.Literal('InvalidUsername') }),
    Type.Object({ type: Type.Literal('DiscriminatorChangeRatelimited') }),
    Type.Object({ type: Type.Literal('UnknownUser') }),
    Type.Object({ type: Type.Literal('AlreadyFriends') }),
    Type.Object({ type: Type.Literal('AlreadySentRequest') }),
    Type.Object({ type: Type.Literal('Blocked') }),
    Type.Object({ type: Type.Literal('BlockedByOther') }),
    Type.Object({ type: Type.Literal('NotFriends') }),
    Type.Object({
      type: Type.Literal('TooManyPendingFriendRequests'),
      max: Type.Integer({ minimum: 0 }),
    }),
    Type.Object({ type: Type.Literal('UnknownChannel') }),
    Type.Object({ type: Type.Literal('UnknownAttachment') }),
    Type.Object({ type: Type.Literal('UnknownMessage') }),
    Type.Object({ type: Type.Literal('CannotDeleteMessage') }),
    Type.Object({ type: Type.Literal('CannotEditMessage') }),
    Type.Object({ type: Type.Literal('CannotJoinCall') }),
    Type.Object({ type: Type.Literal('TooManyAttachments'), max: Type.Integer({ minimum: 0 }) }),
    Type.Object({ type: Type.Literal('TooManyEmbeds'), max: Type.Integer({ minimum: 0 }) }),
    Type.Object({ type: Type.Literal('TooManyReplies'), max: Type.Integer({ minimum: 0 }) }),
    Type.Object({ type: Type.Literal('TooManyChannels'), max: Type.Integer({ minimum: 0 }) }),
    Type.Object({ type: Type.Literal('EmptyMessage') }),
    Type.Object({ type: Type.Literal('PayloadTooLarge') }),
    Type.Object({ type: Type.Literal('CannotRemoveYourself') }),
    Type.Object({ type: Type.Literal('GroupTooLarge'), max: Type.Integer({ minimum: 0 }) }),
    Type.Object({ type: Type.Literal('AlreadyInGroup') }),
    Type.Object({ type: Type.Literal('NotInGroup') }),
    Type.Object({ type: Type.Literal('AlreadyPinned') }),
    Type.Object({ type: Type.Literal('NotPinned') }),
    Type.Object({ type: Type.Literal('InSlowmode'), retry_after: Type.Integer({ minimum: 0 }) }),
    Type.Object({ type: Type.Literal('CantCreateServers') }),
    Type.Object({ type: Type.Literal('UnknownServer') }),
    Type.Object({ type: Type.Literal('InvalidRole') }),
    Type.Object({ type: Type.Literal('Banned') }),
    Type.Object({ type: Type.Literal('TooManyServers'), max: Type.Integer({ minimum: 0 }) }),
    Type.Object({ type: Type.Literal('TooManyEmoji'), max: Type.Integer({ minimum: 0 }) }),
    Type.Object({ type: Type.Literal('TooManyRoles'), max: Type.Integer({ minimum: 0 }) }),
    Type.Object({ type: Type.Literal('AlreadyInServer') }),
    Type.Object({ type: Type.Literal('CannotTimeoutYourself') }),
    Type.Object({ type: Type.Literal('ReachedMaximumBots') }),
    Type.Object({ type: Type.Literal('IsBot') }),
    Type.Object({ type: Type.Literal('IsNotBot') }),
    Type.Object({ type: Type.Literal('BotIsPrivate') }),
    Type.Object({ type: Type.Literal('CannotReportYourself') }),
    Type.Object({ type: Type.Literal('MissingPermission'), permission: Type.String() }),
    Type.Object({ type: Type.Literal('MissingUserPermission'), permission: Type.String() }),
    Type.Object({ type: Type.Literal('NotElevated') }),
    Type.Object({ type: Type.Literal('NotPrivileged') }),
    Type.Object({ type: Type.Literal('CannotGiveMissingPermissions') }),
    Type.Object({ type: Type.Literal('NotOwner') }),
    Type.Object({ type: Type.Literal('IsElevated') }),
    Type.Object({ type: Type.Literal('CannotRemoveOwnChannelView') }),
    Type.Object({
      type: Type.Literal('DatabaseError'),
      operation: Type.String(),
      collection: Type.String(),
    }),
    Type.Object({ type: Type.Literal('InternalError') }),
    Type.Object({ type: Type.Literal('InvalidOperation') }),
    Type.Object({ type: Type.Literal('InvalidCredentials') }),
    Type.Object({ type: Type.Literal('InvalidProperty') }),
    Type.Object({ type: Type.Literal('InvalidSession') }),
    Type.Object({ type: Type.Literal('InvalidFlagValue') }),
    Type.Object({ type: Type.Literal('NotAuthenticated') }),
    Type.Object({ type: Type.Literal('DuplicateNonce') }),
    Type.Object({ type: Type.Literal('NotFound') }),
    Type.Object({ type: Type.Literal('NoEffect') }),
    Type.Object({ type: Type.Literal('FailedValidation'), error: Type.String() }),
    Type.Object({ type: Type.Literal('HeaderTooLarge') }),
    Type.Object({ type: Type.Literal('OperationFailed') }),
    Type.Object({ type: Type.Literal('IncorrectData'), with: Type.String() }),
    Type.Object({ type: Type.Literal('LiveKitUnavailable') }),
    Type.Object({ type: Type.Literal('NotAVoiceChannel') }),
    Type.Object({ type: Type.Literal('AlreadyConnected') }),
    Type.Object({ type: Type.Literal('NotConnected') }),
    Type.Object({ type: Type.Literal('UnknownNode') }),
    Type.Object({ type: Type.Literal('ProxyError') }),
    Type.Object({ type: Type.Literal('FileTooSmall') }),
    Type.Object({ type: Type.Literal('FileTooLarge'), max: Type.Integer({ minimum: 0 }) }),
    Type.Object({ type: Type.Literal('FileTypeNotAllowed') }),
    Type.Object({ type: Type.Literal('ImageProcessingFailed') }),
    Type.Object({ type: Type.Literal('ImageResolutionNotAllowed') }),
    Type.Object({ type: Type.Literal('NoEmbedData') }),
    Type.Object({ type: Type.Literal('VosoUnavailable') }),
    Type.Object({ type: Type.Literal('FeatureDisabled'), feature: Type.String() }),
    Type.Object({ type: Type.Literal('RenderFail') }),
    Type.Object({ type: Type.Literal('MissingHeaders') }),
    Type.Object({ type: Type.Literal('CaptchaFailed') }),
    Type.Object({ type: Type.Literal('BlockedByShield') }),
    Type.Object({ type: Type.Literal('UnverifiedAccount') }),
    Type.Object({ type: Type.Literal('EmailFailed') }),
    Type.Object({ type: Type.Literal('InvalidToken') }),
    Type.Object({ type: Type.Literal('MissingInvite') }),
    Type.Object({ type: Type.Literal('InvalidInvite') }),
    Type.Object({ type: Type.Literal('CompromisedPassword') }),
    Type.Object({ type: Type.Literal('ShortPassword') }),
    Type.Object({ type: Type.Literal('Blacklisted') }),
    Type.Object({ type: Type.Literal('LockedOut') }),
    Type.Object({ type: Type.Literal('TotpAlreadyEnabled') }),
    Type.Object({ type: Type.Literal('DisallowedMFAMethod') }),
  ],
  { ref: 'Error', description: 'Error information' },
)

export type Error = Static<typeof ErrorSchema>

export const MetadataSchema = Type.Union(
  [
    Type.Object(
      { type: Type.Literal('File') },
      { description: 'File is just a generic uncategorised file' },
    ),
    Type.Object(
      { type: Type.Literal('Text') },
      { description: 'File contains textual data and should be displayed as such' },
    ),
    Type.Object(
      {
        type: Type.Literal('Image'),
        width: Type.Integer({ minimum: 0 }),
        height: Type.Integer({ minimum: 0 }),
        thumbhash: Type.Optional(
          Type.Union([Type.Array(Type.Integer({ minimum: 0 })), Type.Null()]),
        ),
        animated: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
      },
      { description: 'File is an image with specific dimensions, and may be animated' },
    ),
    Type.Object(
      {
        type: Type.Literal('Video'),
        width: Type.Integer({ minimum: 0 }),
        height: Type.Integer({ minimum: 0 }),
      },
      { description: 'File is a video with specific dimensions' },
    ),
    Type.Object({ type: Type.Literal('Audio') }, { description: 'File is audio' }),
  ],
  { ref: 'Metadata', description: 'Metadata associated with a file' },
)

export type Metadata = Static<typeof MetadataSchema>

export const FileSchema = Type.Object(
  {
    _id: Type.String({ description: 'Unique Id' }),
    tag: Type.String({ description: 'Tag / bucket this file was uploaded to' }),
    filename: Type.String({ description: 'Original filename' }),
    metadata: MetadataSchema,
    content_type: Type.String({ description: 'Raw content type of this file' }),
    size: Type.Integer({ description: 'Size of this file (in bytes)' }),
    deleted: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Whether this file was deleted' }), Type.Null()]),
    ),
    reported: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Whether this file was reported' }), Type.Null()]),
    ),
    message_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    user_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    server_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    object_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Id of the object this file is associated with' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'File', description: 'File' },
)

export type File = Static<typeof FileSchema>

export const RelationshipStatusSchema = Type.Union(
  [
    Type.Literal('None', { description: 'No relationship with other user' }),
    Type.Literal('User', { description: 'Other user is us' }),
    Type.Literal('Friend', { description: 'Friends with the other user' }),
    Type.Literal('Outgoing', { description: 'Pending friend request to user' }),
    Type.Literal('Incoming', { description: 'Incoming friend request from user' }),
    Type.Literal('Blocked', { description: 'Blocked this user' }),
    Type.Literal('BlockedOther', { description: 'Blocked by this user' }),
  ],
  {
    ref: 'RelationshipStatus',
    description: "User's relationship with another user (or themselves)",
  },
)

export type RelationshipStatus = Static<typeof RelationshipStatusSchema>

export const RelationshipSchema = Type.Object(
  { _id: Type.String({ description: "Other user's Id" }), status: RelationshipStatusSchema },
  {
    ref: 'Relationship',
    description: 'Relationship entry indicating current status with other user',
  },
)

export type Relationship = Static<typeof RelationshipSchema>

export const PresenceSchema = Type.Union(
  [
    Type.Literal('Online', { description: 'User is online' }),
    Type.Literal('Idle', { description: 'User is not currently available' }),
    Type.Literal('Focus', { description: 'User is focusing / will only receive mentions' }),
    Type.Literal('Busy', { description: 'User is busy / will not receive any notifications' }),
    Type.Literal('Invisible', { description: 'User appears to be offline' }),
  ],
  { ref: 'Presence', description: 'Presence status' },
)

export type Presence = Static<typeof PresenceSchema>

export const UserStatusSchema = Type.Object(
  {
    text: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 128, description: 'Custom status text' }),
        Type.Null(),
      ]),
    ),
    presence: Type.Optional(Type.Union([PresenceSchema, Type.Null()])),
  },
  { ref: 'UserStatus', description: "User's active status" },
)

export type UserStatus = Static<typeof UserStatusSchema>

export const BotInformationSchema = Type.Object(
  { owner: Type.String({ description: 'Id of the owner of this bot' }) },
  { ref: 'BotInformation', description: 'Bot information for if the user is a bot' },
)

export type BotInformation = Static<typeof BotInformationSchema>

export const UserSchema = Type.Object(
  {
    _id: Type.String({ description: 'Unique Id' }),
    username: Type.String({ description: 'Username' }),
    discriminator: Type.String({ description: 'Discriminator' }),
    display_name: Type.Optional(
      Type.Union([Type.String({ description: 'Display name' }), Type.Null()]),
    ),
    pronouns: Type.Optional(
      Type.Union([Type.String({ description: "User's pronouns" }), Type.Null()]),
    ),
    avatar: Type.Optional(Type.Union([FileSchema, Type.Null()])),
    relations: Type.Optional(
      Type.Array(RelationshipSchema, { description: 'Relationships with other users' }),
    ),
    badges: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Bitfield of user badges\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.UserBadges.html',
      }),
    ),
    status: Type.Optional(Type.Union([UserStatusSchema, Type.Null()])),
    flags: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Enum of user flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.UserFlags.html',
      }),
    ),
    privileged: Type.Optional(Type.Boolean({ description: 'Whether this user is privileged' })),
    bot: Type.Optional(Type.Union([BotInformationSchema, Type.Null()])),
    relationship: RelationshipStatusSchema,
    online: Type.Boolean({ description: 'Whether this user is currently online' }),
  },
  { ref: 'User', description: 'User' },
)

export type User = Static<typeof UserSchema>

export const IdSchema = Type.String({ ref: 'Id' })

export type Id = Static<typeof IdSchema>

export const FlagResponseSchema = Type.Object(
  { flags: Type.Integer({ description: 'Flags' }) },
  { ref: 'FlagResponse', description: 'User flag reponse' },
)

export type FlagResponse = Static<typeof FlagResponseSchema>

export const DataUserProfileSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 2000,
          description: 'Text to set as user profile description',
        }),
        Type.Null(),
      ]),
    ),
    background: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 128, description: 'Attachment Id for background' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DataUserProfile', description: 'New user profile data' },
)

export type DataUserProfile = Static<typeof DataUserProfileSchema>

export const FieldsUserSchema = Type.Union(
  [
    Type.Union([
      Type.Literal('Avatar'),
      Type.Literal('StatusText'),
      Type.Literal('StatusPresence'),
      Type.Literal('ProfileContent'),
      Type.Literal('ProfileBackground'),
      Type.Literal('DisplayName'),
      Type.Literal('Pronouns'),
    ]),
    Type.Literal('Internal', { description: 'Internal field, ignore this.' }),
  ],
  { ref: 'FieldsUser', description: 'Optional fields on user object' },
)

export type FieldsUser = Static<typeof FieldsUserSchema>

export const DataEditUserSchema = Type.Object(
  {
    display_name: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[^\\u200B\\n\\r]+$',
          minLength: 2,
          maxLength: 32,
          description: 'New display name',
        }),
        Type.Null(),
      ]),
    ),
    pronouns: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 24, description: 'New pronouns' }),
        Type.Null(),
      ]),
    ),
    avatar: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 128, description: 'Attachment Id for avatar' }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(Type.Union([UserStatusSchema, Type.Null()])),
    profile: Type.Optional(Type.Union([DataUserProfileSchema, Type.Null()])),
    badges: Type.Optional(
      Type.Union([Type.Integer({ description: 'Bitfield of user badges' }), Type.Null()]),
    ),
    flags: Type.Optional(
      Type.Union([Type.Integer({ description: 'Enum of user flags' }), Type.Null()]),
    ),
    remove: Type.Optional(
      Type.Array(FieldsUserSchema, {
        description: 'Fields to remove from user object',
        default: [],
      }),
    ),
  },
  { ref: 'DataEditUser', description: 'New user information' },
)

export type DataEditUser = Static<typeof DataEditUserSchema>

export const DataChangeUsernameSchema = Type.Object(
  {
    username: Type.String({
      pattern: '^(\\p{L}|[\\d_.-])+$',
      minLength: 2,
      maxLength: 32,
      description: 'New username',
    }),
    password: Type.String({
      minLength: 8,
      maxLength: 1024,
      description: 'Current account password',
    }),
  },
  { ref: 'DataChangeUsername' },
)

export type DataChangeUsername = Static<typeof DataChangeUsernameSchema>

export const UserProfileSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 2000,
          description: "Text content on user's profile",
        }),
        Type.Null(),
      ]),
    ),
    background: Type.Optional(Type.Union([FileSchema, Type.Null()])),
  },
  { ref: 'UserProfile', description: "User's profile" },
)

export type UserProfile = Static<typeof UserProfileSchema>

export const OverrideFieldSchema = Type.Object(
  {
    a: Type.Integer({ description: 'Allow bit flags' }),
    d: Type.Integer({ description: 'Disallow bit flags' }),
  },
  {
    ref: 'OverrideField',
    description:
      'Representation of a single permission override as it appears on models and in the database',
  },
)

export type OverrideField = Static<typeof OverrideFieldSchema>

export const VoiceInformationSchema = Type.Object(
  {
    max_users: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Maximium amount of users allowed in the voice channel at once',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'VoiceInformation', description: 'Voice information for a channel' },
)

export type VoiceInformation = Static<typeof VoiceInformationSchema>

export const ChannelSchema = Type.Union(
  [
    Type.Object(
      {
        channel_type: Type.Literal('SavedMessages'),
        _id: Type.String({ description: 'Unique Id' }),
        user: Type.String({ description: 'Id of the user this channel belongs to' }),
      },
      { description: 'Personal "Saved Notes" channel which allows users to save messages' },
    ),
    Type.Object(
      {
        channel_type: Type.Literal('DirectMessage'),
        _id: Type.String({ description: 'Unique Id' }),
        active: Type.Boolean({
          description: 'Whether this direct message channel is currently open on both sides',
        }),
        recipients: Type.Array(Type.String(), {
          description: '2-tuple of user ids participating in direct message',
        }),
        last_message_id: Type.Optional(
          Type.Union([
            Type.String({ description: 'Id of the last message sent in this channel' }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'Direct message channel between two users' },
    ),
    Type.Object(
      {
        channel_type: Type.Literal('Group'),
        _id: Type.String({ description: 'Unique Id' }),
        name: Type.String({ description: 'Display name of the channel' }),
        owner: Type.String({ description: 'User id of the owner of the group' }),
        description: Type.Optional(
          Type.Union([Type.String({ description: 'Channel description' }), Type.Null()]),
        ),
        recipients: Type.Array(Type.String(), {
          description: 'Array of user ids participating in channel',
        }),
        icon: Type.Optional(Type.Union([FileSchema, Type.Null()])),
        last_message_id: Type.Optional(
          Type.Union([
            Type.String({ description: 'Id of the last message sent in this channel' }),
            Type.Null(),
          ]),
        ),
        permissions: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                'Permissions assigned to members of this group (does not apply to the owner of the group)',
            }),
            Type.Null(),
          ]),
        ),
        nsfw: Type.Optional(
          Type.Boolean({ description: 'Whether this group is marked as not safe for work' }),
        ),
      },
      { description: 'Group channel between 1 or more participants' },
    ),
    Type.Object(
      {
        channel_type: Type.Literal('TextChannel'),
        _id: Type.String({ description: 'Unique Id' }),
        server: Type.String({ description: 'Id of the server this channel belongs to' }),
        name: Type.String({ description: 'Display name of the channel' }),
        description: Type.Optional(
          Type.Union([Type.String({ description: 'Channel description' }), Type.Null()]),
        ),
        icon: Type.Optional(Type.Union([FileSchema, Type.Null()])),
        last_message_id: Type.Optional(
          Type.Union([
            Type.String({ description: 'Id of the last message sent in this channel' }),
            Type.Null(),
          ]),
        ),
        default_permissions: Type.Optional(Type.Union([OverrideFieldSchema, Type.Null()])),
        role_permissions: Type.Optional(
          Type.Record(Type.String(), OverrideFieldSchema, {
            description: 'Permissions assigned based on role to this channel',
          }),
        ),
        nsfw: Type.Optional(
          Type.Boolean({ description: 'Whether this channel is marked as not safe for work' }),
        ),
        voice: Type.Optional(Type.Union([VoiceInformationSchema, Type.Null()])),
        slowmode: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: 0, description: "The channel's slowmode delay in seconds" }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'Text channel belonging to a server' },
    ),
  ],
  { ref: 'Channel', description: 'Channel' },
)

export type Channel = Static<typeof ChannelSchema>

export const MutualResponseSchema = Type.Object(
  {
    users: Type.Array(Type.String(), {
      description: 'Array of mutual user IDs that both users are friends with',
    }),
    servers: Type.Array(Type.String(), {
      description: 'Array of mutual server IDs that both users are in',
    }),
    channels: Type.Array(Type.String(), {
      description: 'Array of mutual group and dm IDs that both users are in',
    }),
  },
  { ref: 'MutualResponse', description: 'Mutual friends, servers, groups and DMs response' },
)

export type MutualResponse = Static<typeof MutualResponseSchema>

export const DataSendFriendRequestSchema = Type.Object(
  { username: Type.String({ description: 'Username and discriminator combo separated by #' }) },
  { ref: 'DataSendFriendRequest', description: 'User lookup information' },
)

export type DataSendFriendRequest = Static<typeof DataSendFriendRequestSchema>

export const BotWithUserResponseSchema = Type.Object(
  {
    user: UserSchema,
    _id: Type.String({ description: 'Bot Id' }),
    owner: Type.String({ description: 'User Id of the bot owner' }),
    token: Type.String({ description: 'Token used to authenticate requests for this bot' }),
    public: Type.Boolean({ description: 'Whether the bot is public (may be invited by anyone)' }),
    default_permissions: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The permissions the bot will ask to have upon being invited to a server,',
        }),
        Type.Null(),
      ]),
    ),
    analytics: Type.Optional(Type.Boolean({ description: 'Whether to enable analytics' })),
    discoverable: Type.Optional(
      Type.Boolean({ description: 'Whether this bot should be publicly discoverable' }),
    ),
    interactions_url: Type.Optional(
      Type.String({ description: 'Reserved; URL for handling interactions' }),
    ),
    terms_of_service_url: Type.Optional(Type.String({ description: 'URL for terms of service' })),
    privacy_policy_url: Type.Optional(Type.String({ description: 'URL for privacy policy' })),
    flags: Type.Optional(Type.Integer({ minimum: 0, description: 'Enum of bot flags' })),
  },
  { ref: 'BotWithUserResponse', description: 'Bot with user response' },
)

export type BotWithUserResponse = Static<typeof BotWithUserResponseSchema>

export const DataCreateBotSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^(\\p{L}|[\\d_.-])+$',
      minLength: 2,
      maxLength: 32,
      description: 'Bot username',
    }),
  },
  { ref: 'DataCreateBot', description: 'Bot Details' },
)

export type DataCreateBot = Static<typeof DataCreateBotSchema>

export const InviteBotDestinationSchema = Type.Union(
  [
    Type.Object(
      { server: Type.String({ description: 'Server Id' }) },
      { description: 'Invite to a server' },
    ),
    Type.Object(
      { group: Type.String({ description: 'Group Id' }) },
      { description: 'Invite to a group' },
    ),
  ],
  { ref: 'InviteBotDestination', description: 'Where we are inviting a bot to' },
)

export type InviteBotDestination = Static<typeof InviteBotDestinationSchema>

export const PublicBotSchema = Type.Object(
  {
    _id: Type.String({ description: 'Bot Id' }),
    username: Type.String({ description: 'Bot Username' }),
    avatar: Type.Optional(Type.String({ description: 'Profile Avatar' })),
    description: Type.Optional(Type.String({ description: 'Profile Description' })),
    privacy_policy_url: Type.Optional(Type.String({ description: 'URL for privacy policy' })),
    terms_of_service_url: Type.Optional(Type.String({ description: 'URL for terms of service' })),
    default_permissions: Type.Optional(
      Type.Union([Type.Integer({ description: 'Permissions the bot will ask for' }), Type.Null()]),
    ),
  },
  { ref: 'PublicBot', description: 'Public Bot' },
)

export type PublicBot = Static<typeof PublicBotSchema>

export const BotSchema = Type.Object(
  {
    _id: Type.String({ description: 'Bot Id' }),
    owner: Type.String({ description: 'User Id of the bot owner' }),
    token: Type.String({ description: 'Token used to authenticate requests for this bot' }),
    public: Type.Boolean({ description: 'Whether the bot is public (may be invited by anyone)' }),
    default_permissions: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The permissions the bot will ask to have upon being invited to a server,',
        }),
        Type.Null(),
      ]),
    ),
    analytics: Type.Optional(Type.Boolean({ description: 'Whether to enable analytics' })),
    discoverable: Type.Optional(
      Type.Boolean({ description: 'Whether this bot should be publicly discoverable' }),
    ),
    interactions_url: Type.Optional(
      Type.String({ description: 'Reserved; URL for handling interactions' }),
    ),
    terms_of_service_url: Type.Optional(Type.String({ description: 'URL for terms of service' })),
    privacy_policy_url: Type.Optional(Type.String({ description: 'URL for privacy policy' })),
    flags: Type.Optional(Type.Integer({ minimum: 0, description: 'Enum of bot flags' })),
  },
  { ref: 'Bot', description: 'Bot' },
)

export type Bot = Static<typeof BotSchema>

export const FetchBotResponseSchema = Type.Object(
  { bot: BotSchema, user: UserSchema },
  { ref: 'FetchBotResponse', description: 'Bot Response' },
)

export type FetchBotResponse = Static<typeof FetchBotResponseSchema>

export const OwnedBotsResponseSchema = Type.Object(
  {
    bots: Type.Array(BotSchema, { description: 'Bot objects' }),
    users: Type.Array(UserSchema, { description: 'User objects' }),
  },
  {
    ref: 'OwnedBotsResponse',
    description:
      'Owned Bots Response\n\nBoth lists are sorted by their IDs.\n\nTODO: user should be in bot object',
  },
)

export type OwnedBotsResponse = Static<typeof OwnedBotsResponseSchema>

export const FieldsBotSchema = Type.Union(
  [Type.Literal('Token'), Type.Literal('InteractionsURL')],
  { ref: 'FieldsBot', description: 'Optional fields on bot object' },
)

export type FieldsBot = Static<typeof FieldsBotSchema>

export const DataEditBotSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^(\\p{L}|[\\d_.-])+$',
          minLength: 2,
          maxLength: 32,
          description: 'Bot username',
        }),
        Type.Null(),
      ]),
    ),
    public: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether the bot can be added by anyone' }),
        Type.Null(),
      ]),
    ),
    default_permissions: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The permissions the bot will ask to have upon being invited to a server,',
        }),
        Type.Null(),
      ]),
    ),
    analytics: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether analytics should be gathered for this bot\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
        }),
        Type.Null(),
      ]),
    ),
    interactions_url: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 2048, description: 'Interactions URL' }),
        Type.Null(),
      ]),
    ),
    remove: Type.Optional(
      Type.Array(FieldsBotSchema, { description: 'Fields to remove from bot object', default: [] }),
    ),
  },
  { ref: 'DataEditBot', description: 'New Bot Details' },
)

export type DataEditBot = Static<typeof DataEditBotSchema>

export const DiscoverRequestTypeSchema = Type.Union([Type.Literal('Bot'), Type.Literal('Server')], {
  ref: 'DiscoverRequestType',
})

export type DiscoverRequestType = Static<typeof DiscoverRequestTypeSchema>

export const DiscoverRequestStatusSchema = Type.Union(
  [
    Type.Union([Type.Literal('Pending'), Type.Literal('UnderReview')]),
    Type.Object(
      { Removed: Type.Union([Type.String(), Type.Null()]) },
      { additionalProperties: false },
    ),
    Type.Object(
      { Denied: Type.Union([Type.String(), Type.Null()]) },
      { additionalProperties: false },
    ),
    Type.Object(
      { Approved: Type.Union([Type.String(), Type.Null()]) },
      { additionalProperties: false },
    ),
  ],
  { ref: 'DiscoverRequestStatus' },
)

export type DiscoverRequestStatus = Static<typeof DiscoverRequestStatusSchema>

export const DiscoverRequestSchema = Type.Object(
  {
    type: DiscoverRequestTypeSchema,
    id: Type.String({ description: 'The ID of the bot/server' }),
    status: DiscoverRequestStatusSchema,
  },
  { ref: 'DiscoverRequest', description: 'Discover request' },
)

export type DiscoverRequest = Static<typeof DiscoverRequestSchema>

export const FieldsChannelSchema = Type.Union(
  [
    Type.Literal('Description'),
    Type.Literal('Icon'),
    Type.Literal('DefaultPermissions'),
    Type.Literal('Voice'),
    Type.Literal('Slowmode'),
  ],
  { ref: 'FieldsChannel', description: 'Optional fields on channel object' },
)

export type FieldsChannel = Static<typeof FieldsChannelSchema>

export const DataEditChannelSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 32, description: 'Channel name' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 1024, description: 'Channel description' }),
        Type.Null(),
      ]),
    ),
    owner: Type.Optional(Type.Union([Type.String({ description: 'Group owner' }), Type.Null()])),
    icon: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 128,
          description: 'Icon\n\nProvide an Autumn attachment Id.',
        }),
        Type.Null(),
      ]),
    ),
    nsfw: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether this channel is age-restricted' }),
        Type.Null(),
      ]),
    ),
    archived: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Whether this channel is archived' }), Type.Null()]),
    ),
    voice: Type.Optional(Type.Union([VoiceInformationSchema, Type.Null()])),
    slowmode: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 21600,
          description: "The channel's slow mode delay in seconds, up to 6 hours",
        }),
        Type.Null(),
      ]),
    ),
    remove: Type.Optional(
      Type.Array(FieldsChannelSchema, {
        description: 'Fields to remove from channel',
        default: [],
      }),
    ),
  },
  { ref: 'DataEditChannel', description: 'New webhook information' },
)

export type DataEditChannel = Static<typeof DataEditChannelSchema>

export const ISO8601TimestampSchema = Type.String({
  ref: 'ISO8601 Timestamp',
  format: 'date-time',
  description: 'ISO8601 formatted timestamp',
  examples: ['1970-01-01T00:00:00Z'],
})

export type ISO8601Timestamp = Static<typeof ISO8601TimestampSchema>

export const InviteSchema = Type.Union(
  [
    Type.Object(
      {
        type: Type.Literal('Server'),
        _id: Type.String({ description: 'Invite code' }),
        server: Type.String({ description: 'Id of the server this invite points to' }),
        creator: Type.String({ description: 'Id of user who created this invite' }),
        channel: Type.String({ description: 'Id of the server channel this invite points to' }),
        max_uses: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 0,
              description: 'Maximum number of times this invite can be used',
            }),
            Type.Null(),
          ]),
        ),
        uses: Type.Integer({
          minimum: 0,
          description: 'Number of times this invite has been used',
        }),
        expires: Type.Optional(Type.Union([ISO8601TimestampSchema, Type.Null()])),
      },
      { description: 'Invite to a specific server channel' },
    ),
    Type.Object(
      {
        type: Type.Literal('Group'),
        _id: Type.String({ description: 'Invite code' }),
        creator: Type.String({ description: 'Id of user who created this invite' }),
        channel: Type.String({ description: 'Id of the group channel this invite points to' }),
        max_uses: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 0,
              description: 'Maximum number of times this invite can be used',
            }),
            Type.Null(),
          ]),
        ),
        uses: Type.Integer({
          minimum: 0,
          description: 'Number of times this invite has been used',
        }),
        expires: Type.Optional(Type.Union([ISO8601TimestampSchema, Type.Null()])),
      },
      { description: 'Invite to a group channel' },
    ),
  ],
  { ref: 'Invite', description: 'Invite' },
)

export type Invite = Static<typeof InviteSchema>

export const DataCreateInviteSchema = Type.Object(
  {
    max_uses: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description: 'Maximum number of times this invite can be used',
        }),
        Type.Null(),
      ]),
    ),
    expires: Type.Optional(Type.Union([ISO8601TimestampSchema, Type.Null()])),
  },
  { ref: 'DataCreateInvite', description: 'Create Invite' },
)

export type DataCreateInvite = Static<typeof DataCreateInviteSchema>

export const MemberCompositeKeySchema = Type.Object(
  {
    server: Type.String({ description: 'Server Id' }),
    user: Type.String({ description: 'User Id' }),
  },
  {
    ref: 'MemberCompositeKey',
    description: 'Composite primary key consisting of server and user id',
  },
)

export type MemberCompositeKey = Static<typeof MemberCompositeKeySchema>

export const MemberSchema = Type.Object(
  {
    _id: MemberCompositeKeySchema,
    joined_at: ISO8601TimestampSchema,
    nickname: Type.Optional(
      Type.Union([Type.String({ description: "Member's nickname" }), Type.Null()]),
    ),
    pronouns: Type.Optional(
      Type.Union([Type.String({ description: "Member's pronouns" }), Type.Null()]),
    ),
    avatar: Type.Optional(Type.Union([FileSchema, Type.Null()])),
    roles: Type.Optional(Type.Array(Type.String(), { description: "Member's roles" })),
    timeout: Type.Optional(Type.Union([ISO8601TimestampSchema, Type.Null()])),
    can_publish: Type.Optional(
      Type.Boolean({ description: 'Whether the member is server-wide voice muted' }),
    ),
    can_receive: Type.Optional(
      Type.Boolean({ description: 'Whether the member is server-wide voice deafened' }),
    ),
  },
  { ref: 'Member', description: 'Server Member' },
)

export type Member = Static<typeof MemberSchema>

export const MessageWebhookSchema = Type.Object(
  { name: Type.String(), avatar: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'MessageWebhook', description: 'Information about the webhook bundled with Message' },
)

export type MessageWebhook = Static<typeof MessageWebhookSchema>

export const SystemMessageSchema = Type.Union(
  [
    Type.Object({ type: Type.Literal('text'), content: Type.String() }),
    Type.Object({ type: Type.Literal('user_added'), id: Type.String(), by: Type.String() }),
    Type.Object({ type: Type.Literal('user_remove'), id: Type.String(), by: Type.String() }),
    Type.Object({ type: Type.Literal('user_joined'), id: Type.String() }),
    Type.Object({ type: Type.Literal('user_left'), id: Type.String() }),
    Type.Object({ type: Type.Literal('user_kicked'), id: Type.String() }),
    Type.Object({ type: Type.Literal('user_banned'), id: Type.String() }),
    Type.Object({ type: Type.Literal('channel_renamed'), name: Type.String(), by: Type.String() }),
    Type.Object({ type: Type.Literal('channel_description_changed'), by: Type.String() }),
    Type.Object({ type: Type.Literal('channel_icon_changed'), by: Type.String() }),
    Type.Object({
      type: Type.Literal('channel_ownership_changed'),
      from: Type.String(),
      to: Type.String(),
    }),
    Type.Object({ type: Type.Literal('message_pinned'), id: Type.String(), by: Type.String() }),
    Type.Object({ type: Type.Literal('message_unpinned'), id: Type.String(), by: Type.String() }),
    Type.Object({
      type: Type.Literal('call_started'),
      by: Type.String(),
      finished_at: Type.Optional(Type.Union([ISO8601TimestampSchema, Type.Null()])),
    }),
  ],
  { ref: 'SystemMessage', description: 'System Event' },
)

export type SystemMessage = Static<typeof SystemMessageSchema>

export const LightspeedTypeSchema = Type.Literal('Channel', {
  ref: 'LightspeedType',
  description: 'Type of remote Lightspeed.tv content',
})

export type LightspeedType = Static<typeof LightspeedTypeSchema>

export const TwitchTypeSchema = Type.Union(
  [Type.Literal('Channel'), Type.Literal('Video'), Type.Literal('Clip')],
  { ref: 'TwitchType', description: 'Type of remote Twitch content' },
)

export type TwitchType = Static<typeof TwitchTypeSchema>

export const BandcampTypeSchema = Type.Union([Type.Literal('Album'), Type.Literal('Track')], {
  ref: 'BandcampType',
  description: 'Type of remote Bandcamp content',
})

export type BandcampType = Static<typeof BandcampTypeSchema>

export const SpecialSchema = Type.Union(
  [
    Type.Object({ type: Type.Literal('None') }, { description: 'No remote content' }),
    Type.Object(
      { type: Type.Literal('GIF') },
      {
        description:
          'Content hint that this contains a GIF\n\nUse metadata to find video or image to play',
      },
    ),
    Type.Object(
      {
        type: Type.Literal('YouTube'),
        id: Type.String(),
        creator_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        creator_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        timestamp: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { description: 'YouTube video' },
    ),
    Type.Object(
      { type: Type.Literal('Lightspeed'), content_type: LightspeedTypeSchema, id: Type.String() },
      { description: 'Lightspeed.tv stream' },
    ),
    Type.Object(
      { type: Type.Literal('Twitch'), content_type: TwitchTypeSchema, id: Type.String() },
      { description: 'Twitch stream or clip' },
    ),
    Type.Object(
      {
        type: Type.Literal('XApp'),
        id: Type.String(),
        text: Type.String(),
        author_name: Type.String(),
        author_handle: Type.String(),
        author_url: Type.String(),
        author_avatar_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        created_timestamp: Type.Integer({ minimum: 0 }),
        quote_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quote_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quote_author_handle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quote_author_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quote_author_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        replies: Type.Integer({ minimum: 0 }),
        reposts: Type.Integer({ minimum: 0 }),
        likes: Type.Integer({ minimum: 0 }),
        views: Type.Integer({ minimum: 0 }),
      },
      { description: 'X/Twitter post' },
    ),
    Type.Object(
      { type: Type.Literal('Spotify'), content_type: Type.String(), id: Type.String() },
      { description: 'Spotify track' },
    ),
    Type.Object({ type: Type.Literal('Soundcloud') }, { description: 'Soundcloud track' }),
    Type.Object(
      { type: Type.Literal('Bandcamp'), content_type: BandcampTypeSchema, id: Type.String() },
      { description: 'Bandcamp track' },
    ),
    Type.Object({
      type: Type.Literal('AppleMusic'),
      album_id: Type.String(),
      track_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    }),
    Type.Object(
      { type: Type.Literal('Streamable'), id: Type.String() },
      { description: 'Streamable Video' },
    ),
    Type.Object(
      {
        type: Type.Literal('Gifbox'),
        poster_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { description: 'Gifbox' },
    ),
  ],
  { ref: 'Special', description: 'Information about special remote content' },
)

export type Special = Static<typeof SpecialSchema>

export const ImageSizeSchema = Type.Union(
  [
    Type.Literal('Large', { description: 'Show large preview at the bottom of the embed' }),
    Type.Literal('Preview', { description: 'Show small preview to the side of the embed' }),
  ],
  { ref: 'ImageSize', description: 'Image positioning and size' },
)

export type ImageSize = Static<typeof ImageSizeSchema>

export const ImageSchema = Type.Object(
  {
    url: Type.String({ description: 'URL to the original image' }),
    width: Type.Integer({ minimum: 0, description: 'Width of the image' }),
    height: Type.Integer({ minimum: 0, description: 'Height of the image' }),
    size: ImageSizeSchema,
    animated: Type.Optional(
      Type.Boolean({
        description:
          'Whether the image is animated (GIF, APNG or animated WebP)\n\n`false` if this could not be determined',
        default: false,
      }),
    ),
  },
  { ref: 'Image', description: 'Image' },
)

export type Image = Static<typeof ImageSchema>

export const VideoSchema = Type.Object(
  {
    url: Type.String({ description: 'URL to the original video' }),
    width: Type.Integer({ minimum: 0, description: 'Width of the video' }),
    height: Type.Integer({ minimum: 0, description: 'Height of the video' }),
  },
  { ref: 'Video', description: 'Video' },
)

export type Video = Static<typeof VideoSchema>

export const EmbedSchema = Type.Union(
  [
    Type.Object(
      {
        type: Type.Literal('Website'),
        url: Type.Optional(
          Type.Union([Type.String({ description: 'Direct URL to web page' }), Type.Null()]),
        ),
        original_url: Type.Optional(
          Type.Union([Type.String({ description: 'Original direct URL' }), Type.Null()]),
        ),
        special: Type.Optional(Type.Union([SpecialSchema, Type.Null()])),
        title: Type.Optional(
          Type.Union([Type.String({ description: 'Title of website' }), Type.Null()]),
        ),
        description: Type.Optional(
          Type.Union([Type.String({ description: 'Description of website' }), Type.Null()]),
        ),
        image: Type.Optional(Type.Union([ImageSchema, Type.Null()])),
        video: Type.Optional(Type.Union([VideoSchema, Type.Null()])),
        site_name: Type.Optional(
          Type.Union([Type.String({ description: 'Site name' }), Type.Null()]),
        ),
        icon_url: Type.Optional(
          Type.Union([Type.String({ description: 'URL to site icon' }), Type.Null()]),
        ),
        colour: Type.Optional(
          Type.Union([Type.String({ description: 'CSS Colour' }), Type.Null()]),
        ),
      },
      { description: 'Website metadata' },
    ),
    Type.Object(
      {
        type: Type.Literal('Image'),
        url: Type.String({ description: 'URL to the original image' }),
        width: Type.Integer({ minimum: 0, description: 'Width of the image' }),
        height: Type.Integer({ minimum: 0, description: 'Height of the image' }),
        size: ImageSizeSchema,
        animated: Type.Optional(
          Type.Boolean({
            description:
              'Whether the image is animated (GIF, APNG or animated WebP)\n\n`false` if this could not be determined',
            default: false,
          }),
        ),
      },
      { description: 'Image' },
    ),
    Type.Object(
      {
        type: Type.Literal('Video'),
        url: Type.String({ description: 'URL to the original video' }),
        width: Type.Integer({ minimum: 0, description: 'Width of the video' }),
        height: Type.Integer({ minimum: 0, description: 'Height of the video' }),
      },
      { description: 'Video' },
    ),
    Type.Object(
      {
        type: Type.Literal('Text'),
        icon_url: Type.Optional(
          Type.Union([Type.String({ description: 'URL to icon' }), Type.Null()]),
        ),
        url: Type.Optional(
          Type.Union([Type.String({ description: 'URL for title' }), Type.Null()]),
        ),
        title: Type.Optional(
          Type.Union([Type.String({ description: 'Title of text embed' }), Type.Null()]),
        ),
        description: Type.Optional(
          Type.Union([Type.String({ description: 'Description of text embed' }), Type.Null()]),
        ),
        media: Type.Optional(Type.Union([FileSchema, Type.Null()])),
        colour: Type.Optional(
          Type.Union([Type.String({ description: 'CSS Colour' }), Type.Null()]),
        ),
      },
      { description: 'Text Embed' },
    ),
    Type.Object({ type: Type.Literal('None') }),
  ],
  { ref: 'Embed', description: 'Embed' },
)

export type Embed = Static<typeof EmbedSchema>

export const InteractionsSchema = Type.Object(
  {
    reactions: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          uniqueItems: true,
          description: 'Reactions which should always appear and be distinct',
        }),
        Type.Null(),
      ]),
    ),
    restrict_reactions: Type.Optional(
      Type.Boolean({
        description:
          'Whether reactions should be restricted to the given list\n\nCan only be set to true if reactions list is of at least length 1',
      }),
    ),
  },
  { ref: 'Interactions', description: 'Information to guide interactions on this message' },
)

export type Interactions = Static<typeof InteractionsSchema>

export const MasqueradeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 32,
          description: 'Replace the display name shown on this message',
        }),
        Type.Null(),
      ]),
    ),
    avatar: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 256,
          description: 'Replace the avatar shown on this message (URL to image file)',
        }),
        Type.Null(),
      ]),
    ),
    colour: Type.Optional(
      Type.Union([
        Type.String({
          pattern:
            '(?i)^(?:[a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\\(([a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+|\\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\\d{1,3}%|0))?(,[ ]*([a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+)([ ]+(\\d{1,3}%|0))?)+\\))$',
          minLength: 1,
          maxLength: 128,
          description:
            'Replace the display role colour shown on this message\n\nMust have `ManageRole` permission to use',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Masquerade', description: 'Name and / or avatar override information' },
)

export type Masquerade = Static<typeof MasqueradeSchema>

export const MessageSchema = Type.Object(
  {
    _id: Type.String({ description: 'Unique Id' }),
    nonce: Type.Optional(
      Type.Union([
        Type.String({ description: 'Unique value generated by client sending this message' }),
        Type.Null(),
      ]),
    ),
    channel: Type.String({ description: 'Id of the channel this message was sent in' }),
    author: Type.String({ description: 'Id of the user or webhook that sent this message' }),
    user: Type.Optional(Type.Union([UserSchema, Type.Null()])),
    member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    webhook: Type.Optional(Type.Union([MessageWebhookSchema, Type.Null()])),
    content: Type.Optional(
      Type.Union([Type.String({ description: 'Message content' }), Type.Null()]),
    ),
    system: Type.Optional(Type.Union([SystemMessageSchema, Type.Null()])),
    attachments: Type.Optional(
      Type.Union([Type.Array(FileSchema, { description: 'Array of attachments' }), Type.Null()]),
    ),
    edited: Type.Optional(Type.Union([ISO8601TimestampSchema, Type.Null()])),
    embeds: Type.Optional(
      Type.Union([
        Type.Array(EmbedSchema, { description: 'Attached embeds to this message' }),
        Type.Null(),
      ]),
    ),
    mentions: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Array of user ids mentioned in this message' }),
        Type.Null(),
      ]),
    ),
    role_mentions: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Array of role ids mentioned in this message' }),
        Type.Null(),
      ]),
    ),
    replies: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Array of message ids this message is replying to',
        }),
        Type.Null(),
      ]),
    ),
    reactions: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String(), { uniqueItems: true }), {
        description: 'Hashmap of emoji IDs to array of user IDs',
      }),
    ),
    interactions: Type.Optional(InteractionsSchema),
    masquerade: Type.Optional(Type.Union([MasqueradeSchema, Type.Null()])),
    pinned: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether or not the message in pinned' }),
        Type.Null(),
      ]),
    ),
    flags: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
      }),
    ),
  },
  { ref: 'Message', description: 'Message' },
)

export type Message = Static<typeof MessageSchema>

export const ReplyIntentSchema = Type.Object(
  {
    id: Type.String({ description: 'Message Id' }),
    mention: Type.Boolean({
      description: "Whether this reply should mention the message's author",
    }),
    fail_if_not_exists: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "Whether to error if the referenced message doesn't exist. Otherwise, send a message without this reply. Default is true.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ReplyIntent', description: 'What this message should reply to and how' },
)

export type ReplyIntent = Static<typeof ReplyIntentSchema>

export const SendableEmbedSchema = Type.Object(
  {
    icon_url: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 256 }), Type.Null()]),
    ),
    url: Type.Optional(Type.Union([Type.String({ minLength: 1, maxLength: 256 }), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String({ minLength: 1, maxLength: 100 }), Type.Null()])),
    description: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 2000 }), Type.Null()]),
    ),
    media: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    colour: Type.Optional(
      Type.Union([
        Type.String({
          pattern:
            '(?i)^(?:[a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\\(([a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+|\\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\\d{1,3}%|0))?(,[ ]*([a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+)([ ]+(\\d{1,3}%|0))?)+\\))$',
          minLength: 1,
          maxLength: 128,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SendableEmbed', description: 'Representation of a text embed before it is sent.' },
)

export type SendableEmbed = Static<typeof SendableEmbedSchema>

export const DataMessageSendSchema = Type.Object(
  {
    nonce: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 64,
          description:
            'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
        }),
        Type.Null(),
      ]),
    ),
    content: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, description: 'Message content to send' }),
        Type.Null(),
      ]),
    ),
    attachments: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Attachments to include in message' }),
        Type.Null(),
      ]),
    ),
    replies: Type.Optional(
      Type.Union([
        Type.Array(ReplyIntentSchema, { description: 'Messages to reply to' }),
        Type.Null(),
      ]),
    ),
    embeds: Type.Optional(
      Type.Union([
        Type.Array(SendableEmbedSchema, {
          description:
            'Embeds to include in message\n\nText embed content contributes to the content length cap',
        }),
        Type.Null(),
      ]),
    ),
    masquerade: Type.Optional(Type.Union([MasqueradeSchema, Type.Null()])),
    interactions: Type.Optional(Type.Union([InteractionsSchema, Type.Null()])),
    flags: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DataMessageSend', description: 'Message to send' },
)

export type DataMessageSend = Static<typeof DataMessageSendSchema>

export const BulkMessageResponseSchema = Type.Union(
  [
    Type.Array(MessageSchema),
    Type.Object({
      messages: Type.Array(MessageSchema, { description: 'List of messages' }),
      users: Type.Array(UserSchema, { description: 'List of users' }),
      members: Type.Optional(
        Type.Union([Type.Array(MemberSchema, { description: 'List of members' }), Type.Null()]),
      ),
    }),
  ],
  { ref: 'BulkMessageResponse', description: 'Bulk Message Response' },
)

export type BulkMessageResponse = Static<typeof BulkMessageResponseSchema>

export const MessageSortSchema = Type.Union(
  [
    Type.Literal('Relevance', { description: 'Sort by the most relevant messages' }),
    Type.Literal('Latest', { description: 'Sort by the newest messages first' }),
    Type.Literal('Oldest', { description: 'Sort by the oldest messages first' }),
  ],
  { ref: 'MessageSort', description: 'Message Sort\n\nSort used for retrieving messages' },
)

export type MessageSort = Static<typeof MessageSortSchema>

export const DataMessageSearchSchema = Type.Object(
  {
    query: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 64,
          description:
            'Full-text search query\n\nSee [MongoDB documentation](https://docs.mongodb.com/manual/text-search/#-text-operator) for more information.',
        }),
        Type.Null(),
      ]),
    ),
    pinned: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether to only search for pinned messages, cannot be sent with `query`.',
        }),
        Type.Null(),
      ]),
    ),
    limit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description: 'Maximum number of messages to fetch',
        }),
        Type.Null(),
      ]),
    ),
    before: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: 'Message id before which messages should be fetched',
        }),
        Type.Null(),
      ]),
    ),
    after: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: 'Message id after which messages should be fetched',
        }),
        Type.Null(),
      ]),
    ),
    sort: Type.Optional(
      Type.Intersect([MessageSortSchema], {
        default: 'Relevance',
        description: 'Message sort direction\n\nBy default, it will be sorted by latest.',
      }),
    ),
    include_users: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether to include user (and member, if server channel) objects',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DataMessageSearch', description: 'Options for searching for messages' },
)

export type DataMessageSearch = Static<typeof DataMessageSearchSchema>

export const DataEditMessageSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Union([Type.String({ minLength: 1, description: 'New message content' }), Type.Null()]),
    ),
    embeds: Type.Optional(
      Type.Union([
        Type.Array(SendableEmbedSchema, {
          minItems: 0,
          maxItems: 10,
          description: 'Embeds to include in the message',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DataEditMessage', description: 'Changes to make to message' },
)

export type DataEditMessage = Static<typeof DataEditMessageSchema>

export const OptionsBulkDeleteSchema = Type.Object(
  { ids: Type.Array(Type.String(), { minItems: 1, maxItems: 100, description: 'Message IDs' }) },
  { ref: 'OptionsBulkDelete', description: 'Options for bulk deleting messages' },
)

export type OptionsBulkDelete = Static<typeof OptionsBulkDeleteSchema>

export const DataCreateGroupSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 32, description: 'Group name' }),
    description: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 1024, description: 'Group description' }),
        Type.Null(),
      ]),
    ),
    icon: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 128, description: 'Group icon' }),
        Type.Null(),
      ]),
    ),
    users: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 0,
        maxItems: 49,
        uniqueItems: true,
        description: 'Array of user IDs to add to the group\n\nMust be friends with these users.',
        default: [],
      }),
    ),
    nsfw: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether this group is age-restricted' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DataCreateGroup', description: 'Create new group' },
)

export type DataCreateGroup = Static<typeof DataCreateGroupSchema>

export const CreateVoiceUserResponseSchema = Type.Object(
  {
    token: Type.String({ description: 'Token for authenticating with the voice server' }),
    url: Type.String({ description: 'Url of the livekit server to connect to' }),
  },
  { ref: 'CreateVoiceUserResponse', description: 'Voice server token response' },
)

export type CreateVoiceUserResponse = Static<typeof CreateVoiceUserResponseSchema>

export const DataJoinCallSchema = Type.Object(
  {
    node: Type.Optional(
      Type.Union([Type.String({ description: 'Name of the node to join' }), Type.Null()]),
    ),
    force_disconnect: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether to force disconnect any other existing voice connections\n\nUseful for disconnecting on another device and joining on a new.',
        }),
        Type.Null(),
      ]),
    ),
    recipients: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Users which should be notified of the call starting\n\nOnly used when the user is the first one connected.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DataJoinCall', description: 'Join a voice channel' },
)

export type DataJoinCall = Static<typeof DataJoinCallSchema>

export const OverrideSchema = Type.Object(
  {
    allow: Type.Integer({ minimum: 0, description: 'Allow bit flags' }),
    deny: Type.Integer({ minimum: 0, description: 'Disallow bit flags' }),
  },
  { ref: 'Override', description: 'Representation of a single permission override' },
)

export type Override = Static<typeof OverrideSchema>

export const DataSetRolePermissionsSchema = Type.Object(
  { permissions: OverrideSchema },
  { ref: 'DataSetRolePermissions', description: 'New role permissions' },
)

export type DataSetRolePermissions = Static<typeof DataSetRolePermissionsSchema>

export const DataDefaultChannelPermissionsSchema = Type.Union(
  [
    Type.Object({
      permissions: Type.Integer({
        minimum: 0,
        description: 'Permission values to set for members in a `Group`',
      }),
    }),
    Type.Object({ permissions: OverrideSchema }),
  ],
  { ref: 'DataDefaultChannelPermissions', description: 'New default permissions' },
)

export type DataDefaultChannelPermissions = Static<typeof DataDefaultChannelPermissionsSchema>

export const WebhookSchema = Type.Object(
  {
    id: Type.String({ description: 'Webhook Id' }),
    name: Type.String({ description: 'The name of the webhook' }),
    avatar: Type.Optional(Type.Union([FileSchema, Type.Null()])),
    creator_id: Type.String({ description: 'User that created this webhook' }),
    channel_id: Type.String({ description: 'The channel this webhook belongs to' }),
    permissions: Type.Integer({ minimum: 0, description: 'The permissions for the webhook' }),
    token: Type.Optional(
      Type.Union([Type.String({ description: 'The private token for the webhook' }), Type.Null()]),
    ),
  },
  { ref: 'Webhook', description: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const CreateWebhookBodySchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 32 }),
    avatar: Type.Optional(Type.Union([Type.String({ minLength: 1, maxLength: 128 }), Type.Null()])),
  },
  { ref: 'CreateWebhookBody', description: 'Information for the webhook' },
)

export type CreateWebhookBody = Static<typeof CreateWebhookBodySchema>

export const CategorySchema = Type.Object(
  {
    id: Type.String({ minLength: 1, maxLength: 32, description: 'Unique ID for this category' }),
    title: Type.String({ minLength: 1, maxLength: 32, description: 'Title for this category' }),
    channels: Type.Array(Type.String(), { description: 'Channels in this category' }),
  },
  { ref: 'Category', description: 'Channel category' },
)

export type Category = Static<typeof CategorySchema>

export const SystemMessageChannelsSchema = Type.Object(
  {
    user_joined: Type.Optional(
      Type.Union([
        Type.String({ description: 'ID of channel to send user join messages in' }),
        Type.Null(),
      ]),
    ),
    user_left: Type.Optional(
      Type.Union([
        Type.String({ description: 'ID of channel to send user left messages in' }),
        Type.Null(),
      ]),
    ),
    user_kicked: Type.Optional(
      Type.Union([
        Type.String({ description: 'ID of channel to send user kicked messages in' }),
        Type.Null(),
      ]),
    ),
    user_banned: Type.Optional(
      Type.Union([
        Type.String({ description: 'ID of channel to send user banned messages in' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SystemMessageChannels', description: 'System message channel assignments' },
)

export type SystemMessageChannels = Static<typeof SystemMessageChannelsSchema>

export const RoleSchema = Type.Object(
  {
    _id: Type.String({ description: 'Unique Id' }),
    name: Type.String({ description: 'Role name' }),
    permissions: OverrideFieldSchema,
    colour: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Colour used for this role\n\nThis can be any valid CSS colour',
        }),
        Type.Null(),
      ]),
    ),
    hoist: Type.Optional(
      Type.Boolean({
        description: 'Whether this role should be shown separately on the member sidebar',
      }),
    ),
    rank: Type.Optional(Type.Integer({ description: 'Ranking of this role', default: 0 })),
    icon: Type.Optional(Type.Union([FileSchema, Type.Null()])),
    owner: Type.Optional(
      Type.Union([
        Type.String({ description: 'Id of the bot that owns this role, if it is a managed role' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Role', description: 'Role' },
)

export type Role = Static<typeof RoleSchema>

export const ServerSchema = Type.Object(
  {
    _id: Type.String({ description: 'Unique Id' }),
    owner: Type.String({ description: 'User id of the owner' }),
    name: Type.String({ description: 'Name of the server' }),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Description for the server' }), Type.Null()]),
    ),
    channels: Type.Array(Type.String(), { description: 'Channels within this server' }),
    categories: Type.Optional(
      Type.Union([
        Type.Array(CategorySchema, { description: 'Categories for this server' }),
        Type.Null(),
      ]),
    ),
    system_messages: Type.Optional(Type.Union([SystemMessageChannelsSchema, Type.Null()])),
    roles: Type.Optional(
      Type.Record(Type.String(), RoleSchema, { description: 'Roles for this server' }),
    ),
    default_permissions: Type.Integer({
      description: 'Default set of server and channel permissions',
    }),
    icon: Type.Optional(Type.Union([FileSchema, Type.Null()])),
    banner: Type.Optional(Type.Union([FileSchema, Type.Null()])),
    flags: Type.Optional(Type.Integer({ minimum: 0, description: 'Bitfield of server flags' })),
    nsfw: Type.Optional(
      Type.Boolean({ description: 'Whether this server is flagged as not safe for work' }),
    ),
    analytics: Type.Optional(Type.Boolean({ description: 'Whether to enable analytics' })),
    discoverable: Type.Optional(
      Type.Boolean({ description: 'Whether this server should be publicly discoverable' }),
    ),
    approximate_member_count: Type.Integer({
      minimum: 0,
      description: 'Approximate amount of members in the server',
    }),
  },
  { ref: 'Server', description: 'Server' },
)

export type Server = Static<typeof ServerSchema>

export const CreateServerLegacyResponseSchema = Type.Object(
  {
    server: ServerSchema,
    channels: Type.Array(ChannelSchema, { description: 'Default channels' }),
  },
  { ref: 'CreateServerLegacyResponse', description: 'Information returned when creating server' },
)

export type CreateServerLegacyResponse = Static<typeof CreateServerLegacyResponseSchema>

export const DataCreateServerSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 32, description: 'Server name' }),
    description: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 1024, description: 'Server description' }),
        Type.Null(),
      ]),
    ),
    nsfw: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether this server is age-restricted' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DataCreateServer', description: 'Information about new server to create' },
)

export type DataCreateServer = Static<typeof DataCreateServerSchema>

export const FetchServerResponseSchema = Type.Union(
  [
    ServerSchema,
    Type.Object(
      {
        channels: Type.Array(Type.String(), { description: 'Channels within this server' }),
        _id: Type.String({ description: 'Unique Id' }),
        owner: Type.String({ description: 'User id of the owner' }),
        name: Type.String({ description: 'Name of the server' }),
        description: Type.Optional(
          Type.Union([Type.String({ description: 'Description for the server' }), Type.Null()]),
        ),
        categories: Type.Optional(
          Type.Union([
            Type.Array(CategorySchema, { description: 'Categories for this server' }),
            Type.Null(),
          ]),
        ),
        system_messages: Type.Optional(Type.Union([SystemMessageChannelsSchema, Type.Null()])),
        roles: Type.Optional(
          Type.Record(Type.String(), RoleSchema, { description: 'Roles for this server' }),
        ),
        default_permissions: Type.Integer({
          description: 'Default set of server and channel permissions',
        }),
        icon: Type.Optional(Type.Union([FileSchema, Type.Null()])),
        banner: Type.Optional(Type.Union([FileSchema, Type.Null()])),
        flags: Type.Optional(Type.Integer({ minimum: 0, description: 'Bitfield of server flags' })),
        nsfw: Type.Optional(
          Type.Boolean({ description: 'Whether this server is flagged as not safe for work' }),
        ),
        analytics: Type.Optional(Type.Boolean({ description: 'Whether to enable analytics' })),
        discoverable: Type.Optional(
          Type.Boolean({ description: 'Whether this server should be publicly discoverable' }),
        ),
        approximate_member_count: Type.Integer({
          minimum: 0,
          description: 'Approximate amount of members in the server',
        }),
      },
      { description: 'Server' },
    ),
  ],
  { ref: 'FetchServerResponse', description: 'Fetch server information' },
)

export type FetchServerResponse = Static<typeof FetchServerResponseSchema>

export const FieldsServerSchema = Type.Union(
  [
    Type.Literal('Description'),
    Type.Literal('Categories'),
    Type.Literal('SystemMessages'),
    Type.Literal('Icon'),
    Type.Literal('Banner'),
  ],
  { ref: 'FieldsServer', description: 'Optional fields on server object' },
)

export type FieldsServer = Static<typeof FieldsServerSchema>

export const DataEditServerSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 32, description: 'Server name' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 1024, description: 'Server description' }),
        Type.Null(),
      ]),
    ),
    icon: Type.Optional(
      Type.Union([Type.String({ description: 'Attachment Id for icon' }), Type.Null()]),
    ),
    banner: Type.Optional(
      Type.Union([Type.String({ description: 'Attachment Id for banner' }), Type.Null()]),
    ),
    categories: Type.Optional(
      Type.Union([
        Type.Array(CategorySchema, { description: 'Category structure for server' }),
        Type.Null(),
      ]),
    ),
    system_messages: Type.Optional(Type.Union([SystemMessageChannelsSchema, Type.Null()])),
    flags: Type.Optional(
      Type.Union([Type.Integer({ description: 'Bitfield of server flags' }), Type.Null()]),
    ),
    discoverable: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether this server is public and should show up on [Revolt Discover](https://rvlt.gg)',
        }),
        Type.Null(),
      ]),
    ),
    analytics: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether analytics should be collected for this server\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
        }),
        Type.Null(),
      ]),
    ),
    owner: Type.Optional(
      Type.Union([Type.String({ description: 'User id of the new owner' }), Type.Null()]),
    ),
    remove: Type.Optional(
      Type.Array(FieldsServerSchema, {
        description: 'Fields to remove from server object',
        default: [],
      }),
    ),
  },
  { ref: 'DataEditServer', description: 'New server information' },
)

export type DataEditServer = Static<typeof DataEditServerSchema>

export const LegacyServerChannelTypeSchema = Type.Union(
  [
    Type.Literal('Text', { description: 'Text Channel' }),
    Type.Literal('Voice', { description: 'Voice Channel' }),
  ],
  { ref: 'LegacyServerChannelType', description: 'Server Channel Type' },
)

export type LegacyServerChannelType = Static<typeof LegacyServerChannelTypeSchema>

export const DataCreateServerChannelSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([LegacyServerChannelTypeSchema], {
        default: 'Text',
        description: 'Channel type',
      }),
    ),
    name: Type.String({ minLength: 1, maxLength: 32, description: 'Channel name' }),
    description: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 1024, description: 'Channel description' }),
        Type.Null(),
      ]),
    ),
    nsfw: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether this channel is age restricted' }),
        Type.Null(),
      ]),
    ),
    voice: Type.Optional(Type.Union([VoiceInformationSchema, Type.Null()])),
  },
  { ref: 'DataCreateServerChannel', description: 'Create new server channel' },
)

export type DataCreateServerChannel = Static<typeof DataCreateServerChannelSchema>

export const AllMemberResponseSchema = Type.Object(
  {
    members: Type.Array(MemberSchema, { description: 'List of members' }),
    users: Type.Array(UserSchema, { description: 'List of users' }),
  },
  { ref: 'AllMemberResponse', description: 'Response with all members' },
)

export type AllMemberResponse = Static<typeof AllMemberResponseSchema>

export const MemberResponseSchema = Type.Union(
  [
    MemberSchema,
    Type.Object({ member: MemberSchema, roles: Type.Record(Type.String(), RoleSchema) }),
  ],
  { ref: 'MemberResponse', description: 'Member response' },
)

export type MemberResponse = Static<typeof MemberResponseSchema>

export const FieldsMemberSchema = Type.Union(
  [
    Type.Literal('Nickname'),
    Type.Literal('Pronouns'),
    Type.Literal('Avatar'),
    Type.Literal('Roles'),
    Type.Literal('Timeout'),
    Type.Literal('CanReceive'),
    Type.Literal('CanPublish'),
    Type.Literal('JoinedAt'),
    Type.Literal('VoiceChannel'),
  ],
  { ref: 'FieldsMember', description: 'Optional fields on server member object' },
)

export type FieldsMember = Static<typeof FieldsMemberSchema>

export const DataMemberEditSchema = Type.Object(
  {
    nickname: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 32, description: 'Member nickname' }),
        Type.Null(),
      ]),
    ),
    pronouns: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 24, description: 'Member pronouns' }),
        Type.Null(),
      ]),
    ),
    avatar: Type.Optional(
      Type.Union([Type.String({ description: 'Attachment Id to set for avatar' }), Type.Null()]),
    ),
    roles: Type.Optional(
      Type.Union([Type.Array(Type.String(), { description: 'Array of role ids' }), Type.Null()]),
    ),
    timeout: Type.Optional(Type.Union([ISO8601TimestampSchema, Type.Null()])),
    can_publish: Type.Optional(
      Type.Union([Type.Boolean({ description: 'server-wide voice muted' }), Type.Null()]),
    ),
    can_receive: Type.Optional(
      Type.Union([Type.Boolean({ description: 'server-wide voice deafened' }), Type.Null()]),
    ),
    voice_channel: Type.Optional(
      Type.Union([
        Type.String({ description: 'voice channel to move to if already in a voice channel' }),
        Type.Null(),
      ]),
    ),
    remove: Type.Optional(
      Type.Array(FieldsMemberSchema, {
        description: 'Fields to remove from channel object',
        default: [],
      }),
    ),
  },
  { ref: 'DataMemberEdit', description: 'New member information' },
)

export type DataMemberEdit = Static<typeof DataMemberEditSchema>

export const MemberQueryResponseSchema = Type.Object(
  {
    members: Type.Array(MemberSchema, { description: 'List of members' }),
    users: Type.Array(UserSchema, { description: 'List of users' }),
  },
  { ref: 'MemberQueryResponse' },
)

export type MemberQueryResponse = Static<typeof MemberQueryResponseSchema>

export const ServerBanSchema = Type.Object(
  {
    _id: MemberCompositeKeySchema,
    reason: Type.Optional(
      Type.Union([Type.String({ description: 'Reason for ban creation' }), Type.Null()]),
    ),
  },
  { ref: 'ServerBan', description: 'Server Ban' },
)

export type ServerBan = Static<typeof ServerBanSchema>

export const DataBanCreateSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 1024, description: 'Ban reason' }),
        Type.Null(),
      ]),
    ),
    delete_message_seconds: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 604800, description: 'Messages to delete in seconds' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DataBanCreate', description: 'Information for new server ban' },
)

export type DataBanCreate = Static<typeof DataBanCreateSchema>

export const BannedUserSchema = Type.Object(
  {
    _id: Type.String({ description: 'Id of the banned user' }),
    username: Type.String({ description: 'Username of the banned user' }),
    discriminator: Type.String({ description: 'Discriminator of the banned user' }),
    avatar: Type.Optional(Type.Union([FileSchema, Type.Null()])),
  },
  { ref: 'BannedUser', description: 'Just enough information to list a ban' },
)

export type BannedUser = Static<typeof BannedUserSchema>

export const BanListResultSchema = Type.Object(
  {
    users: Type.Array(BannedUserSchema, { description: 'Users objects' }),
    bans: Type.Array(ServerBanSchema, { description: 'Ban objects' }),
  },
  { ref: 'BanListResult', description: 'Ban list result' },
)

export type BanListResult = Static<typeof BanListResultSchema>

export const NewRoleResponseSchema = Type.Object(
  { id: Type.String({ description: 'Id of the role' }), role: RoleSchema },
  { ref: 'NewRoleResponse', description: 'Response after creating new role' },
)

export type NewRoleResponse = Static<typeof NewRoleResponseSchema>

export const DataCreateRoleSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 32, description: 'Role name' }),
    rank: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Ranking position\n\nSmaller values take priority.\n\n**Removed** - no effect, use the edit server role positions route',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DataCreateRole', description: 'Information about new role to create' },
)

export type DataCreateRole = Static<typeof DataCreateRoleSchema>

export const FieldsRoleSchema = Type.Union([Type.Literal('Colour'), Type.Literal('Icon')], {
  ref: 'FieldsRole',
  description: 'Optional fields on server object',
})

export type FieldsRole = Static<typeof FieldsRoleSchema>

export const DataEditRoleSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 32, description: 'Role name' }),
        Type.Null(),
      ]),
    ),
    colour: Type.Optional(
      Type.Union([
        Type.String({
          pattern:
            '(?i)^(?:[a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\\(([a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+|\\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\\d{1,3}%|0))?(,[ ]*([a-z ]+|var\\(--[a-z\\d-]+\\)|rgba?\\([\\d, ]+\\)|#[a-f0-9]+)([ ]+(\\d{1,3}%|0))?)+\\))$',
          minLength: 1,
          maxLength: 128,
          description: 'Role colour',
        }),
        Type.Null(),
      ]),
    ),
    hoist: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether this role should be displayed separately' }),
        Type.Null(),
      ]),
    ),
    rank: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Ranking position\n\n**Removed** - no effect, use the edit server role positions route',
        }),
        Type.Null(),
      ]),
    ),
    icon: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 128,
          description: 'Role icon\n\nProvide an Autumn attachment Id.',
        }),
        Type.Null(),
      ]),
    ),
    remove: Type.Optional(
      Type.Array(FieldsRoleSchema, {
        description: 'Fields to remove from role object',
        default: [],
      }),
    ),
  },
  { ref: 'DataEditRole', description: 'New role information' },
)

export type DataEditRole = Static<typeof DataEditRoleSchema>

export const DataSetServerRolePermissionSchema = Type.Object(
  { permissions: OverrideSchema },
  { ref: 'DataSetServerRolePermission', description: 'New role permissions' },
)

export type DataSetServerRolePermission = Static<typeof DataSetServerRolePermissionSchema>

export const DataPermissionsValueSchema = Type.Object(
  { permissions: Type.Integer({ minimum: 0 }) },
  { ref: 'DataPermissionsValue', description: 'Data permissions Value - contains allow' },
)

export type DataPermissionsValue = Static<typeof DataPermissionsValueSchema>

export const EmojiParentSchema = Type.Union(
  [
    Type.Object({ type: Type.Literal('Server'), id: Type.String() }),
    Type.Object({ type: Type.Literal('Detached') }),
  ],
  { ref: 'EmojiParent', description: 'Parent Id of the emoji' },
)

export type EmojiParent = Static<typeof EmojiParentSchema>

export const EmojiSchema = Type.Object(
  {
    _id: Type.String({ description: 'Unique Id' }),
    parent: EmojiParentSchema,
    creator_id: Type.String({ description: 'Uploader user id' }),
    name: Type.String({ description: 'Emoji name' }),
    animated: Type.Optional(Type.Boolean({ description: 'Whether the emoji is animated' })),
    nsfw: Type.Optional(Type.Boolean({ description: 'Whether the emoji is marked as nsfw' })),
  },
  { ref: 'Emoji', description: 'Emoji' },
)

export type Emoji = Static<typeof EmojiSchema>

export const DataEditRoleRanksSchema = Type.Object(
  { ranks: Type.Array(Type.String()) },
  { ref: 'DataEditRoleRanks', description: 'New role positions' },
)

export type DataEditRoleRanks = Static<typeof DataEditRoleRanksSchema>

export const PartialChannelSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    owner: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    icon: Type.Optional(Type.Union([FileSchema, Type.Null()])),
    nsfw: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    active: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    permissions: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    role_permissions: Type.Optional(
      Type.Union([Type.Record(Type.String(), OverrideFieldSchema), Type.Null()]),
    ),
    default_permissions: Type.Optional(Type.Union([OverrideFieldSchema, Type.Null()])),
    last_message_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    voice: Type.Optional(Type.Union([VoiceInformationSchema, Type.Null()])),
    slowmode: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
  },
  { ref: 'PartialChannel', description: 'Partial representation of a channel' },
)

export type PartialChannel = Static<typeof PartialChannelSchema>

export const PartialMemberSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([MemberCompositeKeySchema, Type.Null()])),
    joined_at: Type.Optional(Type.Union([ISO8601TimestampSchema, Type.Null()])),
    nickname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pronouns: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    avatar: Type.Optional(Type.Union([FileSchema, Type.Null()])),
    roles: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    timeout: Type.Optional(Type.Union([ISO8601TimestampSchema, Type.Null()])),
    can_publish: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    can_receive: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'PartialMember' },
)

export type PartialMember = Static<typeof PartialMemberSchema>

export const PartialServerSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    owner: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    channels: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    categories: Type.Optional(Type.Union([Type.Array(CategorySchema), Type.Null()])),
    system_messages: Type.Optional(Type.Union([SystemMessageChannelsSchema, Type.Null()])),
    roles: Type.Optional(Type.Union([Type.Record(Type.String(), RoleSchema), Type.Null()])),
    default_permissions: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    icon: Type.Optional(Type.Union([FileSchema, Type.Null()])),
    banner: Type.Optional(Type.Union([FileSchema, Type.Null()])),
    flags: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    nsfw: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    analytics: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    discoverable: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    approximate_member_count: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0 }), Type.Null()]),
    ),
  },
  { ref: 'PartialServer' },
)

export type PartialServer = Static<typeof PartialServerSchema>

export const PartialRoleSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    permissions: Type.Optional(Type.Union([OverrideFieldSchema, Type.Null()])),
    colour: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hoist: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    rank: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    icon: Type.Optional(Type.Union([FileSchema, Type.Null()])),
    owner: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PartialRole' },
)

export type PartialRole = Static<typeof PartialRoleSchema>

export const PartialEmojiSchema = Type.Object(
  { name: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'PartialEmoji', description: 'Partial emoji representation' },
)

export type PartialEmoji = Static<typeof PartialEmojiSchema>

export const AuditLogEntryActionSchema = Type.Union(
  [
    Type.Object({
      type: Type.Literal('MessageDelete'),
      author: Type.String(),
      channel: Type.String(),
    }),
    Type.Object({
      type: Type.Literal('MessageBulkDelete'),
      channel: Type.String(),
      count: Type.Integer({ minimum: 0 }),
    }),
    Type.Object({
      type: Type.Literal('MessagePin'),
      message: Type.String(),
      author: Type.String(),
      channel: Type.String(),
    }),
    Type.Object({
      type: Type.Literal('MessageUnpin'),
      message: Type.String(),
      author: Type.String(),
      channel: Type.String(),
    }),
    Type.Object({ type: Type.Literal('BanCreate'), user: Type.String() }),
    Type.Object({ type: Type.Literal('BanDelete'), user: Type.String() }),
    Type.Object({
      type: Type.Literal('ChannelCreate'),
      channel: Type.String(),
      name: Type.String(),
    }),
    Type.Object({
      type: Type.Literal('ChannelEdit'),
      channel: Type.String(),
      before: PartialChannelSchema,
      after: PartialChannelSchema,
    }),
    Type.Object({
      type: Type.Literal('ChannelRolePermissionsEdit'),
      channel: Type.String(),
      role: Type.String(),
      permissions: OverrideSchema,
    }),
    Type.Object({
      type: Type.Literal('ChannelDelete'),
      channel: Type.String(),
      name: Type.String(),
    }),
    Type.Object({
      type: Type.Literal('MemberEdit'),
      user: Type.String(),
      before: PartialMemberSchema,
      after: PartialMemberSchema,
    }),
    Type.Object({ type: Type.Literal('MemberKick'), user: Type.String() }),
    Type.Object({
      type: Type.Literal('ServerEdit'),
      before: PartialServerSchema,
      after: PartialServerSchema,
    }),
    Type.Object({
      type: Type.Literal('RoleEdit'),
      role: Type.String(),
      before: PartialRoleSchema,
      after: PartialRoleSchema,
    }),
    Type.Object({ type: Type.Literal('RoleCreate'), role: Type.String(), name: Type.String() }),
    Type.Object({ type: Type.Literal('RoleDelete'), role: Type.String(), name: Type.String() }),
    Type.Object({
      type: Type.Literal('RolesReorder'),
      before: Type.Array(Type.String()),
      after: Type.Array(Type.String()),
    }),
    Type.Object({
      type: Type.Literal('InviteCreate'),
      invite: Type.String(),
      channel: Type.String(),
    }),
    Type.Object({
      type: Type.Literal('InviteDelete'),
      invite: Type.String(),
      channel: Type.String(),
    }),
    Type.Object({
      type: Type.Literal('WebhookCreate'),
      webhook: Type.String(),
      name: Type.String(),
      channel: Type.String(),
    }),
    Type.Object({
      type: Type.Literal('WebhookDelete'),
      webhook: Type.String(),
      name: Type.String(),
      channel: Type.String(),
    }),
    Type.Object({ type: Type.Literal('EmojiCreate'), emoji: Type.String(), name: Type.String() }),
    Type.Object({
      type: Type.Literal('EmojiUpdate'),
      emoji: Type.String(),
      before: PartialEmojiSchema,
      after: PartialEmojiSchema,
    }),
    Type.Object({ type: Type.Literal('EmojiDelete'), emoji: Type.String(), name: Type.String() }),
  ],
  { ref: 'AuditLogEntryAction', description: 'Indivual action stored on the audit log' },
)

export type AuditLogEntryAction = Static<typeof AuditLogEntryActionSchema>

export const AuditLogEntrySchema = Type.Object(
  {
    _id: Type.String({ description: 'Unique ID' }),
    server: Type.String({ description: 'The server the entry happened in' }),
    reason: Type.Optional(
      Type.Union([Type.String({ description: 'User provided reason' }), Type.Null()]),
    ),
    user: Type.String({ description: 'User who ran the action' }),
    target: Type.Optional(
      Type.Union([Type.String({ description: 'User this action is targetting' }), Type.Null()]),
    ),
    action: AuditLogEntryActionSchema,
  },
  { ref: 'AuditLogEntry', description: 'Audit log entry' },
)

export type AuditLogEntry = Static<typeof AuditLogEntrySchema>

export const AuditLogQueryResponseSchema = Type.Object(
  {
    audit_logs: Type.Array(AuditLogEntrySchema, { description: 'List of audit logs' }),
    users: Type.Array(UserSchema, { description: 'List of users' }),
    members: Type.Array(MemberSchema, { description: 'List of members' }),
  },
  {
    ref: 'AuditLogQueryResponse',
    description: 'Response containing the audit log entries and the users involved',
  },
)

export type AuditLogQueryResponse = Static<typeof AuditLogQueryResponseSchema>

export const InviteResponseSchema = Type.Union(
  [
    Type.Object(
      {
        type: Type.Literal('Server'),
        code: Type.String({ description: 'Invite code' }),
        server_id: Type.String({ description: 'Id of the server' }),
        server_name: Type.String({ description: 'Name of the server' }),
        server_icon: Type.Optional(Type.Union([FileSchema, Type.Null()])),
        server_banner: Type.Optional(Type.Union([FileSchema, Type.Null()])),
        server_flags: Type.Optional(
          Type.Union([Type.Integer({ description: 'Enum of server flags' }), Type.Null()]),
        ),
        channel_id: Type.String({ description: 'Id of server channel' }),
        channel_name: Type.String({ description: 'Name of server channel' }),
        channel_description: Type.Optional(
          Type.Union([Type.String({ description: 'Description of server channel' }), Type.Null()]),
        ),
        user_name: Type.String({ description: 'Name of user who created the invite' }),
        user_avatar: Type.Optional(Type.Union([FileSchema, Type.Null()])),
        member_count: Type.Integer({ description: 'Number of members in this server' }),
      },
      { description: 'Server channel invite' },
    ),
    Type.Object(
      {
        type: Type.Literal('Group'),
        code: Type.String({ description: 'Invite code' }),
        channel_id: Type.String({ description: 'Id of group channel' }),
        channel_name: Type.String({ description: 'Name of group channel' }),
        channel_description: Type.Optional(
          Type.Union([Type.String({ description: 'Description of group channel' }), Type.Null()]),
        ),
        user_name: Type.String({ description: 'Name of user who created the invite' }),
        user_avatar: Type.Optional(Type.Union([FileSchema, Type.Null()])),
      },
      { description: 'Group channel invite' },
    ),
  ],
  { ref: 'InviteResponse', description: 'Public invite response' },
)

export type InviteResponse = Static<typeof InviteResponseSchema>

export const InviteJoinResponseSchema = Type.Union(
  [
    Type.Object({
      type: Type.Literal('Server'),
      channels: Type.Array(ChannelSchema, { description: 'Channels in the server' }),
      server: ServerSchema,
    }),
    Type.Object({
      type: Type.Literal('Group'),
      channel: ChannelSchema,
      users: Type.Array(UserSchema, { description: 'Members of this group' }),
    }),
  ],
  { ref: 'InviteJoinResponse', description: 'Invite join response' },
)

export type InviteJoinResponse = Static<typeof InviteJoinResponseSchema>

export const DataCreateEmojiSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[a-z0-9_]+$',
      minLength: 1,
      maxLength: 32,
      description: 'Server name',
    }),
    parent: EmojiParentSchema,
    nsfw: Type.Optional(
      Type.Boolean({ description: 'Whether the emoji is mature', default: false }),
    ),
  },
  { ref: 'DataCreateEmoji', description: 'Create a new emoji' },
)

export type DataCreateEmoji = Static<typeof DataCreateEmojiSchema>

export const DataEditEmojiSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[a-z0-9_]+$',
          minLength: 1,
          maxLength: 32,
          description: 'Emoji name',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DataEditEmoji', description: 'Edit emoji information' },
)

export type DataEditEmoji = Static<typeof DataEditEmojiSchema>

export const ContentReportReasonSchema = Type.Union(
  [
    Type.Literal('NoneSpecified', { description: 'No reason has been specified' }),
    Type.Literal('Illegal', { description: 'Illegal content catch-all reason' }),
    Type.Literal('IllegalGoods', {
      description: 'Selling or facilitating use of drugs or other illegal goods',
    }),
    Type.Literal('IllegalExtortion', { description: 'Extortion or blackmail' }),
    Type.Literal('IllegalPornography', { description: 'Revenge or child pornography' }),
    Type.Literal('IllegalHacking', { description: 'Illegal hacking activity' }),
    Type.Literal('ExtremeViolence', {
      description:
        'Extreme violence, gore, or animal cruelty With exception to violence potrayed in media / creative arts',
    }),
    Type.Literal('PromotesHarm', { description: 'Content that promotes harm to others / self' }),
    Type.Literal('UnsolicitedSpam', { description: 'Unsolicited advertisements' }),
    Type.Literal('Raid', { description: 'This is a raid' }),
    Type.Literal('SpamAbuse', { description: 'Spam or platform abuse' }),
    Type.Literal('ScamsFraud', { description: 'Scams or fraud' }),
    Type.Literal('Malware', { description: 'Distribution of malware or malicious links' }),
    Type.Literal('Harassment', { description: 'Harassment or abuse targeted at another user' }),
  ],
  { ref: 'ContentReportReason', description: 'Reason for reporting content (message or server)' },
)

export type ContentReportReason = Static<typeof ContentReportReasonSchema>

export const UserReportReasonSchema = Type.Union(
  [
    Type.Literal('NoneSpecified', { description: 'No reason has been specified' }),
    Type.Literal('UnsolicitedSpam', { description: 'Unsolicited advertisements' }),
    Type.Literal('SpamAbuse', {
      description: 'User is sending spam or otherwise abusing the platform',
    }),
    Type.Literal('InappropriateProfile', {
      description: "User's profile contains inappropriate content for a general audience",
    }),
    Type.Literal('Impersonation', { description: 'User is impersonating another user' }),
    Type.Literal('BanEvasion', { description: 'User is evading a ban' }),
    Type.Literal('Underage', { description: 'User is not of minimum age to use the platform' }),
  ],
  { ref: 'UserReportReason', description: 'Reason for reporting a user' },
)

export type UserReportReason = Static<typeof UserReportReasonSchema>

export const ReportedContentSchema = Type.Union(
  [
    Type.Object(
      {
        type: Type.Literal('Message'),
        id: Type.String({ description: 'ID of the message' }),
        report_reason: ContentReportReasonSchema,
      },
      { description: 'Report a message' },
    ),
    Type.Object(
      {
        type: Type.Literal('Server'),
        id: Type.String({ description: 'ID of the server' }),
        report_reason: ContentReportReasonSchema,
      },
      { description: 'Report a server' },
    ),
    Type.Object(
      {
        type: Type.Literal('User'),
        id: Type.String({ description: 'ID of the user' }),
        report_reason: UserReportReasonSchema,
        message_id: Type.Optional(
          Type.Union([Type.String({ description: 'Message context' }), Type.Null()]),
        ),
      },
      { description: 'Report a user' },
    ),
  ],
  { ref: 'ReportedContent', description: 'The content being reported' },
)

export type ReportedContent = Static<typeof ReportedContentSchema>

export const DataReportContentSchema = Type.Object(
  {
    content: ReportedContentSchema,
    additional_context: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 1000,
        description: 'Additional report description',
        default: '',
      }),
    ),
  },
  { ref: 'DataReportContent' },
)

export type DataReportContent = Static<typeof DataReportContentSchema>

export const DataCreateAccountSchema = Type.Object(
  {
    email: Type.String({ description: 'Valid email address' }),
    password: Type.String({ description: 'Password' }),
    invite: Type.Optional(Type.Union([Type.String({ description: 'Invite code' }), Type.Null()])),
    captcha: Type.Optional(
      Type.Union([Type.String({ description: 'Captcha verification code' }), Type.Null()]),
    ),
  },
  { ref: 'DataCreateAccount' },
)

export type DataCreateAccount = Static<typeof DataCreateAccountSchema>

export const DataResendVerificationSchema = Type.Object(
  {
    email: Type.String({ description: 'Email associated with the account' }),
    captcha: Type.Optional(
      Type.Union([Type.String({ description: 'Captcha verification code' }), Type.Null()]),
    ),
  },
  { ref: 'DataResendVerification' },
)

export type DataResendVerification = Static<typeof DataResendVerificationSchema>

export const DataAccountDeletionSchema = Type.Object(
  { token: Type.String({ description: 'Deletion token' }) },
  { ref: 'DataAccountDeletion' },
)

export type DataAccountDeletion = Static<typeof DataAccountDeletionSchema>

export const AccountInfoSchema = Type.Object(
  { _id: Type.String(), email: Type.String() },
  { ref: 'AccountInfo' },
)

export type AccountInfo = Static<typeof AccountInfoSchema>

export const DataChangePasswordSchema = Type.Object(
  {
    password: Type.String({ description: 'New password' }),
    current_password: Type.String({ description: 'Current password' }),
  },
  { ref: 'DataChangePassword' },
)

export type DataChangePassword = Static<typeof DataChangePasswordSchema>

export const DataChangeEmailSchema = Type.Object(
  {
    email: Type.String({ description: 'Valid email address' }),
    current_password: Type.String({ description: 'Current password' }),
  },
  { ref: 'DataChangeEmail' },
)

export type DataChangeEmail = Static<typeof DataChangeEmailSchema>

export const MFATicketSchema = Type.Object(
  {
    _id: Type.String({ description: 'Unique Id' }),
    account_id: Type.String({ description: 'Account Id' }),
    token: Type.String({ description: 'Unique Token' }),
    validated: Type.Boolean({
      description: 'Whether this ticket has been validated (can be used for account actions)',
    }),
    authorised: Type.Boolean({
      description: 'Whether this ticket is authorised (can be used to log a user in)',
    }),
    last_totp_code: Type.Optional(
      Type.Union([
        Type.String({ description: 'TOTP code at time of ticket creation' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'MFATicket' },
)

export type MFATicket = Static<typeof MFATicketSchema>

export const ResponseVerifySchema = Type.Union(
  [Type.Null(), Type.Object({ ticket: MFATicketSchema })],
  { ref: 'ResponseVerify' },
)

export type ResponseVerify = Static<typeof ResponseVerifySchema>

export const DataPasswordResetSchema = Type.Object(
  {
    token: Type.String({ description: 'Reset token' }),
    password: Type.String({ description: 'New password' }),
    remove_sessions: Type.Optional(
      Type.Boolean({ description: 'Whether to logout all sessions', default: false }),
    ),
  },
  { ref: 'DataPasswordReset' },
)

export type DataPasswordReset = Static<typeof DataPasswordResetSchema>

export const DataSendPasswordResetSchema = Type.Object(
  {
    email: Type.String({ description: 'Email associated with the account' }),
    captcha: Type.Optional(
      Type.Union([Type.String({ description: 'Captcha verification code' }), Type.Null()]),
    ),
  },
  { ref: 'DataSendPasswordReset' },
)

export type DataSendPasswordReset = Static<typeof DataSendPasswordResetSchema>

export const WebPushSubscriptionSchema = Type.Object(
  { endpoint: Type.String(), p256dh: Type.String(), auth: Type.String() },
  { ref: 'WebPushSubscription', description: 'Web Push subscription' },
)

export type WebPushSubscription = Static<typeof WebPushSubscriptionSchema>

export const MFAMethodSchema = Type.Union(
  [Type.Literal('Password'), Type.Literal('Recovery'), Type.Literal('Totp')],
  { ref: 'MFAMethod' },
)

export type MFAMethod = Static<typeof MFAMethodSchema>

export const ResponseLoginSchema = Type.Union(
  [
    Type.Object({
      result: Type.Literal('Success'),
      _id: Type.String({ description: 'Unique Id' }),
      user_id: Type.String({ description: 'User Id' }),
      token: Type.String({ description: 'Session token' }),
      name: Type.String({ description: 'Display name' }),
      last_seen: ISO8601TimestampSchema,
      origin: Type.Optional(
        Type.Union([
          Type.String({ description: 'Where the session is originating from' }),
          Type.Null(),
        ]),
      ),
      subscription: Type.Optional(Type.Union([WebPushSubscriptionSchema, Type.Null()])),
    }),
    Type.Object({
      result: Type.Literal('MFA'),
      ticket: Type.String(),
      allowed_methods: Type.Array(MFAMethodSchema),
    }),
    Type.Object({ result: Type.Literal('Disabled'), user_id: Type.String() }),
  ],
  { ref: 'ResponseLogin' },
)

export type ResponseLogin = Static<typeof ResponseLoginSchema>

export const MFAResponseSchema = Type.Union(
  [
    Type.Object({ password: Type.String() }),
    Type.Object({ recovery_code: Type.String() }),
    Type.Object({ totp_code: Type.String() }),
  ],
  { ref: 'MFAResponse', description: 'MFA response' },
)

export type MFAResponse = Static<typeof MFAResponseSchema>

export const DataLoginSchema = Type.Union(
  [
    Type.Object({
      email: Type.String({ description: 'Email' }),
      password: Type.String({ description: 'Password' }),
      friendly_name: Type.Optional(
        Type.Union([
          Type.String({ description: 'Friendly name used for the session' }),
          Type.Null(),
        ]),
      ),
    }),
    Type.Object({
      mfa_ticket: Type.String({
        description: 'Unvalidated or authorised MFA ticket\n\nUsed to resolve the correct account',
      }),
      mfa_response: Type.Optional(Type.Union([MFAResponseSchema, Type.Null()])),
      friendly_name: Type.Optional(
        Type.Union([
          Type.String({ description: 'Friendly name used for the session' }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'DataLogin' },
)

export type DataLogin = Static<typeof DataLoginSchema>

export const SessionInfoSchema = Type.Object(
  { _id: Type.String(), name: Type.String() },
  { ref: 'SessionInfo' },
)

export type SessionInfo = Static<typeof SessionInfoSchema>

export const DataEditSessionSchema = Type.Object(
  { friendly_name: Type.String({ description: 'Session friendly name' }) },
  { ref: 'DataEditSession' },
)

export type DataEditSession = Static<typeof DataEditSessionSchema>

export const MultiFactorStatusSchema = Type.Object(
  {
    email_otp: Type.Optional(Type.Boolean()),
    trusted_handover: Type.Optional(Type.Boolean()),
    email_mfa: Type.Optional(Type.Boolean()),
    totp_mfa: Type.Optional(Type.Boolean()),
    security_key_mfa: Type.Optional(Type.Boolean()),
    recovery_active: Type.Optional(Type.Boolean()),
  },
  { ref: 'MultiFactorStatus' },
)

export type MultiFactorStatus = Static<typeof MultiFactorStatusSchema>

export const ResponseTotpSecretSchema = Type.Object(
  { secret: Type.String() },
  { ref: 'ResponseTotpSecret' },
)

export type ResponseTotpSecret = Static<typeof ResponseTotpSecretSchema>

export const DataHelloSchema = Type.Object(
  { onboarding: Type.Boolean({ description: 'Whether onboarding is required' }) },
  { ref: 'DataHello' },
)

export type DataHello = Static<typeof DataHelloSchema>

export const DataOnboardSchema = Type.Object(
  {
    username: Type.String({
      pattern: '^(\\p{L}|[\\d_.-])+$',
      minLength: 2,
      maxLength: 32,
      description: 'New username which will be used to identify the user on the platform',
    }),
  },
  { ref: 'DataOnboard' },
)

export type DataOnboard = Static<typeof DataOnboardSchema>

export const OptionsFetchSettingsSchema = Type.Object(
  { keys: Type.Array(Type.String(), { description: 'Keys to fetch' }) },
  { ref: 'OptionsFetchSettings', description: 'Options for fetching settings' },
)

export type OptionsFetchSettings = Static<typeof OptionsFetchSettingsSchema>

export const ChannelCompositeKeySchema = Type.Object(
  {
    channel: Type.String({ description: 'Channel Id' }),
    user: Type.String({ description: 'User Id' }),
  },
  {
    ref: 'ChannelCompositeKey',
    description: 'Composite primary key consisting of channel and user id',
  },
)

export type ChannelCompositeKey = Static<typeof ChannelCompositeKeySchema>

export const ChannelUnreadSchema = Type.Object(
  {
    _id: ChannelCompositeKeySchema,
    last_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Id of the last message read in this channel by a user' }),
        Type.Null(),
      ]),
    ),
    mentions: Type.Optional(
      Type.Array(Type.String(), { description: 'Array of message ids that mention the user' }),
    ),
  },
  { ref: 'ChannelUnread', description: 'Channel Unread' },
)

export type ChannelUnread = Static<typeof ChannelUnreadSchema>

export const FieldsWebhookSchema = Type.Literal('Avatar', {
  ref: 'FieldsWebhook',
  description: 'Optional fields on webhook object',
})

export type FieldsWebhook = Static<typeof FieldsWebhookSchema>

export const DataEditWebhookSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 32, description: 'Webhook name' }),
        Type.Null(),
      ]),
    ),
    avatar: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 128, description: 'Avatar ID' }),
        Type.Null(),
      ]),
    ),
    permissions: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, description: 'Webhook permissions' }), Type.Null()]),
    ),
    remove: Type.Optional(
      Type.Array(FieldsWebhookSchema, {
        description: 'Fields to remove from webhook',
        default: [],
      }),
    ),
  },
  { ref: 'DataEditWebhook', description: 'New webhook information' },
)

export type DataEditWebhook = Static<typeof DataEditWebhookSchema>

export const ResponseWebhookSchema = Type.Object(
  {
    id: Type.String({ description: 'Webhook Id' }),
    name: Type.String({ description: 'Webhook name' }),
    avatar: Type.Optional(Type.Union([Type.String({ description: 'Avatar ID' }), Type.Null()])),
    channel_id: Type.String({ description: 'The channel this webhook belongs to' }),
    permissions: Type.Integer({ minimum: 0, description: 'The permissions for the webhook' }),
  },
  { ref: 'ResponseWebhook', description: 'Webhook information' },
)

export type ResponseWebhook = Static<typeof ResponseWebhookSchema>

export const SessionTokenSecurityScheme = {
  description: 'Used to authenticate as a user.',
  type: 'apiKey',
  name: 'x-session-token',
  in: 'header',
}
export const ValidMFATicketSecurityScheme = {
  description: 'Used to authorise a request.',
  type: 'apiKey',
  name: 'x-mfa-ticket',
  in: 'header',
}
export const UnvalidatedMFATicketSecurityScheme = {
  description: 'Used to authorise a request.',
  type: 'apiKey',
  name: 'x-mfa-ticket',
  in: 'header',
}
