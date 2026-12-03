import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CaptchaFeatureSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether captcha is enabled' }),
  key: z.string().meta({ description: 'Client key used for solving captcha' }),
})

export type CaptchaFeature = z.infer<typeof CaptchaFeatureSchema>

export const FeatureSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether the service is enabled' }),
  url: z.string().meta({ description: 'URL pointing to the service' }),
})

export type Feature = z.infer<typeof FeatureSchema>

export const VoiceNodeSchema = z.object({
  name: z.string(),
  lat: z.number(),
  lon: z.number(),
  public_url: z.string(),
})

export type VoiceNode = z.infer<typeof VoiceNodeSchema>

export const VoiceFeatureSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether voice is enabled' }),
  nodes: z.array(VoiceNodeSchema).meta({ description: 'All livekit nodes' }),
})

export type VoiceFeature = z.infer<typeof VoiceFeatureSchema>

export const GlobalLimitsSchema = z.object({
  group_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'max group size' }),
  message_embeds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'max message embeds' }),
  message_replies: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'max replies' }),
  message_reactions: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'max reactions per message' }),
  server_emoji: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'max server emoji' }),
  server_roles: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'max server roles' }),
  server_channels: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'max server channels' }),
  body_limit_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  restrict_server_creation: z
    .array(z.string())
    .meta({
      description:
        'restrict server creation to these users. if blank, all users can create servers',
    }),
  new_user_hours: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'New user hours' }),
  max_invite_duration_days: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of days after creation before an invite expires' }),
})

export type GlobalLimits = z.infer<typeof GlobalLimitsSchema>

export const UserLimitsSchema = z.object({
  outgoing_friend_requests: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Max Outgoing Friend Requests' }),
  bots: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Max Owned Bots' }),
  message_length: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Max message content length' }),
  message_attachments: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'max message attachments' }),
  servers: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'max servers' }),
  voice_quality: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'max audio quality' }),
  video: z.boolean().meta({ description: 'video streaming enabled' }),
  video_resolution: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .length(2)
    .meta({ description: 'max video resolution (vertical, horizontal)' }),
  video_aspect_ratio: z.array(z.number()).length(2).meta({ description: 'min/max aspect ratios' }),
  file_upload_size_limits: z.record(z.string(), z.int().min(0)),
})

export type UserLimits = z.infer<typeof UserLimitsSchema>

export const LimitsConfigSchema = z.object({
  global: GlobalLimitsSchema.meta({ description: 'Global Limits' }),
  new_user: UserLimitsSchema.meta({ description: 'New User Limits' }),
  default: UserLimitsSchema.meta({ description: 'Default User Limits' }),
})

export type LimitsConfig = z.infer<typeof LimitsConfigSchema>

export const LegalLinksSchema = z.object({
  terms_of_service: z.string().meta({ description: 'Terms of Service URL' }),
  privacy_policy: z.string().meta({ description: 'Privacy Policy URL' }),
  guidelines: z.string().meta({ description: 'Guidelines URL' }),
})

export type LegalLinks = z.infer<typeof LegalLinksSchema>

export const RevoltFeaturesSchema = z.object({
  captcha: CaptchaFeatureSchema.meta({ description: 'hCaptcha configuration' }),
  email: z.boolean().meta({ description: 'Whether email verification is enabled' }),
  invite_only: z.boolean().meta({ description: 'Whether this server is invite only' }),
  autumn: FeatureSchema.meta({ description: 'File server service configuration' }),
  january: FeatureSchema.meta({ description: 'Proxy service configuration' }),
  livekit: VoiceFeatureSchema.meta({ description: 'Voice server configuration' }),
  limits: LimitsConfigSchema.meta({ description: 'Limits' }),
  legal_links: LegalLinksSchema.meta({ description: 'Legal links' }),
  assets: z.string().meta({ description: 'Asset link' }),
})

export type RevoltFeatures = z.infer<typeof RevoltFeaturesSchema>

export const RevoltConfigSchema = z.object({
  stoat: z.string().meta({ description: 'Stoat API Version' }),
  revolt: z.string(),
  features: RevoltFeaturesSchema.meta({ description: 'Features enabled on this Stoat node' }),
  ws: z.string().meta({ description: 'WebSocket URL' }),
  app: z.string().meta({ description: 'URL pointing to the client serving this node' }),
  vapid: z.string().meta({ description: 'Web Push VAPID public key' }),
})

export type RevoltConfig = z.infer<typeof RevoltConfigSchema>

export const ErrorSchema = z
  .xor([
    z.object({ type: z.literal('LabelMe') }).meta({ description: 'This error was not labeled :(' }),
    z.object({ type: z.literal('ContactSupport'), locale: z.string(), msg: z.string() }),
    z.object({ type: z.literal('AlreadyOnboarded') }),
    z.object({ type: z.literal('UsernameTaken') }),
    z.object({ type: z.literal('InvalidUsername') }),
    z.object({ type: z.literal('DiscriminatorChangeRatelimited') }),
    z.object({ type: z.literal('UnknownUser') }),
    z.object({ type: z.literal('AlreadyFriends') }),
    z.object({ type: z.literal('AlreadySentRequest') }),
    z.object({ type: z.literal('Blocked') }),
    z.object({ type: z.literal('BlockedByOther') }),
    z.object({ type: z.literal('NotFriends') }),
    z.object({ type: z.literal('TooManyPendingFriendRequests'), max: z.int().min(0) }),
    z.object({ type: z.literal('UnknownChannel') }),
    z.object({ type: z.literal('UnknownAttachment') }),
    z.object({ type: z.literal('UnknownMessage') }),
    z.object({ type: z.literal('CannotDeleteMessage') }),
    z.object({ type: z.literal('CannotEditMessage') }),
    z.object({ type: z.literal('CannotJoinCall') }),
    z.object({ type: z.literal('TooManyAttachments'), max: z.int().min(0) }),
    z.object({ type: z.literal('TooManyEmbeds'), max: z.int().min(0) }),
    z.object({ type: z.literal('TooManyReplies'), max: z.int().min(0) }),
    z.object({ type: z.literal('TooManyChannels'), max: z.int().min(0) }),
    z.object({ type: z.literal('EmptyMessage') }),
    z.object({ type: z.literal('PayloadTooLarge') }),
    z.object({ type: z.literal('CannotRemoveYourself') }),
    z.object({ type: z.literal('GroupTooLarge'), max: z.int().min(0) }),
    z.object({ type: z.literal('AlreadyInGroup') }),
    z.object({ type: z.literal('NotInGroup') }),
    z.object({ type: z.literal('AlreadyPinned') }),
    z.object({ type: z.literal('NotPinned') }),
    z.object({
      type: z.literal('InSlowmode'),
      retry_after: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.uint64().min(0n)),
    }),
    z.object({ type: z.literal('CantCreateServers') }),
    z.object({ type: z.literal('UnknownServer') }),
    z.object({ type: z.literal('InvalidRole') }),
    z.object({ type: z.literal('Banned') }),
    z.object({ type: z.literal('TooManyServers'), max: z.int().min(0) }),
    z.object({ type: z.literal('TooManyEmoji'), max: z.int().min(0) }),
    z.object({ type: z.literal('TooManyRoles'), max: z.int().min(0) }),
    z.object({ type: z.literal('AlreadyInServer') }),
    z.object({ type: z.literal('CannotTimeoutYourself') }),
    z.object({ type: z.literal('ReachedMaximumBots') }),
    z.object({ type: z.literal('IsBot') }),
    z.object({ type: z.literal('IsNotBot') }),
    z.object({ type: z.literal('BotIsPrivate') }),
    z.object({ type: z.literal('CannotReportYourself') }),
    z.object({ type: z.literal('MissingPermission'), permission: z.string() }),
    z.object({ type: z.literal('MissingUserPermission'), permission: z.string() }),
    z.object({ type: z.literal('NotElevated') }),
    z.object({ type: z.literal('NotPrivileged') }),
    z.object({ type: z.literal('CannotGiveMissingPermissions') }),
    z.object({ type: z.literal('NotOwner') }),
    z.object({ type: z.literal('IsElevated') }),
    z.object({ type: z.literal('CannotRemoveOwnChannelView') }),
    z.object({ type: z.literal('DatabaseError'), operation: z.string(), collection: z.string() }),
    z.object({ type: z.literal('InternalError') }),
    z.object({ type: z.literal('InvalidOperation') }),
    z.object({ type: z.literal('InvalidCredentials') }),
    z.object({ type: z.literal('InvalidProperty') }),
    z.object({ type: z.literal('InvalidSession') }),
    z.object({ type: z.literal('InvalidFlagValue') }),
    z.object({ type: z.literal('NotAuthenticated') }),
    z.object({ type: z.literal('DuplicateNonce') }),
    z.object({ type: z.literal('NotFound') }),
    z.object({ type: z.literal('NoEffect') }),
    z.object({ type: z.literal('FailedValidation'), error: z.string() }),
    z.object({ type: z.literal('HeaderTooLarge') }),
    z.object({ type: z.literal('OperationFailed') }),
    z.object({ type: z.literal('IncorrectData'), with: z.string() }),
    z.object({ type: z.literal('LiveKitUnavailable') }),
    z.object({ type: z.literal('NotAVoiceChannel') }),
    z.object({ type: z.literal('AlreadyConnected') }),
    z.object({ type: z.literal('NotConnected') }),
    z.object({ type: z.literal('UnknownNode') }),
    z.object({ type: z.literal('ProxyError') }),
    z.object({ type: z.literal('FileTooSmall') }),
    z.object({ type: z.literal('FileTooLarge'), max: z.int().min(0) }),
    z.object({ type: z.literal('FileTypeNotAllowed') }),
    z.object({ type: z.literal('ImageProcessingFailed') }),
    z.object({ type: z.literal('ImageResolutionNotAllowed') }),
    z.object({ type: z.literal('NoEmbedData') }),
    z.object({ type: z.literal('VosoUnavailable') }),
    z.object({ type: z.literal('FeatureDisabled'), feature: z.string() }),
    z.object({ type: z.literal('RenderFail') }),
    z.object({ type: z.literal('MissingHeaders') }),
    z.object({ type: z.literal('CaptchaFailed') }),
    z.object({ type: z.literal('BlockedByShield') }),
    z.object({ type: z.literal('UnverifiedAccount') }),
    z.object({ type: z.literal('EmailFailed') }),
    z.object({ type: z.literal('InvalidToken') }),
    z.object({ type: z.literal('MissingInvite') }),
    z.object({ type: z.literal('InvalidInvite') }),
    z.object({ type: z.literal('CompromisedPassword') }),
    z.object({ type: z.literal('ShortPassword') }),
    z.object({ type: z.literal('Blacklisted') }),
    z.object({ type: z.literal('LockedOut') }),
    z.object({ type: z.literal('TotpAlreadyEnabled') }),
    z.object({ type: z.literal('DisallowedMFAMethod') }),
  ])
  .meta({ description: 'Error information' })

export type Error = z.infer<typeof ErrorSchema>

export const MetadataSchema = z
  .xor([
    z
      .object({ type: z.literal('File') })
      .meta({ description: 'File is just a generic uncategorised file' }),
    z
      .object({ type: z.literal('Text') })
      .meta({ description: 'File contains textual data and should be displayed as such' }),
    z
      .object({
        type: z.literal('Image'),
        width: z.int().min(0),
        height: z.int().min(0),
        thumbhash: z.array(z.int().min(0)).nullable().exactOptional(),
        animated: z.boolean().nullable().exactOptional(),
      })
      .meta({ description: 'File is an image with specific dimensions, and may be animated' }),
    z
      .object({ type: z.literal('Video'), width: z.int().min(0), height: z.int().min(0) })
      .meta({ description: 'File is a video with specific dimensions' }),
    z.object({ type: z.literal('Audio') }).meta({ description: 'File is audio' }),
  ])
  .meta({ description: 'Metadata associated with a file' })

export type Metadata = z.infer<typeof MetadataSchema>

export const FileSchema = z
  .object({
    _id: z.string().meta({ description: 'Unique Id' }),
    tag: z.string().meta({ description: 'Tag / bucket this file was uploaded to' }),
    filename: z.string().meta({ description: 'Original filename' }),
    metadata: MetadataSchema.meta({ description: 'Parsed metadata of this file' }),
    content_type: z.string().meta({ description: 'Raw content type of this file' }),
    size: z.int().meta({ description: 'Size of this file (in bytes)' }),
    deleted: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether this file was deleted' })
      .exactOptional(),
    reported: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether this file was reported' })
      .exactOptional(),
    message_id: z.string().nullable().exactOptional(),
    user_id: z.string().nullable().exactOptional(),
    server_id: z.string().nullable().exactOptional(),
    object_id: z
      .string()
      .nullable()
      .meta({ description: 'Id of the object this file is associated with' })
      .exactOptional(),
  })
  .meta({ description: 'File' })

export type File = z.infer<typeof FileSchema>

export const RelationshipStatusSchema = z
  .xor([
    z.literal('None').meta({ description: 'No relationship with other user' }),
    z.literal('User').meta({ description: 'Other user is us' }),
    z.literal('Friend').meta({ description: 'Friends with the other user' }),
    z.literal('Outgoing').meta({ description: 'Pending friend request to user' }),
    z.literal('Incoming').meta({ description: 'Incoming friend request from user' }),
    z.literal('Blocked').meta({ description: 'Blocked this user' }),
    z.literal('BlockedOther').meta({ description: 'Blocked by this user' }),
  ])
  .meta({ description: "User's relationship with another user (or themselves)" })

export type RelationshipStatus = z.infer<typeof RelationshipStatusSchema>

export const RelationshipSchema = z
  .object({
    _id: z.string().meta({ description: "Other user's Id" }),
    status: RelationshipStatusSchema.meta({ description: 'Relationship status with them' }),
  })
  .meta({ description: 'Relationship entry indicating current status with other user' })

export type Relationship = z.infer<typeof RelationshipSchema>

export const PresenceSchema = z
  .xor([
    z.literal('Online').meta({ description: 'User is online' }),
    z.literal('Idle').meta({ description: 'User is not currently available' }),
    z.literal('Focus').meta({ description: 'User is focusing / will only receive mentions' }),
    z.literal('Busy').meta({ description: 'User is busy / will not receive any notifications' }),
    z.literal('Invisible').meta({ description: 'User appears to be offline' }),
  ])
  .meta({ description: 'Presence status' })

export type Presence = z.infer<typeof PresenceSchema>

