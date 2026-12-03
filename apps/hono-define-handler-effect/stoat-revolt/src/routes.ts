import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CaptchaFeatureSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether captcha is enabled' }),
  key: Schema.String.annotate({ description: 'Client key used for solving captcha' }),
})

export type CaptchaFeature = Schema.Schema.Type<typeof CaptchaFeatureSchema>

export const FeatureSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether the service is enabled' }),
  url: Schema.String.annotate({ description: 'URL pointing to the service' }),
})

export type Feature = Schema.Schema.Type<typeof FeatureSchema>

export const VoiceNodeSchema = Schema.Struct({
  name: Schema.String,
  lat: Schema.Number,
  lon: Schema.Number,
  public_url: Schema.String,
})

export type VoiceNode = Schema.Schema.Type<typeof VoiceNodeSchema>

export const VoiceFeatureSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether voice is enabled' }),
  nodes: Schema.Array(VoiceNodeSchema).annotate({ description: 'All livekit nodes' }),
})

export type VoiceFeature = Schema.Schema.Type<typeof VoiceFeatureSchema>

export const GlobalLimitsSchema = Schema.Struct({
  group_size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'max group size' }),
  message_embeds: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'max message embeds' }),
  message_replies: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'max replies' }),
  message_reactions: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'max reactions per message' }),
  server_emoji: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'max server emoji' }),
  server_roles: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'max server roles' }),
  server_channels: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'max server channels' }),
  body_limit_size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  restrict_server_creation: Schema.Array(Schema.String).annotate({
    description: 'restrict server creation to these users. if blank, all users can create servers',
  }),
  new_user_hours: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'New user hours' }),
  max_invite_duration_days: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of days after creation before an invite expires' }),
})

export type GlobalLimits = Schema.Schema.Type<typeof GlobalLimitsSchema>

export const UserLimitsSchema = Schema.Struct({
  outgoing_friend_requests: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Max Outgoing Friend Requests' }),
  bots: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Max Owned Bots' }),
  message_length: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Max message content length' }),
  message_attachments: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'max message attachments' }),
  servers: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'max servers' }),
  voice_quality: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'max audio quality' }),
  video: Schema.Boolean.annotate({ description: 'video streaming enabled' }),
  video_resolution: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  )
    .check(Schema.isBetweenLength(2, 2))
    .annotate({ description: 'max video resolution (vertical, horizontal)' }),
  video_aspect_ratio: Schema.Array(Schema.Number)
    .check(Schema.isBetweenLength(2, 2))
    .annotate({ description: 'min/max aspect ratios' }),
  file_upload_size_limits: Schema.Record(
    Schema.String,
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
})

export type UserLimits = Schema.Schema.Type<typeof UserLimitsSchema>

export const LimitsConfigSchema = Schema.Struct({
  global: GlobalLimitsSchema.annotate({ description: 'Global Limits' }),
  new_user: UserLimitsSchema.annotate({ description: 'New User Limits' }),
  default: UserLimitsSchema.annotate({ description: 'Default User Limits' }),
})

export type LimitsConfig = Schema.Schema.Type<typeof LimitsConfigSchema>

export const LegalLinksSchema = Schema.Struct({
  terms_of_service: Schema.String.annotate({ description: 'Terms of Service URL' }),
  privacy_policy: Schema.String.annotate({ description: 'Privacy Policy URL' }),
  guidelines: Schema.String.annotate({ description: 'Guidelines URL' }),
})

export type LegalLinks = Schema.Schema.Type<typeof LegalLinksSchema>

export const RevoltFeaturesSchema = Schema.Struct({
  captcha: CaptchaFeatureSchema.annotate({ description: 'hCaptcha configuration' }),
  email: Schema.Boolean.annotate({ description: 'Whether email verification is enabled' }),
  invite_only: Schema.Boolean.annotate({ description: 'Whether this server is invite only' }),
  autumn: FeatureSchema.annotate({ description: 'File server service configuration' }),
  january: FeatureSchema.annotate({ description: 'Proxy service configuration' }),
  livekit: VoiceFeatureSchema.annotate({ description: 'Voice server configuration' }),
  limits: LimitsConfigSchema.annotate({ description: 'Limits' }),
  legal_links: LegalLinksSchema.annotate({ description: 'Legal links' }),
  assets: Schema.String.annotate({ description: 'Asset link' }),
})

export type RevoltFeatures = Schema.Schema.Type<typeof RevoltFeaturesSchema>

export const RevoltConfigSchema = Schema.Struct({
  stoat: Schema.String.annotate({ description: 'Stoat API Version' }),
  revolt: Schema.String,
  features: RevoltFeaturesSchema.annotate({ description: 'Features enabled on this Stoat node' }),
  ws: Schema.String.annotate({ description: 'WebSocket URL' }),
  app: Schema.String.annotate({ description: 'URL pointing to the client serving this node' }),
  vapid: Schema.String.annotate({ description: 'Web Push VAPID public key' }),
})

export type RevoltConfig = Schema.Schema.Type<typeof RevoltConfigSchema>

export const ErrorSchema = Schema.Union([
  Schema.Struct({ type: Schema.Literal('LabelMe') }).annotate({
    description: 'This error was not labeled :(',
  }),
  Schema.Struct({
    type: Schema.Literal('ContactSupport'),
    locale: Schema.String,
    msg: Schema.String,
  }),
  Schema.Struct({ type: Schema.Literal('AlreadyOnboarded') }),
  Schema.Struct({ type: Schema.Literal('UsernameTaken') }),
  Schema.Struct({ type: Schema.Literal('InvalidUsername') }),
  Schema.Struct({ type: Schema.Literal('DiscriminatorChangeRatelimited') }),
  Schema.Struct({ type: Schema.Literal('UnknownUser') }),
  Schema.Struct({ type: Schema.Literal('AlreadyFriends') }),
  Schema.Struct({ type: Schema.Literal('AlreadySentRequest') }),
  Schema.Struct({ type: Schema.Literal('Blocked') }),
  Schema.Struct({ type: Schema.Literal('BlockedByOther') }),
  Schema.Struct({ type: Schema.Literal('NotFriends') }),
  Schema.Struct({
    type: Schema.Literal('TooManyPendingFriendRequests'),
    max: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  }),
  Schema.Struct({ type: Schema.Literal('UnknownChannel') }),
  Schema.Struct({ type: Schema.Literal('UnknownAttachment') }),
  Schema.Struct({ type: Schema.Literal('UnknownMessage') }),
  Schema.Struct({ type: Schema.Literal('CannotDeleteMessage') }),
  Schema.Struct({ type: Schema.Literal('CannotEditMessage') }),
  Schema.Struct({ type: Schema.Literal('CannotJoinCall') }),
  Schema.Struct({
    type: Schema.Literal('TooManyAttachments'),
    max: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  }),
  Schema.Struct({
    type: Schema.Literal('TooManyEmbeds'),
    max: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  }),
  Schema.Struct({
    type: Schema.Literal('TooManyReplies'),
    max: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  }),
  Schema.Struct({
    type: Schema.Literal('TooManyChannels'),
    max: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  }),
  Schema.Struct({ type: Schema.Literal('EmptyMessage') }),
  Schema.Struct({ type: Schema.Literal('PayloadTooLarge') }),
  Schema.Struct({ type: Schema.Literal('CannotRemoveYourself') }),
  Schema.Struct({
    type: Schema.Literal('GroupTooLarge'),
    max: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  }),
  Schema.Struct({ type: Schema.Literal('AlreadyInGroup') }),
  Schema.Struct({ type: Schema.Literal('NotInGroup') }),
  Schema.Struct({ type: Schema.Literal('AlreadyPinned') }),
  Schema.Struct({ type: Schema.Literal('NotPinned') }),
  Schema.Struct({
    type: Schema.Literal('InSlowmode'),
    retry_after: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
  }),
  Schema.Struct({ type: Schema.Literal('CantCreateServers') }),
  Schema.Struct({ type: Schema.Literal('UnknownServer') }),
  Schema.Struct({ type: Schema.Literal('InvalidRole') }),
  Schema.Struct({ type: Schema.Literal('Banned') }),
  Schema.Struct({
    type: Schema.Literal('TooManyServers'),
    max: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  }),
  Schema.Struct({
    type: Schema.Literal('TooManyEmoji'),
    max: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  }),
  Schema.Struct({
    type: Schema.Literal('TooManyRoles'),
    max: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  }),
  Schema.Struct({ type: Schema.Literal('AlreadyInServer') }),
  Schema.Struct({ type: Schema.Literal('CannotTimeoutYourself') }),
  Schema.Struct({ type: Schema.Literal('ReachedMaximumBots') }),
  Schema.Struct({ type: Schema.Literal('IsBot') }),
  Schema.Struct({ type: Schema.Literal('IsNotBot') }),
  Schema.Struct({ type: Schema.Literal('BotIsPrivate') }),
  Schema.Struct({ type: Schema.Literal('CannotReportYourself') }),
  Schema.Struct({ type: Schema.Literal('MissingPermission'), permission: Schema.String }),
  Schema.Struct({ type: Schema.Literal('MissingUserPermission'), permission: Schema.String }),
  Schema.Struct({ type: Schema.Literal('NotElevated') }),
  Schema.Struct({ type: Schema.Literal('NotPrivileged') }),
  Schema.Struct({ type: Schema.Literal('CannotGiveMissingPermissions') }),
  Schema.Struct({ type: Schema.Literal('NotOwner') }),
  Schema.Struct({ type: Schema.Literal('IsElevated') }),
  Schema.Struct({ type: Schema.Literal('CannotRemoveOwnChannelView') }),
  Schema.Struct({
    type: Schema.Literal('DatabaseError'),
    operation: Schema.String,
    collection: Schema.String,
  }),
  Schema.Struct({ type: Schema.Literal('InternalError') }),
  Schema.Struct({ type: Schema.Literal('InvalidOperation') }),
  Schema.Struct({ type: Schema.Literal('InvalidCredentials') }),
  Schema.Struct({ type: Schema.Literal('InvalidProperty') }),
  Schema.Struct({ type: Schema.Literal('InvalidSession') }),
  Schema.Struct({ type: Schema.Literal('InvalidFlagValue') }),
  Schema.Struct({ type: Schema.Literal('NotAuthenticated') }),
  Schema.Struct({ type: Schema.Literal('DuplicateNonce') }),
  Schema.Struct({ type: Schema.Literal('NotFound') }),
  Schema.Struct({ type: Schema.Literal('NoEffect') }),
  Schema.Struct({ type: Schema.Literal('FailedValidation'), error: Schema.String }),
  Schema.Struct({ type: Schema.Literal('HeaderTooLarge') }),
  Schema.Struct({ type: Schema.Literal('OperationFailed') }),
  Schema.Struct({ type: Schema.Literal('IncorrectData'), with: Schema.String }),
  Schema.Struct({ type: Schema.Literal('LiveKitUnavailable') }),
  Schema.Struct({ type: Schema.Literal('NotAVoiceChannel') }),
  Schema.Struct({ type: Schema.Literal('AlreadyConnected') }),
  Schema.Struct({ type: Schema.Literal('NotConnected') }),
  Schema.Struct({ type: Schema.Literal('UnknownNode') }),
  Schema.Struct({ type: Schema.Literal('ProxyError') }),
  Schema.Struct({ type: Schema.Literal('FileTooSmall') }),
  Schema.Struct({
    type: Schema.Literal('FileTooLarge'),
    max: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  }),
  Schema.Struct({ type: Schema.Literal('FileTypeNotAllowed') }),
  Schema.Struct({ type: Schema.Literal('ImageProcessingFailed') }),
  Schema.Struct({ type: Schema.Literal('ImageResolutionNotAllowed') }),
  Schema.Struct({ type: Schema.Literal('NoEmbedData') }),
  Schema.Struct({ type: Schema.Literal('VosoUnavailable') }),
  Schema.Struct({ type: Schema.Literal('FeatureDisabled'), feature: Schema.String }),
  Schema.Struct({ type: Schema.Literal('RenderFail') }),
  Schema.Struct({ type: Schema.Literal('MissingHeaders') }),
  Schema.Struct({ type: Schema.Literal('CaptchaFailed') }),
  Schema.Struct({ type: Schema.Literal('BlockedByShield') }),
  Schema.Struct({ type: Schema.Literal('UnverifiedAccount') }),
  Schema.Struct({ type: Schema.Literal('EmailFailed') }),
  Schema.Struct({ type: Schema.Literal('InvalidToken') }),
  Schema.Struct({ type: Schema.Literal('MissingInvite') }),
  Schema.Struct({ type: Schema.Literal('InvalidInvite') }),
  Schema.Struct({ type: Schema.Literal('CompromisedPassword') }),
  Schema.Struct({ type: Schema.Literal('ShortPassword') }),
  Schema.Struct({ type: Schema.Literal('Blacklisted') }),
  Schema.Struct({ type: Schema.Literal('LockedOut') }),
  Schema.Struct({ type: Schema.Literal('TotpAlreadyEnabled') }),
  Schema.Struct({ type: Schema.Literal('DisallowedMFAMethod') }),
]).annotate({ description: 'Error information' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const MetadataSchema = Schema.Union([
  Schema.Struct({ type: Schema.Literal('File') }).annotate({
    description: 'File is just a generic uncategorised file',
  }),
  Schema.Struct({ type: Schema.Literal('Text') }).annotate({
    description: 'File contains textual data and should be displayed as such',
  }),
  Schema.Struct({
    type: Schema.Literal('Image'),
    width: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    height: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    thumbhash: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
      ),
    ),
    animated: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }).annotate({ description: 'File is an image with specific dimensions, and may be animated' }),
  Schema.Struct({
    type: Schema.Literal('Video'),
    width: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    height: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  }).annotate({ description: 'File is a video with specific dimensions' }),
  Schema.Struct({ type: Schema.Literal('Audio') }).annotate({ description: 'File is audio' }),
]).annotate({ description: 'Metadata associated with a file' })

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const FileSchema = Schema.Struct({
  _id: Schema.String.annotate({ description: 'Unique Id' }),
  tag: Schema.String.annotate({ description: 'Tag / bucket this file was uploaded to' }),
  filename: Schema.String.annotate({ description: 'Original filename' }),
  metadata: MetadataSchema.annotate({ description: 'Parsed metadata of this file' }),
  content_type: Schema.String.annotate({ description: 'Raw content type of this file' }),
  size: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Size of this file (in bytes)',
  }),
  deleted: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Whether this file was deleted' }),
  ),
  reported: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Whether this file was reported' }),
  ),
  message_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  user_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  server_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  object_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Id of the object this file is associated with',
    }),
  ),
}).annotate({ description: 'File' })

