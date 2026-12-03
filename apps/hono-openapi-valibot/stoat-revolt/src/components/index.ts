import * as v from 'valibot'

export const CaptchaFeatureSchema = v.pipe(
  v.object({
    enabled: v.pipe(v.boolean(), v.description('Whether captcha is enabled')),
    key: v.pipe(v.string(), v.description('Client key used for solving captcha')),
  }),
  v.metadata({ ref: 'CaptchaFeature' }),
)

export type CaptchaFeature = v.InferOutput<typeof CaptchaFeatureSchema>

export const FeatureSchema = v.pipe(
  v.object({
    enabled: v.pipe(v.boolean(), v.description('Whether the service is enabled')),
    url: v.pipe(v.string(), v.description('URL pointing to the service')),
  }),
  v.metadata({ ref: 'Feature' }),
)

export type Feature = v.InferOutput<typeof FeatureSchema>

export const VoiceNodeSchema = v.pipe(
  v.object({ name: v.string(), lat: v.number(), lon: v.number(), public_url: v.string() }),
  v.metadata({ ref: 'VoiceNode' }),
)

export type VoiceNode = v.InferOutput<typeof VoiceNodeSchema>

export const VoiceFeatureSchema = v.pipe(
  v.object({
    enabled: v.pipe(v.boolean(), v.description('Whether voice is enabled')),
    nodes: v.pipe(v.array(VoiceNodeSchema), v.description('All livekit nodes')),
  }),
  v.metadata({ ref: 'VoiceFeature' }),
)

export type VoiceFeature = v.InferOutput<typeof VoiceFeatureSchema>

export const GlobalLimitsSchema = v.pipe(
  v.object({
    group_size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('max group size'),
    ),
    message_embeds: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('max message embeds'),
    ),
    message_replies: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('max replies'),
    ),
    message_reactions: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('max reactions per message'),
    ),
    server_emoji: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('max server emoji'),
    ),
    server_roles: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('max server roles'),
    ),
    server_channels: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('max server channels'),
    ),
    body_limit_size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    restrict_server_creation: v.pipe(
      v.array(v.string()),
      v.description(
        'restrict server creation to these users. if blank, all users can create servers',
      ),
    ),
    new_user_hours: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('New user hours'),
    ),
    max_invite_duration_days: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of days after creation before an invite expires'),
    ),
  }),
  v.metadata({ ref: 'GlobalLimits' }),
)

export type GlobalLimits = v.InferOutput<typeof GlobalLimitsSchema>

export const UserLimitsSchema = v.pipe(
  v.object({
    outgoing_friend_requests: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Max Outgoing Friend Requests'),
    ),
    bots: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Max Owned Bots'),
    ),
    message_length: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Max message content length'),
    ),
    message_attachments: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('max message attachments'),
    ),
    servers: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('max servers'),
    ),
    voice_quality: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('max audio quality'),
    ),
    video: v.pipe(v.boolean(), v.description('video streaming enabled')),
    video_resolution: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.length(2),
      ),
      v.description('max video resolution (vertical, horizontal)'),
    ),
    video_aspect_ratio: v.pipe(
      v.pipe(v.array(v.number()), v.length(2)),
      v.description('min/max aspect ratios'),
    ),
    file_upload_size_limits: v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))),
  }),
  v.metadata({ ref: 'UserLimits' }),
)

export type UserLimits = v.InferOutput<typeof UserLimitsSchema>

export const LimitsConfigSchema = v.pipe(
  v.object({
    global: v.pipe(GlobalLimitsSchema, v.description('Global Limits')),
    new_user: v.pipe(UserLimitsSchema, v.description('New User Limits')),
    default: v.pipe(UserLimitsSchema, v.description('Default User Limits')),
  }),
  v.metadata({ ref: 'LimitsConfig' }),
)

export type LimitsConfig = v.InferOutput<typeof LimitsConfigSchema>

export const LegalLinksSchema = v.pipe(
  v.object({
    terms_of_service: v.pipe(v.string(), v.description('Terms of Service URL')),
    privacy_policy: v.pipe(v.string(), v.description('Privacy Policy URL')),
    guidelines: v.pipe(v.string(), v.description('Guidelines URL')),
  }),
  v.metadata({ ref: 'LegalLinks' }),
)

export type LegalLinks = v.InferOutput<typeof LegalLinksSchema>

export const RevoltFeaturesSchema = v.pipe(
  v.object({
    captcha: v.pipe(CaptchaFeatureSchema, v.description('hCaptcha configuration')),
    email: v.pipe(v.boolean(), v.description('Whether email verification is enabled')),
    invite_only: v.pipe(v.boolean(), v.description('Whether this server is invite only')),
    autumn: v.pipe(FeatureSchema, v.description('File server service configuration')),
    january: v.pipe(FeatureSchema, v.description('Proxy service configuration')),
    livekit: v.pipe(VoiceFeatureSchema, v.description('Voice server configuration')),
    limits: v.pipe(LimitsConfigSchema, v.description('Limits')),
    legal_links: v.pipe(LegalLinksSchema, v.description('Legal links')),
    assets: v.pipe(v.string(), v.description('Asset link')),
  }),
  v.metadata({ ref: 'RevoltFeatures' }),
)

export type RevoltFeatures = v.InferOutput<typeof RevoltFeaturesSchema>

export const RevoltConfigSchema = v.pipe(
  v.object({
    stoat: v.pipe(v.string(), v.description('Stoat API Version')),
    revolt: v.string(),
    features: v.pipe(RevoltFeaturesSchema, v.description('Features enabled on this Stoat node')),
    ws: v.pipe(v.string(), v.description('WebSocket URL')),
    app: v.pipe(v.string(), v.description('URL pointing to the client serving this node')),
    vapid: v.pipe(v.string(), v.description('Web Push VAPID public key')),
  }),
  v.metadata({ ref: 'RevoltConfig' }),
)

export type RevoltConfig = v.InferOutput<typeof RevoltConfigSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.object({ type: v.literal('LabelMe') }),
        v.description('This error was not labeled :('),
      ),
      v.object({ type: v.literal('ContactSupport'), locale: v.string(), msg: v.string() }),
      v.object({ type: v.literal('AlreadyOnboarded') }),
      v.object({ type: v.literal('UsernameTaken') }),
      v.object({ type: v.literal('InvalidUsername') }),
      v.object({ type: v.literal('DiscriminatorChangeRatelimited') }),
      v.object({ type: v.literal('UnknownUser') }),
      v.object({ type: v.literal('AlreadyFriends') }),
      v.object({ type: v.literal('AlreadySentRequest') }),
      v.object({ type: v.literal('Blocked') }),
      v.object({ type: v.literal('BlockedByOther') }),
      v.object({ type: v.literal('NotFriends') }),
      v.object({
        type: v.literal('TooManyPendingFriendRequests'),
        max: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
      v.object({ type: v.literal('UnknownChannel') }),
      v.object({ type: v.literal('UnknownAttachment') }),
      v.object({ type: v.literal('UnknownMessage') }),
      v.object({ type: v.literal('CannotDeleteMessage') }),
      v.object({ type: v.literal('CannotEditMessage') }),
      v.object({ type: v.literal('CannotJoinCall') }),
      v.object({
        type: v.literal('TooManyAttachments'),
        max: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
      v.object({
        type: v.literal('TooManyEmbeds'),
        max: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
      v.object({
        type: v.literal('TooManyReplies'),
        max: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
      v.object({
        type: v.literal('TooManyChannels'),
        max: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
      v.object({ type: v.literal('EmptyMessage') }),
      v.object({ type: v.literal('PayloadTooLarge') }),
      v.object({ type: v.literal('CannotRemoveYourself') }),
      v.object({
        type: v.literal('GroupTooLarge'),
        max: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
      v.object({ type: v.literal('AlreadyInGroup') }),
      v.object({ type: v.literal('NotInGroup') }),
      v.object({ type: v.literal('AlreadyPinned') }),
      v.object({ type: v.literal('NotPinned') }),
      v.object({
        type: v.literal('InSlowmode'),
        retry_after: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
      }),
      v.object({ type: v.literal('CantCreateServers') }),
      v.object({ type: v.literal('UnknownServer') }),
      v.object({ type: v.literal('InvalidRole') }),
      v.object({ type: v.literal('Banned') }),
      v.object({
        type: v.literal('TooManyServers'),
        max: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
      v.object({
        type: v.literal('TooManyEmoji'),
        max: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
      v.object({
        type: v.literal('TooManyRoles'),
        max: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
      v.object({ type: v.literal('AlreadyInServer') }),
      v.object({ type: v.literal('CannotTimeoutYourself') }),
      v.object({ type: v.literal('ReachedMaximumBots') }),
      v.object({ type: v.literal('IsBot') }),
      v.object({ type: v.literal('IsNotBot') }),
      v.object({ type: v.literal('BotIsPrivate') }),
      v.object({ type: v.literal('CannotReportYourself') }),
      v.object({ type: v.literal('MissingPermission'), permission: v.string() }),
      v.object({ type: v.literal('MissingUserPermission'), permission: v.string() }),
      v.object({ type: v.literal('NotElevated') }),
      v.object({ type: v.literal('NotPrivileged') }),
      v.object({ type: v.literal('CannotGiveMissingPermissions') }),
      v.object({ type: v.literal('NotOwner') }),
      v.object({ type: v.literal('IsElevated') }),
      v.object({ type: v.literal('CannotRemoveOwnChannelView') }),
      v.object({ type: v.literal('DatabaseError'), operation: v.string(), collection: v.string() }),
      v.object({ type: v.literal('InternalError') }),
      v.object({ type: v.literal('InvalidOperation') }),
      v.object({ type: v.literal('InvalidCredentials') }),
      v.object({ type: v.literal('InvalidProperty') }),
      v.object({ type: v.literal('InvalidSession') }),
      v.object({ type: v.literal('InvalidFlagValue') }),
      v.object({ type: v.literal('NotAuthenticated') }),
      v.object({ type: v.literal('DuplicateNonce') }),
      v.object({ type: v.literal('NotFound') }),
      v.object({ type: v.literal('NoEffect') }),
      v.object({ type: v.literal('FailedValidation'), error: v.string() }),
      v.object({ type: v.literal('HeaderTooLarge') }),
      v.object({ type: v.literal('OperationFailed') }),
      v.object({ type: v.literal('IncorrectData'), with: v.string() }),
      v.object({ type: v.literal('LiveKitUnavailable') }),
      v.object({ type: v.literal('NotAVoiceChannel') }),
      v.object({ type: v.literal('AlreadyConnected') }),
      v.object({ type: v.literal('NotConnected') }),
      v.object({ type: v.literal('UnknownNode') }),
      v.object({ type: v.literal('ProxyError') }),
      v.object({ type: v.literal('FileTooSmall') }),
      v.object({
        type: v.literal('FileTooLarge'),
        max: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
      v.object({ type: v.literal('FileTypeNotAllowed') }),
      v.object({ type: v.literal('ImageProcessingFailed') }),
      v.object({ type: v.literal('ImageResolutionNotAllowed') }),
      v.object({ type: v.literal('NoEmbedData') }),
      v.object({ type: v.literal('VosoUnavailable') }),
      v.object({ type: v.literal('FeatureDisabled'), feature: v.string() }),
      v.object({ type: v.literal('RenderFail') }),
      v.object({ type: v.literal('MissingHeaders') }),
      v.object({ type: v.literal('CaptchaFailed') }),
      v.object({ type: v.literal('BlockedByShield') }),
      v.object({ type: v.literal('UnverifiedAccount') }),
      v.object({ type: v.literal('EmailFailed') }),
      v.object({ type: v.literal('InvalidToken') }),
      v.object({ type: v.literal('MissingInvite') }),
      v.object({ type: v.literal('InvalidInvite') }),
      v.object({ type: v.literal('CompromisedPassword') }),
      v.object({ type: v.literal('ShortPassword') }),
      v.object({ type: v.literal('Blacklisted') }),
      v.object({ type: v.literal('LockedOut') }),
      v.object({ type: v.literal('TotpAlreadyEnabled') }),
      v.object({ type: v.literal('DisallowedMFAMethod') }),
    ]),
    v.description('Error information'),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const MetadataSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.object({ type: v.literal('File') }),
        v.description('File is just a generic uncategorised file'),
      ),
      v.pipe(
        v.object({ type: v.literal('Text') }),
        v.description('File contains textual data and should be displayed as such'),
      ),
      v.pipe(
        v.object({
          type: v.literal('Image'),
          width: v.pipe(v.number(), v.integer(), v.minValue(0)),
          height: v.pipe(v.number(), v.integer(), v.minValue(0)),
          thumbhash: v.optional(
            v.nullable(v.array(v.pipe(v.number(), v.integer(), v.minValue(0)))),
          ),
          animated: v.optional(v.nullable(v.boolean())),
        }),
        v.description('File is an image with specific dimensions, and may be animated'),
      ),
      v.pipe(
        v.object({
          type: v.literal('Video'),
          width: v.pipe(v.number(), v.integer(), v.minValue(0)),
          height: v.pipe(v.number(), v.integer(), v.minValue(0)),
        }),
        v.description('File is a video with specific dimensions'),
      ),
      v.pipe(v.object({ type: v.literal('Audio') }), v.description('File is audio')),
    ]),
    v.description('Metadata associated with a file'),
  ),
  v.metadata({ ref: 'Metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const FileSchema = v.pipe(
  v.pipe(
    v.object({
      _id: v.pipe(v.string(), v.description('Unique Id')),
      tag: v.pipe(v.string(), v.description('Tag / bucket this file was uploaded to')),
      filename: v.pipe(v.string(), v.description('Original filename')),
      metadata: v.pipe(MetadataSchema, v.description('Parsed metadata of this file')),
      content_type: v.pipe(v.string(), v.description('Raw content type of this file')),
      size: v.pipe(v.pipe(v.number(), v.integer()), v.description('Size of this file (in bytes)')),
      deleted: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Whether this file was deleted')),
      ),
      reported: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Whether this file was reported')),
      ),
      message_id: v.optional(v.nullable(v.string())),
      user_id: v.optional(v.nullable(v.string())),
      server_id: v.optional(v.nullable(v.string())),
      object_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Id of the object this file is associated with'),
        ),
      ),
    }),
    v.description('File'),
  ),
  v.metadata({ ref: 'File' }),
)

export type File = v.InferOutput<typeof FileSchema>

export const RelationshipStatusSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.literal('None'), v.description('No relationship with other user')),
      v.pipe(v.literal('User'), v.description('Other user is us')),
      v.pipe(v.literal('Friend'), v.description('Friends with the other user')),
      v.pipe(v.literal('Outgoing'), v.description('Pending friend request to user')),
      v.pipe(v.literal('Incoming'), v.description('Incoming friend request from user')),
      v.pipe(v.literal('Blocked'), v.description('Blocked this user')),
      v.pipe(v.literal('BlockedOther'), v.description('Blocked by this user')),
    ]),
    v.description("User's relationship with another user (or themselves)"),
  ),
  v.metadata({ ref: 'RelationshipStatus' }),
)

export type RelationshipStatus = v.InferOutput<typeof RelationshipStatusSchema>

export const RelationshipSchema = v.pipe(
  v.pipe(
    v.object({
      _id: v.pipe(v.string(), v.description("Other user's Id")),
      status: v.pipe(RelationshipStatusSchema, v.description('Relationship status with them')),
    }),
    v.description('Relationship entry indicating current status with other user'),
  ),
  v.metadata({ ref: 'Relationship' }),
)

export type Relationship = v.InferOutput<typeof RelationshipSchema>

export const PresenceSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.literal('Online'), v.description('User is online')),
      v.pipe(v.literal('Idle'), v.description('User is not currently available')),
      v.pipe(v.literal('Focus'), v.description('User is focusing / will only receive mentions')),
      v.pipe(v.literal('Busy'), v.description('User is busy / will not receive any notifications')),
      v.pipe(v.literal('Invisible'), v.description('User appears to be offline')),
    ]),
    v.description('Presence status'),
  ),
  v.metadata({ ref: 'Presence' }),
)

export type Presence = v.InferOutput<typeof PresenceSchema>

export const UserStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        text: v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))),
          v.description('Custom status text'),
        ),
        presence: v.pipe(v.nullable(PresenceSchema), v.description('Current presence option')),
      }),
    ),
    v.description("User's active status"),
  ),
  v.metadata({ ref: 'UserStatus' }),
)