export const UserStatusSchema = z
  .object({
    text: z
      .string()
      .min(0)
      .max(128)
      .nullable()
      .meta({ description: 'Custom status text' })
      .exactOptional(),
    presence: PresenceSchema.nullable()
      .meta({ description: 'Current presence option' })
      .exactOptional(),
  })
  .meta({ description: "User's active status" })

export type UserStatus = z.infer<typeof UserStatusSchema>

export const BotInformationSchema = z
  .object({ owner: z.string().meta({ description: 'Id of the owner of this bot' }) })
  .meta({ description: 'Bot information for if the user is a bot' })

export type BotInformation = z.infer<typeof BotInformationSchema>

export const UserSchema = z
  .object({
    _id: z.string().meta({ description: 'Unique Id' }),
    username: z.string().meta({ description: 'Username' }),
    discriminator: z.string().meta({ description: 'Discriminator' }),
    display_name: z.string().nullable().meta({ description: 'Display name' }).exactOptional(),
    pronouns: z.string().nullable().meta({ description: "User's pronouns" }).exactOptional(),
    avatar: FileSchema.nullable().meta({ description: 'Avatar attachment' }).exactOptional(),
    relations: z
      .array(RelationshipSchema)
      .meta({ description: 'Relationships with other users' })
      .exactOptional(),
    badges: z
      .uint32()
      .min(0)
      .meta({
        description:
          'Bitfield of user badges\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.UserBadges.html',
      })
      .exactOptional(),
    status: UserStatusSchema.nullable()
      .meta({ description: "User's current status" })
      .exactOptional(),
    flags: z
      .uint32()
      .min(0)
      .meta({
        description:
          'Enum of user flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.UserFlags.html',
      })
      .exactOptional(),
    privileged: z
      .boolean()
      .meta({ description: 'Whether this user is privileged' })
      .exactOptional(),
    bot: BotInformationSchema.nullable().meta({ description: 'Bot information' }).exactOptional(),
    relationship: RelationshipStatusSchema.meta({
      description: "Current session user's relationship with this user",
    }),
    online: z.boolean().meta({ description: 'Whether this user is currently online' }),
  })
  .meta({ description: 'User' })

export type User = z.infer<typeof UserSchema>

export const IdSchema = z.string()

export type Id = z.infer<typeof IdSchema>

export const FlagResponseSchema = z
  .object({ flags: z.int32().meta({ description: 'Flags' }) })
  .meta({ description: 'User flag reponse' })

export type FlagResponse = z.infer<typeof FlagResponseSchema>

export const DataUserProfileSchema = z
  .object({
    content: z
      .string()
      .min(0)
      .max(2000)
      .nullable()
      .meta({ description: 'Text to set as user profile description' })
      .exactOptional(),
    background: z
      .string()
      .min(1)
      .max(128)
      .nullable()
      .meta({ description: 'Attachment Id for background' })
      .exactOptional(),
  })
  .meta({ description: 'New user profile data' })

export type DataUserProfile = z.infer<typeof DataUserProfileSchema>

export const FieldsUserSchema = z
  .xor([
    z.enum([
      'Avatar',
      'StatusText',
      'StatusPresence',
      'ProfileContent',
      'ProfileBackground',
      'DisplayName',
      'Pronouns',
    ]),
    z.literal('Internal').meta({ description: 'Internal field, ignore this.' }),
  ])
  .meta({ description: 'Optional fields on user object' })

export type FieldsUser = z.infer<typeof FieldsUserSchema>

export const DataEditUserSchema = z
  .object({
    display_name: z
      .string()
      .regex(/^[^\u200B\n\r]+$/)
      .min(2)
      .max(32)
      .nullable()
      .meta({ description: 'New display name' })
      .exactOptional(),
    pronouns: z
      .string()
      .min(1)
      .max(24)
      .nullable()
      .meta({ description: 'New pronouns' })
      .exactOptional(),
    avatar: z
      .string()
      .min(1)
      .max(128)
      .nullable()
      .meta({ description: 'Attachment Id for avatar' })
      .exactOptional(),
    status: UserStatusSchema.nullable().meta({ description: 'New user status' }).exactOptional(),
    profile: DataUserProfileSchema.nullable()
      .meta({ description: 'New user profile data\n\nThis is applied as a partial.' })
      .exactOptional(),
    badges: z.int32().nullable().meta({ description: 'Bitfield of user badges' }).exactOptional(),
    flags: z.int32().nullable().meta({ description: 'Enum of user flags' }).exactOptional(),
    remove: z
      .array(FieldsUserSchema)
      .default([])
      .meta({ description: 'Fields to remove from user object' })
      .exactOptional(),
  })
  .meta({ description: 'New user information' })

export type DataEditUser = z.infer<typeof DataEditUserSchema>

export const DataChangeUsernameSchema = z.object({
  username: z
    .string()
    .regex(/^(\p{L}|[\d_.-])+$/u)
    .min(2)
    .max(32)
    .meta({ description: 'New username' }),
  password: z.string().min(8).max(1024).meta({ description: 'Current account password' }),
})

export type DataChangeUsername = z.infer<typeof DataChangeUsernameSchema>

export const UserProfileSchema = z
  .object({
    content: z
      .string()
      .min(0)
      .max(2000)
      .nullable()
      .meta({ description: "Text content on user's profile" })
      .exactOptional(),
    background: FileSchema.nullable()
      .meta({ description: "Background visible on user's profile" })
      .exactOptional(),
  })
  .meta({ description: "User's profile" })

export type UserProfile = z.infer<typeof UserProfileSchema>

export const OverrideFieldSchema = z
  .object({
    a: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Allow bit flags' }),
    d: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Disallow bit flags' }),
  })
  .meta({
    description:
      'Representation of a single permission override as it appears on models and in the database',
  })

export type OverrideField = z.infer<typeof OverrideFieldSchema>

export const VoiceInformationSchema = z
  .object({
    max_users: z
      .int()
      .min(1)
      .nullable()
      .meta({ description: 'Maximium amount of users allowed in the voice channel at once' })
      .exactOptional(),
  })
  .meta({ description: 'Voice information for a channel' })

export type VoiceInformation = z.infer<typeof VoiceInformationSchema>

export const ChannelSchema = z
  .xor([
    z
      .object({
        channel_type: z.literal('SavedMessages'),
        _id: z.string().meta({ description: 'Unique Id' }),
        user: z.string().meta({ description: 'Id of the user this channel belongs to' }),
      })
      .meta({ description: 'Personal "Saved Notes" channel which allows users to save messages' }),
    z
      .object({
        channel_type: z.literal('DirectMessage'),
        _id: z.string().meta({ description: 'Unique Id' }),
        active: z
          .boolean()
          .meta({
            description: 'Whether this direct message channel is currently open on both sides',
          }),
        recipients: z
          .array(z.string())
          .meta({ description: '2-tuple of user ids participating in direct message' }),
        last_message_id: z
          .string()
          .nullable()
          .meta({ description: 'Id of the last message sent in this channel' })
          .exactOptional(),
      })
      .meta({ description: 'Direct message channel between two users' }),
    z
      .object({
        channel_type: z.literal('Group'),
        _id: z.string().meta({ description: 'Unique Id' }),
        name: z.string().meta({ description: 'Display name of the channel' }),
        owner: z.string().meta({ description: 'User id of the owner of the group' }),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Channel description' })
          .exactOptional(),
        recipients: z
          .array(z.string())
          .meta({ description: 'Array of user ids participating in channel' }),
        icon: FileSchema.nullable().meta({ description: 'Custom icon attachment' }).exactOptional(),
        last_message_id: z
          .string()
          .nullable()
          .meta({ description: 'Id of the last message sent in this channel' })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description:
              'Permissions assigned to members of this group (does not apply to the owner of the group)',
          })
          .exactOptional(),
        nsfw: z
          .boolean()
          .meta({ description: 'Whether this group is marked as not safe for work' })
          .exactOptional(),
      })
      .meta({ description: 'Group channel between 1 or more participants' }),
    z
      .object({
        channel_type: z.literal('TextChannel'),
        _id: z.string().meta({ description: 'Unique Id' }),
        server: z.string().meta({ description: 'Id of the server this channel belongs to' }),
        name: z.string().meta({ description: 'Display name of the channel' }),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Channel description' })
          .exactOptional(),
        icon: FileSchema.nullable().meta({ description: 'Custom icon attachment' }).exactOptional(),
        last_message_id: z
          .string()
          .nullable()
          .meta({ description: 'Id of the last message sent in this channel' })
          .exactOptional(),
        default_permissions: OverrideFieldSchema.nullable()
          .meta({ description: 'Default permissions assigned to users in this channel' })
          .exactOptional(),
        role_permissions: z
          .record(z.string(), OverrideFieldSchema)
          .meta({ description: 'Permissions assigned based on role to this channel' })
          .exactOptional(),
        nsfw: z
          .boolean()
          .meta({ description: 'Whether this channel is marked as not safe for work' })
          .exactOptional(),
        voice: VoiceInformationSchema.nullable()
          .meta({ description: 'Voice Information for when this channel is also a voice channel' })
          .exactOptional(),
        slowmode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .nullable()
          .meta({ description: "The channel's slowmode delay in seconds" })
          .exactOptional(),
      })
      .meta({ description: 'Text channel belonging to a server' }),
  ])
  .meta({ description: 'Channel' })

export type Channel = z.infer<typeof ChannelSchema>

export const MutualResponseSchema = z
  .object({
    users: z
      .array(z.string())
      .meta({ description: 'Array of mutual user IDs that both users are friends with' }),
    servers: z
      .array(z.string())
      .meta({ description: 'Array of mutual server IDs that both users are in' }),
    channels: z
      .array(z.string())
      .meta({ description: 'Array of mutual group and dm IDs that both users are in' }),
  })
  .meta({ description: 'Mutual friends, servers, groups and DMs response' })

export type MutualResponse = z.infer<typeof MutualResponseSchema>

export const DataSendFriendRequestSchema = z
  .object({
    username: z.string().meta({ description: 'Username and discriminator combo separated by #' }),
  })
  .meta({ description: 'User lookup information' })

export type DataSendFriendRequest = z.infer<typeof DataSendFriendRequestSchema>

export const BotWithUserResponseSchema = z
  .object({
    user: UserSchema,
    _id: z.string().meta({ description: 'Bot Id' }),
    owner: z.string().meta({ description: 'User Id of the bot owner' }),
    token: z.string().meta({ description: 'Token used to authenticate requests for this bot' }),
    public: z
      .boolean()
      .meta({ description: 'Whether the bot is public (may be invited by anyone)' }),
    default_permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description: 'The permissions the bot will ask to have upon being invited to a server,',
      })
      .exactOptional(),
    analytics: z.boolean().meta({ description: 'Whether to enable analytics' }).exactOptional(),
    discoverable: z
      .boolean()
      .meta({ description: 'Whether this bot should be publicly discoverable' })
      .exactOptional(),
    interactions_url: z
      .string()
      .meta({ description: 'Reserved; URL for handling interactions' })
      .exactOptional(),
    terms_of_service_url: z
      .string()
      .meta({ description: 'URL for terms of service' })
      .exactOptional(),
    privacy_policy_url: z.string().meta({ description: 'URL for privacy policy' }).exactOptional(),
    flags: z.uint32().min(0).meta({ description: 'Enum of bot flags' }).exactOptional(),
  })
  .meta({ description: 'Bot with user response' })

export type BotWithUserResponse = z.infer<typeof BotWithUserResponseSchema>

export const DataCreateBotSchema = z
  .object({
    name: z
      .string()
      .regex(/^(\p{L}|[\d_.-])+$/u)
      .min(2)
      .max(32)
      .meta({ description: 'Bot username' }),
  })
  .meta({ description: 'Bot Details' })

export type DataCreateBot = z.infer<typeof DataCreateBotSchema>

export const InviteBotDestinationSchema = z
  .union([
    z
      .object({ server: z.string().meta({ description: 'Server Id' }) })
      .meta({ description: 'Invite to a server' }),
    z
      .object({ group: z.string().meta({ description: 'Group Id' }) })
      .meta({ description: 'Invite to a group' }),
  ])
  .meta({ description: 'Where we are inviting a bot to' })

export type InviteBotDestination = z.infer<typeof InviteBotDestinationSchema>

export const PublicBotSchema = z
  .object({
    _id: z.string().meta({ description: 'Bot Id' }),
    username: z.string().meta({ description: 'Bot Username' }),
    avatar: z.string().meta({ description: 'Profile Avatar' }).exactOptional(),
    description: z.string().meta({ description: 'Profile Description' }).exactOptional(),
    privacy_policy_url: z.string().meta({ description: 'URL for privacy policy' }).exactOptional(),
    terms_of_service_url: z
      .string()
      .meta({ description: 'URL for terms of service' })
      .exactOptional(),
    default_permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Permissions the bot will ask for' })
      .exactOptional(),
  })
  .meta({ description: 'Public Bot' })

export type PublicBot = z.infer<typeof PublicBotSchema>

export const BotSchema = z
  .object({
    _id: z.string().meta({ description: 'Bot Id' }),
    owner: z.string().meta({ description: 'User Id of the bot owner' }),
    token: z.string().meta({ description: 'Token used to authenticate requests for this bot' }),
    public: z
      .boolean()
      .meta({ description: 'Whether the bot is public (may be invited by anyone)' }),
    default_permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description: 'The permissions the bot will ask to have upon being invited to a server,',
      })
      .exactOptional(),
    analytics: z.boolean().meta({ description: 'Whether to enable analytics' }).exactOptional(),
    discoverable: z
      .boolean()
      .meta({ description: 'Whether this bot should be publicly discoverable' })
      .exactOptional(),
    interactions_url: z
      .string()
      .meta({ description: 'Reserved; URL for handling interactions' })
      .exactOptional(),
    terms_of_service_url: z
      .string()
      .meta({ description: 'URL for terms of service' })
      .exactOptional(),
    privacy_policy_url: z.string().meta({ description: 'URL for privacy policy' }).exactOptional(),
    flags: z.uint32().min(0).meta({ description: 'Enum of bot flags' }).exactOptional(),
  })
  .meta({ description: 'Bot' })

export type Bot = z.infer<typeof BotSchema>

export const FetchBotResponseSchema = z
  .object({
    bot: BotSchema.meta({ description: 'Bot object' }),
    user: UserSchema.meta({ description: 'User object' }),
  })
  .meta({ description: 'Bot Response' })

export type FetchBotResponse = z.infer<typeof FetchBotResponseSchema>