export type File = Schema.Schema.Type<typeof FileSchema>

export const RelationshipStatusSchema = Schema.Union([
  Schema.Literal('None').annotate({ description: 'No relationship with other user' }),
  Schema.Literal('User').annotate({ description: 'Other user is us' }),
  Schema.Literal('Friend').annotate({ description: 'Friends with the other user' }),
  Schema.Literal('Outgoing').annotate({ description: 'Pending friend request to user' }),
  Schema.Literal('Incoming').annotate({ description: 'Incoming friend request from user' }),
  Schema.Literal('Blocked').annotate({ description: 'Blocked this user' }),
  Schema.Literal('BlockedOther').annotate({ description: 'Blocked by this user' }),
]).annotate({ description: "User's relationship with another user (or themselves)" })

export type RelationshipStatus = Schema.Schema.Type<typeof RelationshipStatusSchema>

export const RelationshipSchema = Schema.Struct({
  _id: Schema.String.annotate({ description: "Other user's Id" }),
  status: RelationshipStatusSchema.annotate({ description: 'Relationship status with them' }),
}).annotate({ description: 'Relationship entry indicating current status with other user' })

export type Relationship = Schema.Schema.Type<typeof RelationshipSchema>

export const PresenceSchema = Schema.Union([
  Schema.Literal('Online').annotate({ description: 'User is online' }),
  Schema.Literal('Idle').annotate({ description: 'User is not currently available' }),
  Schema.Literal('Focus').annotate({
    description: 'User is focusing / will only receive mentions',
  }),
  Schema.Literal('Busy').annotate({
    description: 'User is busy / will not receive any notifications',
  }),
  Schema.Literal('Invisible').annotate({ description: 'User appears to be offline' }),
]).annotate({ description: 'Presence status' })

export type Presence = Schema.Schema.Type<typeof PresenceSchema>

export const UserStatusSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({ description: 'Custom status text' }),
  ),
  presence: Schema.optionalKey(
    Schema.NullOr(PresenceSchema).annotate({ description: 'Current presence option' }),
  ),
}).annotate({ description: "User's active status" })

export type UserStatus = Schema.Schema.Type<typeof UserStatusSchema>

export const BotInformationSchema = Schema.Struct({
  owner: Schema.String.annotate({ description: 'Id of the owner of this bot' }),
}).annotate({ description: 'Bot information for if the user is a bot' })

export type BotInformation = Schema.Schema.Type<typeof BotInformationSchema>

export const UserSchema = Schema.Struct({
  _id: Schema.String.annotate({ description: 'Unique Id' }),
  username: Schema.String.annotate({ description: 'Username' }),
  discriminator: Schema.String.annotate({ description: 'Discriminator' }),
  display_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Display name' }),
  ),
  pronouns: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "User's pronouns" }),
  ),
  avatar: Schema.optionalKey(
    Schema.NullOr(FileSchema).annotate({ description: 'Avatar attachment' }),
  ),
  relations: Schema.optionalKey(
    Schema.Array(RelationshipSchema).annotate({ description: 'Relationships with other users' }),
  ),
  badges: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'Bitfield of user badges\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.UserBadges.html',
    }),
  ),
  status: Schema.optionalKey(
    Schema.NullOr(UserStatusSchema).annotate({ description: "User's current status" }),
  ),
  flags: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'Enum of user flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.UserFlags.html',
    }),
  ),
  privileged: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this user is privileged' }),
  ),
  bot: Schema.optionalKey(
    Schema.NullOr(BotInformationSchema).annotate({ description: 'Bot information' }),
  ),
  relationship: RelationshipStatusSchema.annotate({
    description: "Current session user's relationship with this user",
  }),
  online: Schema.Boolean.annotate({ description: 'Whether this user is currently online' }),
}).annotate({ description: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const IdSchema = Schema.String

export type Id = Schema.Schema.Type<typeof IdSchema>

export const FlagResponseSchema = Schema.Struct({
  flags: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Flags' }),
}).annotate({ description: 'User flag reponse' })

export type FlagResponse = Schema.Schema.Type<typeof FlagResponseSchema>

export const DataUserProfileSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2000, {
          expected: 'a string of at most 2000 characters',
        }),
      ),
    ).annotate({ description: 'Text to set as user profile description' }),
  ),
  background: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({ description: 'Attachment Id for background' }),
  ),
}).annotate({ description: 'New user profile data' })

export type DataUserProfile = Schema.Schema.Type<typeof DataUserProfileSchema>

export const FieldsUserSchema = Schema.Union([
  Schema.Literals([
    'Avatar',
    'StatusText',
    'StatusPresence',
    'ProfileContent',
    'ProfileBackground',
    'DisplayName',
    'Pronouns',
  ]),
  Schema.Literal('Internal').annotate({ description: 'Internal field, ignore this.' }),
]).annotate({ description: 'Optional fields on user object' })

export type FieldsUser = Schema.Schema.Type<typeof FieldsUserSchema>

export const DataEditUserSchema = Schema.Struct({
  display_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[^\u200B\n\r]+$/),
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ).annotate({ description: 'New display name' }),
  ),
  pronouns: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 24, {
          expected: 'a string of at most 24 characters',
        }),
      ),
    ).annotate({ description: 'New pronouns' }),
  ),
  avatar: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({ description: 'Attachment Id for avatar' }),
  ),
  status: Schema.optionalKey(
    Schema.NullOr(UserStatusSchema).annotate({ description: 'New user status' }),
  ),
  profile: Schema.optionalKey(
    Schema.NullOr(DataUserProfileSchema).annotate({
      description: 'New user profile data\n\nThis is applied as a partial.',
    }),
  ),
  badges: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Bitfield of user badges',
    }),
  ),
  flags: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Enum of user flags',
    }),
  ),
  remove: Schema.Array(FieldsUserSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Fields to remove from user object' }),
}).annotate({ description: 'New user information' })

export type DataEditUser = Schema.Schema.Type<typeof DataEditUserSchema>

export const DataChangeUsernameSchema = Schema.Struct({
  username: Schema.String.check(
    Schema.isPattern(/^(\p{L}|[\d_.-])+$/u),
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({ description: 'New username' }),
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({ description: 'Current account password' }),
})

export type DataChangeUsername = Schema.Schema.Type<typeof DataChangeUsernameSchema>

export const UserProfileSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2000, {
          expected: 'a string of at most 2000 characters',
        }),
      ),
    ).annotate({ description: "Text content on user's profile" }),
  ),
  background: Schema.optionalKey(
    Schema.NullOr(FileSchema).annotate({ description: "Background visible on user's profile" }),
  ),
}).annotate({ description: "User's profile" })

export type UserProfile = Schema.Schema.Type<typeof UserProfileSchema>

export const OverrideFieldSchema = Schema.Struct({
  a: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Allow bit flags' }),
  d: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Disallow bit flags' }),
}).annotate({
  description:
    'Representation of a single permission override as it appears on models and in the database',
})

export type OverrideField = Schema.Schema.Type<typeof OverrideFieldSchema>

export const VoiceInformationSchema = Schema.Struct({
  max_users: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Maximium amount of users allowed in the voice channel at once',
    }),
  ),
}).annotate({ description: 'Voice information for a channel' })

export type VoiceInformation = Schema.Schema.Type<typeof VoiceInformationSchema>

export const ChannelSchema = Schema.Union([
  Schema.Struct({
    channel_type: Schema.Literal('SavedMessages'),
    _id: Schema.String.annotate({ description: 'Unique Id' }),
    user: Schema.String.annotate({ description: 'Id of the user this channel belongs to' }),
  }).annotate({
    description: 'Personal "Saved Notes" channel which allows users to save messages',
  }),
  Schema.Struct({
    channel_type: Schema.Literal('DirectMessage'),
    _id: Schema.String.annotate({ description: 'Unique Id' }),
    active: Schema.Boolean.annotate({
      description: 'Whether this direct message channel is currently open on both sides',
    }),
    recipients: Schema.Array(Schema.String).annotate({
      description: '2-tuple of user ids participating in direct message',
    }),
    last_message_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Id of the last message sent in this channel',
      }),
    ),
  }).annotate({ description: 'Direct message channel between two users' }),
  Schema.Struct({
    channel_type: Schema.Literal('Group'),
    _id: Schema.String.annotate({ description: 'Unique Id' }),
    name: Schema.String.annotate({ description: 'Display name of the channel' }),
    owner: Schema.String.annotate({ description: 'User id of the owner of the group' }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Channel description' }),
    ),
    recipients: Schema.Array(Schema.String).annotate({
      description: 'Array of user ids participating in channel',
    }),
    icon: Schema.optionalKey(
      Schema.NullOr(FileSchema).annotate({ description: 'Custom icon attachment' }),
    ),
    last_message_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Id of the last message sent in this channel',
      }),
    ),
    permissions: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({
        description:
          'Permissions assigned to members of this group (does not apply to the owner of the group)',
      }),
    ),
    nsfw: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this group is marked as not safe for work' }),
    ),
  }).annotate({ description: 'Group channel between 1 or more participants' }),
  Schema.Struct({
    channel_type: Schema.Literal('TextChannel'),
    _id: Schema.String.annotate({ description: 'Unique Id' }),
    server: Schema.String.annotate({ description: 'Id of the server this channel belongs to' }),
    name: Schema.String.annotate({ description: 'Display name of the channel' }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Channel description' }),
    ),
    icon: Schema.optionalKey(
      Schema.NullOr(FileSchema).annotate({ description: 'Custom icon attachment' }),
    ),
    last_message_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Id of the last message sent in this channel',
      }),
    ),
    default_permissions: Schema.optionalKey(
      Schema.NullOr(OverrideFieldSchema).annotate({
        description: 'Default permissions assigned to users in this channel',
      }),
    ),
    role_permissions: Schema.optionalKey(
      Schema.Record(Schema.String, OverrideFieldSchema).annotate({
        description: 'Permissions assigned based on role to this channel',
      }),
    ),
    nsfw: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether this channel is marked as not safe for work',
      }),
    ),
    voice: Schema.optionalKey(
      Schema.NullOr(VoiceInformationSchema).annotate({
        description: 'Voice Information for when this channel is also a voice channel',
      }),
    ),
    slowmode: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          ),
      ).annotate({ description: "The channel's slowmode delay in seconds" }),
    ),
  }).annotate({ description: 'Text channel belonging to a server' }),
]).annotate({ description: 'Channel' })

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const MutualResponseSchema = Schema.Struct({
  users: Schema.Array(Schema.String).annotate({
    description: 'Array of mutual user IDs that both users are friends with',
  }),
  servers: Schema.Array(Schema.String).annotate({
    description: 'Array of mutual server IDs that both users are in',
  }),
  channels: Schema.Array(Schema.String).annotate({
    description: 'Array of mutual group and dm IDs that both users are in',
  }),
}).annotate({ description: 'Mutual friends, servers, groups and DMs response' })

export type MutualResponse = Schema.Schema.Type<typeof MutualResponseSchema>

export const DataSendFriendRequestSchema = Schema.Struct({
  username: Schema.String.annotate({
    description: 'Username and discriminator combo separated by #',
  }),
}).annotate({ description: 'User lookup information' })

export type DataSendFriendRequest = Schema.Schema.Type<typeof DataSendFriendRequestSchema>

export const BotWithUserResponseSchema = Schema.Struct({
  user: UserSchema,
  _id: Schema.String.annotate({ description: 'Bot Id' }),
  owner: Schema.String.annotate({ description: 'User Id of the bot owner' }),
  token: Schema.String.annotate({
    description: 'Token used to authenticate requests for this bot',
  }),
  public: Schema.Boolean.annotate({
    description: 'Whether the bot is public (may be invited by anyone)',
  }),
  default_permissions: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description: 'The permissions the bot will ask to have upon being invited to a server,',
    }),
  ),
  analytics: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to enable analytics' }),
  ),
  discoverable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this bot should be publicly discoverable' }),
  ),
  interactions_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reserved; URL for handling interactions' }),
  ),
  terms_of_service_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL for terms of service' }),
  ),
  privacy_policy_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL for privacy policy' }),
  ),
  flags: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Enum of bot flags',
    }),
  ),
}).annotate({ description: 'Bot with user response' })

export type BotWithUserResponse = Schema.Schema.Type<typeof BotWithUserResponseSchema>