export type UserStatus = v.InferOutput<typeof UserStatusSchema>

export const BotInformationSchema = v.pipe(
  v.pipe(
    v.object({ owner: v.pipe(v.string(), v.description('Id of the owner of this bot')) }),
    v.description('Bot information for if the user is a bot'),
  ),
  v.metadata({ ref: 'BotInformation' }),
)

export type BotInformation = v.InferOutput<typeof BotInformationSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.object({
      _id: v.pipe(v.string(), v.description('Unique Id')),
      username: v.pipe(v.string(), v.description('Username')),
      discriminator: v.pipe(v.string(), v.description('Discriminator')),
      display_name: v.optional(v.pipe(v.nullable(v.string()), v.description('Display name'))),
      pronouns: v.optional(v.pipe(v.nullable(v.string()), v.description("User's pronouns"))),
      avatar: v.optional(v.pipe(v.nullable(FileSchema), v.description('Avatar attachment'))),
      relations: v.optional(
        v.pipe(v.array(RelationshipSchema), v.description('Relationships with other users')),
      ),
      badges: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
          v.description(
            'Bitfield of user badges\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.UserBadges.html',
          ),
        ),
      ),
      status: v.optional(
        v.pipe(v.nullable(UserStatusSchema), v.description("User's current status")),
      ),
      flags: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
          v.description(
            'Enum of user flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.UserFlags.html',
          ),
        ),
      ),
      privileged: v.optional(v.pipe(v.boolean(), v.description('Whether this user is privileged'))),
      bot: v.optional(v.pipe(v.nullable(BotInformationSchema), v.description('Bot information'))),
      relationship: v.pipe(
        RelationshipStatusSchema,
        v.description("Current session user's relationship with this user"),
      ),
      online: v.pipe(v.boolean(), v.description('Whether this user is currently online')),
    }),
    v.description('User'),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const IdSchema = v.pipe(v.string(), v.metadata({ ref: 'Id' }))

export type Id = v.InferOutput<typeof IdSchema>

export const FlagResponseSchema = v.pipe(
  v.pipe(
    v.object({
      flags: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Flags'),
      ),
    }),
    v.description('User flag reponse'),
  ),
  v.metadata({ ref: 'FlagResponse' }),
)

export type FlagResponse = v.InferOutput<typeof FlagResponseSchema>

export const DataUserProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2000))),
          v.description('Text to set as user profile description'),
        ),
        background: v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
          v.description('Attachment Id for background'),
        ),
      }),
    ),
    v.description('New user profile data'),
  ),
  v.metadata({ ref: 'DataUserProfile' }),
)

export type DataUserProfile = v.InferOutput<typeof DataUserProfileSchema>

export const FieldsUserSchema = v.pipe(
  v.pipe(
    v.union([
      v.picklist([
        'Avatar',
        'StatusText',
        'StatusPresence',
        'ProfileContent',
        'ProfileBackground',
        'DisplayName',
        'Pronouns',
      ]),
      v.pipe(v.literal('Internal'), v.description('Internal field, ignore this.')),
    ]),
    v.description('Optional fields on user object'),
  ),
  v.metadata({ ref: 'FieldsUser' }),
)

export type FieldsUser = v.InferOutput<typeof FieldsUserSchema>

export const DataEditUserSchema = v.pipe(
  v.pipe(
    v.object({
      display_name: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^[^\u200B\n\r]+$/),
              v.minCodePoints(2),
              v.maxCodePoints(32),
            ),
          ),
          v.description('New display name'),
        ),
      ),
      pronouns: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24))),
          v.description('New pronouns'),
        ),
      ),
      avatar: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
          v.description('Attachment Id for avatar'),
        ),
      ),
      status: v.optional(v.pipe(v.nullable(UserStatusSchema), v.description('New user status'))),
      profile: v.optional(
        v.pipe(
          v.nullable(DataUserProfileSchema),
          v.description('New user profile data\n\nThis is applied as a partial.'),
        ),
      ),
      badges: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Bitfield of user badges'),
        ),
      ),
      flags: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Enum of user flags'),
        ),
      ),
      remove: v.pipe(
        v.optional(v.array(FieldsUserSchema), []),
        v.description('Fields to remove from user object'),
      ),
    }),
    v.description('New user information'),
  ),
  v.metadata({ ref: 'DataEditUser' }),
)

export type DataEditUser = v.InferOutput<typeof DataEditUserSchema>

export const DataChangeUsernameSchema = v.pipe(
  v.object({
    username: v.pipe(
      v.pipe(v.string(), v.regex(/^(\p{L}|[\d_.-])+$/u), v.minCodePoints(2), v.maxCodePoints(32)),
      v.description('New username'),
    ),
    password: v.pipe(
      v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(1024)),
      v.description('Current account password'),
    ),
  }),
  v.metadata({ ref: 'DataChangeUsername' }),
)

export type DataChangeUsername = v.InferOutput<typeof DataChangeUsernameSchema>

export const UserProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2000))),
          v.description("Text content on user's profile"),
        ),
        background: v.pipe(
          v.nullable(FileSchema),
          v.description("Background visible on user's profile"),
        ),
      }),
    ),
    v.description("User's profile"),
  ),
  v.metadata({ ref: 'UserProfile' }),
)

export type UserProfile = v.InferOutput<typeof UserProfileSchema>

export const OverrideFieldSchema = v.pipe(
  v.pipe(
    v.object({
      a: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Allow bit flags'),
      ),
      d: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Disallow bit flags'),
      ),
    }),
    v.description(
      'Representation of a single permission override as it appears on models and in the database',
    ),
  ),
  v.metadata({ ref: 'OverrideField' }),
)

export type OverrideField = v.InferOutput<typeof OverrideFieldSchema>

export const VoiceInformationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        max_users: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description('Maximium amount of users allowed in the voice channel at once'),
        ),
      }),
    ),
    v.description('Voice information for a channel'),
  ),
  v.metadata({ ref: 'VoiceInformation' }),
)

export type VoiceInformation = v.InferOutput<typeof VoiceInformationSchema>

export const ChannelSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.object({
          channel_type: v.literal('SavedMessages'),
          _id: v.pipe(v.string(), v.description('Unique Id')),
          user: v.pipe(v.string(), v.description('Id of the user this channel belongs to')),
        }),
        v.description('Personal "Saved Notes" channel which allows users to save messages'),
      ),
      v.pipe(
        v.object({
          channel_type: v.literal('DirectMessage'),
          _id: v.pipe(v.string(), v.description('Unique Id')),
          active: v.pipe(
            v.boolean(),
            v.description('Whether this direct message channel is currently open on both sides'),
          ),
          recipients: v.pipe(
            v.array(v.string()),
            v.description('2-tuple of user ids participating in direct message'),
          ),
          last_message_id: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Id of the last message sent in this channel'),
            ),
          ),
        }),
        v.description('Direct message channel between two users'),
      ),
      v.pipe(
        v.object({
          channel_type: v.literal('Group'),
          _id: v.pipe(v.string(), v.description('Unique Id')),
          name: v.pipe(v.string(), v.description('Display name of the channel')),
          owner: v.pipe(v.string(), v.description('User id of the owner of the group')),
          description: v.optional(
            v.pipe(v.nullable(v.string()), v.description('Channel description')),
          ),
          recipients: v.pipe(
            v.array(v.string()),
            v.description('Array of user ids participating in channel'),
          ),
          icon: v.optional(v.pipe(v.nullable(FileSchema), v.description('Custom icon attachment'))),
          last_message_id: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Id of the last message sent in this channel'),
            ),
          ),
          permissions: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
              v.description(
                'Permissions assigned to members of this group (does not apply to the owner of the group)',
              ),
            ),
          ),
          nsfw: v.optional(
            v.pipe(v.boolean(), v.description('Whether this group is marked as not safe for work')),
          ),
        }),
        v.description('Group channel between 1 or more participants'),
      ),
      v.pipe(
        v.object({
          channel_type: v.literal('TextChannel'),
          _id: v.pipe(v.string(), v.description('Unique Id')),
          server: v.pipe(v.string(), v.description('Id of the server this channel belongs to')),
          name: v.pipe(v.string(), v.description('Display name of the channel')),
          description: v.optional(
            v.pipe(v.nullable(v.string()), v.description('Channel description')),
          ),
          icon: v.optional(v.pipe(v.nullable(FileSchema), v.description('Custom icon attachment'))),
          last_message_id: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Id of the last message sent in this channel'),
            ),
          ),
          default_permissions: v.optional(
            v.pipe(
              v.nullable(OverrideFieldSchema),
              v.description('Default permissions assigned to users in this channel'),
            ),
          ),
          role_permissions: v.optional(
            v.pipe(
              v.record(v.string(), OverrideFieldSchema),
              v.description('Permissions assigned based on role to this channel'),
            ),
          ),
          nsfw: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether this channel is marked as not safe for work'),
            ),
          ),
          voice: v.optional(
            v.pipe(
              v.nullable(VoiceInformationSchema),
              v.description('Voice Information for when this channel is also a voice channel'),
            ),
          ),
          slowmode: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(0n),
                  v.maxValue(18446744073709551615n),
                  v.minValue(0n),
                ),
              ),
              v.description("The channel's slowmode delay in seconds"),
            ),
          ),
        }),
        v.description('Text channel belonging to a server'),
      ),
    ]),
    v.description('Channel'),
  ),
  v.metadata({ ref: 'Channel' }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const MutualResponseSchema = v.pipe(
  v.pipe(
    v.object({
      users: v.pipe(
        v.array(v.string()),
        v.description('Array of mutual user IDs that both users are friends with'),
      ),
      servers: v.pipe(
        v.array(v.string()),
        v.description('Array of mutual server IDs that both users are in'),
      ),
      channels: v.pipe(
        v.array(v.string()),
        v.description('Array of mutual group and dm IDs that both users are in'),
      ),
    }),
    v.description('Mutual friends, servers, groups and DMs response'),
  ),
  v.metadata({ ref: 'MutualResponse' }),
)

export type MutualResponse = v.InferOutput<typeof MutualResponseSchema>

export const DataSendFriendRequestSchema = v.pipe(
  v.pipe(
    v.object({
      username: v.pipe(
        v.string(),
        v.description('Username and discriminator combo separated by #'),
      ),
    }),
    v.description('User lookup information'),
  ),
  v.metadata({ ref: 'DataSendFriendRequest' }),
)

export type DataSendFriendRequest = v.InferOutput<typeof DataSendFriendRequestSchema>

export const BotWithUserResponseSchema = v.pipe(
  v.pipe(
    v.object({
      user: UserSchema,
      _id: v.pipe(v.string(), v.description('Bot Id')),
      owner: v.pipe(v.string(), v.description('User Id of the bot owner')),
      token: v.pipe(v.string(), v.description('Token used to authenticate requests for this bot')),
      public: v.pipe(
        v.boolean(),
        v.description('Whether the bot is public (may be invited by anyone)'),
      ),
      default_permissions: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The permissions the bot will ask to have upon being invited to a server,'),
        ),
      ),
      analytics: v.optional(v.pipe(v.boolean(), v.description('Whether to enable analytics'))),
      discoverable: v.optional(
        v.pipe(v.boolean(), v.description('Whether this bot should be publicly discoverable')),
      ),
      interactions_url: v.optional(
        v.pipe(v.string(), v.description('Reserved; URL for handling interactions')),
      ),
      terms_of_service_url: v.optional(
        v.pipe(v.string(), v.description('URL for terms of service')),
      ),
      privacy_policy_url: v.optional(v.pipe(v.string(), v.description('URL for privacy policy'))),
      flags: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
          v.description('Enum of bot flags'),
        ),
      ),
    }),
    v.description('Bot with user response'),
  ),
  v.metadata({ ref: 'BotWithUserResponse' }),
)