export const OwnedBotsResponseSchema = z
  .object({
    bots: z.array(BotSchema).meta({ description: 'Bot objects' }),
    users: z.array(UserSchema).meta({ description: 'User objects' }),
  })
  .meta({
    description:
      'Owned Bots Response\n\nBoth lists are sorted by their IDs.\n\nTODO: user should be in bot object',
  })

export type OwnedBotsResponse = z.infer<typeof OwnedBotsResponseSchema>

export const FieldsBotSchema = z
  .enum(['Token', 'InteractionsURL'])
  .meta({ description: 'Optional fields on bot object' })

export type FieldsBot = z.infer<typeof FieldsBotSchema>

export const DataEditBotSchema = z
  .object({
    name: z
      .string()
      .regex(/^(\p{L}|[\d_.-])+$/u)
      .min(2)
      .max(32)
      .nullable()
      .meta({ description: 'Bot username' })
      .exactOptional(),
    public: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the bot can be added by anyone' })
      .exactOptional(),
    default_permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description: 'The permissions the bot will ask to have upon being invited to a server,',
      })
      .exactOptional(),
    analytics: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether analytics should be gathered for this bot\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
      })
      .exactOptional(),
    interactions_url: z
      .string()
      .min(1)
      .max(2048)
      .nullable()
      .meta({ description: 'Interactions URL' })
      .exactOptional(),
    remove: z
      .array(FieldsBotSchema)
      .default([])
      .meta({ description: 'Fields to remove from bot object' })
      .exactOptional(),
  })
  .meta({ description: 'New Bot Details' })

export type DataEditBot = z.infer<typeof DataEditBotSchema>

export const DiscoverRequestTypeSchema = z.enum(['Bot', 'Server'])

export type DiscoverRequestType = z.infer<typeof DiscoverRequestTypeSchema>

export const DiscoverRequestStatusSchema = z.xor([
  z.enum(['Pending', 'UnderReview']),
  z.strictObject({ Removed: z.string().nullable() }),
  z.strictObject({ Denied: z.string().nullable() }),
  z.strictObject({ Approved: z.string().nullable() }),
])

export type DiscoverRequestStatus = z.infer<typeof DiscoverRequestStatusSchema>

export const DiscoverRequestSchema = z
  .object({
    type: DiscoverRequestTypeSchema.meta({ description: 'The type of request.' }),
    id: z.string().meta({ description: 'The ID of the bot/server' }),
    status: DiscoverRequestStatusSchema.meta({ description: 'status of the request' }),
  })
  .meta({ description: 'Discover request' })

export type DiscoverRequest = z.infer<typeof DiscoverRequestSchema>

export const FieldsChannelSchema = z
  .enum(['Description', 'Icon', 'DefaultPermissions', 'Voice', 'Slowmode'])
  .meta({ description: 'Optional fields on channel object' })

export type FieldsChannel = z.infer<typeof FieldsChannelSchema>

export const DataEditChannelSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(32)
      .nullable()
      .meta({ description: 'Channel name' })
      .exactOptional(),
    description: z
      .string()
      .min(0)
      .max(1024)
      .nullable()
      .meta({ description: 'Channel description' })
      .exactOptional(),
    owner: z.string().nullable().meta({ description: 'Group owner' }).exactOptional(),
    icon: z
      .string()
      .min(1)
      .max(128)
      .nullable()
      .meta({ description: 'Icon\n\nProvide an Autumn attachment Id.' })
      .exactOptional(),
    nsfw: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether this channel is age-restricted' })
      .exactOptional(),
    archived: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether this channel is archived' })
      .exactOptional(),
    voice: VoiceInformationSchema.nullable()
      .meta({ description: 'Voice Information for voice channels' })
      .exactOptional(),
    slowmode: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(0n).max(21600n))
      .nullable()
      .meta({ description: "The channel's slow mode delay in seconds, up to 6 hours" })
      .exactOptional(),
    remove: z
      .array(FieldsChannelSchema)
      .default([])
      .meta({ description: 'Fields to remove from channel' })
      .exactOptional(),
  })
  .meta({ description: 'New webhook information' })

export type DataEditChannel = z.infer<typeof DataEditChannelSchema>

export const ISO8601TimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'ISO8601 formatted timestamp', examples: ['1970-01-01T00:00:00Z'] })

export type ISO8601Timestamp = z.infer<typeof ISO8601TimestampSchema>

export const InviteSchema = z
  .xor([
    z
      .object({
        type: z.literal('Server'),
        _id: z.string().meta({ description: 'Invite code' }),
        server: z.string().meta({ description: 'Id of the server this invite points to' }),
        creator: z.string().meta({ description: 'Id of user who created this invite' }),
        channel: z.string().meta({ description: 'Id of the server channel this invite points to' }),
        max_uses: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .nullable()
          .meta({ description: 'Maximum number of times this invite can be used' })
          .exactOptional(),
        uses: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Number of times this invite has been used' }),
        expires: ISO8601TimestampSchema.nullable()
          .meta({ description: 'Timestamp at which this invite expires' })
          .exactOptional(),
      })
      .meta({ description: 'Invite to a specific server channel' }),
    z
      .object({
        type: z.literal('Group'),
        _id: z.string().meta({ description: 'Invite code' }),
        creator: z.string().meta({ description: 'Id of user who created this invite' }),
        channel: z.string().meta({ description: 'Id of the group channel this invite points to' }),
        max_uses: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .nullable()
          .meta({ description: 'Maximum number of times this invite can be used' })
          .exactOptional(),
        uses: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Number of times this invite has been used' }),
        expires: ISO8601TimestampSchema.nullable()
          .meta({ description: 'Timestamp at which this invite expires' })
          .exactOptional(),
      })
      .meta({ description: 'Invite to a group channel' }),
  ])
  .meta({ description: 'Invite' })

export type Invite = z.infer<typeof InviteSchema>

export const DataCreateInviteSchema = z
  .object({
    max_uses: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(1n).max(100n))
      .nullable()
      .meta({ description: 'Maximum number of times this invite can be used' })
      .exactOptional(),
    expires: ISO8601TimestampSchema.nullable()
      .meta({ description: 'Number of seconds until this invite expires' })
      .exactOptional(),
  })
  .meta({ description: 'Create Invite' })

export type DataCreateInvite = z.infer<typeof DataCreateInviteSchema>

export const MemberCompositeKeySchema = z
  .object({
    server: z.string().meta({ description: 'Server Id' }),
    user: z.string().meta({ description: 'User Id' }),
  })
  .meta({ description: 'Composite primary key consisting of server and user id' })

export type MemberCompositeKey = z.infer<typeof MemberCompositeKeySchema>

export const MemberSchema = z
  .object({
    _id: MemberCompositeKeySchema.meta({ description: 'Unique member id' }),
    joined_at: ISO8601TimestampSchema.meta({
      description: 'Time at which this user joined the server',
    }),
    nickname: z.string().nullable().meta({ description: "Member's nickname" }).exactOptional(),
    pronouns: z.string().nullable().meta({ description: "Member's pronouns" }).exactOptional(),
    avatar: FileSchema.nullable().meta({ description: 'Avatar attachment' }).exactOptional(),
    roles: z.array(z.string()).meta({ description: "Member's roles" }).exactOptional(),
    timeout: ISO8601TimestampSchema.nullable()
      .meta({ description: 'Timestamp this member is timed out until' })
      .exactOptional(),
    can_publish: z
      .boolean()
      .meta({ description: 'Whether the member is server-wide voice muted' })
      .exactOptional(),
    can_receive: z
      .boolean()
      .meta({ description: 'Whether the member is server-wide voice deafened' })
      .exactOptional(),
  })
  .meta({ description: 'Server Member' })

export type Member = z.infer<typeof MemberSchema>

export const MessageWebhookSchema = z
  .object({ name: z.string(), avatar: z.string().nullable().exactOptional() })
  .meta({ description: 'Information about the webhook bundled with Message' })

export type MessageWebhook = z.infer<typeof MessageWebhookSchema>

export const SystemMessageSchema = z
  .xor([
    z.object({ type: z.literal('text'), content: z.string() }),
    z.object({ type: z.literal('user_added'), id: z.string(), by: z.string() }),
    z.object({ type: z.literal('user_remove'), id: z.string(), by: z.string() }),
    z.object({ type: z.literal('user_joined'), id: z.string() }),
    z.object({ type: z.literal('user_left'), id: z.string() }),
    z.object({ type: z.literal('user_kicked'), id: z.string() }),
    z.object({ type: z.literal('user_banned'), id: z.string() }),
    z.object({ type: z.literal('channel_renamed'), name: z.string(), by: z.string() }),
    z.object({ type: z.literal('channel_description_changed'), by: z.string() }),
    z.object({ type: z.literal('channel_icon_changed'), by: z.string() }),
    z.object({ type: z.literal('channel_ownership_changed'), from: z.string(), to: z.string() }),
    z.object({ type: z.literal('message_pinned'), id: z.string(), by: z.string() }),
    z.object({ type: z.literal('message_unpinned'), id: z.string(), by: z.string() }),
    z.object({
      type: z.literal('call_started'),
      by: z.string(),
      finished_at: ISO8601TimestampSchema.nullable().exactOptional(),
    }),
  ])
  .meta({ description: 'System Event' })

export type SystemMessage = z.infer<typeof SystemMessageSchema>

export const LightspeedTypeSchema = z
  .literal('Channel')
  .meta({ description: 'Type of remote Lightspeed.tv content' })

export type LightspeedType = z.infer<typeof LightspeedTypeSchema>

export const TwitchTypeSchema = z
  .enum(['Channel', 'Video', 'Clip'])
  .meta({ description: 'Type of remote Twitch content' })

export type TwitchType = z.infer<typeof TwitchTypeSchema>

export const BandcampTypeSchema = z
  .enum(['Album', 'Track'])
  .meta({ description: 'Type of remote Bandcamp content' })

export type BandcampType = z.infer<typeof BandcampTypeSchema>

export const SpecialSchema = z
  .xor([
    z.object({ type: z.literal('None') }).meta({ description: 'No remote content' }),
    z
      .object({ type: z.literal('GIF') })
      .meta({
        description:
          'Content hint that this contains a GIF\n\nUse metadata to find video or image to play',
      }),
    z
      .object({
        type: z.literal('YouTube'),
        id: z.string(),
        creator_name: z.string().nullable().exactOptional(),
        creator_url: z.string().nullable().exactOptional(),
        timestamp: z.string().nullable().exactOptional(),
      })
      .meta({ description: 'YouTube video' }),
    z
      .object({ type: z.literal('Lightspeed'), content_type: LightspeedTypeSchema, id: z.string() })
      .meta({ description: 'Lightspeed.tv stream' }),
    z
      .object({ type: z.literal('Twitch'), content_type: TwitchTypeSchema, id: z.string() })
      .meta({ description: 'Twitch stream or clip' }),
    z
      .object({
        type: z.literal('XApp'),
        id: z.string(),
        text: z.string(),
        author_name: z.string(),
        author_handle: z.string(),
        author_url: z.string(),
        author_avatar_url: z.string().nullable().exactOptional(),
        created_timestamp: z.int().min(0),
        quote_id: z.string().nullable().exactOptional(),
        quote_text: z.string().nullable().exactOptional(),
        quote_author_handle: z.string().nullable().exactOptional(),
        quote_author_name: z.string().nullable().exactOptional(),
        quote_author_url: z.string().nullable().exactOptional(),
        replies: z.int().min(0),
        reposts: z.int().min(0),
        likes: z.int().min(0),
        views: z.int().min(0),
      })
      .meta({ description: 'X/Twitter post' }),
    z
      .object({ type: z.literal('Spotify'), content_type: z.string(), id: z.string() })
      .meta({ description: 'Spotify track' }),
    z.object({ type: z.literal('Soundcloud') }).meta({ description: 'Soundcloud track' }),
    z
      .object({ type: z.literal('Bandcamp'), content_type: BandcampTypeSchema, id: z.string() })
      .meta({ description: 'Bandcamp track' }),
    z.object({
      type: z.literal('AppleMusic'),
      album_id: z.string(),
      track_id: z.string().nullable().exactOptional(),
    }),
    z
      .object({ type: z.literal('Streamable'), id: z.string() })
      .meta({ description: 'Streamable Video' }),
    z
      .object({ type: z.literal('Gifbox'), poster_url: z.string().nullable().exactOptional() })
      .meta({ description: 'Gifbox' }),
  ])
  .meta({ description: 'Information about special remote content' })

export type Special = z.infer<typeof SpecialSchema>

export const ImageSizeSchema = z
  .xor([
    z.literal('Large').meta({ description: 'Show large preview at the bottom of the embed' }),
    z.literal('Preview').meta({ description: 'Show small preview to the side of the embed' }),
  ])
  .meta({ description: 'Image positioning and size' })

export type ImageSize = z.infer<typeof ImageSizeSchema>

export const ImageSchema = z
  .object({
    url: z.string().meta({ description: 'URL to the original image' }),
    width: z.int().min(0).meta({ description: 'Width of the image' }),
    height: z.int().min(0).meta({ description: 'Height of the image' }),
    size: ImageSizeSchema.meta({ description: 'Positioning and size' }),
    animated: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the image is animated (GIF, APNG or animated WebP)\n\n`false` if this could not be determined',
      })
      .exactOptional(),
  })
  .meta({ description: 'Image' })

export type Image = z.infer<typeof ImageSchema>

export const VideoSchema = z
  .object({
    url: z.string().meta({ description: 'URL to the original video' }),
    width: z.int().min(0).meta({ description: 'Width of the video' }),
    height: z.int().min(0).meta({ description: 'Height of the video' }),
  })
  .meta({ description: 'Video' })

export type Video = z.infer<typeof VideoSchema>