export const DataCreateBotSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^(\p{L}|[\d_.-])+$/u),
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({ description: 'Bot username' }),
}).annotate({ description: 'Bot Details' })

export type DataCreateBot = Schema.Schema.Type<typeof DataCreateBotSchema>

export const InviteBotDestinationSchema = Schema.Union([
  Schema.Struct({ server: Schema.String.annotate({ description: 'Server Id' }) }).annotate({
    description: 'Invite to a server',
  }),
  Schema.Struct({ group: Schema.String.annotate({ description: 'Group Id' }) }).annotate({
    description: 'Invite to a group',
  }),
]).annotate({ description: 'Where we are inviting a bot to' })

export type InviteBotDestination = Schema.Schema.Type<typeof InviteBotDestinationSchema>

export const PublicBotSchema = Schema.Struct({
  _id: Schema.String.annotate({ description: 'Bot Id' }),
  username: Schema.String.annotate({ description: 'Bot Username' }),
  avatar: Schema.optionalKey(Schema.String.annotate({ description: 'Profile Avatar' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Profile Description' })),
  privacy_policy_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL for privacy policy' }),
  ),
  terms_of_service_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL for terms of service' }),
  ),
  default_permissions: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'Permissions the bot will ask for' }),
  ),
}).annotate({ description: 'Public Bot' })

export type PublicBot = Schema.Schema.Type<typeof PublicBotSchema>

export const BotSchema = Schema.Struct({
  _id: Schema.String.annotate({ description: 'Bot Id' }),
  owner: Schema.String.annotate({ description: 'User Id of the bot owner' }),
  token: Schema.String.annotate({
    description: 'Token used to authenticate requests for this bot',
  }),
  public: Schema.Boolean.annotate({
    description: 'Whether the bot is public (may be invited by anyone)',
  }),
  default_permissions: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description: 'The permissions the bot will ask to have upon being invited to a server,',
    }),
  ),
  analytics: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to enable analytics' }),
  ),
  discoverable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this bot should be publicly discoverable' }),
  ),
  interactions_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reserved; URL for handling interactions' }),
  ),
  terms_of_service_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL for terms of service' }),
  ),
  privacy_policy_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL for privacy policy' }),
  ),
  flags: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Enum of bot flags',
    }),
  ),
}).annotate({ description: 'Bot' })

export type Bot = Schema.Schema.Type<typeof BotSchema>

export const FetchBotResponseSchema = Schema.Struct({
  bot: BotSchema.annotate({ description: 'Bot object' }),
  user: UserSchema.annotate({ description: 'User object' }),
}).annotate({ description: 'Bot Response' })

export type FetchBotResponse = Schema.Schema.Type<typeof FetchBotResponseSchema>

export const OwnedBotsResponseSchema = Schema.Struct({
  bots: Schema.Array(BotSchema).annotate({ description: 'Bot objects' }),
  users: Schema.Array(UserSchema).annotate({ description: 'User objects' }),
}).annotate({
  description:
    'Owned Bots Response\n\nBoth lists are sorted by their IDs.\n\nTODO: user should be in bot object',
})

export type OwnedBotsResponse = Schema.Schema.Type<typeof OwnedBotsResponseSchema>

export const FieldsBotSchema = Schema.Literals(['Token', 'InteractionsURL']).annotate({
  description: 'Optional fields on bot object',
})

export type FieldsBot = Schema.Schema.Type<typeof FieldsBotSchema>

export const DataEditBotSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^(\p{L}|[\d_.-])+$/u),
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ).annotate({ description: 'Bot username' }),
  ),
  public: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the bot can be added by anyone',
    }),
  ),
  default_permissions: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description: 'The permissions the bot will ask to have upon being invited to a server,',
    }),
  ),
  analytics: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether analytics should be gathered for this bot\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
    }),
  ),
  interactions_url: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 2048, {
          expected: 'a string of at most 2048 characters',
        }),
      ),
    ).annotate({ description: 'Interactions URL' }),
  ),
  remove: Schema.Array(FieldsBotSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Fields to remove from bot object' }),
}).annotate({ description: 'New Bot Details' })

export type DataEditBot = Schema.Schema.Type<typeof DataEditBotSchema>

export const DiscoverRequestTypeSchema = Schema.Literals(['Bot', 'Server'])

export type DiscoverRequestType = Schema.Schema.Type<typeof DiscoverRequestTypeSchema>

export const DiscoverRequestStatusSchema = Schema.Union([
  Schema.Literals(['Pending', 'UnderReview']),
  Schema.StructWithRest(Schema.Struct({ Removed: Schema.NullOr(Schema.String) }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Removed'].includes(key))),
  ),
  Schema.StructWithRest(Schema.Struct({ Denied: Schema.NullOr(Schema.String) }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Denied'].includes(key))),
  ),
  Schema.StructWithRest(Schema.Struct({ Approved: Schema.NullOr(Schema.String) }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Approved'].includes(key))),
  ),
])

export type DiscoverRequestStatus = Schema.Schema.Type<typeof DiscoverRequestStatusSchema>

export const DiscoverRequestSchema = Schema.Struct({
  type: DiscoverRequestTypeSchema.annotate({ description: 'The type of request.' }),
  id: Schema.String.annotate({ description: 'The ID of the bot/server' }),
  status: DiscoverRequestStatusSchema.annotate({ description: 'status of the request' }),
}).annotate({ description: 'Discover request' })

export type DiscoverRequest = Schema.Schema.Type<typeof DiscoverRequestSchema>

export const FieldsChannelSchema = Schema.Literals([
  'Description',
  'Icon',
  'DefaultPermissions',
  'Voice',
  'Slowmode',
]).annotate({ description: 'Optional fields on channel object' })

export type FieldsChannel = Schema.Schema.Type<typeof FieldsChannelSchema>

export const DataEditChannelSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ).annotate({ description: 'Channel name' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({ description: 'Channel description' }),
  ),
  owner: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Group owner' })),
  icon: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({ description: 'Icon\n\nProvide an Autumn attachment Id.' }),
  ),
  nsfw: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether this channel is age-restricted',
    }),
  ),
  archived: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Whether this channel is archived' }),
  ),
  voice: Schema.optionalKey(
    Schema.NullOr(VoiceInformationSchema).annotate({
      description: 'Voice Information for voice channels',
    }),
  ),
  slowmode: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(21600n),
        ),
    ).annotate({ description: "The channel's slow mode delay in seconds, up to 6 hours" }),
  ),
  remove: Schema.Array(FieldsChannelSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Fields to remove from channel' }),
}).annotate({ description: 'New webhook information' })

export type DataEditChannel = Schema.Schema.Type<typeof DataEditChannelSchema>

export const ISO8601TimestampSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'ISO8601 formatted timestamp',
  jsonSchemaExamples: ['1970-01-01T00:00:00Z'],
})

export type ISO8601Timestamp = Schema.Schema.Type<typeof ISO8601TimestampSchema>

export const InviteSchema = Schema.Union([
  Schema.Struct({
    type: Schema.Literal('Server'),
    _id: Schema.String.annotate({ description: 'Invite code' }),
    server: Schema.String.annotate({ description: 'Id of the server this invite points to' }),
    creator: Schema.String.annotate({ description: 'Id of user who created this invite' }),
    channel: Schema.String.annotate({
      description: 'Id of the server channel this invite points to',
    }),
    max_uses: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          ),
      ).annotate({ description: 'Maximum number of times this invite can be used' }),
    ),
    uses: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({ description: 'Number of times this invite has been used' }),
    expires: Schema.optionalKey(
      Schema.NullOr(ISO8601TimestampSchema).annotate({
        description: 'Timestamp at which this invite expires',
      }),
    ),
  }).annotate({ description: 'Invite to a specific server channel' }),
  Schema.Struct({
    type: Schema.Literal('Group'),
    _id: Schema.String.annotate({ description: 'Invite code' }),
    creator: Schema.String.annotate({ description: 'Id of user who created this invite' }),
    channel: Schema.String.annotate({
      description: 'Id of the group channel this invite points to',
    }),
    max_uses: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          ),
      ).annotate({ description: 'Maximum number of times this invite can be used' }),
    ),
    uses: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({ description: 'Number of times this invite has been used' }),
    expires: Schema.optionalKey(
      Schema.NullOr(ISO8601TimestampSchema).annotate({
        description: 'Timestamp at which this invite expires',
      }),
    ),
  }).annotate({ description: 'Invite to a group channel' }),
]).annotate({ description: 'Invite' })

export type Invite = Schema.Schema.Type<typeof InviteSchema>

export const DataCreateInviteSchema = Schema.Struct({
  max_uses: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(100n),
        ),
    ).annotate({ description: 'Maximum number of times this invite can be used' }),
  ),
  expires: Schema.optionalKey(
    Schema.NullOr(ISO8601TimestampSchema).annotate({
      description: 'Number of seconds until this invite expires',
    }),
  ),
}).annotate({ description: 'Create Invite' })

export type DataCreateInvite = Schema.Schema.Type<typeof DataCreateInviteSchema>

export const MemberCompositeKeySchema = Schema.Struct({
  server: Schema.String.annotate({ description: 'Server Id' }),
  user: Schema.String.annotate({ description: 'User Id' }),
}).annotate({ description: 'Composite primary key consisting of server and user id' })

export type MemberCompositeKey = Schema.Schema.Type<typeof MemberCompositeKeySchema>

export const MemberSchema = Schema.Struct({
  _id: MemberCompositeKeySchema.annotate({ description: 'Unique member id' }),
  joined_at: ISO8601TimestampSchema.annotate({
    description: 'Time at which this user joined the server',
  }),
  nickname: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "Member's nickname" }),
  ),
  pronouns: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "Member's pronouns" }),
  ),
  avatar: Schema.optionalKey(
    Schema.NullOr(FileSchema).annotate({ description: 'Avatar attachment' }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: "Member's roles" }),
  ),
  timeout: Schema.optionalKey(
    Schema.NullOr(ISO8601TimestampSchema).annotate({
      description: 'Timestamp this member is timed out until',
    }),
  ),
  can_publish: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the member is server-wide voice muted' }),
  ),
  can_receive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the member is server-wide voice deafened' }),
  ),
}).annotate({ description: 'Server Member' })

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const MessageWebhookSchema = Schema.Struct({
  name: Schema.String,
  avatar: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ description: 'Information about the webhook bundled with Message' })

export type MessageWebhook = Schema.Schema.Type<typeof MessageWebhookSchema>

export const SystemMessageSchema = Schema.Union([
  Schema.Struct({ type: Schema.Literal('text'), content: Schema.String }),
  Schema.Struct({ type: Schema.Literal('user_added'), id: Schema.String, by: Schema.String }),
  Schema.Struct({ type: Schema.Literal('user_remove'), id: Schema.String, by: Schema.String }),
  Schema.Struct({ type: Schema.Literal('user_joined'), id: Schema.String }),
  Schema.Struct({ type: Schema.Literal('user_left'), id: Schema.String }),
  Schema.Struct({ type: Schema.Literal('user_kicked'), id: Schema.String }),
  Schema.Struct({ type: Schema.Literal('user_banned'), id: Schema.String }),
  Schema.Struct({
    type: Schema.Literal('channel_renamed'),
    name: Schema.String,
    by: Schema.String,
  }),
  Schema.Struct({ type: Schema.Literal('channel_description_changed'), by: Schema.String }),
  Schema.Struct({ type: Schema.Literal('channel_icon_changed'), by: Schema.String }),
  Schema.Struct({
    type: Schema.Literal('channel_ownership_changed'),
    from: Schema.String,
    to: Schema.String,
  }),
  Schema.Struct({ type: Schema.Literal('message_pinned'), id: Schema.String, by: Schema.String }),
  Schema.Struct({ type: Schema.Literal('message_unpinned'), id: Schema.String, by: Schema.String }),
  Schema.Struct({
    type: Schema.Literal('call_started'),
    by: Schema.String,
    finished_at: Schema.optionalKey(Schema.NullOr(ISO8601TimestampSchema)),
  }),
]).annotate({ description: 'System Event' })

export type SystemMessage = Schema.Schema.Type<typeof SystemMessageSchema>

export const LightspeedTypeSchema = Schema.Literal('Channel').annotate({
  description: 'Type of remote Lightspeed.tv content',
})

export type LightspeedType = Schema.Schema.Type<typeof LightspeedTypeSchema>

export const TwitchTypeSchema = Schema.Literals(['Channel', 'Video', 'Clip']).annotate({
  description: 'Type of remote Twitch content',
})

export type TwitchType = Schema.Schema.Type<typeof TwitchTypeSchema>

export const BandcampTypeSchema = Schema.Literals(['Album', 'Track']).annotate({
  description: 'Type of remote Bandcamp content',
})

export type BandcampType = Schema.Schema.Type<typeof BandcampTypeSchema>