export type BotWithUserResponse = v.InferOutput<typeof BotWithUserResponseSchema>

export const DataCreateBotSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^(\p{L}|[\d_.-])+$/u), v.minCodePoints(2), v.maxCodePoints(32)),
        v.description('Bot username'),
      ),
    }),
    v.description('Bot Details'),
  ),
  v.metadata({ ref: 'DataCreateBot' }),
)

export type DataCreateBot = v.InferOutput<typeof DataCreateBotSchema>

export const InviteBotDestinationSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.object({ server: v.pipe(v.string(), v.description('Server Id')) }),
        v.description('Invite to a server'),
      ),
      v.pipe(
        v.object({ group: v.pipe(v.string(), v.description('Group Id')) }),
        v.description('Invite to a group'),
      ),
    ]),
    v.description('Where we are inviting a bot to'),
  ),
  v.metadata({ ref: 'InviteBotDestination' }),
)

export type InviteBotDestination = v.InferOutput<typeof InviteBotDestinationSchema>

export const PublicBotSchema = v.pipe(
  v.pipe(
    v.object({
      _id: v.pipe(v.string(), v.description('Bot Id')),
      username: v.pipe(v.string(), v.description('Bot Username')),
      avatar: v.optional(v.pipe(v.string(), v.description('Profile Avatar'))),
      description: v.optional(v.pipe(v.string(), v.description('Profile Description'))),
      privacy_policy_url: v.optional(v.pipe(v.string(), v.description('URL for privacy policy'))),
      terms_of_service_url: v.optional(
        v.pipe(v.string(), v.description('URL for terms of service')),
      ),
      default_permissions: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Permissions the bot will ask for'),
        ),
      ),
    }),
    v.description('Public Bot'),
  ),
  v.metadata({ ref: 'PublicBot' }),
)

export type PublicBot = v.InferOutput<typeof PublicBotSchema>

export const BotSchema = v.pipe(
  v.pipe(
    v.object({
      _id: v.pipe(v.string(), v.description('Bot Id')),
      owner: v.pipe(v.string(), v.description('User Id of the bot owner')),
      token: v.pipe(v.string(), v.description('Token used to authenticate requests for this bot')),
      public: v.pipe(
        v.boolean(),
        v.description('Whether the bot is public (may be invited by anyone)'),
      ),
      default_permissions: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The permissions the bot will ask to have upon being invited to a server,'),
        ),
      ),
      analytics: v.optional(v.pipe(v.boolean(), v.description('Whether to enable analytics'))),
      discoverable: v.optional(
        v.pipe(v.boolean(), v.description('Whether this bot should be publicly discoverable')),
      ),
      interactions_url: v.optional(
        v.pipe(v.string(), v.description('Reserved; URL for handling interactions')),
      ),
      terms_of_service_url: v.optional(
        v.pipe(v.string(), v.description('URL for terms of service')),
      ),
      privacy_policy_url: v.optional(v.pipe(v.string(), v.description('URL for privacy policy'))),
      flags: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
          v.description('Enum of bot flags'),
        ),
      ),
    }),
    v.description('Bot'),
  ),
  v.metadata({ ref: 'Bot' }),
)

export type Bot = v.InferOutput<typeof BotSchema>

export const FetchBotResponseSchema = v.pipe(
  v.pipe(
    v.object({
      bot: v.pipe(BotSchema, v.description('Bot object')),
      user: v.pipe(UserSchema, v.description('User object')),
    }),
    v.description('Bot Response'),
  ),
  v.metadata({ ref: 'FetchBotResponse' }),
)

export type FetchBotResponse = v.InferOutput<typeof FetchBotResponseSchema>

export const OwnedBotsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      bots: v.pipe(v.array(BotSchema), v.description('Bot objects')),
      users: v.pipe(v.array(UserSchema), v.description('User objects')),
    }),
    v.description(
      'Owned Bots Response\n\nBoth lists are sorted by their IDs.\n\nTODO: user should be in bot object',
    ),
  ),
  v.metadata({ ref: 'OwnedBotsResponse' }),
)

export type OwnedBotsResponse = v.InferOutput<typeof OwnedBotsResponseSchema>

export const FieldsBotSchema = v.pipe(
  v.pipe(v.picklist(['Token', 'InteractionsURL']), v.description('Optional fields on bot object')),
  v.metadata({ ref: 'FieldsBot' }),
)

export type FieldsBot = v.InferOutput<typeof FieldsBotSchema>

export const DataEditBotSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(\p{L}|[\d_.-])+$/u),
              v.minCodePoints(2),
              v.maxCodePoints(32),
            ),
          ),
          v.description('Bot username'),
        ),
      ),
      public: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Whether the bot can be added by anyone')),
      ),
      default_permissions: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The permissions the bot will ask to have upon being invited to a server,'),
        ),
      ),
      analytics: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Whether analytics should be gathered for this bot\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
          ),
        ),
      ),
      interactions_url: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
          v.description('Interactions URL'),
        ),
      ),
      remove: v.pipe(
        v.optional(v.array(FieldsBotSchema), []),
        v.description('Fields to remove from bot object'),
      ),
    }),
    v.description('New Bot Details'),
  ),
  v.metadata({ ref: 'DataEditBot' }),
)

export type DataEditBot = v.InferOutput<typeof DataEditBotSchema>

export const DiscoverRequestTypeSchema = v.pipe(
  v.picklist(['Bot', 'Server']),
  v.metadata({ ref: 'DiscoverRequestType' }),
)

export type DiscoverRequestType = v.InferOutput<typeof DiscoverRequestTypeSchema>

export const DiscoverRequestStatusSchema = v.pipe(
  v.union([
    v.picklist(['Pending', 'UnderReview']),
    v.strictObject({ Removed: v.nullable(v.string()) }),
    v.strictObject({ Denied: v.nullable(v.string()) }),
    v.strictObject({ Approved: v.nullable(v.string()) }),
  ]),
  v.metadata({ ref: 'DiscoverRequestStatus' }),
)

export type DiscoverRequestStatus = v.InferOutput<typeof DiscoverRequestStatusSchema>

export const DiscoverRequestSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(DiscoverRequestTypeSchema, v.description('The type of request.')),
      id: v.pipe(v.string(), v.description('The ID of the bot/server')),
      status: v.pipe(DiscoverRequestStatusSchema, v.description('status of the request')),
    }),
    v.description('Discover request'),
  ),
  v.metadata({ ref: 'DiscoverRequest' }),
)

export type DiscoverRequest = v.InferOutput<typeof DiscoverRequestSchema>

export const FieldsChannelSchema = v.pipe(
  v.pipe(
    v.picklist(['Description', 'Icon', 'DefaultPermissions', 'Voice', 'Slowmode']),
    v.description('Optional fields on channel object'),
  ),
  v.metadata({ ref: 'FieldsChannel' }),
)

export type FieldsChannel = v.InferOutput<typeof FieldsChannelSchema>

export const DataEditChannelSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
          v.description('Channel name'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
          v.description('Channel description'),
        ),
      ),
      owner: v.optional(v.pipe(v.nullable(v.string()), v.description('Group owner'))),
      icon: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
          v.description('Icon\n\nProvide an Autumn attachment Id.'),
        ),
      ),
      nsfw: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Whether this channel is age-restricted')),
      ),
      archived: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Whether this channel is archived')),
      ),
      voice: v.optional(
        v.pipe(
          v.nullable(VoiceInformationSchema),
          v.description('Voice Information for voice channels'),
        ),
      ),
      slowmode: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
              v.maxValue(21600n),
            ),
          ),
          v.description("The channel's slow mode delay in seconds, up to 6 hours"),
        ),
      ),
      remove: v.pipe(
        v.optional(v.array(FieldsChannelSchema), []),
        v.description('Fields to remove from channel'),
      ),
    }),
    v.description('New webhook information'),
  ),
  v.metadata({ ref: 'DataEditChannel' }),
)

export type DataEditChannel = v.InferOutput<typeof DataEditChannelSchema>

export const ISO8601TimestampSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('ISO8601 formatted timestamp'),
    v.metadata({ examples: ['1970-01-01T00:00:00Z'] }),
  ),
  v.metadata({ ref: 'ISO8601 Timestamp' }),
)

export type ISO8601Timestamp = v.InferOutput<typeof ISO8601TimestampSchema>

export const InviteSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.object({
          type: v.literal('Server'),
          _id: v.pipe(v.string(), v.description('Invite code')),
          server: v.pipe(v.string(), v.description('Id of the server this invite points to')),
          creator: v.pipe(v.string(), v.description('Id of user who created this invite')),
          channel: v.pipe(
            v.string(),
            v.description('Id of the server channel this invite points to'),
          ),
          max_uses: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(0n),
                  v.maxValue(18446744073709551615n),
                  v.minValue(0n),
                ),
              ),
              v.description('Maximum number of times this invite can be used'),
            ),
          ),
          uses: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Number of times this invite has been used'),
          ),
          expires: v.optional(
            v.pipe(
              v.nullable(ISO8601TimestampSchema),
              v.description('Timestamp at which this invite expires'),
            ),
          ),
        }),
        v.description('Invite to a specific server channel'),
      ),
      v.pipe(
        v.object({
          type: v.literal('Group'),
          _id: v.pipe(v.string(), v.description('Invite code')),
          creator: v.pipe(v.string(), v.description('Id of user who created this invite')),
          channel: v.pipe(
            v.string(),
            v.description('Id of the group channel this invite points to'),
          ),
          max_uses: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(0n),
                  v.maxValue(18446744073709551615n),
                  v.minValue(0n),
                ),
              ),
              v.description('Maximum number of times this invite can be used'),
            ),
          ),
          uses: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Number of times this invite has been used'),
          ),
          expires: v.optional(
            v.pipe(
              v.nullable(ISO8601TimestampSchema),
              v.description('Timestamp at which this invite expires'),
            ),
          ),
        }),
        v.description('Invite to a group channel'),
      ),
    ]),
    v.description('Invite'),
  ),
  v.metadata({ ref: 'Invite' }),
)

export type Invite = v.InferOutput<typeof InviteSchema>

export const DataCreateInviteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        max_uses: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(1n),
              v.maxValue(100n),
            ),
          ),
          v.description('Maximum number of times this invite can be used'),
        ),
        expires: v.pipe(
          v.nullable(ISO8601TimestampSchema),
          v.description('Number of seconds until this invite expires'),
        ),
      }),
    ),
    v.description('Create Invite'),
  ),
  v.metadata({ ref: 'DataCreateInvite' }),
)

export type DataCreateInvite = v.InferOutput<typeof DataCreateInviteSchema>

export const MemberCompositeKeySchema = v.pipe(
  v.pipe(
    v.object({
      server: v.pipe(v.string(), v.description('Server Id')),
      user: v.pipe(v.string(), v.description('User Id')),
    }),
    v.description('Composite primary key consisting of server and user id'),
  ),
  v.metadata({ ref: 'MemberCompositeKey' }),
)

export type MemberCompositeKey = v.InferOutput<typeof MemberCompositeKeySchema>