export const EmbedSchema = z
  .xor([
    z
      .object({
        type: z.literal('Website'),
        url: z.string().nullable().meta({ description: 'Direct URL to web page' }).exactOptional(),
        original_url: z
          .string()
          .nullable()
          .meta({ description: 'Original direct URL' })
          .exactOptional(),
        special: SpecialSchema.nullable().meta({ description: 'Remote content' }).exactOptional(),
        title: z.string().nullable().meta({ description: 'Title of website' }).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Description of website' })
          .exactOptional(),
        image: ImageSchema.nullable().meta({ description: 'Embedded image' }).exactOptional(),
        video: VideoSchema.nullable().meta({ description: 'Embedded video' }).exactOptional(),
        site_name: z.string().nullable().meta({ description: 'Site name' }).exactOptional(),
        icon_url: z.string().nullable().meta({ description: 'URL to site icon' }).exactOptional(),
        colour: z.string().nullable().meta({ description: 'CSS Colour' }).exactOptional(),
      })
      .meta({ description: 'Website metadata' }),
    z
      .object({
        type: z.literal('Image'),
        url: z.string().meta({ description: 'URL to the original image' }),
        width: z.int().min(0).meta({ description: 'Width of the image' }),
        height: z.int().min(0).meta({ description: 'Height of the image' }),
        size: ImageSizeSchema.meta({ description: 'Positioning and size' }),
        animated: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the image is animated (GIF, APNG or animated WebP)\n\n`false` if this could not be determined',
          })
          .exactOptional(),
      })
      .meta({ description: 'Image' }),
    z
      .object({
        type: z.literal('Video'),
        url: z.string().meta({ description: 'URL to the original video' }),
        width: z.int().min(0).meta({ description: 'Width of the video' }),
        height: z.int().min(0).meta({ description: 'Height of the video' }),
      })
      .meta({ description: 'Video' }),
    z
      .object({
        type: z.literal('Text'),
        icon_url: z.string().nullable().meta({ description: 'URL to icon' }).exactOptional(),
        url: z.string().nullable().meta({ description: 'URL for title' }).exactOptional(),
        title: z.string().nullable().meta({ description: 'Title of text embed' }).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Description of text embed' })
          .exactOptional(),
        media: FileSchema.nullable()
          .meta({ description: 'ID of uploaded autumn file' })
          .exactOptional(),
        colour: z.string().nullable().meta({ description: 'CSS Colour' }).exactOptional(),
      })
      .meta({ description: 'Text Embed' }),
    z.object({ type: z.literal('None') }),
  ])
  .meta({ description: 'Embed' })

export type Embed = z.infer<typeof EmbedSchema>

export const InteractionsSchema = z
  .object({
    reactions: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({ description: 'Reactions which should always appear and be distinct' })
      .exactOptional(),
    restrict_reactions: z
      .boolean()
      .meta({
        description:
          'Whether reactions should be restricted to the given list\n\nCan only be set to true if reactions list is of at least length 1',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information to guide interactions on this message' })

export type Interactions = z.infer<typeof InteractionsSchema>

export const MasqueradeSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(32)
      .nullable()
      .meta({ description: 'Replace the display name shown on this message' })
      .exactOptional(),
    avatar: z
      .string()
      .min(1)
      .max(256)
      .nullable()
      .meta({ description: 'Replace the avatar shown on this message (URL to image file)' })
      .exactOptional(),
    colour: z
      .string()
      .regex(
        /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
      )
      .min(1)
      .max(128)
      .nullable()
      .meta({
        description:
          'Replace the display role colour shown on this message\n\nMust have `ManageRole` permission to use',
      })
      .exactOptional(),
  })
  .meta({ description: 'Name and / or avatar override information' })

export type Masquerade = z.infer<typeof MasqueradeSchema>

export const MessageSchema = z
  .object({
    _id: z.string().meta({ description: 'Unique Id' }),
    nonce: z
      .string()
      .nullable()
      .meta({ description: 'Unique value generated by client sending this message' })
      .exactOptional(),
    channel: z.string().meta({ description: 'Id of the channel this message was sent in' }),
    author: z.string().meta({ description: 'Id of the user or webhook that sent this message' }),
    user: UserSchema.nullable()
      .meta({ description: 'The user that sent this message' })
      .exactOptional(),
    member: MemberSchema.nullable()
      .meta({ description: 'The member that sent this message' })
      .exactOptional(),
    webhook: MessageWebhookSchema.nullable()
      .meta({ description: 'The webhook that sent this message' })
      .exactOptional(),
    content: z.string().nullable().meta({ description: 'Message content' }).exactOptional(),
    system: SystemMessageSchema.nullable().meta({ description: 'System message' }).exactOptional(),
    attachments: z
      .array(FileSchema)
      .nullable()
      .meta({ description: 'Array of attachments' })
      .exactOptional(),
    edited: ISO8601TimestampSchema.nullable()
      .meta({ description: 'Time at which this message was last edited' })
      .exactOptional(),
    embeds: z
      .array(EmbedSchema)
      .nullable()
      .meta({ description: 'Attached embeds to this message' })
      .exactOptional(),
    mentions: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Array of user ids mentioned in this message' })
      .exactOptional(),
    role_mentions: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Array of role ids mentioned in this message' })
      .exactOptional(),
    replies: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Array of message ids this message is replying to' })
      .exactOptional(),
    reactions: z
      .record(
        z.string(),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'Hashmap of emoji IDs to array of user IDs' })
      .exactOptional(),
    interactions: InteractionsSchema.meta({
      description: 'Information about how this message should be interacted with',
    }).exactOptional(),
    masquerade: MasqueradeSchema.nullable()
      .meta({ description: 'Name and / or avatar overrides for this message' })
      .exactOptional(),
    pinned: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether or not the message in pinned' })
      .exactOptional(),
    flags: z
      .uint32()
      .min(0)
      .meta({
        description:
          'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const ReplyIntentSchema = z
  .object({
    id: z.string().meta({ description: 'Message Id' }),
    mention: z
      .boolean()
      .meta({ description: "Whether this reply should mention the message's author" }),
    fail_if_not_exists: z
      .boolean()
      .nullable()
      .meta({
        description:
          "Whether to error if the referenced message doesn't exist. Otherwise, send a message without this reply. Default is true.",
      })
      .exactOptional(),
  })
  .meta({ description: 'What this message should reply to and how' })

export type ReplyIntent = z.infer<typeof ReplyIntentSchema>

export const SendableEmbedSchema = z
  .object({
    icon_url: z.string().min(1).max(256).nullable().exactOptional(),
    url: z.string().min(1).max(256).nullable().exactOptional(),
    title: z.string().min(1).max(100).nullable().exactOptional(),
    description: z.string().min(1).max(2000).nullable().exactOptional(),
    media: z.string().nullable().exactOptional(),
    colour: z
      .string()
      .regex(
        /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
      )
      .min(1)
      .max(128)
      .nullable()
      .exactOptional(),
  })
  .meta({ description: 'Representation of a text embed before it is sent.' })

export type SendableEmbed = z.infer<typeof SendableEmbedSchema>

export const DataMessageSendSchema = z
  .object({
    nonce: z
      .string()
      .min(1)
      .max(64)
      .nullable()
      .meta({
        description:
          'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
      })
      .exactOptional(),
    content: z
      .string()
      .min(0)
      .nullable()
      .meta({ description: 'Message content to send' })
      .exactOptional(),
    attachments: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Attachments to include in message' })
      .exactOptional(),
    replies: z
      .array(ReplyIntentSchema)
      .nullable()
      .meta({ description: 'Messages to reply to' })
      .exactOptional(),
    embeds: z
      .array(SendableEmbedSchema)
      .nullable()
      .meta({
        description:
          'Embeds to include in message\n\nText embed content contributes to the content length cap',
      })
      .exactOptional(),
    masquerade: MasqueradeSchema.nullable()
      .meta({ description: 'Masquerade to apply to this message' })
      .exactOptional(),
    interactions: InteractionsSchema.nullable()
      .meta({ description: 'Information about how this message should be interacted with' })
      .exactOptional(),
    flags: z
      .uint32()
      .min(0)
      .nullable()
      .meta({
        description:
          'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message to send' })

export type DataMessageSend = z.infer<typeof DataMessageSendSchema>

export const BulkMessageResponseSchema = z
  .union([
    z.array(MessageSchema),
    z.object({
      messages: z.array(MessageSchema).meta({ description: 'List of messages' }),
      users: z.array(UserSchema).meta({ description: 'List of users' }),
      members: z
        .array(MemberSchema)
        .nullable()
        .meta({ description: 'List of members' })
        .exactOptional(),
    }),
  ])
  .meta({ description: 'Bulk Message Response' })

export type BulkMessageResponse = z.infer<typeof BulkMessageResponseSchema>

export const MessageSortSchema = z
  .xor([
    z.literal('Relevance').meta({ description: 'Sort by the most relevant messages' }),
    z.literal('Latest').meta({ description: 'Sort by the newest messages first' }),
    z.literal('Oldest').meta({ description: 'Sort by the oldest messages first' }),
  ])
  .meta({ description: 'Message Sort\n\nSort used for retrieving messages' })

export type MessageSort = z.infer<typeof MessageSortSchema>

export const DataMessageSearchSchema = z
  .object({
    query: z
      .string()
      .min(1)
      .max(64)
      .nullable()
      .meta({
        description:
          'Full-text search query\n\nSee [MongoDB documentation](https://docs.mongodb.com/manual/text-search/#-text-operator) for more information.',
      })
      .exactOptional(),
    pinned: z
      .boolean()
      .nullable()
      .meta({
        description: 'Whether to only search for pinned messages, cannot be sent with `query`.',
      })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(100n))
      .nullable()
      .meta({ description: 'Maximum number of messages to fetch' })
      .exactOptional(),
    before: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: 'Message id before which messages should be fetched' })
      .exactOptional(),
    after: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: 'Message id after which messages should be fetched' })
      .exactOptional(),
    sort: MessageSortSchema.default('Relevance')
      .meta({ description: 'Message sort direction\n\nBy default, it will be sorted by latest.' })
      .exactOptional(),
    include_users: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether to include user (and member, if server channel) objects' })
      .exactOptional(),
  })
  .meta({ description: 'Options for searching for messages' })

export type DataMessageSearch = z.infer<typeof DataMessageSearchSchema>

export const DataEditMessageSchema = z
  .object({
    content: z
      .string()
      .min(1)
      .nullable()
      .meta({ description: 'New message content' })
      .exactOptional(),
    embeds: z
      .array(SendableEmbedSchema)
      .min(0)
      .max(10)
      .nullable()
      .meta({ description: 'Embeds to include in the message' })
      .exactOptional(),
  })
  .meta({ description: 'Changes to make to message' })

export type DataEditMessage = z.infer<typeof DataEditMessageSchema>

export const OptionsBulkDeleteSchema = z
  .object({ ids: z.array(z.string()).min(1).max(100).meta({ description: 'Message IDs' }) })
  .meta({ description: 'Options for bulk deleting messages' })

export type OptionsBulkDelete = z.infer<typeof OptionsBulkDeleteSchema>

export const DataCreateGroupSchema = z
  .object({
    name: z.string().min(1).max(32).meta({ description: 'Group name' }),
    description: z
      .string()
      .min(0)
      .max(1024)
      .nullable()
      .meta({ description: 'Group description' })
      .exactOptional(),
    icon: z.string().min(1).max(128).nullable().meta({ description: 'Group icon' }).exactOptional(),
    users: z
      .array(z.string())
      .min(0)
      .max(49)
      .refine((val) => new Set(val).size === val.length)
      .default([])
      .meta({
        description: 'Array of user IDs to add to the group\n\nMust be friends with these users.',
      })
      .exactOptional(),
    nsfw: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether this group is age-restricted' })
      .exactOptional(),
  })
  .meta({ description: 'Create new group' })

export type DataCreateGroup = z.infer<typeof DataCreateGroupSchema>

export const CreateVoiceUserResponseSchema = z
  .object({
    token: z.string().meta({ description: 'Token for authenticating with the voice server' }),
    url: z.string().meta({ description: 'Url of the livekit server to connect to' }),
  })
  .meta({ description: 'Voice server token response' })

export type CreateVoiceUserResponse = z.infer<typeof CreateVoiceUserResponseSchema>

export const DataJoinCallSchema = z
  .object({
    node: z.string().nullable().meta({ description: 'Name of the node to join' }).exactOptional(),
    force_disconnect: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether to force disconnect any other existing voice connections\n\nUseful for disconnecting on another device and joining on a new.',
      })
      .exactOptional(),
    recipients: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Users which should be notified of the call starting\n\nOnly used when the user is the first one connected.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Join a voice channel' })

export type DataJoinCall = z.infer<typeof DataJoinCallSchema>

export const OverrideSchema = z
  .object({
    allow: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(0n))
      .meta({ description: 'Allow bit flags' }),
    deny: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(0n))
      .meta({ description: 'Disallow bit flags' }),
  })
  .meta({ description: 'Representation of a single permission override' })

export type Override = z.infer<typeof OverrideSchema>

export const DataSetRolePermissionsSchema = z
  .object({
    permissions: OverrideSchema.meta({ description: 'Allow / deny values to set for this role' }),
  })
  .meta({ description: 'New role permissions' })

export type DataSetRolePermissions = z.infer<typeof DataSetRolePermissionsSchema>

export const DataDefaultChannelPermissionsSchema = z
  .union([
    z.object({
      permissions: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.uint64().min(0n))
        .meta({ description: 'Permission values to set for members in a `Group`' }),
    }),
    z.object({
      permissions: OverrideSchema.meta({
        description: 'Allow / deny values to set for members in this server channel',
      }),
    }),
  ])
  .meta({ description: 'New default permissions' })

export type DataDefaultChannelPermissions = z.infer<typeof DataDefaultChannelPermissionsSchema>