export const SpecialSchema = Schema.Union([
  Schema.Struct({ type: Schema.Literal('None') }).annotate({ description: 'No remote content' }),
  Schema.Struct({ type: Schema.Literal('GIF') }).annotate({
    description:
      'Content hint that this contains a GIF\n\nUse metadata to find video or image to play',
  }),
  Schema.Struct({
    type: Schema.Literal('YouTube'),
    id: Schema.String,
    creator_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    creator_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timestamp: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }).annotate({ description: 'YouTube video' }),
  Schema.Struct({
    type: Schema.Literal('Lightspeed'),
    content_type: LightspeedTypeSchema,
    id: Schema.String,
  }).annotate({ description: 'Lightspeed.tv stream' }),
  Schema.Struct({
    type: Schema.Literal('Twitch'),
    content_type: TwitchTypeSchema,
    id: Schema.String,
  }).annotate({ description: 'Twitch stream or clip' }),
  Schema.Struct({
    type: Schema.Literal('XApp'),
    id: Schema.String,
    text: Schema.String,
    author_name: Schema.String,
    author_handle: Schema.String,
    author_url: Schema.String,
    author_avatar_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    created_timestamp: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    quote_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quote_text: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quote_author_handle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quote_author_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quote_author_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    replies: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    reposts: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    likes: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    views: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  }).annotate({ description: 'X/Twitter post' }),
  Schema.Struct({
    type: Schema.Literal('Spotify'),
    content_type: Schema.String,
    id: Schema.String,
  }).annotate({ description: 'Spotify track' }),
  Schema.Struct({ type: Schema.Literal('Soundcloud') }).annotate({
    description: 'Soundcloud track',
  }),
  Schema.Struct({
    type: Schema.Literal('Bandcamp'),
    content_type: BandcampTypeSchema,
    id: Schema.String,
  }).annotate({ description: 'Bandcamp track' }),
  Schema.Struct({
    type: Schema.Literal('AppleMusic'),
    album_id: Schema.String,
    track_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  Schema.Struct({ type: Schema.Literal('Streamable'), id: Schema.String }).annotate({
    description: 'Streamable Video',
  }),
  Schema.Struct({
    type: Schema.Literal('Gifbox'),
    poster_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }).annotate({ description: 'Gifbox' }),
]).annotate({ description: 'Information about special remote content' })

export type Special = Schema.Schema.Type<typeof SpecialSchema>

export const ImageSizeSchema = Schema.Union([
  Schema.Literal('Large').annotate({
    description: 'Show large preview at the bottom of the embed',
  }),
  Schema.Literal('Preview').annotate({
    description: 'Show small preview to the side of the embed',
  }),
]).annotate({ description: 'Image positioning and size' })

export type ImageSize = Schema.Schema.Type<typeof ImageSizeSchema>

export const ImageSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'URL to the original image' }),
  width: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Width of the image',
  }),
  height: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Height of the image',
  }),
  size: ImageSizeSchema.annotate({ description: 'Positioning and size' }),
  animated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether the image is animated (GIF, APNG or animated WebP)\n\n`false` if this could not be determined',
  }),
}).annotate({ description: 'Image' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const VideoSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'URL to the original video' }),
  width: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Width of the video',
  }),
  height: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Height of the video',
  }),
}).annotate({ description: 'Video' })

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const EmbedSchema = Schema.Union([
  Schema.Struct({
    type: Schema.Literal('Website'),
    url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Direct URL to web page' }),
    ),
    original_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Original direct URL' }),
    ),
    special: Schema.optionalKey(
      Schema.NullOr(SpecialSchema).annotate({ description: 'Remote content' }),
    ),
    title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Title of website' }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Description of website' }),
    ),
    image: Schema.optionalKey(
      Schema.NullOr(ImageSchema).annotate({ description: 'Embedded image' }),
    ),
    video: Schema.optionalKey(
      Schema.NullOr(VideoSchema).annotate({ description: 'Embedded video' }),
    ),
    site_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Site name' }),
    ),
    icon_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'URL to site icon' }),
    ),
    colour: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'CSS Colour' }),
    ),
  }).annotate({ description: 'Website metadata' }),
  Schema.Struct({
    type: Schema.Literal('Image'),
    url: Schema.String.annotate({ description: 'URL to the original image' }),
    width: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Width of the image',
    }),
    height: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Height of the image',
    }),
    size: ImageSizeSchema.annotate({ description: 'Positioning and size' }),
    animated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Whether the image is animated (GIF, APNG or animated WebP)\n\n`false` if this could not be determined',
    }),
  }).annotate({ description: 'Image' }),
  Schema.Struct({
    type: Schema.Literal('Video'),
    url: Schema.String.annotate({ description: 'URL to the original video' }),
    width: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Width of the video',
    }),
    height: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Height of the video',
    }),
  }).annotate({ description: 'Video' }),
  Schema.Struct({
    type: Schema.Literal('Text'),
    icon_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'URL to icon' }),
    ),
    url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'URL for title' }),
    ),
    title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Title of text embed' }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Description of text embed' }),
    ),
    media: Schema.optionalKey(
      Schema.NullOr(FileSchema).annotate({ description: 'ID of uploaded autumn file' }),
    ),
    colour: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'CSS Colour' }),
    ),
  }).annotate({ description: 'Text Embed' }),
  Schema.Struct({ type: Schema.Literal('None') }),
]).annotate({ description: 'Embed' })

export type Embed = Schema.Schema.Type<typeof EmbedSchema>

export const InteractionsSchema = Schema.Struct({
  reactions: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())).annotate({
      description: 'Reactions which should always appear and be distinct',
    }),
  ),
  restrict_reactions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether reactions should be restricted to the given list\n\nCan only be set to true if reactions list is of at least length 1',
    }),
  ),
}).annotate({ description: 'Information to guide interactions on this message' })

export type Interactions = Schema.Schema.Type<typeof InteractionsSchema>

export const MasqueradeSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ).annotate({ description: 'Replace the display name shown on this message' }),
  ),
  avatar: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ description: 'Replace the avatar shown on this message (URL to image file)' }),
  ),
  colour: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({
      description:
        'Replace the display role colour shown on this message\n\nMust have `ManageRole` permission to use',
    }),
  ),
}).annotate({ description: 'Name and / or avatar override information' })

export type Masquerade = Schema.Schema.Type<typeof MasqueradeSchema>

export const MessageSchema = Schema.Struct({
  _id: Schema.String.annotate({ description: 'Unique Id' }),
  nonce: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Unique value generated by client sending this message',
    }),
  ),
  channel: Schema.String.annotate({ description: 'Id of the channel this message was sent in' }),
  author: Schema.String.annotate({
    description: 'Id of the user or webhook that sent this message',
  }),
  user: Schema.optionalKey(
    Schema.NullOr(UserSchema).annotate({ description: 'The user that sent this message' }),
  ),
  member: Schema.optionalKey(
    Schema.NullOr(MemberSchema).annotate({ description: 'The member that sent this message' }),
  ),
  webhook: Schema.optionalKey(
    Schema.NullOr(MessageWebhookSchema).annotate({
      description: 'The webhook that sent this message',
    }),
  ),
  content: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Message content' }),
  ),
  system: Schema.optionalKey(
    Schema.NullOr(SystemMessageSchema).annotate({ description: 'System message' }),
  ),
  attachments: Schema.optionalKey(
    Schema.NullOr(Schema.Array(FileSchema)).annotate({ description: 'Array of attachments' }),
  ),
  edited: Schema.optionalKey(
    Schema.NullOr(ISO8601TimestampSchema).annotate({
      description: 'Time at which this message was last edited',
    }),
  ),
  embeds: Schema.optionalKey(
    Schema.NullOr(Schema.Array(EmbedSchema)).annotate({
      description: 'Attached embeds to this message',
    }),
  ),
  mentions: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Array of user ids mentioned in this message',
    }),
  ),
  role_mentions: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Array of role ids mentioned in this message',
    }),
  ),
  replies: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Array of message ids this message is replying to',
    }),
  ),
  reactions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String).check(Schema.isUnique())).annotate({
      description: 'Hashmap of emoji IDs to array of user IDs',
    }),
  ),
  interactions: Schema.optionalKey(
    InteractionsSchema.annotate({
      description: 'Information about how this message should be interacted with',
    }),
  ),
  masquerade: Schema.optionalKey(
    Schema.NullOr(MasqueradeSchema).annotate({
      description: 'Name and / or avatar overrides for this message',
    }),
  ),
  pinned: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Whether or not the message in pinned' }),
  ),
  flags: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
    }),
  ),
}).annotate({ description: 'Message' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const ReplyIntentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Message Id' }),
  mention: Schema.Boolean.annotate({
    description: "Whether this reply should mention the message's author",
  }),
  fail_if_not_exists: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "Whether to error if the referenced message doesn't exist. Otherwise, send a message without this reply. Default is true.",
    }),
  ),
}).annotate({ description: 'What this message should reply to and how' })

export type ReplyIntent = Schema.Schema.Type<typeof ReplyIntentSchema>

export const SendableEmbedSchema = Schema.Struct({
  icon_url: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  url: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 2000, {
          expected: 'a string of at most 2000 characters',
        }),
      ),
    ),
  ),
  media: Schema.optionalKey(Schema.NullOr(Schema.String)),
  colour: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
}).annotate({ description: 'Representation of a text embed before it is sent.' })

export type SendableEmbed = Schema.Schema.Type<typeof SendableEmbedSchema>

export const DataMessageSendSchema = Schema.Struct({
  nonce: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    ).annotate({
      description:
        'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
    }),
  ),
  content: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ),
    ).annotate({ description: 'Message content to send' }),
  ),
  attachments: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Attachments to include in message',
    }),
  ),
  replies: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ReplyIntentSchema)).annotate({
      description: 'Messages to reply to',
    }),
  ),
  embeds: Schema.optionalKey(
    Schema.NullOr(Schema.Array(SendableEmbedSchema)).annotate({
      description:
        'Embeds to include in message\n\nText embed content contributes to the content length cap',
    }),
  ),
  masquerade: Schema.optionalKey(
    Schema.NullOr(MasqueradeSchema).annotate({
      description: 'Masquerade to apply to this message',
    }),
  ),
  interactions: Schema.optionalKey(
    Schema.NullOr(InteractionsSchema).annotate({
      description: 'Information about how this message should be interacted with',
    }),
  ),
  flags: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
    ).annotate({
      description:
        'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
    }),
  ),
}).annotate({ description: 'Message to send' })

export type DataMessageSend = Schema.Schema.Type<typeof DataMessageSendSchema>

export const BulkMessageResponseSchema = Schema.Union([
  Schema.Array(MessageSchema),
  Schema.Struct({
    messages: Schema.Array(MessageSchema).annotate({ description: 'List of messages' }),
    users: Schema.Array(UserSchema).annotate({ description: 'List of users' }),
    members: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MemberSchema)).annotate({ description: 'List of members' }),
    ),
  }),
]).annotate({ description: 'Bulk Message Response' })

export type BulkMessageResponse = Schema.Schema.Type<typeof BulkMessageResponseSchema>

export const MessageSortSchema = Schema.Union([
  Schema.Literal('Relevance').annotate({ description: 'Sort by the most relevant messages' }),
  Schema.Literal('Latest').annotate({ description: 'Sort by the newest messages first' }),
  Schema.Literal('Oldest').annotate({ description: 'Sort by the oldest messages first' }),
]).annotate({ description: 'Message Sort\n\nSort used for retrieving messages' })

export type MessageSort = Schema.Schema.Type<typeof MessageSortSchema>

export const DataMessageSearchSchema = Schema.Struct({
  query: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    ).annotate({
      description:
        'Full-text search query\n\nSee [MongoDB documentation](https://docs.mongodb.com/manual/text-search/#-text-operator) for more information.',
    }),
  ),
  pinned: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether to only search for pinned messages, cannot be sent with `query`.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(100n),
        ),
    ).annotate({ description: 'Maximum number of messages to fetch' }),
  ),
  before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ),
    ).annotate({ description: 'Message id before which messages should be fetched' }),
  ),
  after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ),
    ).annotate({ description: 'Message id after which messages should be fetched' }),
  ),
  sort: MessageSortSchema.pipe(Schema.withDecodingDefault(Effect.succeed('Relevance'))).annotate({
    description: 'Message sort direction\n\nBy default, it will be sorted by latest.',
  }),
  include_users: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether to include user (and member, if server channel) objects',
    }),
  ),
}).annotate({ description: 'Options for searching for messages' })

export type DataMessageSearch = Schema.Schema.Type<typeof DataMessageSearchSchema>

export const DataEditMessageSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ).annotate({ description: 'New message content' }),
  ),
  embeds: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(SendableEmbedSchema).check(Schema.isMinLength(0), Schema.isMaxLength(10)),
    ).annotate({ description: 'Embeds to include in the message' }),
  ),
}).annotate({ description: 'Changes to make to message' })

export type DataEditMessage = Schema.Schema.Type<typeof DataEditMessageSchema>

export const OptionsBulkDeleteSchema = Schema.Struct({
  ids: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1), Schema.isMaxLength(100))
    .annotate({ description: 'Message IDs' }),
}).annotate({ description: 'Options for bulk deleting messages' })

export type OptionsBulkDelete = Schema.Schema.Type<typeof OptionsBulkDeleteSchema>

export const DataCreateGroupSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({ description: 'Group name' }),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({ description: 'Group description' }),
  ),
  icon: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({ description: 'Group icon' }),
  ),
  users: Schema.Array(Schema.String)
    .check(Schema.isMinLength(0), Schema.isMaxLength(49), Schema.isUnique())
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'Array of user IDs to add to the group\n\nMust be friends with these users.',
    }),
  nsfw: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Whether this group is age-restricted' }),
  ),
}).annotate({ description: 'Create new group' })

export type DataCreateGroup = Schema.Schema.Type<typeof DataCreateGroupSchema>

export const CreateVoiceUserResponseSchema = Schema.Struct({
  token: Schema.String.annotate({ description: 'Token for authenticating with the voice server' }),
  url: Schema.String.annotate({ description: 'Url of the livekit server to connect to' }),
}).annotate({ description: 'Voice server token response' })