export const MemberSchema = v.pipe(
  v.pipe(
    v.object({
      _id: v.pipe(MemberCompositeKeySchema, v.description('Unique member id')),
      joined_at: v.pipe(
        ISO8601TimestampSchema,
        v.description('Time at which this user joined the server'),
      ),
      nickname: v.optional(v.pipe(v.nullable(v.string()), v.description("Member's nickname"))),
      pronouns: v.optional(v.pipe(v.nullable(v.string()), v.description("Member's pronouns"))),
      avatar: v.optional(v.pipe(v.nullable(FileSchema), v.description('Avatar attachment'))),
      roles: v.optional(v.pipe(v.array(v.string()), v.description("Member's roles"))),
      timeout: v.optional(
        v.pipe(
          v.nullable(ISO8601TimestampSchema),
          v.description('Timestamp this member is timed out until'),
        ),
      ),
      can_publish: v.optional(
        v.pipe(v.boolean(), v.description('Whether the member is server-wide voice muted')),
      ),
      can_receive: v.optional(
        v.pipe(v.boolean(), v.description('Whether the member is server-wide voice deafened')),
      ),
    }),
    v.description('Server Member'),
  ),
  v.metadata({ ref: 'Member' }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const MessageWebhookSchema = v.pipe(
  v.pipe(
    v.object({ name: v.string(), avatar: v.optional(v.nullable(v.string())) }),
    v.description('Information about the webhook bundled with Message'),
  ),
  v.metadata({ ref: 'MessageWebhook' }),
)

export type MessageWebhook = v.InferOutput<typeof MessageWebhookSchema>

export const SystemMessageSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({ type: v.literal('text'), content: v.string() }),
      v.object({ type: v.literal('user_added'), id: v.string(), by: v.string() }),
      v.object({ type: v.literal('user_remove'), id: v.string(), by: v.string() }),
      v.object({ type: v.literal('user_joined'), id: v.string() }),
      v.object({ type: v.literal('user_left'), id: v.string() }),
      v.object({ type: v.literal('user_kicked'), id: v.string() }),
      v.object({ type: v.literal('user_banned'), id: v.string() }),
      v.object({ type: v.literal('channel_renamed'), name: v.string(), by: v.string() }),
      v.object({ type: v.literal('channel_description_changed'), by: v.string() }),
      v.object({ type: v.literal('channel_icon_changed'), by: v.string() }),
      v.object({ type: v.literal('channel_ownership_changed'), from: v.string(), to: v.string() }),
      v.object({ type: v.literal('message_pinned'), id: v.string(), by: v.string() }),
      v.object({ type: v.literal('message_unpinned'), id: v.string(), by: v.string() }),
      v.object({
        type: v.literal('call_started'),
        by: v.string(),
        finished_at: v.optional(v.nullable(ISO8601TimestampSchema)),
      }),
    ]),
    v.description('System Event'),
  ),
  v.metadata({ ref: 'SystemMessage' }),
)

export type SystemMessage = v.InferOutput<typeof SystemMessageSchema>

export const LightspeedTypeSchema = v.pipe(
  v.pipe(v.literal('Channel'), v.description('Type of remote Lightspeed.tv content')),
  v.metadata({ ref: 'LightspeedType' }),
)

export type LightspeedType = v.InferOutput<typeof LightspeedTypeSchema>

export const TwitchTypeSchema = v.pipe(
  v.pipe(v.picklist(['Channel', 'Video', 'Clip']), v.description('Type of remote Twitch content')),
  v.metadata({ ref: 'TwitchType' }),
)

export type TwitchType = v.InferOutput<typeof TwitchTypeSchema>

export const BandcampTypeSchema = v.pipe(
  v.pipe(v.picklist(['Album', 'Track']), v.description('Type of remote Bandcamp content')),
  v.metadata({ ref: 'BandcampType' }),
)

export type BandcampType = v.InferOutput<typeof BandcampTypeSchema>

export const SpecialSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.object({ type: v.literal('None') }), v.description('No remote content')),
      v.pipe(
        v.object({ type: v.literal('GIF') }),
        v.description(
          'Content hint that this contains a GIF\n\nUse metadata to find video or image to play',
        ),
      ),
      v.pipe(
        v.object({
          type: v.literal('YouTube'),
          id: v.string(),
          creator_name: v.optional(v.nullable(v.string())),
          creator_url: v.optional(v.nullable(v.string())),
          timestamp: v.optional(v.nullable(v.string())),
        }),
        v.description('YouTube video'),
      ),
      v.pipe(
        v.object({
          type: v.literal('Lightspeed'),
          content_type: LightspeedTypeSchema,
          id: v.string(),
        }),
        v.description('Lightspeed.tv stream'),
      ),
      v.pipe(
        v.object({ type: v.literal('Twitch'), content_type: TwitchTypeSchema, id: v.string() }),
        v.description('Twitch stream or clip'),
      ),
      v.pipe(
        v.object({
          type: v.literal('XApp'),
          id: v.string(),
          text: v.string(),
          author_name: v.string(),
          author_handle: v.string(),
          author_url: v.string(),
          author_avatar_url: v.optional(v.nullable(v.string())),
          created_timestamp: v.pipe(v.number(), v.integer(), v.minValue(0)),
          quote_id: v.optional(v.nullable(v.string())),
          quote_text: v.optional(v.nullable(v.string())),
          quote_author_handle: v.optional(v.nullable(v.string())),
          quote_author_name: v.optional(v.nullable(v.string())),
          quote_author_url: v.optional(v.nullable(v.string())),
          replies: v.pipe(v.number(), v.integer(), v.minValue(0)),
          reposts: v.pipe(v.number(), v.integer(), v.minValue(0)),
          likes: v.pipe(v.number(), v.integer(), v.minValue(0)),
          views: v.pipe(v.number(), v.integer(), v.minValue(0)),
        }),
        v.description('X/Twitter post'),
      ),
      v.pipe(
        v.object({ type: v.literal('Spotify'), content_type: v.string(), id: v.string() }),
        v.description('Spotify track'),
      ),
      v.pipe(v.object({ type: v.literal('Soundcloud') }), v.description('Soundcloud track')),
      v.pipe(
        v.object({ type: v.literal('Bandcamp'), content_type: BandcampTypeSchema, id: v.string() }),
        v.description('Bandcamp track'),
      ),
      v.object({
        type: v.literal('AppleMusic'),
        album_id: v.string(),
        track_id: v.optional(v.nullable(v.string())),
      }),
      v.pipe(
        v.object({ type: v.literal('Streamable'), id: v.string() }),
        v.description('Streamable Video'),
      ),
      v.pipe(
        v.object({ type: v.literal('Gifbox'), poster_url: v.optional(v.nullable(v.string())) }),
        v.description('Gifbox'),
      ),
    ]),
    v.description('Information about special remote content'),
  ),
  v.metadata({ ref: 'Special' }),
)

export type Special = v.InferOutput<typeof SpecialSchema>

export const ImageSizeSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.literal('Large'), v.description('Show large preview at the bottom of the embed')),
      v.pipe(v.literal('Preview'), v.description('Show small preview to the side of the embed')),
    ]),
    v.description('Image positioning and size'),
  ),
  v.metadata({ ref: 'ImageSize' }),
)

export type ImageSize = v.InferOutput<typeof ImageSizeSchema>

export const ImageSchema = v.pipe(
  v.pipe(
    v.object({
      url: v.pipe(v.string(), v.description('URL to the original image')),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Width of the image'),
      ),
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Height of the image'),
      ),
      size: v.pipe(ImageSizeSchema, v.description('Positioning and size')),
      animated: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether the image is animated (GIF, APNG or animated WebP)\n\n`false` if this could not be determined',
        ),
      ),
    }),
    v.description('Image'),
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const VideoSchema = v.pipe(
  v.pipe(
    v.object({
      url: v.pipe(v.string(), v.description('URL to the original video')),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Width of the video'),
      ),
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Height of the video'),
      ),
    }),
    v.description('Video'),
  ),
  v.metadata({ ref: 'Video' }),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const EmbedSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.object({
          type: v.literal('Website'),
          url: v.optional(v.pipe(v.nullable(v.string()), v.description('Direct URL to web page'))),
          original_url: v.optional(
            v.pipe(v.nullable(v.string()), v.description('Original direct URL')),
          ),
          special: v.optional(v.pipe(v.nullable(SpecialSchema), v.description('Remote content'))),
          title: v.optional(v.pipe(v.nullable(v.string()), v.description('Title of website'))),
          description: v.optional(
            v.pipe(v.nullable(v.string()), v.description('Description of website')),
          ),
          image: v.optional(v.pipe(v.nullable(ImageSchema), v.description('Embedded image'))),
          video: v.optional(v.pipe(v.nullable(VideoSchema), v.description('Embedded video'))),
          site_name: v.optional(v.pipe(v.nullable(v.string()), v.description('Site name'))),
          icon_url: v.optional(v.pipe(v.nullable(v.string()), v.description('URL to site icon'))),
          colour: v.optional(v.pipe(v.nullable(v.string()), v.description('CSS Colour'))),
        }),
        v.description('Website metadata'),
      ),
      v.pipe(
        v.object({
          type: v.literal('Image'),
          url: v.pipe(v.string(), v.description('URL to the original image')),
          width: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Width of the image'),
          ),
          height: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Height of the image'),
          ),
          size: v.pipe(ImageSizeSchema, v.description('Positioning and size')),
          animated: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether the image is animated (GIF, APNG or animated WebP)\n\n`false` if this could not be determined',
            ),
          ),
        }),
        v.description('Image'),
      ),
      v.pipe(
        v.object({
          type: v.literal('Video'),
          url: v.pipe(v.string(), v.description('URL to the original video')),
          width: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Width of the video'),
          ),
          height: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Height of the video'),
          ),
        }),
        v.description('Video'),
      ),
      v.pipe(
        v.object({
          type: v.literal('Text'),
          icon_url: v.optional(v.pipe(v.nullable(v.string()), v.description('URL to icon'))),
          url: v.optional(v.pipe(v.nullable(v.string()), v.description('URL for title'))),
          title: v.optional(v.pipe(v.nullable(v.string()), v.description('Title of text embed'))),
          description: v.optional(
            v.pipe(v.nullable(v.string()), v.description('Description of text embed')),
          ),
          media: v.optional(
            v.pipe(v.nullable(FileSchema), v.description('ID of uploaded autumn file')),
          ),
          colour: v.optional(v.pipe(v.nullable(v.string()), v.description('CSS Colour'))),
        }),
        v.description('Text Embed'),
      ),
      v.object({ type: v.literal('None') }),
    ]),
    v.description('Embed'),
  ),
  v.metadata({ ref: 'Embed' }),
)

export type Embed = v.InferOutput<typeof EmbedSchema>

export const InteractionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reactions: v.pipe(
          v.nullable(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          v.description('Reactions which should always appear and be distinct'),
        ),
        restrict_reactions: v.pipe(
          v.boolean(),
          v.description(
            'Whether reactions should be restricted to the given list\n\nCan only be set to true if reactions list is of at least length 1',
          ),
        ),
      }),
    ),
    v.description('Information to guide interactions on this message'),
  ),
  v.metadata({ ref: 'Interactions' }),
)

export type Interactions = v.InferOutput<typeof InteractionsSchema>

export const MasqueradeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
          v.description('Replace the display name shown on this message'),
        ),
        avatar: v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
          v.description('Replace the avatar shown on this message (URL to image file)'),
        ),
        colour: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
          ),
          v.description(
            'Replace the display role colour shown on this message\n\nMust have `ManageRole` permission to use',
          ),
        ),
      }),
    ),
    v.description('Name and / or avatar override information'),
  ),
  v.metadata({ ref: 'Masquerade' }),
)

export type Masquerade = v.InferOutput<typeof MasqueradeSchema>

export const MessageSchema = v.pipe(
  v.pipe(
    v.object({
      _id: v.pipe(v.string(), v.description('Unique Id')),
      nonce: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Unique value generated by client sending this message'),
        ),
      ),
      channel: v.pipe(v.string(), v.description('Id of the channel this message was sent in')),
      author: v.pipe(v.string(), v.description('Id of the user or webhook that sent this message')),
      user: v.optional(
        v.pipe(v.nullable(UserSchema), v.description('The user that sent this message')),
      ),
      member: v.optional(
        v.pipe(v.nullable(MemberSchema), v.description('The member that sent this message')),
      ),
      webhook: v.optional(
        v.pipe(
          v.nullable(MessageWebhookSchema),
          v.description('The webhook that sent this message'),
        ),
      ),
      content: v.optional(v.pipe(v.nullable(v.string()), v.description('Message content'))),
      system: v.optional(v.pipe(v.nullable(SystemMessageSchema), v.description('System message'))),
      attachments: v.optional(
        v.pipe(v.nullable(v.array(FileSchema)), v.description('Array of attachments')),
      ),
      edited: v.optional(
        v.pipe(
          v.nullable(ISO8601TimestampSchema),
          v.description('Time at which this message was last edited'),
        ),
      ),
      embeds: v.optional(
        v.pipe(v.nullable(v.array(EmbedSchema)), v.description('Attached embeds to this message')),
      ),
      mentions: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Array of user ids mentioned in this message'),
        ),
      ),
      role_mentions: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Array of role ids mentioned in this message'),
        ),
      ),
      replies: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Array of message ids this message is replying to'),
        ),
      ),
      reactions: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          v.description('Hashmap of emoji IDs to array of user IDs'),
        ),
      ),
      interactions: v.optional(
        v.pipe(
          InteractionsSchema,
          v.description('Information about how this message should be interacted with'),
        ),
      ),
      masquerade: v.optional(
        v.pipe(
          v.nullable(MasqueradeSchema),
          v.description('Name and / or avatar overrides for this message'),
        ),
      ),
      pinned: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Whether or not the message in pinned')),
      ),
      flags: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
          v.description(
            'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
          ),
        ),
      ),
    }),
    v.description('Message'),
  ),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const ReplyIntentSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.description('Message Id')),
      mention: v.pipe(
        v.boolean(),
        v.description("Whether this reply should mention the message's author"),
      ),
      fail_if_not_exists: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            "Whether to error if the referenced message doesn't exist. Otherwise, send a message without this reply. Default is true.",
          ),
        ),
      ),
    }),
    v.description('What this message should reply to and how'),
  ),
  v.metadata({ ref: 'ReplyIntent' }),
)