export const WebhookSchema = z
  .object({
    id: z.string().meta({ description: 'Webhook Id' }),
    name: z.string().meta({ description: 'The name of the webhook' }),
    avatar: FileSchema.nullable()
      .meta({ description: 'The avatar of the webhook' })
      .exactOptional(),
    creator_id: z.string().meta({ description: 'User that created this webhook' }),
    channel_id: z.string().meta({ description: 'The channel this webhook belongs to' }),
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(0n))
      .meta({ description: 'The permissions for the webhook' }),
    token: z
      .string()
      .nullable()
      .meta({ description: 'The private token for the webhook' })
      .exactOptional(),
  })
  .meta({ description: 'Webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const CreateWebhookBodySchema = z
  .object({
    name: z.string().min(1).max(32),
    avatar: z.string().min(1).max(128).nullable().exactOptional(),
  })
  .meta({ description: 'Information for the webhook' })

export type CreateWebhookBody = z.infer<typeof CreateWebhookBodySchema>

export const CategorySchema = z
  .object({
    id: z.string().min(1).max(32).meta({ description: 'Unique ID for this category' }),
    title: z.string().min(1).max(32).meta({ description: 'Title for this category' }),
    channels: z.array(z.string()).meta({ description: 'Channels in this category' }),
  })
  .meta({ description: 'Channel category' })

export type Category = z.infer<typeof CategorySchema>

export const SystemMessageChannelsSchema = z
  .object({
    user_joined: z
      .string()
      .nullable()
      .meta({ description: 'ID of channel to send user join messages in' })
      .exactOptional(),
    user_left: z
      .string()
      .nullable()
      .meta({ description: 'ID of channel to send user left messages in' })
      .exactOptional(),
    user_kicked: z
      .string()
      .nullable()
      .meta({ description: 'ID of channel to send user kicked messages in' })
      .exactOptional(),
    user_banned: z
      .string()
      .nullable()
      .meta({ description: 'ID of channel to send user banned messages in' })
      .exactOptional(),
  })
  .meta({ description: 'System message channel assignments' })

export type SystemMessageChannels = z.infer<typeof SystemMessageChannelsSchema>

export const RoleSchema = z
  .object({
    _id: z.string().meta({ description: 'Unique Id' }),
    name: z.string().meta({ description: 'Role name' }),
    permissions: OverrideFieldSchema.meta({ description: 'Permissions available to this role' }),
    colour: z
      .string()
      .nullable()
      .meta({ description: 'Colour used for this role\n\nThis can be any valid CSS colour' })
      .exactOptional(),
    hoist: z
      .boolean()
      .meta({ description: 'Whether this role should be shown separately on the member sidebar' })
      .exactOptional(),
    rank: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(0n)
      .meta({ description: 'Ranking of this role' })
      .exactOptional(),
    icon: FileSchema.nullable().meta({ description: 'Role icon' }).exactOptional(),
    owner: z
      .string()
      .nullable()
      .meta({ description: 'Id of the bot that owns this role, if it is a managed role' })
      .exactOptional(),
  })
  .meta({ description: 'Role' })

export type Role = z.infer<typeof RoleSchema>

export const ServerSchema = z
  .object({
    _id: z.string().meta({ description: 'Unique Id' }),
    owner: z.string().meta({ description: 'User id of the owner' }),
    name: z.string().meta({ description: 'Name of the server' }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Description for the server' })
      .exactOptional(),
    channels: z.array(z.string()).meta({ description: 'Channels within this server' }),
    categories: z
      .array(CategorySchema)
      .nullable()
      .meta({ description: 'Categories for this server' })
      .exactOptional(),
    system_messages: SystemMessageChannelsSchema.nullable()
      .meta({ description: 'Configuration for sending system event messages' })
      .exactOptional(),
    roles: z
      .record(z.string(), RoleSchema)
      .meta({ description: 'Roles for this server' })
      .exactOptional(),
    default_permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Default set of server and channel permissions' }),
    icon: FileSchema.nullable().meta({ description: 'Icon attachment' }).exactOptional(),
    banner: FileSchema.nullable().meta({ description: 'Banner attachment' }).exactOptional(),
    flags: z.uint32().min(0).meta({ description: 'Bitfield of server flags' }).exactOptional(),
    nsfw: z
      .boolean()
      .meta({ description: 'Whether this server is flagged as not safe for work' })
      .exactOptional(),
    analytics: z.boolean().meta({ description: 'Whether to enable analytics' }).exactOptional(),
    discoverable: z
      .boolean()
      .meta({ description: 'Whether this server should be publicly discoverable' })
      .exactOptional(),
    approximate_member_count: z
      .int()
      .min(0)
      .meta({ description: 'Approximate amount of members in the server' }),
  })
  .meta({ description: 'Server' })

export type Server = z.infer<typeof ServerSchema>

export const CreateServerLegacyResponseSchema = z
  .object({
    server: ServerSchema.meta({ description: 'Server object' }),
    channels: z.array(ChannelSchema).meta({ description: 'Default channels' }),
  })
  .meta({ description: 'Information returned when creating server' })

export type CreateServerLegacyResponse = z.infer<typeof CreateServerLegacyResponseSchema>

export const DataCreateServerSchema = z
  .object({
    name: z.string().min(1).max(32).meta({ description: 'Server name' }),
    description: z
      .string()
      .min(0)
      .max(1024)
      .nullable()
      .meta({ description: 'Server description' })
      .exactOptional(),
    nsfw: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether this server is age-restricted' })
      .exactOptional(),
  })
  .meta({ description: 'Information about new server to create' })

export type DataCreateServer = z.infer<typeof DataCreateServerSchema>

export const FetchServerResponseSchema = z
  .union([
    ServerSchema,
    z
      .object({
        channels: z.array(z.string()).meta({ description: 'Channels within this server' }),
        _id: z.string().meta({ description: 'Unique Id' }),
        owner: z.string().meta({ description: 'User id of the owner' }),
        name: z.string().meta({ description: 'Name of the server' }),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Description for the server' })
          .exactOptional(),
        categories: z
          .array(CategorySchema)
          .nullable()
          .meta({ description: 'Categories for this server' })
          .exactOptional(),
        system_messages: SystemMessageChannelsSchema.nullable()
          .meta({ description: 'Configuration for sending system event messages' })
          .exactOptional(),
        roles: z
          .record(z.string(), RoleSchema)
          .meta({ description: 'Roles for this server' })
          .exactOptional(),
        default_permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Default set of server and channel permissions' }),
        icon: FileSchema.nullable().meta({ description: 'Icon attachment' }).exactOptional(),
        banner: FileSchema.nullable().meta({ description: 'Banner attachment' }).exactOptional(),
        flags: z.uint32().min(0).meta({ description: 'Bitfield of server flags' }).exactOptional(),
        nsfw: z
          .boolean()
          .meta({ description: 'Whether this server is flagged as not safe for work' })
          .exactOptional(),
        analytics: z.boolean().meta({ description: 'Whether to enable analytics' }).exactOptional(),
        discoverable: z
          .boolean()
          .meta({ description: 'Whether this server should be publicly discoverable' })
          .exactOptional(),
        approximate_member_count: z
          .int()
          .min(0)
          .meta({ description: 'Approximate amount of members in the server' }),
      })
      .meta({ description: 'Server' }),
  ])
  .meta({ description: 'Fetch server information' })

export type FetchServerResponse = z.infer<typeof FetchServerResponseSchema>

export const FieldsServerSchema = z
  .enum(['Description', 'Categories', 'SystemMessages', 'Icon', 'Banner'])
  .meta({ description: 'Optional fields on server object' })

export type FieldsServer = z.infer<typeof FieldsServerSchema>

export const DataEditServerSchema = z
  .object({
    name: z.string().min(1).max(32).nullable().meta({ description: 'Server name' }).exactOptional(),
    description: z
      .string()
      .min(0)
      .max(1024)
      .nullable()
      .meta({ description: 'Server description' })
      .exactOptional(),
    icon: z.string().nullable().meta({ description: 'Attachment Id for icon' }).exactOptional(),
    banner: z.string().nullable().meta({ description: 'Attachment Id for banner' }).exactOptional(),
    categories: z
      .array(CategorySchema)
      .nullable()
      .meta({ description: 'Category structure for server' })
      .exactOptional(),
    system_messages: SystemMessageChannelsSchema.nullable()
      .meta({ description: 'System message configuration' })
      .exactOptional(),
    flags: z.int32().nullable().meta({ description: 'Bitfield of server flags' }).exactOptional(),
    discoverable: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether this server is public and should show up on [Revolt Discover](https://rvlt.gg)',
      })
      .exactOptional(),
    analytics: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether analytics should be collected for this server\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
      })
      .exactOptional(),
    owner: z.string().nullable().meta({ description: 'User id of the new owner' }).exactOptional(),
    remove: z
      .array(FieldsServerSchema)
      .default([])
      .meta({ description: 'Fields to remove from server object' })
      .exactOptional(),
  })
  .meta({ description: 'New server information' })

export type DataEditServer = z.infer<typeof DataEditServerSchema>

export const LegacyServerChannelTypeSchema = z
  .xor([
    z.literal('Text').meta({ description: 'Text Channel' }),
    z.literal('Voice').meta({ description: 'Voice Channel' }),
  ])
  .meta({ description: 'Server Channel Type' })

export type LegacyServerChannelType = z.infer<typeof LegacyServerChannelTypeSchema>

export const DataCreateServerChannelSchema = z
  .object({
    type: LegacyServerChannelTypeSchema.default('Text')
      .meta({ description: 'Channel type' })
      .exactOptional(),
    name: z.string().min(1).max(32).meta({ description: 'Channel name' }),
    description: z
      .string()
      .min(0)
      .max(1024)
      .nullable()
      .meta({ description: 'Channel description' })
      .exactOptional(),
    nsfw: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether this channel is age restricted' })
      .exactOptional(),
    voice: VoiceInformationSchema.nullable()
      .meta({ description: 'Voice Information for when this channel is also a voice channel' })
      .exactOptional(),
  })
  .meta({ description: 'Create new server channel' })

export type DataCreateServerChannel = z.infer<typeof DataCreateServerChannelSchema>

export const AllMemberResponseSchema = z
  .object({
    members: z.array(MemberSchema).meta({ description: 'List of members' }),
    users: z.array(UserSchema).meta({ description: 'List of users' }),
  })
  .meta({ description: 'Response with all members' })

export type AllMemberResponse = z.infer<typeof AllMemberResponseSchema>

export const MemberResponseSchema = z
  .union([
    MemberSchema,
    z.object({ member: MemberSchema, roles: z.record(z.string(), RoleSchema) }),
  ])
  .meta({ description: 'Member response' })

export type MemberResponse = z.infer<typeof MemberResponseSchema>

export const FieldsMemberSchema = z
  .enum([
    'Nickname',
    'Pronouns',
    'Avatar',
    'Roles',
    'Timeout',
    'CanReceive',
    'CanPublish',
    'JoinedAt',
    'VoiceChannel',
  ])
  .meta({ description: 'Optional fields on server member object' })

export type FieldsMember = z.infer<typeof FieldsMemberSchema>

export const DataMemberEditSchema = z
  .object({
    nickname: z
      .string()
      .min(1)
      .max(32)
      .nullable()
      .meta({ description: 'Member nickname' })
      .exactOptional(),
    pronouns: z
      .string()
      .min(1)
      .max(24)
      .nullable()
      .meta({ description: 'Member pronouns' })
      .exactOptional(),
    avatar: z
      .string()
      .nullable()
      .meta({ description: 'Attachment Id to set for avatar' })
      .exactOptional(),
    roles: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Array of role ids' })
      .exactOptional(),
    timeout: ISO8601TimestampSchema.nullable()
      .meta({ description: 'Timestamp this member is timed out until' })
      .exactOptional(),
    can_publish: z
      .boolean()
      .nullable()
      .meta({ description: 'server-wide voice muted' })
      .exactOptional(),
    can_receive: z
      .boolean()
      .nullable()
      .meta({ description: 'server-wide voice deafened' })
      .exactOptional(),
    voice_channel: z
      .string()
      .nullable()
      .meta({ description: 'voice channel to move to if already in a voice channel' })
      .exactOptional(),
    remove: z
      .array(FieldsMemberSchema)
      .default([])
      .meta({ description: 'Fields to remove from channel object' })
      .exactOptional(),
  })
  .meta({ description: 'New member information' })

export type DataMemberEdit = z.infer<typeof DataMemberEditSchema>

export const MemberQueryResponseSchema = z.object({
  members: z.array(MemberSchema).meta({ description: 'List of members' }),
  users: z.array(UserSchema).meta({ description: 'List of users' }),
})

export type MemberQueryResponse = z.infer<typeof MemberQueryResponseSchema>

export const ServerBanSchema = z
  .object({
    _id: MemberCompositeKeySchema.meta({ description: 'Unique member id' }),
    reason: z.string().nullable().meta({ description: 'Reason for ban creation' }).exactOptional(),
  })
  .meta({ description: 'Server Ban' })

export type ServerBan = z.infer<typeof ServerBanSchema>

export const DataBanCreateSchema = z
  .object({
    reason: z
      .string()
      .min(0)
      .max(1024)
      .nullable()
      .meta({ description: 'Ban reason' })
      .exactOptional(),
    delete_message_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(604800n))
      .nullable()
      .meta({ description: 'Messages to delete in seconds' })
      .exactOptional(),
  })
  .meta({ description: 'Information for new server ban' })

export type DataBanCreate = z.infer<typeof DataBanCreateSchema>

export const BannedUserSchema = z
  .object({
    _id: z.string().meta({ description: 'Id of the banned user' }),
    username: z.string().meta({ description: 'Username of the banned user' }),
    discriminator: z.string().meta({ description: 'Discriminator of the banned user' }),
    avatar: FileSchema.nullable()
      .meta({ description: 'Avatar of the banned user' })
      .exactOptional(),
  })
  .meta({ description: 'Just enough information to list a ban' })

export type BannedUser = z.infer<typeof BannedUserSchema>

export const BanListResultSchema = z
  .object({
    users: z.array(BannedUserSchema).meta({ description: 'Users objects' }),
    bans: z.array(ServerBanSchema).meta({ description: 'Ban objects' }),
  })
  .meta({ description: 'Ban list result' })

export type BanListResult = z.infer<typeof BanListResultSchema>

export const NewRoleResponseSchema = z
  .object({
    id: z.string().meta({ description: 'Id of the role' }),
    role: RoleSchema.meta({ description: 'New role' }),
  })
  .meta({ description: 'Response after creating new role' })

export type NewRoleResponse = z.infer<typeof NewRoleResponseSchema>

export const DataCreateRoleSchema = z
  .object({
    name: z.string().min(1).max(32).meta({ description: 'Role name' }),
    rank: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'Ranking position\n\nSmaller values take priority.\n\n**Removed** - no effect, use the edit server role positions route',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about new role to create' })

export type DataCreateRole = z.infer<typeof DataCreateRoleSchema>

export const FieldsRoleSchema = z
  .enum(['Colour', 'Icon'])
  .meta({ description: 'Optional fields on server object' })

export type FieldsRole = z.infer<typeof FieldsRoleSchema>

export const DataEditRoleSchema = z
  .object({
    name: z.string().min(1).max(32).nullable().meta({ description: 'Role name' }).exactOptional(),
    colour: z
      .string()
      .regex(
        /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
      )
      .min(1)
      .max(128)
      .nullable()
      .meta({ description: 'Role colour' })
      .exactOptional(),
    hoist: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether this role should be displayed separately' })
      .exactOptional(),
    rank: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'Ranking position\n\n**Removed** - no effect, use the edit server role positions route',
      })
      .exactOptional(),
    icon: z
      .string()
      .min(1)
      .max(128)
      .nullable()
      .meta({ description: 'Role icon\n\nProvide an Autumn attachment Id.' })
      .exactOptional(),
    remove: z
      .array(FieldsRoleSchema)
      .default([])
      .meta({ description: 'Fields to remove from role object' })
      .exactOptional(),
  })
  .meta({ description: 'New role information' })