export type CreateVoiceUserResponse = Schema.Schema.Type<typeof CreateVoiceUserResponseSchema>

export const DataJoinCallSchema = Schema.Struct({
  node: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Name of the node to join' }),
  ),
  force_disconnect: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether to force disconnect any other existing voice connections\n\nUseful for disconnecting on another device and joining on a new.',
    }),
  ),
  recipients: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'Users which should be notified of the call starting\n\nOnly used when the user is the first one connected.',
    }),
  ),
}).annotate({ description: 'Join a voice channel' })

export type DataJoinCall = Schema.Schema.Type<typeof DataJoinCallSchema>

export const OverrideSchema = Schema.Struct({
  allow: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'Allow bit flags' }),
  deny: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'Disallow bit flags' }),
}).annotate({ description: 'Representation of a single permission override' })

export type Override = Schema.Schema.Type<typeof OverrideSchema>

export const DataSetRolePermissionsSchema = Schema.Struct({
  permissions: OverrideSchema.annotate({ description: 'Allow / deny values to set for this role' }),
}).annotate({ description: 'New role permissions' })

export type DataSetRolePermissions = Schema.Schema.Type<typeof DataSetRolePermissionsSchema>

export const DataDefaultChannelPermissionsSchema = Schema.Union([
  Schema.Struct({
    permissions: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({ description: 'Permission values to set for members in a `Group`' }),
  }),
  Schema.Struct({
    permissions: OverrideSchema.annotate({
      description: 'Allow / deny values to set for members in this server channel',
    }),
  }),
]).annotate({ description: 'New default permissions' })

export type DataDefaultChannelPermissions = Schema.Schema.Type<
  typeof DataDefaultChannelPermissionsSchema
>

export const WebhookSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Webhook Id' }),
  name: Schema.String.annotate({ description: 'The name of the webhook' }),
  avatar: Schema.optionalKey(
    Schema.NullOr(FileSchema).annotate({ description: 'The avatar of the webhook' }),
  ),
  creator_id: Schema.String.annotate({ description: 'User that created this webhook' }),
  channel_id: Schema.String.annotate({ description: 'The channel this webhook belongs to' }),
  permissions: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'The permissions for the webhook' }),
  token: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The private token for the webhook' }),
  ),
}).annotate({ description: 'Webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const CreateWebhookBodySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ),
  avatar: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
}).annotate({ description: 'Information for the webhook' })

export type CreateWebhookBody = Schema.Schema.Type<typeof CreateWebhookBodySchema>

export const CategorySchema = Schema.Struct({
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({ description: 'Unique ID for this category' }),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({ description: 'Title for this category' }),
  channels: Schema.Array(Schema.String).annotate({ description: 'Channels in this category' }),
}).annotate({ description: 'Channel category' })

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const SystemMessageChannelsSchema = Schema.Struct({
  user_joined: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'ID of channel to send user join messages in',
    }),
  ),
  user_left: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'ID of channel to send user left messages in',
    }),
  ),
  user_kicked: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'ID of channel to send user kicked messages in',
    }),
  ),
  user_banned: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'ID of channel to send user banned messages in',
    }),
  ),
}).annotate({ description: 'System message channel assignments' })

export type SystemMessageChannels = Schema.Schema.Type<typeof SystemMessageChannelsSchema>

export const RoleSchema = Schema.Struct({
  _id: Schema.String.annotate({ description: 'Unique Id' }),
  name: Schema.String.annotate({ description: 'Role name' }),
  permissions: OverrideFieldSchema.annotate({ description: 'Permissions available to this role' }),
  colour: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Colour used for this role\n\nThis can be any valid CSS colour',
    }),
  ),
  hoist: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this role should be shown separately on the member sidebar',
    }),
  ),
  rank: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
    .annotate({ description: 'Ranking of this role' }),
  icon: Schema.optionalKey(Schema.NullOr(FileSchema).annotate({ description: 'Role icon' })),
  owner: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Id of the bot that owns this role, if it is a managed role',
    }),
  ),
}).annotate({ description: 'Role' })

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const ServerSchema = Schema.Struct({
  _id: Schema.String.annotate({ description: 'Unique Id' }),
  owner: Schema.String.annotate({ description: 'User id of the owner' }),
  name: Schema.String.annotate({ description: 'Name of the server' }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Description for the server' }),
  ),
  channels: Schema.Array(Schema.String).annotate({ description: 'Channels within this server' }),
  categories: Schema.optionalKey(
    Schema.NullOr(Schema.Array(CategorySchema)).annotate({
      description: 'Categories for this server',
    }),
  ),
  system_messages: Schema.optionalKey(
    Schema.NullOr(SystemMessageChannelsSchema).annotate({
      description: 'Configuration for sending system event messages',
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Record(Schema.String, RoleSchema).annotate({ description: 'Roles for this server' }),
  ),
  default_permissions: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Default set of server and channel permissions' }),
  icon: Schema.optionalKey(Schema.NullOr(FileSchema).annotate({ description: 'Icon attachment' })),
  banner: Schema.optionalKey(
    Schema.NullOr(FileSchema).annotate({ description: 'Banner attachment' }),
  ),
  flags: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Bitfield of server flags',
    }),
  ),
  nsfw: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this server is flagged as not safe for work' }),
  ),
  analytics: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to enable analytics' }),
  ),
  discoverable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this server should be publicly discoverable' }),
  ),
  approximate_member_count: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ description: 'Approximate amount of members in the server' }),
}).annotate({ description: 'Server' })

export type Server = Schema.Schema.Type<typeof ServerSchema>

export const CreateServerLegacyResponseSchema = Schema.Struct({
  server: ServerSchema.annotate({ description: 'Server object' }),
  channels: Schema.Array(ChannelSchema).annotate({ description: 'Default channels' }),
}).annotate({ description: 'Information returned when creating server' })

export type CreateServerLegacyResponse = Schema.Schema.Type<typeof CreateServerLegacyResponseSchema>

export const DataCreateServerSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({ description: 'Server name' }),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({ description: 'Server description' }),
  ),
  nsfw: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether this server is age-restricted',
    }),
  ),
}).annotate({ description: 'Information about new server to create' })

export type DataCreateServer = Schema.Schema.Type<typeof DataCreateServerSchema>

export const FetchServerResponseSchema = Schema.Union([
  ServerSchema,
  Schema.Struct({
    channels: Schema.Array(Schema.String).annotate({ description: 'Channels within this server' }),
    _id: Schema.String.annotate({ description: 'Unique Id' }),
    owner: Schema.String.annotate({ description: 'User id of the owner' }),
    name: Schema.String.annotate({ description: 'Name of the server' }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Description for the server' }),
    ),
    categories: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CategorySchema)).annotate({
        description: 'Categories for this server',
      }),
    ),
    system_messages: Schema.optionalKey(
      Schema.NullOr(SystemMessageChannelsSchema).annotate({
        description: 'Configuration for sending system event messages',
      }),
    ),
    roles: Schema.optionalKey(
      Schema.Record(Schema.String, RoleSchema).annotate({ description: 'Roles for this server' }),
    ),
    default_permissions: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Default set of server and channel permissions' }),
    icon: Schema.optionalKey(
      Schema.NullOr(FileSchema).annotate({ description: 'Icon attachment' }),
    ),
    banner: Schema.optionalKey(
      Schema.NullOr(FileSchema).annotate({ description: 'Banner attachment' }),
    ),
    flags: Schema.optionalKey(
      Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Bitfield of server flags',
      }),
    ),
    nsfw: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether this server is flagged as not safe for work',
      }),
    ),
    analytics: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether to enable analytics' }),
    ),
    discoverable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether this server should be publicly discoverable',
      }),
    ),
    approximate_member_count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ).annotate({ description: 'Approximate amount of members in the server' }),
  }).annotate({ description: 'Server' }),
]).annotate({ description: 'Fetch server information' })

export type FetchServerResponse = Schema.Schema.Type<typeof FetchServerResponseSchema>

export const FieldsServerSchema = Schema.Literals([
  'Description',
  'Categories',
  'SystemMessages',
  'Icon',
  'Banner',
]).annotate({ description: 'Optional fields on server object' })

export type FieldsServer = Schema.Schema.Type<typeof FieldsServerSchema>

export const DataEditServerSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ).annotate({ description: 'Server name' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({ description: 'Server description' }),
  ),
  icon: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Attachment Id for icon' }),
  ),
  banner: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Attachment Id for banner' }),
  ),
  categories: Schema.optionalKey(
    Schema.NullOr(Schema.Array(CategorySchema)).annotate({
      description: 'Category structure for server',
    }),
  ),
  system_messages: Schema.optionalKey(
    Schema.NullOr(SystemMessageChannelsSchema).annotate({
      description: 'System message configuration',
    }),
  ),
  flags: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Bitfield of server flags',
    }),
  ),
  discoverable: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether this server is public and should show up on [Revolt Discover](https://rvlt.gg)',
    }),
  ),
  analytics: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether analytics should be collected for this server\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
    }),
  ),
  owner: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'User id of the new owner' }),
  ),
  remove: Schema.Array(FieldsServerSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Fields to remove from server object' }),
}).annotate({ description: 'New server information' })

export type DataEditServer = Schema.Schema.Type<typeof DataEditServerSchema>

export const LegacyServerChannelTypeSchema = Schema.Union([
  Schema.Literal('Text').annotate({ description: 'Text Channel' }),
  Schema.Literal('Voice').annotate({ description: 'Voice Channel' }),
]).annotate({ description: 'Server Channel Type' })

export type LegacyServerChannelType = Schema.Schema.Type<typeof LegacyServerChannelTypeSchema>

export const DataCreateServerChannelSchema = Schema.Struct({
  type: LegacyServerChannelTypeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('Text')),
  ).annotate({ description: 'Channel type' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({ description: 'Channel name' }),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({ description: 'Channel description' }),
  ),
  nsfw: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether this channel is age restricted',
    }),
  ),
  voice: Schema.optionalKey(
    Schema.NullOr(VoiceInformationSchema).annotate({
      description: 'Voice Information for when this channel is also a voice channel',
    }),
  ),
}).annotate({ description: 'Create new server channel' })

export type DataCreateServerChannel = Schema.Schema.Type<typeof DataCreateServerChannelSchema>

export const AllMemberResponseSchema = Schema.Struct({
  members: Schema.Array(MemberSchema).annotate({ description: 'List of members' }),
  users: Schema.Array(UserSchema).annotate({ description: 'List of users' }),
}).annotate({ description: 'Response with all members' })

export type AllMemberResponse = Schema.Schema.Type<typeof AllMemberResponseSchema>

export const MemberResponseSchema = Schema.Union([
  MemberSchema,
  Schema.Struct({ member: MemberSchema, roles: Schema.Record(Schema.String, RoleSchema) }),
]).annotate({ description: 'Member response' })

export type MemberResponse = Schema.Schema.Type<typeof MemberResponseSchema>

export const FieldsMemberSchema = Schema.Literals([
  'Nickname',
  'Pronouns',
  'Avatar',
  'Roles',
  'Timeout',
  'CanReceive',
  'CanPublish',
  'JoinedAt',
  'VoiceChannel',
]).annotate({ description: 'Optional fields on server member object' })

export type FieldsMember = Schema.Schema.Type<typeof FieldsMemberSchema>

export const DataMemberEditSchema = Schema.Struct({
  nickname: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ).annotate({ description: 'Member nickname' }),
  ),
  pronouns: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 24, {
          expected: 'a string of at most 24 characters',
        }),
      ),
    ).annotate({ description: 'Member pronouns' }),
  ),
  avatar: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Attachment Id to set for avatar' }),
  ),
  roles: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({ description: 'Array of role ids' }),
  ),
  timeout: Schema.optionalKey(
    Schema.NullOr(ISO8601TimestampSchema).annotate({
      description: 'Timestamp this member is timed out until',
    }),
  ),
  can_publish: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'server-wide voice muted' }),
  ),
  can_receive: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'server-wide voice deafened' }),
  ),
  voice_channel: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'voice channel to move to if already in a voice channel',
    }),
  ),
  remove: Schema.Array(FieldsMemberSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Fields to remove from channel object' }),
}).annotate({ description: 'New member information' })

export type DataMemberEdit = Schema.Schema.Type<typeof DataMemberEditSchema>

export const MemberQueryResponseSchema = Schema.Struct({
  members: Schema.Array(MemberSchema).annotate({ description: 'List of members' }),
  users: Schema.Array(UserSchema).annotate({ description: 'List of users' }),
})

export type MemberQueryResponse = Schema.Schema.Type<typeof MemberQueryResponseSchema>

export const ServerBanSchema = Schema.Struct({
  _id: MemberCompositeKeySchema.annotate({ description: 'Unique member id' }),
  reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Reason for ban creation' }),
  ),
}).annotate({ description: 'Server Ban' })

export type ServerBan = Schema.Schema.Type<typeof ServerBanSchema>

export const DataBanCreateSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({ description: 'Ban reason' }),
  ),
  delete_message_seconds: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(604800n),
        ),
    ).annotate({ description: 'Messages to delete in seconds' }),
  ),
}).annotate({ description: 'Information for new server ban' })

export type DataBanCreate = Schema.Schema.Type<typeof DataBanCreateSchema>