export type ReplyIntent = v.InferOutput<typeof ReplyIntentSchema>

export const SendableEmbedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        icon_url: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
        url: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
        title: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        description: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
        media: v.nullable(v.string()),
        colour: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
      }),
    ),
    v.description('Representation of a text embed before it is sent.'),
  ),
  v.metadata({ ref: 'SendableEmbed' }),
)

export type SendableEmbed = v.InferOutput<typeof SendableEmbedSchema>

export const DataMessageSendSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nonce: v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
          v.description(
            'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
          ),
        ),
        content: v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0))),
          v.description('Message content to send'),
        ),
        attachments: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Attachments to include in message'),
        ),
        replies: v.pipe(
          v.nullable(v.array(ReplyIntentSchema)),
          v.description('Messages to reply to'),
        ),
        embeds: v.pipe(
          v.nullable(v.array(SendableEmbedSchema)),
          v.description(
            'Embeds to include in message\n\nText embed content contributes to the content length cap',
          ),
        ),
        masquerade: v.pipe(
          v.nullable(MasqueradeSchema),
          v.description('Masquerade to apply to this message'),
        ),
        interactions: v.pipe(
          v.nullable(InteractionsSchema),
          v.description('Information about how this message should be interacted with'),
        ),
        flags: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
          ),
          v.description(
            'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
          ),
        ),
      }),
    ),
    v.description('Message to send'),
  ),
  v.metadata({ ref: 'DataMessageSend' }),
)

export type DataMessageSend = v.InferOutput<typeof DataMessageSendSchema>

export const BulkMessageResponseSchema = v.pipe(
  v.pipe(
    v.union([
      v.array(MessageSchema),
      v.object({
        messages: v.pipe(v.array(MessageSchema), v.description('List of messages')),
        users: v.pipe(v.array(UserSchema), v.description('List of users')),
        members: v.optional(
          v.pipe(v.nullable(v.array(MemberSchema)), v.description('List of members')),
        ),
      }),
    ]),
    v.description('Bulk Message Response'),
  ),
  v.metadata({ ref: 'BulkMessageResponse' }),
)

export type BulkMessageResponse = v.InferOutput<typeof BulkMessageResponseSchema>

export const MessageSortSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.literal('Relevance'), v.description('Sort by the most relevant messages')),
      v.pipe(v.literal('Latest'), v.description('Sort by the newest messages first')),
      v.pipe(v.literal('Oldest'), v.description('Sort by the oldest messages first')),
    ]),
    v.description('Message Sort\n\nSort used for retrieving messages'),
  ),
  v.metadata({ ref: 'MessageSort' }),
)

export type MessageSort = v.InferOutput<typeof MessageSortSchema>

export const DataMessageSearchSchema = v.pipe(
  v.pipe(
    v.object({
      query: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
          v.description(
            'Full-text search query\n\nSee [MongoDB documentation](https://docs.mongodb.com/manual/text-search/#-text-operator) for more information.',
          ),
        ),
      ),
      pinned: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether to only search for pinned messages, cannot be sent with `query`.'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(100n),
            ),
          ),
          v.description('Maximum number of messages to fetch'),
        ),
      ),
      before: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.codePoints(26))),
          v.description('Message id before which messages should be fetched'),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.codePoints(26))),
          v.description('Message id after which messages should be fetched'),
        ),
      ),
      sort: v.pipe(
        v.optional(MessageSortSchema, 'Relevance'),
        v.description('Message sort direction\n\nBy default, it will be sorted by latest.'),
      ),
      include_users: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether to include user (and member, if server channel) objects'),
        ),
      ),
    }),
    v.description('Options for searching for messages'),
  ),
  v.metadata({ ref: 'DataMessageSearch' }),
)

export type DataMessageSearch = v.InferOutput<typeof DataMessageSearchSchema>

export const DataEditMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('New message content'),
        ),
        embeds: v.pipe(
          v.nullable(v.pipe(v.array(SendableEmbedSchema), v.minLength(0), v.maxLength(10))),
          v.description('Embeds to include in the message'),
        ),
      }),
    ),
    v.description('Changes to make to message'),
  ),
  v.metadata({ ref: 'DataEditMessage' }),
)

export type DataEditMessage = v.InferOutput<typeof DataEditMessageSchema>

export const OptionsBulkDeleteSchema = v.pipe(
  v.pipe(
    v.object({
      ids: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
        v.description('Message IDs'),
      ),
    }),
    v.description('Options for bulk deleting messages'),
  ),
  v.metadata({ ref: 'OptionsBulkDelete' }),
)

export type OptionsBulkDelete = v.InferOutput<typeof OptionsBulkDeleteSchema>

export const DataCreateGroupSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('Group name'),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
          v.description('Group description'),
        ),
      ),
      icon: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
          v.description('Group icon'),
        ),
      ),
      users: v.pipe(
        v.optional(
          v.pipe(
            v.array(v.string()),
            v.minLength(0),
            v.maxLength(49),
            v.check((input) => new Set(input).size === input.length),
          ),
          [],
        ),
        v.description('Array of user IDs to add to the group\n\nMust be friends with these users.'),
      ),
      nsfw: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Whether this group is age-restricted')),
      ),
    }),
    v.description('Create new group'),
  ),
  v.metadata({ ref: 'DataCreateGroup' }),
)

export type DataCreateGroup = v.InferOutput<typeof DataCreateGroupSchema>

export const CreateVoiceUserResponseSchema = v.pipe(
  v.pipe(
    v.object({
      token: v.pipe(v.string(), v.description('Token for authenticating with the voice server')),
      url: v.pipe(v.string(), v.description('Url of the livekit server to connect to')),
    }),
    v.description('Voice server token response'),
  ),
  v.metadata({ ref: 'CreateVoiceUserResponse' }),
)

export type CreateVoiceUserResponse = v.InferOutput<typeof CreateVoiceUserResponseSchema>

export const DataJoinCallSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        node: v.pipe(v.nullable(v.string()), v.description('Name of the node to join')),
        force_disconnect: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Whether to force disconnect any other existing voice connections\n\nUseful for disconnecting on another device and joining on a new.',
          ),
        ),
        recipients: v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'Users which should be notified of the call starting\n\nOnly used when the user is the first one connected.',
          ),
        ),
      }),
    ),
    v.description('Join a voice channel'),
  ),
  v.metadata({ ref: 'DataJoinCall' }),
)

export type DataJoinCall = v.InferOutput<typeof DataJoinCallSchema>

export const OverrideSchema = v.pipe(
  v.pipe(
    v.object({
      allow: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.description('Allow bit flags'),
      ),
      deny: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.description('Disallow bit flags'),
      ),
    }),
    v.description('Representation of a single permission override'),
  ),
  v.metadata({ ref: 'Override' }),
)

export type Override = v.InferOutput<typeof OverrideSchema>

export const DataSetRolePermissionsSchema = v.pipe(
  v.pipe(
    v.object({
      permissions: v.pipe(
        OverrideSchema,
        v.description('Allow / deny values to set for this role'),
      ),
    }),
    v.description('New role permissions'),
  ),
  v.metadata({ ref: 'DataSetRolePermissions' }),
)

export type DataSetRolePermissions = v.InferOutput<typeof DataSetRolePermissionsSchema>

export const DataDefaultChannelPermissionsSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({
        permissions: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(0n),
            v.maxValue(18446744073709551615n),
            v.minValue(0n),
          ),
          v.description('Permission values to set for members in a `Group`'),
        ),
      }),
      v.object({
        permissions: v.pipe(
          OverrideSchema,
          v.description('Allow / deny values to set for members in this server channel'),
        ),
      }),
    ]),
    v.description('New default permissions'),
  ),
  v.metadata({ ref: 'DataDefaultChannelPermissions' }),
)

export type DataDefaultChannelPermissions = v.InferOutput<
  typeof DataDefaultChannelPermissionsSchema
>

export const WebhookSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.description('Webhook Id')),
      name: v.pipe(v.string(), v.description('The name of the webhook')),
      avatar: v.optional(
        v.pipe(v.nullable(FileSchema), v.description('The avatar of the webhook')),
      ),
      creator_id: v.pipe(v.string(), v.description('User that created this webhook')),
      channel_id: v.pipe(v.string(), v.description('The channel this webhook belongs to')),
      permissions: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.description('The permissions for the webhook'),
      ),
      token: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The private token for the webhook')),
      ),
    }),
    v.description('Webhook'),
  ),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const CreateWebhookBodySchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
      avatar: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)))),
    }),
    v.description('Information for the webhook'),
  ),
  v.metadata({ ref: 'CreateWebhookBody' }),
)

export type CreateWebhookBody = v.InferOutput<typeof CreateWebhookBodySchema>

export const CategorySchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('Unique ID for this category'),
      ),
      title: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('Title for this category'),
      ),
      channels: v.pipe(v.array(v.string()), v.description('Channels in this category')),
    }),
    v.description('Channel category'),
  ),
  v.metadata({ ref: 'Category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const SystemMessageChannelsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        user_joined: v.pipe(
          v.nullable(v.string()),
          v.description('ID of channel to send user join messages in'),
        ),
        user_left: v.pipe(
          v.nullable(v.string()),
          v.description('ID of channel to send user left messages in'),
        ),
        user_kicked: v.pipe(
          v.nullable(v.string()),
          v.description('ID of channel to send user kicked messages in'),
        ),
        user_banned: v.pipe(
          v.nullable(v.string()),
          v.description('ID of channel to send user banned messages in'),
        ),
      }),
    ),
    v.description('System message channel assignments'),
  ),
  v.metadata({ ref: 'SystemMessageChannels' }),
)

export type SystemMessageChannels = v.InferOutput<typeof SystemMessageChannelsSchema>

export const RoleSchema = v.pipe(
  v.pipe(
    v.object({
      _id: v.pipe(v.string(), v.description('Unique Id')),
      name: v.pipe(v.string(), v.description('Role name')),
      permissions: v.pipe(OverrideFieldSchema, v.description('Permissions available to this role')),
      colour: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Colour used for this role\n\nThis can be any valid CSS colour'),
        ),
      ),
      hoist: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this role should be shown separately on the member sidebar'),
        ),
      ),
      rank: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
        v.description('Ranking of this role'),
      ),
      icon: v.optional(v.pipe(v.nullable(FileSchema), v.description('Role icon'))),
      owner: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Id of the bot that owns this role, if it is a managed role'),
        ),
      ),
    }),
    v.description('Role'),
  ),
  v.metadata({ ref: 'Role' }),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const ServerSchema = v.pipe(
  v.pipe(
    v.object({
      _id: v.pipe(v.string(), v.description('Unique Id')),
      owner: v.pipe(v.string(), v.description('User id of the owner')),
      name: v.pipe(v.string(), v.description('Name of the server')),
      description: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Description for the server')),
      ),
      channels: v.pipe(v.array(v.string()), v.description('Channels within this server')),
      categories: v.optional(
        v.pipe(v.nullable(v.array(CategorySchema)), v.description('Categories for this server')),
      ),
      system_messages: v.optional(
        v.pipe(
          v.nullable(SystemMessageChannelsSchema),
          v.description('Configuration for sending system event messages'),
        ),
      ),
      roles: v.optional(
        v.pipe(v.record(v.string(), RoleSchema), v.description('Roles for this server')),
      ),
      default_permissions: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Default set of server and channel permissions'),
      ),
      icon: v.optional(v.pipe(v.nullable(FileSchema), v.description('Icon attachment'))),
      banner: v.optional(v.pipe(v.nullable(FileSchema), v.description('Banner attachment'))),
      flags: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
          v.description('Bitfield of server flags'),
        ),
      ),
      nsfw: v.optional(
        v.pipe(v.boolean(), v.description('Whether this server is flagged as not safe for work')),
      ),
      analytics: v.optional(v.pipe(v.boolean(), v.description('Whether to enable analytics'))),
      discoverable: v.optional(
        v.pipe(v.boolean(), v.description('Whether this server should be publicly discoverable')),
      ),
      approximate_member_count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Approximate amount of members in the server'),
      ),
    }),
    v.description('Server'),
  ),
  v.metadata({ ref: 'Server' }),
)

export type Server = v.InferOutput<typeof ServerSchema>

export const CreateServerLegacyResponseSchema = v.pipe(
  v.pipe(
    v.object({
      server: v.pipe(ServerSchema, v.description('Server object')),
      channels: v.pipe(v.array(ChannelSchema), v.description('Default channels')),
    }),
    v.description('Information returned when creating server'),
  ),
  v.metadata({ ref: 'CreateServerLegacyResponse' }),
)

export type CreateServerLegacyResponse = v.InferOutput<typeof CreateServerLegacyResponseSchema>

export const DataCreateServerSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('Server name'),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
          v.description('Server description'),
        ),
      ),
      nsfw: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Whether this server is age-restricted')),
      ),
    }),
    v.description('Information about new server to create'),
  ),
  v.metadata({ ref: 'DataCreateServer' }),
)

export type DataCreateServer = v.InferOutput<typeof DataCreateServerSchema>