export type DataEditRole = z.infer<typeof DataEditRoleSchema>

export const DataSetServerRolePermissionSchema = z
  .object({
    permissions: OverrideSchema.meta({
      description: 'Allow / deny values for the role in this server.',
    }),
  })
  .meta({ description: 'New role permissions' })

export type DataSetServerRolePermission = z.infer<typeof DataSetServerRolePermissionSchema>

export const DataPermissionsValueSchema = z
  .object({
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(0n)),
  })
  .meta({ description: 'Data permissions Value - contains allow' })

export type DataPermissionsValue = z.infer<typeof DataPermissionsValueSchema>

export const EmojiParentSchema = z
  .xor([
    z.object({ type: z.literal('Server'), id: z.string() }),
    z.object({ type: z.literal('Detached') }),
  ])
  .meta({ description: 'Parent Id of the emoji' })

export type EmojiParent = z.infer<typeof EmojiParentSchema>

export const EmojiSchema = z
  .object({
    _id: z.string().meta({ description: 'Unique Id' }),
    parent: EmojiParentSchema.meta({ description: 'What owns this emoji' }),
    creator_id: z.string().meta({ description: 'Uploader user id' }),
    name: z.string().meta({ description: 'Emoji name' }),
    animated: z.boolean().meta({ description: 'Whether the emoji is animated' }).exactOptional(),
    nsfw: z.boolean().meta({ description: 'Whether the emoji is marked as nsfw' }).exactOptional(),
  })
  .meta({ description: 'Emoji' })

export type Emoji = z.infer<typeof EmojiSchema>

export const DataEditRoleRanksSchema = z
  .object({ ranks: z.array(z.string()) })
  .meta({ description: 'New role positions' })

export type DataEditRoleRanks = z.infer<typeof DataEditRoleRanksSchema>

export const PartialChannelSchema = z
  .object({
    name: z.string().nullable().exactOptional(),
    owner: z.string().nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    icon: FileSchema.nullable().exactOptional(),
    nsfw: z.boolean().nullable().exactOptional(),
    active: z.boolean().nullable().exactOptional(),
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    role_permissions: z.record(z.string(), OverrideFieldSchema).nullable().exactOptional(),
    default_permissions: OverrideFieldSchema.nullable().exactOptional(),
    last_message_id: z.string().nullable().exactOptional(),
    voice: VoiceInformationSchema.nullable().exactOptional(),
    slowmode: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(0n))
      .nullable()
      .exactOptional(),
  })
  .meta({ description: 'Partial representation of a channel' })

export type PartialChannel = z.infer<typeof PartialChannelSchema>

export const PartialMemberSchema = z.object({
  id: MemberCompositeKeySchema.nullable().exactOptional(),
  joined_at: ISO8601TimestampSchema.nullable().exactOptional(),
  nickname: z.string().nullable().exactOptional(),
  pronouns: z.string().nullable().exactOptional(),
  avatar: FileSchema.nullable().exactOptional(),
  roles: z.array(z.string()).nullable().exactOptional(),
  timeout: ISO8601TimestampSchema.nullable().exactOptional(),
  can_publish: z.boolean().nullable().exactOptional(),
  can_receive: z.boolean().nullable().exactOptional(),
})

export type PartialMember = z.infer<typeof PartialMemberSchema>

export const PartialServerSchema = z.object({
  id: z.string().nullable().exactOptional(),
  owner: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  channels: z.array(z.string()).nullable().exactOptional(),
  categories: z.array(CategorySchema).nullable().exactOptional(),
  system_messages: SystemMessageChannelsSchema.nullable().exactOptional(),
  roles: z.record(z.string(), RoleSchema).nullable().exactOptional(),
  default_permissions: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  icon: FileSchema.nullable().exactOptional(),
  banner: FileSchema.nullable().exactOptional(),
  flags: z.uint32().min(0).nullable().exactOptional(),
  nsfw: z.boolean().nullable().exactOptional(),
  analytics: z.boolean().nullable().exactOptional(),
  discoverable: z.boolean().nullable().exactOptional(),
  approximate_member_count: z.int().min(0).nullable().exactOptional(),
})

export type PartialServer = z.infer<typeof PartialServerSchema>

export const PartialRoleSchema = z.object({
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  permissions: OverrideFieldSchema.nullable().exactOptional(),
  colour: z.string().nullable().exactOptional(),
  hoist: z.boolean().nullable().exactOptional(),
  rank: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  icon: FileSchema.nullable().exactOptional(),
  owner: z.string().nullable().exactOptional(),
})

export type PartialRole = z.infer<typeof PartialRoleSchema>

export const PartialEmojiSchema = z
  .object({ name: z.string().nullable().exactOptional() })
  .meta({ description: 'Partial emoji representation' })

export type PartialEmoji = z.infer<typeof PartialEmojiSchema>

export const AuditLogEntryActionSchema = z
  .xor([
    z.object({ type: z.literal('MessageDelete'), author: z.string(), channel: z.string() }),
    z.object({ type: z.literal('MessageBulkDelete'), channel: z.string(), count: z.int().min(0) }),
    z.object({
      type: z.literal('MessagePin'),
      message: z.string(),
      author: z.string(),
      channel: z.string(),
    }),
    z.object({
      type: z.literal('MessageUnpin'),
      message: z.string(),
      author: z.string(),
      channel: z.string(),
    }),
    z.object({ type: z.literal('BanCreate'), user: z.string() }),
    z.object({ type: z.literal('BanDelete'), user: z.string() }),
    z.object({ type: z.literal('ChannelCreate'), channel: z.string(), name: z.string() }),
    z.object({
      type: z.literal('ChannelEdit'),
      channel: z.string(),
      before: PartialChannelSchema,
      after: PartialChannelSchema,
    }),
    z.object({
      type: z.literal('ChannelRolePermissionsEdit'),
      channel: z.string(),
      role: z.string(),
      permissions: OverrideSchema,
    }),
    z.object({ type: z.literal('ChannelDelete'), channel: z.string(), name: z.string() }),
    z.object({
      type: z.literal('MemberEdit'),
      user: z.string(),
      before: PartialMemberSchema,
      after: PartialMemberSchema,
    }),
    z.object({ type: z.literal('MemberKick'), user: z.string() }),
    z.object({
      type: z.literal('ServerEdit'),
      before: PartialServerSchema,
      after: PartialServerSchema,
    }),
    z.object({
      type: z.literal('RoleEdit'),
      role: z.string(),
      before: PartialRoleSchema,
      after: PartialRoleSchema,
    }),
    z.object({ type: z.literal('RoleCreate'), role: z.string(), name: z.string() }),
    z.object({ type: z.literal('RoleDelete'), role: z.string(), name: z.string() }),
    z.object({
      type: z.literal('RolesReorder'),
      before: z.array(z.string()),
      after: z.array(z.string()),
    }),
    z.object({ type: z.literal('InviteCreate'), invite: z.string(), channel: z.string() }),
    z.object({ type: z.literal('InviteDelete'), invite: z.string(), channel: z.string() }),
    z.object({
      type: z.literal('WebhookCreate'),
      webhook: z.string(),
      name: z.string(),
      channel: z.string(),
    }),
    z.object({
      type: z.literal('WebhookDelete'),
      webhook: z.string(),
      name: z.string(),
      channel: z.string(),
    }),
    z.object({ type: z.literal('EmojiCreate'), emoji: z.string(), name: z.string() }),
    z.object({
      type: z.literal('EmojiUpdate'),
      emoji: z.string(),
      before: PartialEmojiSchema,
      after: PartialEmojiSchema,
    }),
    z.object({ type: z.literal('EmojiDelete'), emoji: z.string(), name: z.string() }),
  ])
  .meta({ description: 'Indivual action stored on the audit log' })

export type AuditLogEntryAction = z.infer<typeof AuditLogEntryActionSchema>

export const AuditLogEntrySchema = z
  .object({
    _id: z.string().meta({ description: 'Unique ID' }),
    server: z.string().meta({ description: 'The server the entry happened in' }),
    reason: z.string().nullable().meta({ description: 'User provided reason' }).exactOptional(),
    user: z.string().meta({ description: 'User who ran the action' }),
    target: z
      .string()
      .nullable()
      .meta({ description: 'User this action is targetting' })
      .exactOptional(),
    action: AuditLogEntryActionSchema.meta({ description: 'The action ran' }),
  })
  .meta({ description: 'Audit log entry' })

export type AuditLogEntry = z.infer<typeof AuditLogEntrySchema>

export const AuditLogQueryResponseSchema = z
  .object({
    audit_logs: z.array(AuditLogEntrySchema).meta({ description: 'List of audit logs' }),
    users: z.array(UserSchema).meta({ description: 'List of users' }),
    members: z.array(MemberSchema).meta({ description: 'List of members' }),
  })
  .meta({ description: 'Response containing the audit log entries and the users involved' })

export type AuditLogQueryResponse = z.infer<typeof AuditLogQueryResponseSchema>

export const InviteResponseSchema = z
  .xor([
    z
      .object({
        type: z.literal('Server'),
        code: z.string().meta({ description: 'Invite code' }),
        server_id: z.string().meta({ description: 'Id of the server' }),
        server_name: z.string().meta({ description: 'Name of the server' }),
        server_icon: FileSchema.nullable()
          .meta({ description: 'Attachment for server icon' })
          .exactOptional(),
        server_banner: FileSchema.nullable()
          .meta({ description: 'Attachment for server banner' })
          .exactOptional(),
        server_flags: z
          .int32()
          .nullable()
          .meta({ description: 'Enum of server flags' })
          .exactOptional(),
        channel_id: z.string().meta({ description: 'Id of server channel' }),
        channel_name: z.string().meta({ description: 'Name of server channel' }),
        channel_description: z
          .string()
          .nullable()
          .meta({ description: 'Description of server channel' })
          .exactOptional(),
        user_name: z.string().meta({ description: 'Name of user who created the invite' }),
        user_avatar: FileSchema.nullable()
          .meta({ description: 'Avatar of the user who created the invite' })
          .exactOptional(),
        member_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of members in this server' }),
      })
      .meta({ description: 'Server channel invite' }),
    z
      .object({
        type: z.literal('Group'),
        code: z.string().meta({ description: 'Invite code' }),
        channel_id: z.string().meta({ description: 'Id of group channel' }),
        channel_name: z.string().meta({ description: 'Name of group channel' }),
        channel_description: z
          .string()
          .nullable()
          .meta({ description: 'Description of group channel' })
          .exactOptional(),
        user_name: z.string().meta({ description: 'Name of user who created the invite' }),
        user_avatar: FileSchema.nullable()
          .meta({ description: 'Avatar of the user who created the invite' })
          .exactOptional(),
      })
      .meta({ description: 'Group channel invite' }),
  ])
  .meta({ description: 'Public invite response' })

export type InviteResponse = z.infer<typeof InviteResponseSchema>

export const InviteJoinResponseSchema = z
  .xor([
    z.object({
      type: z.literal('Server'),
      channels: z.array(ChannelSchema).meta({ description: 'Channels in the server' }),
      server: ServerSchema.meta({ description: 'Server we are joining' }),
    }),
    z.object({
      type: z.literal('Group'),
      channel: ChannelSchema.meta({ description: 'Group channel we are joining' }),
      users: z.array(UserSchema).meta({ description: 'Members of this group' }),
    }),
  ])
  .meta({ description: 'Invite join response' })

export type InviteJoinResponse = z.infer<typeof InviteJoinResponseSchema>

export const DataCreateEmojiSchema = z
  .object({
    name: z
      .string()
      .regex(/^[a-z0-9_]+$/)
      .min(1)
      .max(32)
      .meta({ description: 'Server name' }),
    parent: EmojiParentSchema.meta({ description: 'Parent information' }),
    nsfw: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the emoji is mature' })
      .exactOptional(),
  })
  .meta({ description: 'Create a new emoji' })

export type DataCreateEmoji = z.infer<typeof DataCreateEmojiSchema>

export const DataEditEmojiSchema = z
  .object({
    name: z
      .string()
      .regex(/^[a-z0-9_]+$/)
      .min(1)
      .max(32)
      .nullable()
      .meta({ description: 'Emoji name' })
      .exactOptional(),
  })
  .meta({ description: 'Edit emoji information' })

export type DataEditEmoji = z.infer<typeof DataEditEmojiSchema>

export const ContentReportReasonSchema = z
  .xor([
    z.literal('NoneSpecified').meta({ description: 'No reason has been specified' }),
    z.literal('Illegal').meta({ description: 'Illegal content catch-all reason' }),
    z
      .literal('IllegalGoods')
      .meta({ description: 'Selling or facilitating use of drugs or other illegal goods' }),
    z.literal('IllegalExtortion').meta({ description: 'Extortion or blackmail' }),
    z.literal('IllegalPornography').meta({ description: 'Revenge or child pornography' }),
    z.literal('IllegalHacking').meta({ description: 'Illegal hacking activity' }),
    z
      .literal('ExtremeViolence')
      .meta({
        description:
          'Extreme violence, gore, or animal cruelty With exception to violence potrayed in media / creative arts',
      }),
    z.literal('PromotesHarm').meta({ description: 'Content that promotes harm to others / self' }),
    z.literal('UnsolicitedSpam').meta({ description: 'Unsolicited advertisements' }),
    z.literal('Raid').meta({ description: 'This is a raid' }),
    z.literal('SpamAbuse').meta({ description: 'Spam or platform abuse' }),
    z.literal('ScamsFraud').meta({ description: 'Scams or fraud' }),
    z.literal('Malware').meta({ description: 'Distribution of malware or malicious links' }),
    z.literal('Harassment').meta({ description: 'Harassment or abuse targeted at another user' }),
  ])
  .meta({ description: 'Reason for reporting content (message or server)' })

export type ContentReportReason = z.infer<typeof ContentReportReasonSchema>

export const UserReportReasonSchema = z
  .xor([
    z.literal('NoneSpecified').meta({ description: 'No reason has been specified' }),
    z.literal('UnsolicitedSpam').meta({ description: 'Unsolicited advertisements' }),
    z
      .literal('SpamAbuse')
      .meta({ description: 'User is sending spam or otherwise abusing the platform' }),
    z
      .literal('InappropriateProfile')
      .meta({
        description: "User's profile contains inappropriate content for a general audience",
      }),
    z.literal('Impersonation').meta({ description: 'User is impersonating another user' }),
    z.literal('BanEvasion').meta({ description: 'User is evading a ban' }),
    z.literal('Underage').meta({ description: 'User is not of minimum age to use the platform' }),
  ])
  .meta({ description: 'Reason for reporting a user' })