export const BannedUserSchema = Schema.Struct({
  _id: Schema.String.annotate({ description: 'Id of the banned user' }),
  username: Schema.String.annotate({ description: 'Username of the banned user' }),
  discriminator: Schema.String.annotate({ description: 'Discriminator of the banned user' }),
  avatar: Schema.optionalKey(
    Schema.NullOr(FileSchema).annotate({ description: 'Avatar of the banned user' }),
  ),
}).annotate({ description: 'Just enough information to list a ban' })

export type BannedUser = Schema.Schema.Type<typeof BannedUserSchema>

export const BanListResultSchema = Schema.Struct({
  users: Schema.Array(BannedUserSchema).annotate({ description: 'Users objects' }),
  bans: Schema.Array(ServerBanSchema).annotate({ description: 'Ban objects' }),
}).annotate({ description: 'Ban list result' })

export type BanListResult = Schema.Schema.Type<typeof BanListResultSchema>

export const NewRoleResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Id of the role' }),
  role: RoleSchema.annotate({ description: 'New role' }),
}).annotate({ description: 'Response after creating new role' })

export type NewRoleResponse = Schema.Schema.Type<typeof NewRoleResponseSchema>

export const DataCreateRoleSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({ description: 'Role name' }),
  rank: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'Ranking position\n\nSmaller values take priority.\n\n**Removed** - no effect, use the edit server role positions route',
    }),
  ),
}).annotate({ description: 'Information about new role to create' })

export type DataCreateRole = Schema.Schema.Type<typeof DataCreateRoleSchema>

export const FieldsRoleSchema = Schema.Literals(['Colour', 'Icon']).annotate({
  description: 'Optional fields on server object',
})

export type FieldsRole = Schema.Schema.Type<typeof FieldsRoleSchema>

export const DataEditRoleSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ).annotate({ description: 'Role name' }),
  ),
  colour: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({ description: 'Role colour' }),
  ),
  hoist: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether this role should be displayed separately',
    }),
  ),
  rank: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'Ranking position\n\n**Removed** - no effect, use the edit server role positions route',
    }),
  ),
  icon: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({ description: 'Role icon\n\nProvide an Autumn attachment Id.' }),
  ),
  remove: Schema.Array(FieldsRoleSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Fields to remove from role object' }),
}).annotate({ description: 'New role information' })

export type DataEditRole = Schema.Schema.Type<typeof DataEditRoleSchema>

export const DataSetServerRolePermissionSchema = Schema.Struct({
  permissions: OverrideSchema.annotate({
    description: 'Allow / deny values for the role in this server.',
  }),
}).annotate({ description: 'New role permissions' })

export type DataSetServerRolePermission = Schema.Schema.Type<
  typeof DataSetServerRolePermissionSchema
>

export const DataPermissionsValueSchema = Schema.Struct({
  permissions: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
}).annotate({ description: 'Data permissions Value - contains allow' })

export type DataPermissionsValue = Schema.Schema.Type<typeof DataPermissionsValueSchema>

export const EmojiParentSchema = Schema.Union([
  Schema.Struct({ type: Schema.Literal('Server'), id: Schema.String }),
  Schema.Struct({ type: Schema.Literal('Detached') }),
]).annotate({ description: 'Parent Id of the emoji' })

export type EmojiParent = Schema.Schema.Type<typeof EmojiParentSchema>

export const EmojiSchema = Schema.Struct({
  _id: Schema.String.annotate({ description: 'Unique Id' }),
  parent: EmojiParentSchema.annotate({ description: 'What owns this emoji' }),
  creator_id: Schema.String.annotate({ description: 'Uploader user id' }),
  name: Schema.String.annotate({ description: 'Emoji name' }),
  animated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the emoji is animated' }),
  ),
  nsfw: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the emoji is marked as nsfw' }),
  ),
}).annotate({ description: 'Emoji' })

export type Emoji = Schema.Schema.Type<typeof EmojiSchema>

export const DataEditRoleRanksSchema = Schema.Struct({
  ranks: Schema.Array(Schema.String),
}).annotate({ description: 'New role positions' })

export type DataEditRoleRanks = Schema.Schema.Type<typeof DataEditRoleRanksSchema>

export const PartialChannelSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  owner: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  icon: Schema.optionalKey(Schema.NullOr(FileSchema)),
  nsfw: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  permissions: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  role_permissions: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, OverrideFieldSchema)),
  ),
  default_permissions: Schema.optionalKey(Schema.NullOr(OverrideFieldSchema)),
  last_message_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  voice: Schema.optionalKey(Schema.NullOr(VoiceInformationSchema)),
  slowmode: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ),
  ),
}).annotate({ description: 'Partial representation of a channel' })

export type PartialChannel = Schema.Schema.Type<typeof PartialChannelSchema>

export const PartialMemberSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(MemberCompositeKeySchema)),
  joined_at: Schema.optionalKey(Schema.NullOr(ISO8601TimestampSchema)),
  nickname: Schema.optionalKey(Schema.NullOr(Schema.String)),
  pronouns: Schema.optionalKey(Schema.NullOr(Schema.String)),
  avatar: Schema.optionalKey(Schema.NullOr(FileSchema)),
  roles: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  timeout: Schema.optionalKey(Schema.NullOr(ISO8601TimestampSchema)),
  can_publish: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  can_receive: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
})

export type PartialMember = Schema.Schema.Type<typeof PartialMemberSchema>

export const PartialServerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  owner: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  channels: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  categories: Schema.optionalKey(Schema.NullOr(Schema.Array(CategorySchema))),
  system_messages: Schema.optionalKey(Schema.NullOr(SystemMessageChannelsSchema)),
  roles: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, RoleSchema))),
  default_permissions: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  icon: Schema.optionalKey(Schema.NullOr(FileSchema)),
  banner: Schema.optionalKey(Schema.NullOr(FileSchema)),
  flags: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  nsfw: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  analytics: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  discoverable: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  approximate_member_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
})

export type PartialServer = Schema.Schema.Type<typeof PartialServerSchema>

export const PartialRoleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  permissions: Schema.optionalKey(Schema.NullOr(OverrideFieldSchema)),
  colour: Schema.optionalKey(Schema.NullOr(Schema.String)),
  hoist: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  rank: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  icon: Schema.optionalKey(Schema.NullOr(FileSchema)),
  owner: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type PartialRole = Schema.Schema.Type<typeof PartialRoleSchema>

export const PartialEmojiSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ description: 'Partial emoji representation' })

export type PartialEmoji = Schema.Schema.Type<typeof PartialEmojiSchema>

export const AuditLogEntryActionSchema = Schema.Union([
  Schema.Struct({
    type: Schema.Literal('MessageDelete'),
    author: Schema.String,
    channel: Schema.String,
  }),
  Schema.Struct({
    type: Schema.Literal('MessageBulkDelete'),
    channel: Schema.String,
    count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  }),
  Schema.Struct({
    type: Schema.Literal('MessagePin'),
    message: Schema.String,
    author: Schema.String,
    channel: Schema.String,
  }),
  Schema.Struct({
    type: Schema.Literal('MessageUnpin'),
    message: Schema.String,
    author: Schema.String,
    channel: Schema.String,
  }),
  Schema.Struct({ type: Schema.Literal('BanCreate'), user: Schema.String }),
  Schema.Struct({ type: Schema.Literal('BanDelete'), user: Schema.String }),
  Schema.Struct({
    type: Schema.Literal('ChannelCreate'),
    channel: Schema.String,
    name: Schema.String,
  }),
  Schema.Struct({
    type: Schema.Literal('ChannelEdit'),
    channel: Schema.String,
    before: PartialChannelSchema,
    after: PartialChannelSchema,
  }),
  Schema.Struct({
    type: Schema.Literal('ChannelRolePermissionsEdit'),
    channel: Schema.String,
    role: Schema.String,
    permissions: OverrideSchema,
  }),
  Schema.Struct({
    type: Schema.Literal('ChannelDelete'),
    channel: Schema.String,
    name: Schema.String,
  }),
  Schema.Struct({
    type: Schema.Literal('MemberEdit'),
    user: Schema.String,
    before: PartialMemberSchema,
    after: PartialMemberSchema,
  }),
  Schema.Struct({ type: Schema.Literal('MemberKick'), user: Schema.String }),
  Schema.Struct({
    type: Schema.Literal('ServerEdit'),
    before: PartialServerSchema,
    after: PartialServerSchema,
  }),
  Schema.Struct({
    type: Schema.Literal('RoleEdit'),
    role: Schema.String,
    before: PartialRoleSchema,
    after: PartialRoleSchema,
  }),
  Schema.Struct({ type: Schema.Literal('RoleCreate'), role: Schema.String, name: Schema.String }),
  Schema.Struct({ type: Schema.Literal('RoleDelete'), role: Schema.String, name: Schema.String }),
  Schema.Struct({
    type: Schema.Literal('RolesReorder'),
    before: Schema.Array(Schema.String),
    after: Schema.Array(Schema.String),
  }),
  Schema.Struct({
    type: Schema.Literal('InviteCreate'),
    invite: Schema.String,
    channel: Schema.String,
  }),
  Schema.Struct({
    type: Schema.Literal('InviteDelete'),
    invite: Schema.String,
    channel: Schema.String,
  }),
  Schema.Struct({
    type: Schema.Literal('WebhookCreate'),
    webhook: Schema.String,
    name: Schema.String,
    channel: Schema.String,
  }),
  Schema.Struct({
    type: Schema.Literal('WebhookDelete'),
    webhook: Schema.String,
    name: Schema.String,
    channel: Schema.String,
  }),
  Schema.Struct({ type: Schema.Literal('EmojiCreate'), emoji: Schema.String, name: Schema.String }),
  Schema.Struct({
    type: Schema.Literal('EmojiUpdate'),
    emoji: Schema.String,
    before: PartialEmojiSchema,
    after: PartialEmojiSchema,
  }),
  Schema.Struct({ type: Schema.Literal('EmojiDelete'), emoji: Schema.String, name: Schema.String }),
]).annotate({ description: 'Indivual action stored on the audit log' })

export type AuditLogEntryAction = Schema.Schema.Type<typeof AuditLogEntryActionSchema>

export const AuditLogEntrySchema = Schema.Struct({
  _id: Schema.String.annotate({ description: 'Unique ID' }),
  server: Schema.String.annotate({ description: 'The server the entry happened in' }),
  reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'User provided reason' }),
  ),
  user: Schema.String.annotate({ description: 'User who ran the action' }),
  target: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'User this action is targetting' }),
  ),
  action: AuditLogEntryActionSchema.annotate({ description: 'The action ran' }),
}).annotate({ description: 'Audit log entry' })

export type AuditLogEntry = Schema.Schema.Type<typeof AuditLogEntrySchema>

export const AuditLogQueryResponseSchema = Schema.Struct({
  audit_logs: Schema.Array(AuditLogEntrySchema).annotate({ description: 'List of audit logs' }),
  users: Schema.Array(UserSchema).annotate({ description: 'List of users' }),
  members: Schema.Array(MemberSchema).annotate({ description: 'List of members' }),
}).annotate({ description: 'Response containing the audit log entries and the users involved' })

export type AuditLogQueryResponse = Schema.Schema.Type<typeof AuditLogQueryResponseSchema>

export const InviteResponseSchema = Schema.Union([
  Schema.Struct({
    type: Schema.Literal('Server'),
    code: Schema.String.annotate({ description: 'Invite code' }),
    server_id: Schema.String.annotate({ description: 'Id of the server' }),
    server_name: Schema.String.annotate({ description: 'Name of the server' }),
    server_icon: Schema.optionalKey(
      Schema.NullOr(FileSchema).annotate({ description: 'Attachment for server icon' }),
    ),
    server_banner: Schema.optionalKey(
      Schema.NullOr(FileSchema).annotate({ description: 'Attachment for server banner' }),
    ),
    server_flags: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Enum of server flags',
      }),
    ),
    channel_id: Schema.String.annotate({ description: 'Id of server channel' }),
    channel_name: Schema.String.annotate({ description: 'Name of server channel' }),
    channel_description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Description of server channel' }),
    ),
    user_name: Schema.String.annotate({ description: 'Name of user who created the invite' }),
    user_avatar: Schema.optionalKey(
      Schema.NullOr(FileSchema).annotate({
        description: 'Avatar of the user who created the invite',
      }),
    ),
    member_count: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Number of members in this server' }),
  }).annotate({ description: 'Server channel invite' }),
  Schema.Struct({
    type: Schema.Literal('Group'),
    code: Schema.String.annotate({ description: 'Invite code' }),
    channel_id: Schema.String.annotate({ description: 'Id of group channel' }),
    channel_name: Schema.String.annotate({ description: 'Name of group channel' }),
    channel_description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Description of group channel' }),
    ),
    user_name: Schema.String.annotate({ description: 'Name of user who created the invite' }),
    user_avatar: Schema.optionalKey(
      Schema.NullOr(FileSchema).annotate({
        description: 'Avatar of the user who created the invite',
      }),
    ),
  }).annotate({ description: 'Group channel invite' }),
]).annotate({ description: 'Public invite response' })

export type InviteResponse = Schema.Schema.Type<typeof InviteResponseSchema>

export const InviteJoinResponseSchema = Schema.Union([
  Schema.Struct({
    type: Schema.Literal('Server'),
    channels: Schema.Array(ChannelSchema).annotate({ description: 'Channels in the server' }),
    server: ServerSchema.annotate({ description: 'Server we are joining' }),
  }),
  Schema.Struct({
    type: Schema.Literal('Group'),
    channel: ChannelSchema.annotate({ description: 'Group channel we are joining' }),
    users: Schema.Array(UserSchema).annotate({ description: 'Members of this group' }),
  }),
]).annotate({ description: 'Invite join response' })