export const FetchServerResponseSchema = v.pipe(
  v.pipe(
    v.union([
      ServerSchema,
      v.pipe(
        v.object({
          channels: v.pipe(v.array(v.string()), v.description('Channels within this server')),
          _id: v.pipe(v.string(), v.description('Unique Id')),
          owner: v.pipe(v.string(), v.description('User id of the owner')),
          name: v.pipe(v.string(), v.description('Name of the server')),
          description: v.optional(
            v.pipe(v.nullable(v.string()), v.description('Description for the server')),
          ),
          categories: v.optional(
            v.pipe(
              v.nullable(v.array(CategorySchema)),
              v.description('Categories for this server'),
            ),
          ),
          system_messages: v.optional(
            v.pipe(
              v.nullable(SystemMessageChannelsSchema),
              v.description('Configuration for sending system event messages'),
            ),
          ),
          roles: v.optional(
            v.pipe(v.record(v.string(), RoleSchema), v.description('Roles for this server')),
          ),
          default_permissions: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Default set of server and channel permissions'),
          ),
          icon: v.optional(v.pipe(v.nullable(FileSchema), v.description('Icon attachment'))),
          banner: v.optional(v.pipe(v.nullable(FileSchema), v.description('Banner attachment'))),
          flags: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
              v.description('Bitfield of server flags'),
            ),
          ),
          nsfw: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether this server is flagged as not safe for work'),
            ),
          ),
          analytics: v.optional(v.pipe(v.boolean(), v.description('Whether to enable analytics'))),
          discoverable: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether this server should be publicly discoverable'),
            ),
          ),
          approximate_member_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Approximate amount of members in the server'),
          ),
        }),
        v.description('Server'),
      ),
    ]),
    v.description('Fetch server information'),
  ),
  v.metadata({ ref: 'FetchServerResponse' }),
)

export type FetchServerResponse = v.InferOutput<typeof FetchServerResponseSchema>

export const FieldsServerSchema = v.pipe(
  v.pipe(
    v.picklist(['Description', 'Categories', 'SystemMessages', 'Icon', 'Banner']),
    v.description('Optional fields on server object'),
  ),
  v.metadata({ ref: 'FieldsServer' }),
)

export type FieldsServer = v.InferOutput<typeof FieldsServerSchema>

export const DataEditServerSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
          v.description('Server name'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
          v.description('Server description'),
        ),
      ),
      icon: v.optional(v.pipe(v.nullable(v.string()), v.description('Attachment Id for icon'))),
      banner: v.optional(v.pipe(v.nullable(v.string()), v.description('Attachment Id for banner'))),
      categories: v.optional(
        v.pipe(v.nullable(v.array(CategorySchema)), v.description('Category structure for server')),
      ),
      system_messages: v.optional(
        v.pipe(
          v.nullable(SystemMessageChannelsSchema),
          v.description('System message configuration'),
        ),
      ),
      flags: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Bitfield of server flags'),
        ),
      ),
      discoverable: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Whether this server is public and should show up on [Revolt Discover](https://rvlt.gg)',
          ),
        ),
      ),
      analytics: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Whether analytics should be collected for this server\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
          ),
        ),
      ),
      owner: v.optional(v.pipe(v.nullable(v.string()), v.description('User id of the new owner'))),
      remove: v.pipe(
        v.optional(v.array(FieldsServerSchema), []),
        v.description('Fields to remove from server object'),
      ),
    }),
    v.description('New server information'),
  ),
  v.metadata({ ref: 'DataEditServer' }),
)

export type DataEditServer = v.InferOutput<typeof DataEditServerSchema>

export const LegacyServerChannelTypeSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.literal('Text'), v.description('Text Channel')),
      v.pipe(v.literal('Voice'), v.description('Voice Channel')),
    ]),
    v.description('Server Channel Type'),
  ),
  v.metadata({ ref: 'LegacyServerChannelType' }),
)

export type LegacyServerChannelType = v.InferOutput<typeof LegacyServerChannelTypeSchema>

export const DataCreateServerChannelSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.optional(LegacyServerChannelTypeSchema, 'Text'),
        v.description('Channel type'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('Channel name'),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
          v.description('Channel description'),
        ),
      ),
      nsfw: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Whether this channel is age restricted')),
      ),
      voice: v.optional(
        v.pipe(
          v.nullable(VoiceInformationSchema),
          v.description('Voice Information for when this channel is also a voice channel'),
        ),
      ),
    }),
    v.description('Create new server channel'),
  ),
  v.metadata({ ref: 'DataCreateServerChannel' }),
)

export type DataCreateServerChannel = v.InferOutput<typeof DataCreateServerChannelSchema>

export const AllMemberResponseSchema = v.pipe(
  v.pipe(
    v.object({
      members: v.pipe(v.array(MemberSchema), v.description('List of members')),
      users: v.pipe(v.array(UserSchema), v.description('List of users')),
    }),
    v.description('Response with all members'),
  ),
  v.metadata({ ref: 'AllMemberResponse' }),
)

export type AllMemberResponse = v.InferOutput<typeof AllMemberResponseSchema>

export const MemberResponseSchema = v.pipe(
  v.pipe(
    v.union([
      MemberSchema,
      v.object({ member: MemberSchema, roles: v.record(v.string(), RoleSchema) }),
    ]),
    v.description('Member response'),
  ),
  v.metadata({ ref: 'MemberResponse' }),
)

export type MemberResponse = v.InferOutput<typeof MemberResponseSchema>

export const FieldsMemberSchema = v.pipe(
  v.pipe(
    v.picklist([
      'Nickname',
      'Pronouns',
      'Avatar',
      'Roles',
      'Timeout',
      'CanReceive',
      'CanPublish',
      'JoinedAt',
      'VoiceChannel',
    ]),
    v.description('Optional fields on server member object'),
  ),
  v.metadata({ ref: 'FieldsMember' }),
)

export type FieldsMember = v.InferOutput<typeof FieldsMemberSchema>

export const DataMemberEditSchema = v.pipe(
  v.pipe(
    v.object({
      nickname: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
          v.description('Member nickname'),
        ),
      ),
      pronouns: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24))),
          v.description('Member pronouns'),
        ),
      ),
      avatar: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Attachment Id to set for avatar')),
      ),
      roles: v.optional(
        v.pipe(v.nullable(v.array(v.string())), v.description('Array of role ids')),
      ),
      timeout: v.optional(
        v.pipe(
          v.nullable(ISO8601TimestampSchema),
          v.description('Timestamp this member is timed out until'),
        ),
      ),
      can_publish: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('server-wide voice muted')),
      ),
      can_receive: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('server-wide voice deafened')),
      ),
      voice_channel: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('voice channel to move to if already in a voice channel'),
        ),
      ),
      remove: v.pipe(
        v.optional(v.array(FieldsMemberSchema), []),
        v.description('Fields to remove from channel object'),
      ),
    }),
    v.description('New member information'),
  ),
  v.metadata({ ref: 'DataMemberEdit' }),
)

export type DataMemberEdit = v.InferOutput<typeof DataMemberEditSchema>

export const MemberQueryResponseSchema = v.pipe(
  v.object({
    members: v.pipe(v.array(MemberSchema), v.description('List of members')),
    users: v.pipe(v.array(UserSchema), v.description('List of users')),
  }),
  v.metadata({ ref: 'MemberQueryResponse' }),
)

export type MemberQueryResponse = v.InferOutput<typeof MemberQueryResponseSchema>

export const ServerBanSchema = v.pipe(
  v.pipe(
    v.object({
      _id: v.pipe(MemberCompositeKeySchema, v.description('Unique member id')),
      reason: v.optional(v.pipe(v.nullable(v.string()), v.description('Reason for ban creation'))),
    }),
    v.description('Server Ban'),
  ),
  v.metadata({ ref: 'ServerBan' }),
)

export type ServerBan = v.InferOutput<typeof ServerBanSchema>

export const DataBanCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reason: v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
          v.description('Ban reason'),
        ),
        delete_message_seconds: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
              v.maxValue(604800n),
            ),
          ),
          v.description('Messages to delete in seconds'),
        ),
      }),
    ),
    v.description('Information for new server ban'),
  ),
  v.metadata({ ref: 'DataBanCreate' }),
)

export type DataBanCreate = v.InferOutput<typeof DataBanCreateSchema>

export const BannedUserSchema = v.pipe(
  v.pipe(
    v.object({
      _id: v.pipe(v.string(), v.description('Id of the banned user')),
      username: v.pipe(v.string(), v.description('Username of the banned user')),
      discriminator: v.pipe(v.string(), v.description('Discriminator of the banned user')),
      avatar: v.optional(
        v.pipe(v.nullable(FileSchema), v.description('Avatar of the banned user')),
      ),
    }),
    v.description('Just enough information to list a ban'),
  ),
  v.metadata({ ref: 'BannedUser' }),
)

export type BannedUser = v.InferOutput<typeof BannedUserSchema>

export const BanListResultSchema = v.pipe(
  v.pipe(
    v.object({
      users: v.pipe(v.array(BannedUserSchema), v.description('Users objects')),
      bans: v.pipe(v.array(ServerBanSchema), v.description('Ban objects')),
    }),
    v.description('Ban list result'),
  ),
  v.metadata({ ref: 'BanListResult' }),
)

export type BanListResult = v.InferOutput<typeof BanListResultSchema>

export const NewRoleResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.description('Id of the role')),
      role: v.pipe(RoleSchema, v.description('New role')),
    }),
    v.description('Response after creating new role'),
  ),
  v.metadata({ ref: 'NewRoleResponse' }),
)

export type NewRoleResponse = v.InferOutput<typeof NewRoleResponseSchema>

export const DataCreateRoleSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('Role name'),
      ),
      rank: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description(
            'Ranking position\n\nSmaller values take priority.\n\n**Removed** - no effect, use the edit server role positions route',
          ),
        ),
      ),
    }),
    v.description('Information about new role to create'),
  ),
  v.metadata({ ref: 'DataCreateRole' }),
)

export type DataCreateRole = v.InferOutput<typeof DataCreateRoleSchema>

export const FieldsRoleSchema = v.pipe(
  v.pipe(v.picklist(['Colour', 'Icon']), v.description('Optional fields on server object')),
  v.metadata({ ref: 'FieldsRole' }),
)

export type FieldsRole = v.InferOutput<typeof FieldsRoleSchema>

export const DataEditRoleSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
          v.description('Role name'),
        ),
      ),
      colour: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
          ),
          v.description('Role colour'),
        ),
      ),
      hoist: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether this role should be displayed separately'),
        ),
      ),
      rank: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description(
            'Ranking position\n\n**Removed** - no effect, use the edit server role positions route',
          ),
        ),
      ),
      icon: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
          v.description('Role icon\n\nProvide an Autumn attachment Id.'),
        ),
      ),
      remove: v.pipe(
        v.optional(v.array(FieldsRoleSchema), []),
        v.description('Fields to remove from role object'),
      ),
    }),
    v.description('New role information'),
  ),
  v.metadata({ ref: 'DataEditRole' }),
)

export type DataEditRole = v.InferOutput<typeof DataEditRoleSchema>

export const DataSetServerRolePermissionSchema = v.pipe(
  v.pipe(
    v.object({
      permissions: v.pipe(
        OverrideSchema,
        v.description('Allow / deny values for the role in this server.'),
      ),
    }),
    v.description('New role permissions'),
  ),
  v.metadata({ ref: 'DataSetServerRolePermission' }),
)

export type DataSetServerRolePermission = v.InferOutput<typeof DataSetServerRolePermissionSchema>

export const DataPermissionsValueSchema = v.pipe(
  v.pipe(
    v.object({
      permissions: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
        v.minValue(0n),
      ),
    }),
    v.description('Data permissions Value - contains allow'),
  ),
  v.metadata({ ref: 'DataPermissionsValue' }),
)

export type DataPermissionsValue = v.InferOutput<typeof DataPermissionsValueSchema>

export const EmojiParentSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({ type: v.literal('Server'), id: v.string() }),
      v.object({ type: v.literal('Detached') }),
    ]),
    v.description('Parent Id of the emoji'),
  ),
  v.metadata({ ref: 'EmojiParent' }),
)

export type EmojiParent = v.InferOutput<typeof EmojiParentSchema>

export const EmojiSchema = v.pipe(
  v.pipe(
    v.object({
      _id: v.pipe(v.string(), v.description('Unique Id')),
      parent: v.pipe(EmojiParentSchema, v.description('What owns this emoji')),
      creator_id: v.pipe(v.string(), v.description('Uploader user id')),
      name: v.pipe(v.string(), v.description('Emoji name')),
      animated: v.optional(v.pipe(v.boolean(), v.description('Whether the emoji is animated'))),
      nsfw: v.optional(v.pipe(v.boolean(), v.description('Whether the emoji is marked as nsfw'))),
    }),
    v.description('Emoji'),
  ),
  v.metadata({ ref: 'Emoji' }),
)

export type Emoji = v.InferOutput<typeof EmojiSchema>

export const DataEditRoleRanksSchema = v.pipe(
  v.pipe(v.object({ ranks: v.array(v.string()) }), v.description('New role positions')),
  v.metadata({ ref: 'DataEditRoleRanks' }),
)

export type DataEditRoleRanks = v.InferOutput<typeof DataEditRoleRanksSchema>

export const PartialChannelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.nullable(v.string()),
        owner: v.nullable(v.string()),
        description: v.nullable(v.string()),
        icon: v.nullable(FileSchema),
        nsfw: v.nullable(v.boolean()),
        active: v.nullable(v.boolean()),
        permissions: v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        role_permissions: v.nullable(v.record(v.string(), OverrideFieldSchema)),
        default_permissions: v.nullable(OverrideFieldSchema),
        last_message_id: v.nullable(v.string()),
        voice: v.nullable(VoiceInformationSchema),
        slowmode: v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(0n),
            v.maxValue(18446744073709551615n),
            v.minValue(0n),
          ),
        ),
      }),
    ),
    v.description('Partial representation of a channel'),
  ),
  v.metadata({ ref: 'PartialChannel' }),
)