export type UserReportReason = z.infer<typeof UserReportReasonSchema>

export const ReportedContentSchema = z
  .xor([
    z
      .object({
        type: z.literal('Message'),
        id: z.string().meta({ description: 'ID of the message' }),
        report_reason: ContentReportReasonSchema.meta({
          description: 'Reason for reporting message',
        }),
      })
      .meta({ description: 'Report a message' }),
    z
      .object({
        type: z.literal('Server'),
        id: z.string().meta({ description: 'ID of the server' }),
        report_reason: ContentReportReasonSchema.meta({
          description: 'Reason for reporting server',
        }),
      })
      .meta({ description: 'Report a server' }),
    z
      .object({
        type: z.literal('User'),
        id: z.string().meta({ description: 'ID of the user' }),
        report_reason: UserReportReasonSchema.meta({ description: 'Reason for reporting a user' }),
        message_id: z.string().nullable().meta({ description: 'Message context' }).exactOptional(),
      })
      .meta({ description: 'Report a user' }),
  ])
  .meta({ description: 'The content being reported' })

export type ReportedContent = z.infer<typeof ReportedContentSchema>

export const DataReportContentSchema = z.object({
  content: ReportedContentSchema.meta({ description: 'Content being reported' }),
  additional_context: z
    .string()
    .min(0)
    .max(1000)
    .default('')
    .meta({ description: 'Additional report description' })
    .exactOptional(),
})

export type DataReportContent = z.infer<typeof DataReportContentSchema>

export const DataCreateAccountSchema = z.object({
  email: z.string().meta({ description: 'Valid email address' }),
  password: z.string().meta({ description: 'Password' }),
  invite: z.string().nullable().meta({ description: 'Invite code' }).exactOptional(),
  captcha: z.string().nullable().meta({ description: 'Captcha verification code' }).exactOptional(),
})

export type DataCreateAccount = z.infer<typeof DataCreateAccountSchema>

export const DataResendVerificationSchema = z.object({
  email: z.string().meta({ description: 'Email associated with the account' }),
  captcha: z.string().nullable().meta({ description: 'Captcha verification code' }).exactOptional(),
})

export type DataResendVerification = z.infer<typeof DataResendVerificationSchema>

export const DataAccountDeletionSchema = z.object({
  token: z.string().meta({ description: 'Deletion token' }),
})

export type DataAccountDeletion = z.infer<typeof DataAccountDeletionSchema>

export const AccountInfoSchema = z.object({ _id: z.string(), email: z.string() })

export type AccountInfo = z.infer<typeof AccountInfoSchema>

export const DataChangePasswordSchema = z.object({
  password: z.string().meta({ description: 'New password' }),
  current_password: z.string().meta({ description: 'Current password' }),
})

export type DataChangePassword = z.infer<typeof DataChangePasswordSchema>

export const DataChangeEmailSchema = z.object({
  email: z.string().meta({ description: 'Valid email address' }),
  current_password: z.string().meta({ description: 'Current password' }),
})

export type DataChangeEmail = z.infer<typeof DataChangeEmailSchema>

export const MFATicketSchema = z.object({
  _id: z.string().meta({ description: 'Unique Id' }),
  account_id: z.string().meta({ description: 'Account Id' }),
  token: z.string().meta({ description: 'Unique Token' }),
  validated: z
    .boolean()
    .meta({
      description: 'Whether this ticket has been validated (can be used for account actions)',
    }),
  authorised: z
    .boolean()
    .meta({ description: 'Whether this ticket is authorised (can be used to log a user in)' }),
  last_totp_code: z
    .string()
    .nullable()
    .meta({ description: 'TOTP code at time of ticket creation' })
    .exactOptional(),
})

export type MFATicket = z.infer<typeof MFATicketSchema>

export const ResponseVerifySchema = z.union([
  z.null(),
  z.object({
    ticket: MFATicketSchema.meta({ description: 'Authorised MFA ticket, can be used to log in' }),
  }),
])

export type ResponseVerify = z.infer<typeof ResponseVerifySchema>

export const DataPasswordResetSchema = z.object({
  token: z.string().meta({ description: 'Reset token' }),
  password: z.string().meta({ description: 'New password' }),
  remove_sessions: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether to logout all sessions' })
    .exactOptional(),
})

export type DataPasswordReset = z.infer<typeof DataPasswordResetSchema>

export const DataSendPasswordResetSchema = z.object({
  email: z.string().meta({ description: 'Email associated with the account' }),
  captcha: z.string().nullable().meta({ description: 'Captcha verification code' }).exactOptional(),
})

export type DataSendPasswordReset = z.infer<typeof DataSendPasswordResetSchema>

export const WebPushSubscriptionSchema = z
  .object({ endpoint: z.string(), p256dh: z.string(), auth: z.string() })
  .meta({ description: 'Web Push subscription' })

export type WebPushSubscription = z.infer<typeof WebPushSubscriptionSchema>

export const MFAMethodSchema = z.enum(['Password', 'Recovery', 'Totp'])

export type MFAMethod = z.infer<typeof MFAMethodSchema>

export const ResponseLoginSchema = z.xor([
  z.object({
    result: z.literal('Success'),
    _id: z.string().meta({ description: 'Unique Id' }),
    user_id: z.string().meta({ description: 'User Id' }),
    token: z.string().meta({ description: 'Session token' }),
    name: z.string().meta({ description: 'Display name' }),
    last_seen: ISO8601TimestampSchema.meta({ description: 'When the session was last logged in' }),
    origin: z
      .string()
      .nullable()
      .meta({ description: 'Where the session is originating from' })
      .exactOptional(),
    subscription: WebPushSubscriptionSchema.nullable()
      .meta({ description: 'Web Push subscription' })
      .exactOptional(),
  }),
  z.object({
    result: z.literal('MFA'),
    ticket: z.string(),
    allowed_methods: z.array(MFAMethodSchema),
  }),
  z.object({ result: z.literal('Disabled'), user_id: z.string() }),
])

export type ResponseLogin = z.infer<typeof ResponseLoginSchema>

export const MFAResponseSchema = z
  .union([
    z.object({ password: z.string() }),
    z.object({ recovery_code: z.string() }),
    z.object({ totp_code: z.string() }),
  ])
  .meta({ description: 'MFA response' })

export type MFAResponse = z.infer<typeof MFAResponseSchema>

export const DataLoginSchema = z.union([
  z.object({
    email: z.string().meta({ description: 'Email' }),
    password: z.string().meta({ description: 'Password' }),
    friendly_name: z
      .string()
      .nullable()
      .meta({ description: 'Friendly name used for the session' })
      .exactOptional(),
  }),
  z.object({
    mfa_ticket: z
      .string()
      .meta({
        description: 'Unvalidated or authorised MFA ticket\n\nUsed to resolve the correct account',
      }),
    mfa_response: MFAResponseSchema.nullable()
      .meta({
        description:
          'Valid MFA response\n\nThis will take precedence over the `password` field where applicable',
      })
      .exactOptional(),
    friendly_name: z
      .string()
      .nullable()
      .meta({ description: 'Friendly name used for the session' })
      .exactOptional(),
  }),
])

export type DataLogin = z.infer<typeof DataLoginSchema>

export const SessionInfoSchema = z.object({ _id: z.string(), name: z.string() })

export type SessionInfo = z.infer<typeof SessionInfoSchema>

export const DataEditSessionSchema = z.object({
  friendly_name: z.string().meta({ description: 'Session friendly name' }),
})

export type DataEditSession = z.infer<typeof DataEditSessionSchema>

export const MultiFactorStatusSchema = z.object({
  email_otp: z.boolean().exactOptional(),
  trusted_handover: z.boolean().exactOptional(),
  email_mfa: z.boolean().exactOptional(),
  totp_mfa: z.boolean().exactOptional(),
  security_key_mfa: z.boolean().exactOptional(),
  recovery_active: z.boolean().exactOptional(),
})

export type MultiFactorStatus = z.infer<typeof MultiFactorStatusSchema>

export const ResponseTotpSecretSchema = z.object({ secret: z.string() })

export type ResponseTotpSecret = z.infer<typeof ResponseTotpSecretSchema>

export const DataHelloSchema = z.object({
  onboarding: z.boolean().meta({ description: 'Whether onboarding is required' }),
})

export type DataHello = z.infer<typeof DataHelloSchema>

export const DataOnboardSchema = z.object({
  username: z
    .string()
    .regex(/^(\p{L}|[\d_.-])+$/u)
    .min(2)
    .max(32)
    .meta({ description: 'New username which will be used to identify the user on the platform' }),
})

export type DataOnboard = z.infer<typeof DataOnboardSchema>

export const OptionsFetchSettingsSchema = z
  .object({ keys: z.array(z.string()).meta({ description: 'Keys to fetch' }) })
  .meta({ description: 'Options for fetching settings' })

export type OptionsFetchSettings = z.infer<typeof OptionsFetchSettingsSchema>

export const ChannelCompositeKeySchema = z
  .object({
    channel: z.string().meta({ description: 'Channel Id' }),
    user: z.string().meta({ description: 'User Id' }),
  })
  .meta({ description: 'Composite primary key consisting of channel and user id' })

export type ChannelCompositeKey = z.infer<typeof ChannelCompositeKeySchema>

export const ChannelUnreadSchema = z
  .object({
    _id: ChannelCompositeKeySchema.meta({
      description: "Composite key pointing to a user's view of a channel",
    }),
    last_id: z
      .string()
      .nullable()
      .meta({ description: 'Id of the last message read in this channel by a user' })
      .exactOptional(),
    mentions: z
      .array(z.string())
      .meta({ description: 'Array of message ids that mention the user' })
      .exactOptional(),
  })
  .meta({ description: 'Channel Unread' })

export type ChannelUnread = z.infer<typeof ChannelUnreadSchema>

export const FieldsWebhookSchema = z
  .literal('Avatar')
  .meta({ description: 'Optional fields on webhook object' })

export type FieldsWebhook = z.infer<typeof FieldsWebhookSchema>

export const DataEditWebhookSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(32)
      .nullable()
      .meta({ description: 'Webhook name' })
      .exactOptional(),
    avatar: z
      .string()
      .min(1)
      .max(128)
      .nullable()
      .meta({ description: 'Avatar ID' })
      .exactOptional(),
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(0n))
      .nullable()
      .meta({ description: 'Webhook permissions' })
      .exactOptional(),
    remove: z
      .array(FieldsWebhookSchema)
      .default([])
      .meta({ description: 'Fields to remove from webhook' })
      .exactOptional(),
  })
  .meta({ description: 'New webhook information' })

export type DataEditWebhook = z.infer<typeof DataEditWebhookSchema>

export const ResponseWebhookSchema = z
  .object({
    id: z.string().meta({ description: 'Webhook Id' }),
    name: z.string().meta({ description: 'Webhook name' }),
    avatar: z.string().nullable().meta({ description: 'Avatar ID' }).exactOptional(),
    channel_id: z.string().meta({ description: 'The channel this webhook belongs to' }),
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(0n))
      .meta({ description: 'The permissions for the webhook' }),
  })
  .meta({ description: 'Webhook information' })

export type ResponseWebhook = z.infer<typeof ResponseWebhookSchema>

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

export const getHandler = defineHandler({ response: RevoltConfigSchema })

export const getUsersMeHandler = defineHandler({ response: UserSchema })

export const getUsersTargetHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: UserSchema,
})

export const patchUsersTargetHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  json: DataEditUserSchema,
  response: UserSchema,
})

export const getUsersTargetFlagsHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: FlagResponseSchema,
})

export const patchUsersMeUsernameHandler = defineHandler({
  json: DataChangeUsernameSchema,
  response: UserSchema,
})

export const getUsersTargetDefaultAvatarHandler = defineHandler({
  param: z.object({ target: z.string() }),
})

export const getUsersTargetProfileHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: UserProfileSchema,
})

export const getUsersDmsHandler = defineHandler({ response: z.array(ChannelSchema) })

export const getUsersTargetDmHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: ChannelSchema,
})

export const getUsersTargetMutualHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: MutualResponseSchema,
})

export const putUsersTargetFriendHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: UserSchema,
})

export const deleteUsersTargetFriendHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: UserSchema,
})

export const putUsersTargetBlockHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: UserSchema,
})

export const deleteUsersTargetBlockHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: UserSchema,
})

export const postUsersFriendHandler = defineHandler({
  json: DataSendFriendRequestSchema,
  response: UserSchema,
})

export const postBotsCreateHandler = defineHandler({
  json: DataCreateBotSchema,
  response: BotWithUserResponseSchema,
})

export const getBotsTargetInviteHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: PublicBotSchema,
})

export const postBotsTargetInviteHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  query: z.object({
    permissions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce.bigint().pipe(z.int64()).nullable(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: InviteBotDestinationSchema,
})

export const getBotsBotIdHandler = defineHandler({
  param: z.object({ bot_id: IdSchema }),
  response: FetchBotResponseSchema,
})

export const deleteBotsBotIdHandler = defineHandler({ param: z.object({ bot_id: IdSchema }) })

export const patchBotsBotIdHandler = defineHandler({
  param: z.object({ bot_id: IdSchema }),
  json: DataEditBotSchema,
  response: BotWithUserResponseSchema,
})

export const getBotsMeHandler = defineHandler({ response: OwnedBotsResponseSchema })

export const getBotsBotIdDiscoverHandler = defineHandler({
  param: z.object({ bot_id: IdSchema }),
  response: DiscoverRequestSchema,
})

export const putBotsBotIdDiscoverHandler = defineHandler({ param: z.object({ bot_id: IdSchema }) })

export const deleteBotsBotIdDiscoverHandler = defineHandler({
  param: z.object({ bot_id: IdSchema }),
})

export const putChannelsTargetAckMessageHandler = defineHandler({
  param: z.object({ target: IdSchema, message: IdSchema }),
})

export const getChannelsTargetHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: ChannelSchema,
})

export const deleteChannelsTargetHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  query: z.object({
    leave_silently: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Whether to not send a leave message' }),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
})

export const patchChannelsTargetHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: DataEditChannelSchema,
  response: ChannelSchema,
})

export const getChannelsTargetMembersHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: z.array(UserSchema),
})

export const postChannelsTargetInvitesHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: DataCreateInviteSchema,
  response: InviteSchema,
})

export const getChannelsTargetMessagesHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(100n))
          .nullable()
          .meta({
            description:
              'Maximum number of messages to fetch\n\nFor fetching nearby messages, this is \\`(limit + 2)\\`.',
          }),
      )
      .exactOptional(),
    before: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: 'Message id before which messages should be fetched' })
      .exactOptional(),
    after: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: 'Message id after which messages should be fetched' })
      .exactOptional(),
    sort: z
      .union([
        z.literal('Relevance').meta({ description: 'Sort by the most relevant messages' }),
        z.literal('Latest').meta({ description: 'Sort by the newest messages first' }),
        z.literal('Oldest').meta({ description: 'Sort by the oldest messages first' }),
      ])
      .nullable()
      .meta({ description: 'Message sort direction' })
      .exactOptional(),
    nearby: z
      .string()
      .length(26)
      .nullable()
      .meta({
        description:
          "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
      })
      .exactOptional(),
    include_users: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether to include user (and member, if server channel) objects' }),
      )
      .exactOptional(),
  }),
  response: BulkMessageResponseSchema,
})

export const postChannelsTargetMessagesHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: DataMessageSendSchema,
  response: MessageSchema,
})

export const postChannelsTargetSearchHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  json: DataMessageSearchSchema,
  response: BulkMessageResponseSchema,
})

export const postChannelsTargetMessagesMsgPinHandler = defineHandler({
  param: z.object({ target: IdSchema, msg: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
})

export const deleteChannelsTargetMessagesMsgPinHandler = defineHandler({
  param: z.object({ target: IdSchema, msg: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
})

export const getChannelsTargetMessagesMsgHandler = defineHandler({
  param: z.object({ target: IdSchema, msg: IdSchema }),
  response: MessageSchema,
})

export const deleteChannelsTargetMessagesMsgHandler = defineHandler({
  param: z.object({ target: IdSchema, msg: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
})

export const patchChannelsTargetMessagesMsgHandler = defineHandler({
  param: z.object({ target: IdSchema, msg: IdSchema }),
  json: DataEditMessageSchema,
  response: MessageSchema,
})

export const deleteChannelsTargetMessagesBulkHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: OptionsBulkDeleteSchema,
})

export const postChannelsCreateHandler = defineHandler({
  json: DataCreateGroupSchema,
  response: ChannelSchema,
})

export const putChannelsGroupIdRecipientsMemberIdHandler = defineHandler({
  param: z.object({ group_id: IdSchema, member_id: IdSchema }),
})

export const deleteChannelsGroupIdRecipientsMemberIdHandler = defineHandler({
  param: z.object({ group_id: IdSchema, member_id: IdSchema }),
})

export const postChannelsTargetJoinCallHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  json: DataJoinCallSchema,
  response: CreateVoiceUserResponseSchema,
})

export const putChannelsTargetEndRingTargetUserHandler = defineHandler({
  param: z.object({ target: IdSchema, target_user: IdSchema }),
})

export const putChannelsTargetPermissionsRoleIdHandler = defineHandler({
  param: z.object({ target: IdSchema, role_id: z.string() }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: DataSetRolePermissionsSchema,
  response: ChannelSchema,
})

export const putChannelsTargetPermissionsDefaultHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: DataDefaultChannelPermissionsSchema,
  response: ChannelSchema,
})

export const putChannelsTargetMessagesMsgReactionsEmojiHandler = defineHandler({
  param: z.object({ target: IdSchema, msg: IdSchema, emoji: IdSchema }),
})

export const deleteChannelsTargetMessagesMsgReactionsEmojiHandler = defineHandler({
  param: z.object({ target: IdSchema, msg: IdSchema, emoji: IdSchema }),
  query: z.object({
    user_id: z
      .string()
      .nullable()
      .meta({ description: "Remove a specific user's reaction" })
      .exactOptional(),
    remove_all: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Remove all reactions' }),
      )
      .exactOptional(),
  }),
})

export const deleteChannelsTargetMessagesMsgReactionsHandler = defineHandler({
  param: z.object({ target: IdSchema, msg: IdSchema }),
})

export const getChannelsChannelIdWebhooksHandler = defineHandler({
  param: z.object({ channel_id: IdSchema }),
  response: z.array(WebhookSchema),
})

export const postChannelsChannelIdWebhooksHandler = defineHandler({
  param: z.object({ channel_id: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: CreateWebhookBodySchema,
  response: WebhookSchema,
})

export const postServersCreateHandler = defineHandler({
  json: DataCreateServerSchema,
  response: CreateServerLegacyResponseSchema,
})

export const getServersTargetHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  query: z.object({
    include_channels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Whether to include channels' }),
      )
      .exactOptional(),
  }),
  response: FetchServerResponseSchema,
})

export const deleteServersTargetHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  query: z.object({
    leave_silently: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Whether to not send a leave message' }),
      )
      .exactOptional(),
  }),
})

export const patchServersTargetHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: DataEditServerSchema,
  response: ServerSchema,
})

export const putServersTargetAckHandler = defineHandler({ param: z.object({ target: IdSchema }) })

export const postServersServerChannelsHandler = defineHandler({
  param: z.object({ server: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: DataCreateServerChannelSchema,
  response: ChannelSchema,
})

export const getServersTargetMembersHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  query: z.object({
    exclude_offline: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Whether to exclude offline users' }),
      )
      .exactOptional(),
  }),
  response: AllMemberResponseSchema,
})

export const getServersServerIdMembersMemberIdHandler = defineHandler({
  param: z.object({ server_id: IdSchema, member_id: IdSchema }),
  query: z.object({
    roles: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
      .exactOptional(),
  }),
  response: MemberResponseSchema,
})

export const deleteServersServerIdMembersMemberIdHandler = defineHandler({
  param: z.object({ server_id: IdSchema, member_id: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
})

export const patchServersServerIdMembersMemberIdHandler = defineHandler({
  param: z.object({ server_id: IdSchema, member_id: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: DataMemberEditSchema,
  response: MemberSchema,
})

export const getServersTargetMembersExperimentalQueryHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  query: z.object({
    query: z.string().meta({ description: 'String to search for' }),
    experimental_api: z.stringbool().meta({ description: 'Discourage use of this API' }),
  }),
  response: MemberQueryResponseSchema,
})

export const putServersServerBansTargetHandler = defineHandler({
  param: z.object({ server: IdSchema, target: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: DataBanCreateSchema,
  response: ServerBanSchema,
})

export const deleteServersServerBansTargetHandler = defineHandler({
  param: z.object({ server: IdSchema, target: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
})

export const getServersTargetBansHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: BanListResultSchema,
})

export const getServersTargetInvitesHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: z.array(InviteSchema),
})

export const postServersTargetRolesHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: DataCreateRoleSchema,
  response: NewRoleResponseSchema,
})

export const getServersTargetRolesRoleIdHandler = defineHandler({
  param: z.object({ target: IdSchema, role_id: z.string() }),
  response: RoleSchema,
})

export const deleteServersTargetRolesRoleIdHandler = defineHandler({
  param: z.object({ target: IdSchema, role_id: z.string() }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
})

export const patchServersTargetRolesRoleIdHandler = defineHandler({
  param: z.object({ target: IdSchema, role_id: z.string() }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: DataEditRoleSchema,
  response: RoleSchema,
})

export const putServersTargetPermissionsRoleIdHandler = defineHandler({
  param: z.object({ target: IdSchema, role_id: z.string() }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: DataSetServerRolePermissionSchema,
  response: ServerSchema,
})

export const putServersTargetPermissionsDefaultHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: DataPermissionsValueSchema,
  response: ServerSchema,
})

export const getServersTargetEmojisHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: z.array(EmojiSchema),
})

export const patchServersTargetRolesRanksHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: DataEditRoleRanksSchema,
  response: ServerSchema,
})

export const getServersTargetAuditLogsHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  query: z.object({
    user: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: 'Filter by who ran the action' })
      .exactOptional(),
    target: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: 'Filter by who the action is targetting' })
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'Filter by the action type' }),
      )
      .exactOptional(),
    before: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: 'Entries before a certain entry id' })
      .exactOptional(),
    after: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: 'Entries after a certain entry id' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(100n))
          .nullable()
          .meta({ description: 'Maximum number of entries to fetch' }),
      )
      .exactOptional(),
  }),
  response: AuditLogQueryResponseSchema,
})

export const getServersServerDiscoverHandler = defineHandler({
  param: z.object({ server: IdSchema }),
  response: DiscoverRequestSchema,
})

export const putServersServerDiscoverHandler = defineHandler({
  param: z.object({ server: IdSchema }),
})

export const deleteServersServerDiscoverHandler = defineHandler({
  param: z.object({ server: IdSchema }),
})

export const getInvitesTargetHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: InviteResponseSchema,
})

export const postInvitesTargetHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  response: InviteJoinResponseSchema,
})

export const deleteInvitesTargetHandler = defineHandler({
  param: z.object({ target: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
})

export const getCustomEmojiEmojiIdHandler = defineHandler({
  param: z.object({ emoji_id: IdSchema }),
  response: EmojiSchema,
})

export const putCustomEmojiEmojiIdHandler = defineHandler({
  param: z.object({ emoji_id: z.string() }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: DataCreateEmojiSchema,
  response: EmojiSchema,
})

export const deleteCustomEmojiEmojiIdHandler = defineHandler({
  param: z.object({ emoji_id: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
})

export const patchCustomEmojiEmojiIdHandler = defineHandler({
  param: z.object({ emoji_id: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
  json: DataEditEmojiSchema,
  response: EmojiSchema,
})

export const postSafetyReportHandler = defineHandler({ json: DataReportContentSchema })

export const postAuthAccountCreateHandler = defineHandler({ json: DataCreateAccountSchema })

export const postAuthAccountReverifyHandler = defineHandler({ json: DataResendVerificationSchema })

export const putAuthAccountDeleteHandler = defineHandler({ json: DataAccountDeletionSchema })

export const postAuthAccountDeleteHandler = defineHandler({})

export const getAuthAccountIndexHandler = defineHandler({ response: AccountInfoSchema })

export const postAuthAccountDisableHandler = defineHandler({})

export const patchAuthAccountChangePasswordHandler = defineHandler({
  json: DataChangePasswordSchema,
})

export const patchAuthAccountChangeEmailHandler = defineHandler({ json: DataChangeEmailSchema })

export const postAuthAccountVerifyCodeHandler = defineHandler({
  param: z.object({ code: z.string() }),
  response: ResponseVerifySchema,
})

export const postAuthAccountResetPasswordHandler = defineHandler({
  json: DataSendPasswordResetSchema,
})

export const patchAuthAccountResetPasswordHandler = defineHandler({ json: DataPasswordResetSchema })

export const postAuthSessionLoginHandler = defineHandler({
  json: DataLoginSchema,
  response: ResponseLoginSchema,
})

export const postAuthSessionLogoutHandler = defineHandler({})

export const getAuthSessionAllHandler = defineHandler({ response: z.array(SessionInfoSchema) })

export const deleteAuthSessionAllHandler = defineHandler({
  query: z.object({
    revoke_self: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
      .exactOptional(),
  }),
})

export const deleteAuthSessionIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchAuthSessionIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: DataEditSessionSchema,
  response: SessionInfoSchema,
})

export const putAuthMfaTicketHandler = defineHandler({
  json: MFAResponseSchema,
  response: MFATicketSchema,
})

export const getAuthMfaIndexHandler = defineHandler({ response: MultiFactorStatusSchema })

export const postAuthMfaRecoveryHandler = defineHandler({ response: z.array(z.string()) })

export const patchAuthMfaRecoveryHandler = defineHandler({ response: z.array(z.string()) })

export const getAuthMfaMethodsHandler = defineHandler({ response: z.array(MFAMethodSchema) })

export const putAuthMfaTotpHandler = defineHandler({ json: MFAResponseSchema })

export const postAuthMfaTotpHandler = defineHandler({ response: ResponseTotpSecretSchema })

export const deleteAuthMfaTotpHandler = defineHandler({})

export const getOnboardHelloHandler = defineHandler({ response: DataHelloSchema })

export const postOnboardCompleteHandler = defineHandler({
  json: DataOnboardSchema,
  response: UserSchema,
})

export const postPolicyAcknowledgeHandler = defineHandler({})

export const postPushSubscribeHandler = defineHandler({ json: WebPushSubscriptionSchema })

export const postPushUnsubscribeHandler = defineHandler({})

export const postSyncSettingsFetchHandler = defineHandler({
  json: OptionsFetchSettingsSchema,
  response: z.record(
    z.string(),
    z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .length(2),
  ),
})

export const postSyncSettingsSetHandler = defineHandler({
  query: z.object({
    timestamp: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'Timestamp of settings change.\n\nUsed to avoid feedback loops.' }),
      )
      .exactOptional(),
  }),
  json: z.record(z.string(), z.string()),
})

export const getSyncUnreadsHandler = defineHandler({ response: z.array(ChannelUnreadSchema) })

export const deleteWebhooksWebhookIdTokenMessageIdHandler = defineHandler({
  param: z.object({ webhook_id: IdSchema, token: z.string(), message_id: IdSchema }),
})

export const patchWebhooksWebhookIdTokenMessageIdHandler = defineHandler({
  param: z.object({ webhook_id: IdSchema, token: z.string(), message_id: IdSchema }),
  json: DataEditMessageSchema,
  response: MessageSchema,
})

export const getWebhooksWebhookIdTokenHandler = defineHandler({
  param: z.object({ webhook_id: IdSchema, token: z.string() }),
  response: WebhookSchema,
})

export const postWebhooksWebhookIdTokenHandler = defineHandler({
  param: z.object({ webhook_id: IdSchema, token: z.string() }),
  header: z.object({ 'idempotency-key': z.string().exactOptional() }),
  json: DataMessageSendSchema,
  response: MessageSchema,
})

export const deleteWebhooksWebhookIdTokenHandler = defineHandler({
  param: z.object({ webhook_id: IdSchema, token: z.string() }),
})

export const patchWebhooksWebhookIdTokenHandler = defineHandler({
  param: z.object({ webhook_id: IdSchema, token: z.string() }),
  json: DataEditWebhookSchema,
  response: WebhookSchema,
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: IdSchema }),
  response: ResponseWebhookSchema,
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: IdSchema }),
  header: z.object({ 'x-audit-log-reason': z.string().exactOptional() }),
})

export const patchWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: IdSchema }),
  json: DataEditWebhookSchema,
  response: WebhookSchema,
})

export const postWebhooksWebhookIdTokenGithubHandler = defineHandler({
  param: z.object({ webhook_id: IdSchema, token: z.string() }),
})