export type InviteJoinResponse = Schema.Schema.Type<typeof InviteJoinResponseSchema>

export const DataCreateEmojiSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^[a-z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({ description: 'Server name' }),
  parent: EmojiParentSchema.annotate({ description: 'Parent information' }),
  nsfw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the emoji is mature',
  }),
}).annotate({ description: 'Create a new emoji' })

export type DataCreateEmoji = Schema.Schema.Type<typeof DataCreateEmojiSchema>

export const DataEditEmojiSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-z0-9_]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ).annotate({ description: 'Emoji name' }),
  ),
}).annotate({ description: 'Edit emoji information' })

export type DataEditEmoji = Schema.Schema.Type<typeof DataEditEmojiSchema>

export const ContentReportReasonSchema = Schema.Union([
  Schema.Literal('NoneSpecified').annotate({ description: 'No reason has been specified' }),
  Schema.Literal('Illegal').annotate({ description: 'Illegal content catch-all reason' }),
  Schema.Literal('IllegalGoods').annotate({
    description: 'Selling or facilitating use of drugs or other illegal goods',
  }),
  Schema.Literal('IllegalExtortion').annotate({ description: 'Extortion or blackmail' }),
  Schema.Literal('IllegalPornography').annotate({ description: 'Revenge or child pornography' }),
  Schema.Literal('IllegalHacking').annotate({ description: 'Illegal hacking activity' }),
  Schema.Literal('ExtremeViolence').annotate({
    description:
      'Extreme violence, gore, or animal cruelty With exception to violence potrayed in media / creative arts',
  }),
  Schema.Literal('PromotesHarm').annotate({
    description: 'Content that promotes harm to others / self',
  }),
  Schema.Literal('UnsolicitedSpam').annotate({ description: 'Unsolicited advertisements' }),
  Schema.Literal('Raid').annotate({ description: 'This is a raid' }),
  Schema.Literal('SpamAbuse').annotate({ description: 'Spam or platform abuse' }),
  Schema.Literal('ScamsFraud').annotate({ description: 'Scams or fraud' }),
  Schema.Literal('Malware').annotate({ description: 'Distribution of malware or malicious links' }),
  Schema.Literal('Harassment').annotate({
    description: 'Harassment or abuse targeted at another user',
  }),
]).annotate({ description: 'Reason for reporting content (message or server)' })

export type ContentReportReason = Schema.Schema.Type<typeof ContentReportReasonSchema>

export const UserReportReasonSchema = Schema.Union([
  Schema.Literal('NoneSpecified').annotate({ description: 'No reason has been specified' }),
  Schema.Literal('UnsolicitedSpam').annotate({ description: 'Unsolicited advertisements' }),
  Schema.Literal('SpamAbuse').annotate({
    description: 'User is sending spam or otherwise abusing the platform',
  }),
  Schema.Literal('InappropriateProfile').annotate({
    description: "User's profile contains inappropriate content for a general audience",
  }),
  Schema.Literal('Impersonation').annotate({ description: 'User is impersonating another user' }),
  Schema.Literal('BanEvasion').annotate({ description: 'User is evading a ban' }),
  Schema.Literal('Underage').annotate({
    description: 'User is not of minimum age to use the platform',
  }),
]).annotate({ description: 'Reason for reporting a user' })

export type UserReportReason = Schema.Schema.Type<typeof UserReportReasonSchema>

export const ReportedContentSchema = Schema.Union([
  Schema.Struct({
    type: Schema.Literal('Message'),
    id: Schema.String.annotate({ description: 'ID of the message' }),
    report_reason: ContentReportReasonSchema.annotate({
      description: 'Reason for reporting message',
    }),
  }).annotate({ description: 'Report a message' }),
  Schema.Struct({
    type: Schema.Literal('Server'),
    id: Schema.String.annotate({ description: 'ID of the server' }),
    report_reason: ContentReportReasonSchema.annotate({
      description: 'Reason for reporting server',
    }),
  }).annotate({ description: 'Report a server' }),
  Schema.Struct({
    type: Schema.Literal('User'),
    id: Schema.String.annotate({ description: 'ID of the user' }),
    report_reason: UserReportReasonSchema.annotate({ description: 'Reason for reporting a user' }),
    message_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Message context' }),
    ),
  }).annotate({ description: 'Report a user' }),
]).annotate({ description: 'The content being reported' })

export type ReportedContent = Schema.Schema.Type<typeof ReportedContentSchema>

export const DataReportContentSchema = Schema.Struct({
  content: ReportedContentSchema.annotate({ description: 'Content being reported' }),
  additional_context: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({ description: 'Additional report description' }),
})

export type DataReportContent = Schema.Schema.Type<typeof DataReportContentSchema>

export const DataCreateAccountSchema = Schema.Struct({
  email: Schema.String.annotate({ description: 'Valid email address' }),
  password: Schema.String.annotate({ description: 'Password' }),
  invite: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Invite code' })),
  captcha: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Captcha verification code' }),
  ),
})

export type DataCreateAccount = Schema.Schema.Type<typeof DataCreateAccountSchema>

export const DataResendVerificationSchema = Schema.Struct({
  email: Schema.String.annotate({ description: 'Email associated with the account' }),
  captcha: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Captcha verification code' }),
  ),
})

export type DataResendVerification = Schema.Schema.Type<typeof DataResendVerificationSchema>

export const DataAccountDeletionSchema = Schema.Struct({
  token: Schema.String.annotate({ description: 'Deletion token' }),
})

export type DataAccountDeletion = Schema.Schema.Type<typeof DataAccountDeletionSchema>

export const AccountInfoSchema = Schema.Struct({ _id: Schema.String, email: Schema.String })

export type AccountInfo = Schema.Schema.Type<typeof AccountInfoSchema>

export const DataChangePasswordSchema = Schema.Struct({
  password: Schema.String.annotate({ description: 'New password' }),
  current_password: Schema.String.annotate({ description: 'Current password' }),
})

export type DataChangePassword = Schema.Schema.Type<typeof DataChangePasswordSchema>

export const DataChangeEmailSchema = Schema.Struct({
  email: Schema.String.annotate({ description: 'Valid email address' }),
  current_password: Schema.String.annotate({ description: 'Current password' }),
})

export type DataChangeEmail = Schema.Schema.Type<typeof DataChangeEmailSchema>

export const MFATicketSchema = Schema.Struct({
  _id: Schema.String.annotate({ description: 'Unique Id' }),
  account_id: Schema.String.annotate({ description: 'Account Id' }),
  token: Schema.String.annotate({ description: 'Unique Token' }),
  validated: Schema.Boolean.annotate({
    description: 'Whether this ticket has been validated (can be used for account actions)',
  }),
  authorised: Schema.Boolean.annotate({
    description: 'Whether this ticket is authorised (can be used to log a user in)',
  }),
  last_totp_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'TOTP code at time of ticket creation' }),
  ),
})

export type MFATicket = Schema.Schema.Type<typeof MFATicketSchema>

export const ResponseVerifySchema = Schema.Union([
  Schema.Null,
  Schema.Struct({
    ticket: MFATicketSchema.annotate({
      description: 'Authorised MFA ticket, can be used to log in',
    }),
  }),
])

export type ResponseVerify = Schema.Schema.Type<typeof ResponseVerifySchema>

export const DataPasswordResetSchema = Schema.Struct({
  token: Schema.String.annotate({ description: 'Reset token' }),
  password: Schema.String.annotate({ description: 'New password' }),
  remove_sessions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether to logout all sessions',
  }),
})

export type DataPasswordReset = Schema.Schema.Type<typeof DataPasswordResetSchema>

export const DataSendPasswordResetSchema = Schema.Struct({
  email: Schema.String.annotate({ description: 'Email associated with the account' }),
  captcha: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Captcha verification code' }),
  ),
})

export type DataSendPasswordReset = Schema.Schema.Type<typeof DataSendPasswordResetSchema>

export const WebPushSubscriptionSchema = Schema.Struct({
  endpoint: Schema.String,
  p256dh: Schema.String,
  auth: Schema.String,
}).annotate({ description: 'Web Push subscription' })

export type WebPushSubscription = Schema.Schema.Type<typeof WebPushSubscriptionSchema>

export const MFAMethodSchema = Schema.Literals(['Password', 'Recovery', 'Totp'])

export type MFAMethod = Schema.Schema.Type<typeof MFAMethodSchema>

export const ResponseLoginSchema = Schema.Union([
  Schema.Struct({
    result: Schema.Literal('Success'),
    _id: Schema.String.annotate({ description: 'Unique Id' }),
    user_id: Schema.String.annotate({ description: 'User Id' }),
    token: Schema.String.annotate({ description: 'Session token' }),
    name: Schema.String.annotate({ description: 'Display name' }),
    last_seen: ISO8601TimestampSchema.annotate({
      description: 'When the session was last logged in',
    }),
    origin: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Where the session is originating from',
      }),
    ),
    subscription: Schema.optionalKey(
      Schema.NullOr(WebPushSubscriptionSchema).annotate({ description: 'Web Push subscription' }),
    ),
  }),
  Schema.Struct({
    result: Schema.Literal('MFA'),
    ticket: Schema.String,
    allowed_methods: Schema.Array(MFAMethodSchema),
  }),
  Schema.Struct({ result: Schema.Literal('Disabled'), user_id: Schema.String }),
])

export type ResponseLogin = Schema.Schema.Type<typeof ResponseLoginSchema>

export const MFAResponseSchema = Schema.Union([
  Schema.Struct({ password: Schema.String }),
  Schema.Struct({ recovery_code: Schema.String }),
  Schema.Struct({ totp_code: Schema.String }),
]).annotate({ description: 'MFA response' })

export type MFAResponse = Schema.Schema.Type<typeof MFAResponseSchema>

export const DataLoginSchema = Schema.Union([
  Schema.Struct({
    email: Schema.String.annotate({ description: 'Email' }),
    password: Schema.String.annotate({ description: 'Password' }),
    friendly_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Friendly name used for the session' }),
    ),
  }),
  Schema.Struct({
    mfa_ticket: Schema.String.annotate({
      description: 'Unvalidated or authorised MFA ticket\n\nUsed to resolve the correct account',
    }),
    mfa_response: Schema.optionalKey(
      Schema.NullOr(MFAResponseSchema).annotate({
        description:
          'Valid MFA response\n\nThis will take precedence over the `password` field where applicable',
      }),
    ),
    friendly_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Friendly name used for the session' }),
    ),
  }),
])

export type DataLogin = Schema.Schema.Type<typeof DataLoginSchema>

export const SessionInfoSchema = Schema.Struct({ _id: Schema.String, name: Schema.String })

export type SessionInfo = Schema.Schema.Type<typeof SessionInfoSchema>

export const DataEditSessionSchema = Schema.Struct({
  friendly_name: Schema.String.annotate({ description: 'Session friendly name' }),
})

export type DataEditSession = Schema.Schema.Type<typeof DataEditSessionSchema>

export const MultiFactorStatusSchema = Schema.Struct({
  email_otp: Schema.optionalKey(Schema.Boolean),
  trusted_handover: Schema.optionalKey(Schema.Boolean),
  email_mfa: Schema.optionalKey(Schema.Boolean),
  totp_mfa: Schema.optionalKey(Schema.Boolean),
  security_key_mfa: Schema.optionalKey(Schema.Boolean),
  recovery_active: Schema.optionalKey(Schema.Boolean),
})

export type MultiFactorStatus = Schema.Schema.Type<typeof MultiFactorStatusSchema>

export const ResponseTotpSecretSchema = Schema.Struct({ secret: Schema.String })

export type ResponseTotpSecret = Schema.Schema.Type<typeof ResponseTotpSecretSchema>

export const DataHelloSchema = Schema.Struct({
  onboarding: Schema.Boolean.annotate({ description: 'Whether onboarding is required' }),
})

export type DataHello = Schema.Schema.Type<typeof DataHelloSchema>

export const DataOnboardSchema = Schema.Struct({
  username: Schema.String.check(
    Schema.isPattern(/^(\p{L}|[\d_.-])+$/u),
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({
    description: 'New username which will be used to identify the user on the platform',
  }),
})

export type DataOnboard = Schema.Schema.Type<typeof DataOnboardSchema>

export const OptionsFetchSettingsSchema = Schema.Struct({
  keys: Schema.Array(Schema.String).annotate({ description: 'Keys to fetch' }),
}).annotate({ description: 'Options for fetching settings' })

export type OptionsFetchSettings = Schema.Schema.Type<typeof OptionsFetchSettingsSchema>

export const ChannelCompositeKeySchema = Schema.Struct({
  channel: Schema.String.annotate({ description: 'Channel Id' }),
  user: Schema.String.annotate({ description: 'User Id' }),
}).annotate({ description: 'Composite primary key consisting of channel and user id' })

export type ChannelCompositeKey = Schema.Schema.Type<typeof ChannelCompositeKeySchema>

export const ChannelUnreadSchema = Schema.Struct({
  _id: ChannelCompositeKeySchema.annotate({
    description: "Composite key pointing to a user's view of a channel",
  }),
  last_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Id of the last message read in this channel by a user',
    }),
  ),
  mentions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of message ids that mention the user',
    }),
  ),
}).annotate({ description: 'Channel Unread' })

export type ChannelUnread = Schema.Schema.Type<typeof ChannelUnreadSchema>