export type PartialChannel = v.InferOutput<typeof PartialChannelSchema>

export const PartialMemberSchema = v.pipe(
  v.partial(
    v.object({
      id: v.nullable(MemberCompositeKeySchema),
      joined_at: v.nullable(ISO8601TimestampSchema),
      nickname: v.nullable(v.string()),
      pronouns: v.nullable(v.string()),
      avatar: v.nullable(FileSchema),
      roles: v.nullable(v.array(v.string())),
      timeout: v.nullable(ISO8601TimestampSchema),
      can_publish: v.nullable(v.boolean()),
      can_receive: v.nullable(v.boolean()),
    }),
  ),
  v.metadata({ ref: 'PartialMember' }),
)

export type PartialMember = v.InferOutput<typeof PartialMemberSchema>

export const PartialServerSchema = v.pipe(
  v.partial(
    v.object({
      id: v.nullable(v.string()),
      owner: v.nullable(v.string()),
      name: v.nullable(v.string()),
      description: v.nullable(v.string()),
      channels: v.nullable(v.array(v.string())),
      categories: v.nullable(v.array(CategorySchema)),
      system_messages: v.nullable(SystemMessageChannelsSchema),
      roles: v.nullable(v.record(v.string(), RoleSchema)),
      default_permissions: v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      icon: v.nullable(FileSchema),
      banner: v.nullable(FileSchema),
      flags: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
      ),
      nsfw: v.nullable(v.boolean()),
      analytics: v.nullable(v.boolean()),
      discoverable: v.nullable(v.boolean()),
      approximate_member_count: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    }),
  ),
  v.metadata({ ref: 'PartialServer' }),
)

export type PartialServer = v.InferOutput<typeof PartialServerSchema>

export const PartialRoleSchema = v.pipe(
  v.partial(
    v.object({
      id: v.nullable(v.string()),
      name: v.nullable(v.string()),
      permissions: v.nullable(OverrideFieldSchema),
      colour: v.nullable(v.string()),
      hoist: v.nullable(v.boolean()),
      rank: v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      icon: v.nullable(FileSchema),
      owner: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PartialRole' }),
)

export type PartialRole = v.InferOutput<typeof PartialRoleSchema>

export const PartialEmojiSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ name: v.nullable(v.string()) })),
    v.description('Partial emoji representation'),
  ),
  v.metadata({ ref: 'PartialEmoji' }),
)

export type PartialEmoji = v.InferOutput<typeof PartialEmojiSchema>

export const AuditLogEntryActionSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({ type: v.literal('MessageDelete'), author: v.string(), channel: v.string() }),
      v.object({
        type: v.literal('MessageBulkDelete'),
        channel: v.string(),
        count: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
      v.object({
        type: v.literal('MessagePin'),
        message: v.string(),
        author: v.string(),
        channel: v.string(),
      }),
      v.object({
        type: v.literal('MessageUnpin'),
        message: v.string(),
        author: v.string(),
        channel: v.string(),
      }),
      v.object({ type: v.literal('BanCreate'), user: v.string() }),
      v.object({ type: v.literal('BanDelete'), user: v.string() }),
      v.object({ type: v.literal('ChannelCreate'), channel: v.string(), name: v.string() }),
      v.object({
        type: v.literal('ChannelEdit'),
        channel: v.string(),
        before: PartialChannelSchema,
        after: PartialChannelSchema,
      }),
      v.object({
        type: v.literal('ChannelRolePermissionsEdit'),
        channel: v.string(),
        role: v.string(),
        permissions: OverrideSchema,
      }),
      v.object({ type: v.literal('ChannelDelete'), channel: v.string(), name: v.string() }),
      v.object({
        type: v.literal('MemberEdit'),
        user: v.string(),
        before: PartialMemberSchema,
        after: PartialMemberSchema,
      }),
      v.object({ type: v.literal('MemberKick'), user: v.string() }),
      v.object({
        type: v.literal('ServerEdit'),
        before: PartialServerSchema,
        after: PartialServerSchema,
      }),
      v.object({
        type: v.literal('RoleEdit'),
        role: v.string(),
        before: PartialRoleSchema,
        after: PartialRoleSchema,
      }),
      v.object({ type: v.literal('RoleCreate'), role: v.string(), name: v.string() }),
      v.object({ type: v.literal('RoleDelete'), role: v.string(), name: v.string() }),
      v.object({
        type: v.literal('RolesReorder'),
        before: v.array(v.string()),
        after: v.array(v.string()),
      }),
      v.object({ type: v.literal('InviteCreate'), invite: v.string(), channel: v.string() }),
      v.object({ type: v.literal('InviteDelete'), invite: v.string(), channel: v.string() }),
      v.object({
        type: v.literal('WebhookCreate'),
        webhook: v.string(),
        name: v.string(),
        channel: v.string(),
      }),
      v.object({
        type: v.literal('WebhookDelete'),
        webhook: v.string(),
        name: v.string(),
        channel: v.string(),
      }),
      v.object({ type: v.literal('EmojiCreate'), emoji: v.string(), name: v.string() }),
      v.object({
        type: v.literal('EmojiUpdate'),
        emoji: v.string(),
        before: PartialEmojiSchema,
        after: PartialEmojiSchema,
      }),
      v.object({ type: v.literal('EmojiDelete'), emoji: v.string(), name: v.string() }),
    ]),
    v.description('Indivual action stored on the audit log'),
  ),
  v.metadata({ ref: 'AuditLogEntryAction' }),
)

export type AuditLogEntryAction = v.InferOutput<typeof AuditLogEntryActionSchema>

export const AuditLogEntrySchema = v.pipe(
  v.pipe(
    v.object({
      _id: v.pipe(v.string(), v.description('Unique ID')),
      server: v.pipe(v.string(), v.description('The server the entry happened in')),
      reason: v.optional(v.pipe(v.nullable(v.string()), v.description('User provided reason'))),
      user: v.pipe(v.string(), v.description('User who ran the action')),
      target: v.optional(
        v.pipe(v.nullable(v.string()), v.description('User this action is targetting')),
      ),
      action: v.pipe(AuditLogEntryActionSchema, v.description('The action ran')),
    }),
    v.description('Audit log entry'),
  ),
  v.metadata({ ref: 'AuditLogEntry' }),
)

export type AuditLogEntry = v.InferOutput<typeof AuditLogEntrySchema>

export const AuditLogQueryResponseSchema = v.pipe(
  v.pipe(
    v.object({
      audit_logs: v.pipe(v.array(AuditLogEntrySchema), v.description('List of audit logs')),
      users: v.pipe(v.array(UserSchema), v.description('List of users')),
      members: v.pipe(v.array(MemberSchema), v.description('List of members')),
    }),
    v.description('Response containing the audit log entries and the users involved'),
  ),
  v.metadata({ ref: 'AuditLogQueryResponse' }),
)

export type AuditLogQueryResponse = v.InferOutput<typeof AuditLogQueryResponseSchema>

export const InviteResponseSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.object({
          type: v.literal('Server'),
          code: v.pipe(v.string(), v.description('Invite code')),
          server_id: v.pipe(v.string(), v.description('Id of the server')),
          server_name: v.pipe(v.string(), v.description('Name of the server')),
          server_icon: v.optional(
            v.pipe(v.nullable(FileSchema), v.description('Attachment for server icon')),
          ),
          server_banner: v.optional(
            v.pipe(v.nullable(FileSchema), v.description('Attachment for server banner')),
          ),
          server_flags: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description('Enum of server flags'),
            ),
          ),
          channel_id: v.pipe(v.string(), v.description('Id of server channel')),
          channel_name: v.pipe(v.string(), v.description('Name of server channel')),
          channel_description: v.optional(
            v.pipe(v.nullable(v.string()), v.description('Description of server channel')),
          ),
          user_name: v.pipe(v.string(), v.description('Name of user who created the invite')),
          user_avatar: v.optional(
            v.pipe(
              v.nullable(FileSchema),
              v.description('Avatar of the user who created the invite'),
            ),
          ),
          member_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of members in this server'),
          ),
        }),
        v.description('Server channel invite'),
      ),
      v.pipe(
        v.object({
          type: v.literal('Group'),
          code: v.pipe(v.string(), v.description('Invite code')),
          channel_id: v.pipe(v.string(), v.description('Id of group channel')),
          channel_name: v.pipe(v.string(), v.description('Name of group channel')),
          channel_description: v.optional(
            v.pipe(v.nullable(v.string()), v.description('Description of group channel')),
          ),
          user_name: v.pipe(v.string(), v.description('Name of user who created the invite')),
          user_avatar: v.optional(
            v.pipe(
              v.nullable(FileSchema),
              v.description('Avatar of the user who created the invite'),
            ),
          ),
        }),
        v.description('Group channel invite'),
      ),
    ]),
    v.description('Public invite response'),
  ),
  v.metadata({ ref: 'InviteResponse' }),
)

export type InviteResponse = v.InferOutput<typeof InviteResponseSchema>

export const InviteJoinResponseSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({
        type: v.literal('Server'),
        channels: v.pipe(v.array(ChannelSchema), v.description('Channels in the server')),
        server: v.pipe(ServerSchema, v.description('Server we are joining')),
      }),
      v.object({
        type: v.literal('Group'),
        channel: v.pipe(ChannelSchema, v.description('Group channel we are joining')),
        users: v.pipe(v.array(UserSchema), v.description('Members of this group')),
      }),
    ]),
    v.description('Invite join response'),
  ),
  v.metadata({ ref: 'InviteJoinResponse' }),
)

export type InviteJoinResponse = v.InferOutput<typeof InviteJoinResponseSchema>

export const DataCreateEmojiSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('Server name'),
      ),
      parent: v.pipe(EmojiParentSchema, v.description('Parent information')),
      nsfw: v.pipe(v.optional(v.boolean(), false), v.description('Whether the emoji is mature')),
    }),
    v.description('Create a new emoji'),
  ),
  v.metadata({ ref: 'DataCreateEmoji' }),
)

export type DataCreateEmoji = v.InferOutput<typeof DataCreateEmojiSchema>

export const DataEditEmojiSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.nullable(
            v.pipe(v.string(), v.regex(/^[a-z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(32)),
          ),
          v.description('Emoji name'),
        ),
      }),
    ),
    v.description('Edit emoji information'),
  ),
  v.metadata({ ref: 'DataEditEmoji' }),
)

export type DataEditEmoji = v.InferOutput<typeof DataEditEmojiSchema>

export const ContentReportReasonSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.literal('NoneSpecified'), v.description('No reason has been specified')),
      v.pipe(v.literal('Illegal'), v.description('Illegal content catch-all reason')),
      v.pipe(
        v.literal('IllegalGoods'),
        v.description('Selling or facilitating use of drugs or other illegal goods'),
      ),
      v.pipe(v.literal('IllegalExtortion'), v.description('Extortion or blackmail')),
      v.pipe(v.literal('IllegalPornography'), v.description('Revenge or child pornography')),
      v.pipe(v.literal('IllegalHacking'), v.description('Illegal hacking activity')),
      v.pipe(
        v.literal('ExtremeViolence'),
        v.description(
          'Extreme violence, gore, or animal cruelty With exception to violence potrayed in media / creative arts',
        ),
      ),
      v.pipe(
        v.literal('PromotesHarm'),
        v.description('Content that promotes harm to others / self'),
      ),
      v.pipe(v.literal('UnsolicitedSpam'), v.description('Unsolicited advertisements')),
      v.pipe(v.literal('Raid'), v.description('This is a raid')),
      v.pipe(v.literal('SpamAbuse'), v.description('Spam or platform abuse')),
      v.pipe(v.literal('ScamsFraud'), v.description('Scams or fraud')),
      v.pipe(v.literal('Malware'), v.description('Distribution of malware or malicious links')),
      v.pipe(
        v.literal('Harassment'),
        v.description('Harassment or abuse targeted at another user'),
      ),
    ]),
    v.description('Reason for reporting content (message or server)'),
  ),
  v.metadata({ ref: 'ContentReportReason' }),
)

export type ContentReportReason = v.InferOutput<typeof ContentReportReasonSchema>

export const UserReportReasonSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.literal('NoneSpecified'), v.description('No reason has been specified')),
      v.pipe(v.literal('UnsolicitedSpam'), v.description('Unsolicited advertisements')),
      v.pipe(
        v.literal('SpamAbuse'),
        v.description('User is sending spam or otherwise abusing the platform'),
      ),
      v.pipe(
        v.literal('InappropriateProfile'),
        v.description("User's profile contains inappropriate content for a general audience"),
      ),
      v.pipe(v.literal('Impersonation'), v.description('User is impersonating another user')),
      v.pipe(v.literal('BanEvasion'), v.description('User is evading a ban')),
      v.pipe(
        v.literal('Underage'),
        v.description('User is not of minimum age to use the platform'),
      ),
    ]),
    v.description('Reason for reporting a user'),
  ),
  v.metadata({ ref: 'UserReportReason' }),
)

export type UserReportReason = v.InferOutput<typeof UserReportReasonSchema>

export const ReportedContentSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.object({
          type: v.literal('Message'),
          id: v.pipe(v.string(), v.description('ID of the message')),
          report_reason: v.pipe(
            ContentReportReasonSchema,
            v.description('Reason for reporting message'),
          ),
        }),
        v.description('Report a message'),
      ),
      v.pipe(
        v.object({
          type: v.literal('Server'),
          id: v.pipe(v.string(), v.description('ID of the server')),
          report_reason: v.pipe(
            ContentReportReasonSchema,
            v.description('Reason for reporting server'),
          ),
        }),
        v.description('Report a server'),
      ),
      v.pipe(
        v.object({
          type: v.literal('User'),
          id: v.pipe(v.string(), v.description('ID of the user')),
          report_reason: v.pipe(
            UserReportReasonSchema,
            v.description('Reason for reporting a user'),
          ),
          message_id: v.optional(v.pipe(v.nullable(v.string()), v.description('Message context'))),
        }),
        v.description('Report a user'),
      ),
    ]),
    v.description('The content being reported'),
  ),
  v.metadata({ ref: 'ReportedContent' }),
)

export type ReportedContent = v.InferOutput<typeof ReportedContentSchema>

export const DataReportContentSchema = v.pipe(
  v.object({
    content: v.pipe(ReportedContentSchema, v.description('Content being reported')),
    additional_context: v.pipe(
      v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)), ''),
      v.description('Additional report description'),
    ),
  }),
  v.metadata({ ref: 'DataReportContent' }),
)

export type DataReportContent = v.InferOutput<typeof DataReportContentSchema>

export const DataCreateAccountSchema = v.pipe(
  v.object({
    email: v.pipe(v.string(), v.description('Valid email address')),
    password: v.pipe(v.string(), v.description('Password')),
    invite: v.optional(v.pipe(v.nullable(v.string()), v.description('Invite code'))),
    captcha: v.optional(v.pipe(v.nullable(v.string()), v.description('Captcha verification code'))),
  }),
  v.metadata({ ref: 'DataCreateAccount' }),
)

export type DataCreateAccount = v.InferOutput<typeof DataCreateAccountSchema>

export const DataResendVerificationSchema = v.pipe(
  v.object({
    email: v.pipe(v.string(), v.description('Email associated with the account')),
    captcha: v.optional(v.pipe(v.nullable(v.string()), v.description('Captcha verification code'))),
  }),
  v.metadata({ ref: 'DataResendVerification' }),
)

export type DataResendVerification = v.InferOutput<typeof DataResendVerificationSchema>

export const DataAccountDeletionSchema = v.pipe(
  v.object({ token: v.pipe(v.string(), v.description('Deletion token')) }),
  v.metadata({ ref: 'DataAccountDeletion' }),
)

export type DataAccountDeletion = v.InferOutput<typeof DataAccountDeletionSchema>

export const AccountInfoSchema = v.pipe(
  v.object({ _id: v.string(), email: v.string() }),
  v.metadata({ ref: 'AccountInfo' }),
)

export type AccountInfo = v.InferOutput<typeof AccountInfoSchema>

export const DataChangePasswordSchema = v.pipe(
  v.object({
    password: v.pipe(v.string(), v.description('New password')),
    current_password: v.pipe(v.string(), v.description('Current password')),
  }),
  v.metadata({ ref: 'DataChangePassword' }),
)

export type DataChangePassword = v.InferOutput<typeof DataChangePasswordSchema>

export const DataChangeEmailSchema = v.pipe(
  v.object({
    email: v.pipe(v.string(), v.description('Valid email address')),
    current_password: v.pipe(v.string(), v.description('Current password')),
  }),
  v.metadata({ ref: 'DataChangeEmail' }),
)

export type DataChangeEmail = v.InferOutput<typeof DataChangeEmailSchema>

export const MFATicketSchema = v.pipe(
  v.object({
    _id: v.pipe(v.string(), v.description('Unique Id')),
    account_id: v.pipe(v.string(), v.description('Account Id')),
    token: v.pipe(v.string(), v.description('Unique Token')),
    validated: v.pipe(
      v.boolean(),
      v.description('Whether this ticket has been validated (can be used for account actions)'),
    ),
    authorised: v.pipe(
      v.boolean(),
      v.description('Whether this ticket is authorised (can be used to log a user in)'),
    ),
    last_totp_code: v.optional(
      v.pipe(v.nullable(v.string()), v.description('TOTP code at time of ticket creation')),
    ),
  }),
  v.metadata({ ref: 'MFATicket' }),
)

export type MFATicket = v.InferOutput<typeof MFATicketSchema>

export const ResponseVerifySchema = v.pipe(
  v.union([
    v.null(),
    v.object({
      ticket: v.pipe(
        MFATicketSchema,
        v.description('Authorised MFA ticket, can be used to log in'),
      ),
    }),
  ]),
  v.metadata({ ref: 'ResponseVerify' }),
)

export type ResponseVerify = v.InferOutput<typeof ResponseVerifySchema>

export const DataPasswordResetSchema = v.pipe(
  v.object({
    token: v.pipe(v.string(), v.description('Reset token')),
    password: v.pipe(v.string(), v.description('New password')),
    remove_sessions: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to logout all sessions'),
    ),
  }),
  v.metadata({ ref: 'DataPasswordReset' }),
)

export type DataPasswordReset = v.InferOutput<typeof DataPasswordResetSchema>

export const DataSendPasswordResetSchema = v.pipe(
  v.object({
    email: v.pipe(v.string(), v.description('Email associated with the account')),
    captcha: v.optional(v.pipe(v.nullable(v.string()), v.description('Captcha verification code'))),
  }),
  v.metadata({ ref: 'DataSendPasswordReset' }),
)

export type DataSendPasswordReset = v.InferOutput<typeof DataSendPasswordResetSchema>

export const WebPushSubscriptionSchema = v.pipe(
  v.pipe(
    v.object({ endpoint: v.string(), p256dh: v.string(), auth: v.string() }),
    v.description('Web Push subscription'),
  ),
  v.metadata({ ref: 'WebPushSubscription' }),
)

export type WebPushSubscription = v.InferOutput<typeof WebPushSubscriptionSchema>

export const MFAMethodSchema = v.pipe(
  v.picklist(['Password', 'Recovery', 'Totp']),
  v.metadata({ ref: 'MFAMethod' }),
)

export type MFAMethod = v.InferOutput<typeof MFAMethodSchema>

export const ResponseLoginSchema = v.pipe(
  v.union([
    v.object({
      result: v.literal('Success'),
      _id: v.pipe(v.string(), v.description('Unique Id')),
      user_id: v.pipe(v.string(), v.description('User Id')),
      token: v.pipe(v.string(), v.description('Session token')),
      name: v.pipe(v.string(), v.description('Display name')),
      last_seen: v.pipe(
        ISO8601TimestampSchema,
        v.description('When the session was last logged in'),
      ),
      origin: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Where the session is originating from')),
      ),
      subscription: v.optional(
        v.pipe(v.nullable(WebPushSubscriptionSchema), v.description('Web Push subscription')),
      ),
    }),
    v.object({
      result: v.literal('MFA'),
      ticket: v.string(),
      allowed_methods: v.array(MFAMethodSchema),
    }),
    v.object({ result: v.literal('Disabled'), user_id: v.string() }),
  ]),
  v.metadata({ ref: 'ResponseLogin' }),
)

export type ResponseLogin = v.InferOutput<typeof ResponseLoginSchema>

export const MFAResponseSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({ password: v.string() }),
      v.object({ recovery_code: v.string() }),
      v.object({ totp_code: v.string() }),
    ]),
    v.description('MFA response'),
  ),
  v.metadata({ ref: 'MFAResponse' }),
)

export type MFAResponse = v.InferOutput<typeof MFAResponseSchema>

export const DataLoginSchema = v.pipe(
  v.union([
    v.object({
      email: v.pipe(v.string(), v.description('Email')),
      password: v.pipe(v.string(), v.description('Password')),
      friendly_name: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Friendly name used for the session')),
      ),
    }),
    v.object({
      mfa_ticket: v.pipe(
        v.string(),
        v.description(
          'Unvalidated or authorised MFA ticket\n\nUsed to resolve the correct account',
        ),
      ),
      mfa_response: v.optional(
        v.pipe(
          v.nullable(MFAResponseSchema),
          v.description(
            'Valid MFA response\n\nThis will take precedence over the `password` field where applicable',
          ),
        ),
      ),
      friendly_name: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Friendly name used for the session')),
      ),
    }),
  ]),
  v.metadata({ ref: 'DataLogin' }),
)

export type DataLogin = v.InferOutput<typeof DataLoginSchema>

export const SessionInfoSchema = v.pipe(
  v.object({ _id: v.string(), name: v.string() }),
  v.metadata({ ref: 'SessionInfo' }),
)

export type SessionInfo = v.InferOutput<typeof SessionInfoSchema>

export const DataEditSessionSchema = v.pipe(
  v.object({ friendly_name: v.pipe(v.string(), v.description('Session friendly name')) }),
  v.metadata({ ref: 'DataEditSession' }),
)

export type DataEditSession = v.InferOutput<typeof DataEditSessionSchema>

export const MultiFactorStatusSchema = v.pipe(
  v.partial(
    v.object({
      email_otp: v.boolean(),
      trusted_handover: v.boolean(),
      email_mfa: v.boolean(),
      totp_mfa: v.boolean(),
      security_key_mfa: v.boolean(),
      recovery_active: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'MultiFactorStatus' }),
)

export type MultiFactorStatus = v.InferOutput<typeof MultiFactorStatusSchema>

export const ResponseTotpSecretSchema = v.pipe(
  v.object({ secret: v.string() }),
  v.metadata({ ref: 'ResponseTotpSecret' }),
)

export type ResponseTotpSecret = v.InferOutput<typeof ResponseTotpSecretSchema>

export const DataHelloSchema = v.pipe(
  v.object({ onboarding: v.pipe(v.boolean(), v.description('Whether onboarding is required')) }),
  v.metadata({ ref: 'DataHello' }),
)

export type DataHello = v.InferOutput<typeof DataHelloSchema>

export const DataOnboardSchema = v.pipe(
  v.object({
    username: v.pipe(
      v.pipe(v.string(), v.regex(/^(\p{L}|[\d_.-])+$/u), v.minCodePoints(2), v.maxCodePoints(32)),
      v.description('New username which will be used to identify the user on the platform'),
    ),
  }),
  v.metadata({ ref: 'DataOnboard' }),
)

export type DataOnboard = v.InferOutput<typeof DataOnboardSchema>

export const OptionsFetchSettingsSchema = v.pipe(
  v.pipe(
    v.object({ keys: v.pipe(v.array(v.string()), v.description('Keys to fetch')) }),
    v.description('Options for fetching settings'),
  ),
  v.metadata({ ref: 'OptionsFetchSettings' }),
)

export type OptionsFetchSettings = v.InferOutput<typeof OptionsFetchSettingsSchema>

export const ChannelCompositeKeySchema = v.pipe(
  v.pipe(
    v.object({
      channel: v.pipe(v.string(), v.description('Channel Id')),
      user: v.pipe(v.string(), v.description('User Id')),
    }),
    v.description('Composite primary key consisting of channel and user id'),
  ),
  v.metadata({ ref: 'ChannelCompositeKey' }),
)

export type ChannelCompositeKey = v.InferOutput<typeof ChannelCompositeKeySchema>

export const ChannelUnreadSchema = v.pipe(
  v.pipe(
    v.object({
      _id: v.pipe(
        ChannelCompositeKeySchema,
        v.description("Composite key pointing to a user's view of a channel"),
      ),
      last_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Id of the last message read in this channel by a user'),
        ),
      ),
      mentions: v.optional(
        v.pipe(v.array(v.string()), v.description('Array of message ids that mention the user')),
      ),
    }),
    v.description('Channel Unread'),
  ),
  v.metadata({ ref: 'ChannelUnread' }),
)

export type ChannelUnread = v.InferOutput<typeof ChannelUnreadSchema>

export const FieldsWebhookSchema = v.pipe(
  v.pipe(v.literal('Avatar'), v.description('Optional fields on webhook object')),
  v.metadata({ ref: 'FieldsWebhook' }),
)

export type FieldsWebhook = v.InferOutput<typeof FieldsWebhookSchema>

export const DataEditWebhookSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
          v.description('Webhook name'),
        ),
      ),
      avatar: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
          v.description('Avatar ID'),
        ),
      ),
      permissions: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
          ),
          v.description('Webhook permissions'),
        ),
      ),
      remove: v.pipe(
        v.optional(v.array(FieldsWebhookSchema), []),
        v.description('Fields to remove from webhook'),
      ),
    }),
    v.description('New webhook information'),
  ),
  v.metadata({ ref: 'DataEditWebhook' }),
)

export type DataEditWebhook = v.InferOutput<typeof DataEditWebhookSchema>

export const ResponseWebhookSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.description('Webhook Id')),
      name: v.pipe(v.string(), v.description('Webhook name')),
      avatar: v.optional(v.pipe(v.nullable(v.string()), v.description('Avatar ID'))),
      channel_id: v.pipe(v.string(), v.description('The channel this webhook belongs to')),
      permissions: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.description('The permissions for the webhook'),
      ),
    }),
    v.description('Webhook information'),
  ),
  v.metadata({ ref: 'ResponseWebhook' }),
)

export type ResponseWebhook = v.InferOutput<typeof ResponseWebhookSchema>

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