export const FieldsWebhookSchema = Schema.Literal('Avatar').annotate({
  description: 'Optional fields on webhook object',
})

export type FieldsWebhook = Schema.Schema.Type<typeof FieldsWebhookSchema>

export const DataEditWebhookSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ).annotate({ description: 'Webhook name' }),
  ),
  avatar: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({ description: 'Avatar ID' }),
  ),
  permissions: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ).annotate({ description: 'Webhook permissions' }),
  ),
  remove: Schema.Array(FieldsWebhookSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Fields to remove from webhook' }),
}).annotate({ description: 'New webhook information' })

export type DataEditWebhook = Schema.Schema.Type<typeof DataEditWebhookSchema>

export const ResponseWebhookSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Webhook Id' }),
  name: Schema.String.annotate({ description: 'Webhook name' }),
  avatar: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Avatar ID' })),
  channel_id: Schema.String.annotate({ description: 'The channel this webhook belongs to' }),
  permissions: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'The permissions for the webhook' }),
}).annotate({ description: 'Webhook information' })

export type ResponseWebhook = Schema.Schema.Type<typeof ResponseWebhookSchema>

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

export const getHandler = defineHandler({ response: Schema.toStandardSchemaV1(RevoltConfigSchema) })

export const getUsersMeHandler = defineHandler({ response: Schema.toStandardSchemaV1(UserSchema) })

export const getUsersTargetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const patchUsersTargetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  json: Schema.toStandardSchemaV1(DataEditUserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersTargetFlagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(FlagResponseSchema),
})

export const patchUsersMeUsernameHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DataChangeUsernameSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersTargetDefaultAvatarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String })),
})

export const getUsersTargetProfileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(UserProfileSchema),
})

export const getUsersDmsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ChannelSchema)),
})

export const getUsersTargetDmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getUsersTargetMutualHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(MutualResponseSchema),
})

export const putUsersTargetFriendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteUsersTargetFriendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putUsersTargetBlockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteUsersTargetBlockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUsersFriendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DataSendFriendRequestSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postBotsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DataCreateBotSchema),
  response: Schema.toStandardSchemaV1(BotWithUserResponseSchema),
})

export const getBotsTargetInviteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(PublicBotSchema),
})

export const postBotsTargetInviteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      permissions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(InviteBotDestinationSchema),
})

export const getBotsBotIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema })),
  response: Schema.toStandardSchemaV1(FetchBotResponseSchema),
})

export const deleteBotsBotIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema })),
})

export const patchBotsBotIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema })),
  json: Schema.toStandardSchemaV1(DataEditBotSchema),
  response: Schema.toStandardSchemaV1(BotWithUserResponseSchema),
})

export const getBotsMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OwnedBotsResponseSchema),
})

export const getBotsBotIdDiscoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema })),
  response: Schema.toStandardSchemaV1(DiscoverRequestSchema),
})

export const putBotsBotIdDiscoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema })),
})

export const deleteBotsBotIdDiscoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema })),
})

export const putChannelsTargetAckMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, message: IdSchema })),
})

export const getChannelsTargetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const deleteChannelsTargetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      leave_silently: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
          ),
        ).annotate({ description: 'Whether to not send a leave message' }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchChannelsTargetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataEditChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getChannelsTargetMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const postChannelsTargetInvitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataCreateInviteSchema),
  response: Schema.toStandardSchemaV1(InviteSchema),
})

export const getChannelsTargetMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(100n),
              ),
            ),
          ),
        ).annotate({
          description:
            'Maximum number of messages to fetch\n\nFor fetching nearby messages, this is \\`(limit + 2)\\`.',
        }),
      ),
      before: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ),
        ).annotate({ description: 'Message id before which messages should be fetched' }),
      ),
      after: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ),
        ).annotate({ description: 'Message id after which messages should be fetched' }),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.NullOr(MessageSortSchema)),
        ).annotate({ description: 'Message sort direction' }),
      ),
      nearby: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ),
        ).annotate({
          description:
            "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
        }),
      ),
      include_users: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
          ),
        ).annotate({
          description: 'Whether to include user (and member, if server channel) objects',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkMessageResponseSchema),
})

export const postChannelsTargetMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataMessageSendSchema),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const postChannelsTargetSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  json: Schema.toStandardSchemaV1(DataMessageSearchSchema),
  response: Schema.toStandardSchemaV1(BulkMessageResponseSchema),
})

export const postChannelsTargetMessagesMsgPinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
})

export const deleteChannelsTargetMessagesMsgPinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
})

export const getChannelsTargetMessagesMsgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const deleteChannelsTargetMessagesMsgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchChannelsTargetMessagesMsgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
  json: Schema.toStandardSchemaV1(DataEditMessageSchema),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const deleteChannelsTargetMessagesBulkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(OptionsBulkDeleteSchema),
})

export const postChannelsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DataCreateGroupSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const putChannelsGroupIdRecipientsMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group_id: IdSchema, member_id: IdSchema })),
})

export const deleteChannelsGroupIdRecipientsMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group_id: IdSchema, member_id: IdSchema })),
})

export const postChannelsTargetJoinCallHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  json: Schema.toStandardSchemaV1(DataJoinCallSchema),
  response: Schema.toStandardSchemaV1(CreateVoiceUserResponseSchema),
})

export const putChannelsTargetEndRingTargetUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, target_user: IdSchema })),
})

export const putChannelsTargetPermissionsRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, role_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataSetRolePermissionsSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const putChannelsTargetPermissionsDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataDefaultChannelPermissionsSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const putChannelsTargetMessagesMsgReactionsEmojiHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ target: IdSchema, msg: IdSchema, emoji: IdSchema }),
  ),
})

export const deleteChannelsTargetMessagesMsgReactionsEmojiHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ target: IdSchema, msg: IdSchema, emoji: IdSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "Remove a specific user's reaction" }),
      ),
      remove_all: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
          ),
        ).annotate({ description: 'Remove all reactions' }),
      ),
    }),
  ),
})

export const deleteChannelsTargetMessagesMsgReactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
})

export const getChannelsChannelIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_id: IdSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(WebhookSchema)),
})

export const postChannelsChannelIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_id: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateWebhookBodySchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const postServersCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DataCreateServerSchema),
  response: Schema.toStandardSchemaV1(CreateServerLegacyResponseSchema),
})

export const getServersTargetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_channels: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
          ),
        ).annotate({ description: 'Whether to include channels' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FetchServerResponseSchema),
})

export const deleteServersTargetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      leave_silently: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
          ),
        ).annotate({ description: 'Whether to not send a leave message' }),
      ),
    }),
  ),
})

export const patchServersTargetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataEditServerSchema),
  response: Schema.toStandardSchemaV1(ServerSchema),
})

export const putServersTargetAckHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
})

export const postServersServerChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ server: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataCreateServerChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getServersTargetMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      exclude_offline: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
          ),
        ).annotate({ description: 'Whether to exclude offline users' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AllMemberResponseSchema),
})

export const getServersServerIdMembersMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ server_id: IdSchema, member_id: IdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roles: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MemberResponseSchema),
})

export const deleteServersServerIdMembersMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ server_id: IdSchema, member_id: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchServersServerIdMembersMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ server_id: IdSchema, member_id: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataMemberEditSchema),
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const getServersTargetMembersExperimentalQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.annotate({ description: 'String to search for' }),
      experimental_api: Schema.String.check(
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
        .annotate({ description: 'Discourage use of this API' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MemberQueryResponseSchema),
})

export const putServersServerBansTargetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ server: IdSchema, target: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataBanCreateSchema),
  response: Schema.toStandardSchemaV1(ServerBanSchema),
})

export const deleteServersServerBansTargetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ server: IdSchema, target: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
})

export const getServersTargetBansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(BanListResultSchema),
})

export const getServersTargetInvitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(InviteSchema)),
})

export const postServersTargetRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataCreateRoleSchema),
  response: Schema.toStandardSchemaV1(NewRoleResponseSchema),
})

export const getServersTargetRolesRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, role_id: Schema.String })),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const deleteServersTargetRolesRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, role_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchServersTargetRolesRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, role_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataEditRoleSchema),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const putServersTargetPermissionsRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, role_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataSetServerRolePermissionSchema),
  response: Schema.toStandardSchemaV1(ServerSchema),
})

export const putServersTargetPermissionsDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataPermissionsValueSchema),
  response: Schema.toStandardSchemaV1(ServerSchema),
})

export const getServersTargetEmojisHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(EmojiSchema)),
})

export const patchServersTargetRolesRanksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataEditRoleRanksSchema),
  response: Schema.toStandardSchemaV1(ServerSchema),
})

export const getServersTargetAuditLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ),
        ).annotate({ description: 'Filter by who ran the action' }),
      ),
      target: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ),
        ).annotate({ description: 'Filter by who the action is targetting' }),
      ),
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter by the action type' }),
      ),
      before: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ),
        ).annotate({ description: 'Entries before a certain entry id' }),
      ),
      after: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ),
        ).annotate({ description: 'Entries after a certain entry id' }),
      ),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(100n),
              ),
            ),
          ),
        ).annotate({ description: 'Maximum number of entries to fetch' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuditLogQueryResponseSchema),
})

export const getServersServerDiscoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ server: IdSchema })),
  response: Schema.toStandardSchemaV1(DiscoverRequestSchema),
})

export const putServersServerDiscoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ server: IdSchema })),
})

export const deleteServersServerDiscoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ server: IdSchema })),
})

export const getInvitesTargetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(InviteResponseSchema),
})

export const postInvitesTargetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  response: Schema.toStandardSchemaV1(InviteJoinResponseSchema),
})

export const deleteInvitesTargetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
})

export const getCustomEmojiEmojiIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ emoji_id: IdSchema })),
  response: Schema.toStandardSchemaV1(EmojiSchema),
})

export const putCustomEmojiEmojiIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ emoji_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataCreateEmojiSchema),
  response: Schema.toStandardSchemaV1(EmojiSchema),
})

export const deleteCustomEmojiEmojiIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ emoji_id: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchCustomEmojiEmojiIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ emoji_id: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataEditEmojiSchema),
  response: Schema.toStandardSchemaV1(EmojiSchema),
})

export const postSafetyReportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DataReportContentSchema),
})

export const postAuthAccountCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DataCreateAccountSchema),
})

export const postAuthAccountReverifyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DataResendVerificationSchema),
})

export const putAuthAccountDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DataAccountDeletionSchema),
})

export const postAuthAccountDeleteHandler = defineHandler({})

export const getAuthAccountIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AccountInfoSchema),
})

export const postAuthAccountDisableHandler = defineHandler({})

export const patchAuthAccountChangePasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DataChangePasswordSchema),
})

export const patchAuthAccountChangeEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DataChangeEmailSchema),
})

export const postAuthAccountVerifyCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseVerifySchema),
})

export const postAuthAccountResetPasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DataSendPasswordResetSchema),
})

export const patchAuthAccountResetPasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DataPasswordResetSchema),
})

export const postAuthSessionLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DataLoginSchema),
  response: Schema.toStandardSchemaV1(ResponseLoginSchema),
})

export const postAuthSessionLogoutHandler = defineHandler({})

export const getAuthSessionAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SessionInfoSchema)),
})

export const deleteAuthSessionAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      revoke_self: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
          ),
        ),
      ),
    }),
  ),
})

export const deleteAuthSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchAuthSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(DataEditSessionSchema),
  response: Schema.toStandardSchemaV1(SessionInfoSchema),
})

export const putAuthMfaTicketHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MFAResponseSchema),
  response: Schema.toStandardSchemaV1(MFATicketSchema),
})

export const getAuthMfaIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MultiFactorStatusSchema),
})

export const postAuthMfaRecoveryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const patchAuthMfaRecoveryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getAuthMfaMethodsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(MFAMethodSchema)),
})

export const putAuthMfaTotpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MFAResponseSchema),
})

export const postAuthMfaTotpHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ResponseTotpSecretSchema),
})

export const deleteAuthMfaTotpHandler = defineHandler({})

export const getOnboardHelloHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DataHelloSchema),
})

export const postOnboardCompleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DataOnboardSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postPolicyAcknowledgeHandler = defineHandler({})

export const postPushSubscribeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WebPushSubscriptionSchema),
})

export const postPushUnsubscribeHandler = defineHandler({})

export const postSyncSettingsFetchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OptionsFetchSettingsSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Record(
      Schema.String,
      Schema.Array(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).check(Schema.isBetweenLength(2, 2)),
    ),
  ),
})

export const postSyncSettingsSetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timestamp: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          ),
        ).annotate({
          description: 'Timestamp of settings change.\n\nUsed to avoid feedback loops.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const getSyncUnreadsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ChannelUnreadSchema)),
})

export const deleteWebhooksWebhookIdTokenMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: IdSchema, token: Schema.String, message_id: IdSchema }),
  ),
})

export const patchWebhooksWebhookIdTokenMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: IdSchema, token: Schema.String, message_id: IdSchema }),
  ),
  json: Schema.toStandardSchemaV1(DataEditMessageSchema),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const getWebhooksWebhookIdTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const postWebhooksWebhookIdTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataMessageSendSchema),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const deleteWebhooksWebhookIdTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })),
})

export const patchWebhooksWebhookIdTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })),
  json: Schema.toStandardSchemaV1(DataEditWebhookSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema })),
  response: Schema.toStandardSchemaV1(ResponseWebhookSchema),
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema })),
  json: Schema.toStandardSchemaV1(DataEditWebhookSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const postWebhooksWebhookIdTokenGithubHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })),
})
