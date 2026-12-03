import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const IdSchema = Type.Integer({ ref: 'id', minimum: 1, examples: [42] })

export type Id = Static<typeof IdSchema>

export const AbusePredefinedReasonsSchema = Type.Array(
  Type.Union([
    Type.Literal('violentOrAbusive'),
    Type.Literal('hatefulOrAbusive'),
    Type.Literal('spamOrMisleading'),
    Type.Literal('privacy'),
    Type.Literal('rights'),
    Type.Literal('serverRules'),
    Type.Literal('thumbnails'),
    Type.Literal('captions'),
  ]),
  { ref: 'AbusePredefinedReasons', examples: [['spamOrMisleading']] },
)

export type AbusePredefinedReasons = Static<typeof AbusePredefinedReasonsSchema>

export const UsernameSchema = Type.String({
  ref: 'username',
  pattern: '/^[a-z0-9._]+$/',
  minLength: 1,
  maxLength: 50,
  description: 'immutable name of the user, used to find or mention its actor',
  examples: ['chocobozzz'],
})

export type Username = Static<typeof UsernameSchema>

export const ActorSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    followersCount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'number of followers of this actor, as seen by this instance',
      }),
    ),
    followingCount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'number of actors subscribed to by this actor, as seen by this instance',
      }),
    ),
    host: Type.Optional(Type.String({ description: 'server on which the actor is resident' })),
    hostRedundancyAllowed: Type.Optional(
      Type.Boolean({ description: "whether this actor's host allows redundancy of its videos" }),
    ),
    id: Type.Optional(IdSchema),
    name: Type.Optional(UsernameSchema),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Actor' },
)

export type Actor = Static<typeof ActorSchema>

export const AccountSchema = Type.Intersect(
  [
    ActorSchema,
    Type.Object({
      description: Type.Optional(
        Type.String({ description: "text or bio displayed on the account's profile" }),
      ),
      displayName: Type.Optional(
        Type.String({
          minLength: 3,
          maxLength: 120,
          description: 'editable name of the account, displayed in its representations',
        }),
      ),
      userId: Type.Optional(Type.Unknown()),
    }),
  ],
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const AbuseStateSetSchema = Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
  ref: 'AbuseStateSet',
  description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
})

export type AbuseStateSet = Static<typeof AbuseStateSetSchema>

export const AbuseStateConstantSchema = Type.Object(
  { id: Type.Optional(AbuseStateSetSchema), label: Type.Optional(Type.String()) },
  { ref: 'AbuseStateConstant' },
)

export type AbuseStateConstant = Static<typeof AbuseStateConstantSchema>

export const VideoInfoSchema = Type.Object(
  {
    id: Type.Optional(Type.Unknown()),
    name: Type.Optional(Type.Unknown()),
    uuid: Type.Optional(Type.Unknown()),
  },
  { ref: 'VideoInfo' },
)

export type VideoInfo = Static<typeof VideoInfoSchema>

export const AbuseSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(IdSchema),
    moderationComment: Type.Optional(
      Type.String({
        minLength: 2,
        maxLength: 3000,
        examples: ['Decided to ban the server since it spams us regularly'],
      }),
    ),
    predefinedReasons: Type.Optional(AbusePredefinedReasonsSchema),
    reason: Type.Optional(
      Type.String({ minLength: 2, maxLength: 3000, examples: ['The video is a spam'] }),
    ),
    reporterAccount: Type.Optional(AccountSchema),
    state: Type.Optional(AbuseStateConstantSchema),
    video: Type.Optional(VideoInfoSchema),
  },
  { ref: 'Abuse' },
)

export type Abuse = Static<typeof AbuseSchema>

export const ActorImageSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    path: Type.Optional(Type.String()),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    width: Type.Optional(Type.Integer()),
  },
  { ref: 'ActorImage' },
)

export type ActorImage = Static<typeof ActorImageSchema>

export const AccountSummarySchema = Type.Object(
  {
    avatars: Type.Optional(Type.Array(ActorImageSchema)),
    displayName: Type.Optional(Type.String()),
    host: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'AccountSummary' },
)

export type AccountSummary = Static<typeof AccountSummarySchema>

export const AbuseMessageSchema = Type.Object(
  {
    account: Type.Optional(AccountSummarySchema),
    byModerator: Type.Optional(Type.Boolean()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(IdSchema),
    message: Type.Optional(Type.String({ minLength: 2, maxLength: 3000 })),
  },
  { ref: 'AbuseMessage' },
)

export type AbuseMessage = Static<typeof AbuseMessageSchema>

export const ActorInfoSchema = Type.Object(
  {
    avatars: Type.Optional(Type.Array(ActorImageSchema)),
    displayName: Type.Optional(Type.String()),
    host: Type.Optional(Type.String()),
    id: Type.Optional(IdSchema),
    name: Type.Optional(Type.String()),
  },
  { ref: 'ActorInfo' },
)

export type ActorInfo = Static<typeof ActorInfoSchema>

export const UserAdminFlagsSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'UserAdminFlags',
  description: 'Admin flags for the user (None = `0`, Bypass video blocklist = `1`)',
  examples: [1],
})

export type UserAdminFlags = Static<typeof UserAdminFlagsSchema>

export const UsernameChannelSchema = Type.String({
  ref: 'usernameChannel',
  pattern: '/^[a-zA-Z0-9\\\\-_.:]+$/',
  minLength: 1,
  maxLength: 50,
  description: 'immutable name of the channel, used to interact with its actor',
  examples: ['framasoft_videos'],
})

export type UsernameChannel = Static<typeof UsernameChannelSchema>

export const PasswordSchema = Type.String({ ref: 'password', minLength: 6, maxLength: 255 })

export type Password = Static<typeof PasswordSchema>

export const UserRoleSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
  ref: 'UserRole',
  description: 'The user role (Admin = `0`, Moderator = `1`, User = `2`)',
  examples: [2],
})

export type UserRole = Static<typeof UserRoleSchema>

export const AddUserSchema = Type.Object(
  {
    adminFlags: Type.Optional(UserAdminFlagsSchema),
    channelName: Type.Optional(UsernameChannelSchema),
    email: Type.String({ format: 'email', description: 'The user email' }),
    password: PasswordSchema,
    role: UserRoleSchema,
    username: UsernameSchema,
    videoQuota: Type.Integer({ description: 'The user video quota in bytes', examples: [-1] }),
    videoQuotaDaily: Type.Integer({
      description: 'The user daily video quota in bytes',
      examples: [-1],
    }),
  },
  { ref: 'AddUser' },
)

export type AddUser = Static<typeof AddUserSchema>

export const AddUserResponseSchema = Type.Object(
  {
    user: Type.Optional(
      Type.Object({
        account: Type.Optional(Type.Object({ id: Type.Optional(IdSchema) })),
        id: Type.Optional(IdSchema),
      }),
    ),
  },
  { ref: 'AddUserResponse' },
)

export type AddUserResponse = Static<typeof AddUserResponseSchema>

export const BlockStatusSchema = Type.Object(
  {
    accounts: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          blockedByServer: Type.Optional(Type.Boolean()),
          blockedByUser: Type.Optional(Type.Boolean()),
        }),
      ),
    ),
    hosts: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          blockedByServer: Type.Optional(Type.Boolean()),
          blockedByUser: Type.Optional(Type.Boolean()),
        }),
      ),
    ),
  },
  { ref: 'BlockStatus' },
)

export type BlockStatus = Static<typeof BlockStatusSchema>

export const VideoCommentSchema = Type.Object(
  {
    account: Type.Optional(AccountSchema),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    deletedAt: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', default: null }), Type.Null()]),
    ),
    id: Type.Optional(IdSchema),
    inReplyToCommentId: Type.Optional(Type.Union([IdSchema, Type.Null()])),
    isDeleted: Type.Optional(Type.Boolean({ default: false })),
    text: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Text of the comment',
        examples: ['This video is wonderful!'],
      }),
    ),
    threadId: Type.Optional(IdSchema),
    totalReplies: Type.Optional(Type.Integer({ minimum: 0 })),
    totalRepliesFromVideoAuthor: Type.Optional(Type.Integer({ minimum: 0 })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    url: Type.Optional(Type.String()),
    videoId: Type.Optional(Type.Unknown()),
  },
  { ref: 'VideoComment' },
)

export type VideoComment = Static<typeof VideoCommentSchema>

export const CommentThreadPostResponseSchema = Type.Object(
  { comment: Type.Optional(VideoCommentSchema) },
  { ref: 'CommentThreadPostResponse' },
)

export type CommentThreadPostResponse = Static<typeof CommentThreadPostResponseSchema>

export const CommentThreadResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(VideoCommentSchema, { maxItems: 100 })),
    total: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'CommentThreadResponse' },
)

export type CommentThreadResponse = Static<typeof CommentThreadResponseSchema>

export const CustomHomepageSchema = Type.Object(
  { content: Type.Optional(Type.String()) },
  { ref: 'CustomHomepage' },
)

export type CustomHomepage = Static<typeof CustomHomepageSchema>

export const FileRedundancyInformationSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    expiresOn: Type.Optional(Type.String({ format: 'date-time' })),
    fileUrl: Type.Optional(Type.String()),
    id: Type.Optional(IdSchema),
    size: Type.Optional(Type.Integer()),
    strategy: Type.Optional(
      Type.Union([
        Type.Literal('manual'),
        Type.Literal('most-views'),
        Type.Literal('trending'),
        Type.Literal('recently-added'),
      ]),
    ),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'FileRedundancyInformation' },
)

export type FileRedundancyInformation = Static<typeof FileRedundancyInformationSchema>

export const FollowSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    follower: Type.Optional(ActorSchema),
    following: Type.Optional(ActorSchema),
    id: Type.Optional(IdSchema),
    score: Type.Optional(
      Type.Number({
        description:
          'score reflecting the reachability of the actor, with steps of `10` and a base score of `1000`.',
      }),
    ),
    state: Type.Optional(Type.Union([Type.Literal('pending'), Type.Literal('accepted')])),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Follow' },
)

export type Follow = Static<typeof FollowSchema>

export const GetMeVideoRatingSchema = Type.Object(
  {
    id: IdSchema,
    rating: Type.Union([Type.Literal('like'), Type.Literal('dislike'), Type.Literal('none')], {
      description: 'Rating of the video',
    }),
  },
  { ref: 'GetMeVideoRating' },
)

export type GetMeVideoRating = Static<typeof GetMeVideoRatingSchema>

export const ImportVideosInChannelCreateSchema = Type.Object(
  {
    externalChannelUrl: Type.String({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
    videoChannelSyncId: Type.Optional(
      Type.Integer({
        description:
          'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
      }),
    ),
  },
  { ref: 'ImportVideosInChannelCreate' },
)

export type ImportVideosInChannelCreate = Static<typeof ImportVideosInChannelCreateSchema>

export const JobSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    data: Type.Optional(Type.Any()),
    error: Type.Optional(Type.Any()),
    finishedOn: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(IdSchema),
    processedOn: Type.Optional(Type.String({ format: 'date-time' })),
    state: Type.Optional(
      Type.Union([
        Type.Literal('active'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('waiting'),
        Type.Literal('delayed'),
      ]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Literal('activitypub-http-unicast'),
        Type.Literal('activitypub-http-broadcast'),
        Type.Literal('activitypub-http-fetcher'),
        Type.Literal('activitypub-follow'),
        Type.Literal('video-file-import'),
        Type.Literal('video-transcoding'),
        Type.Literal('email'),
        Type.Literal('video-import'),
        Type.Literal('videos-views-stats'),
        Type.Literal('activitypub-refresher'),
        Type.Literal('video-redundancy'),
        Type.Literal('video-channel-import'),
      ]),
    ),
  },
  { ref: 'Job' },
)

export type Job = Static<typeof JobSchema>

export const LiveVideoLatencyModeSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'LiveVideoLatencyMode',
    description: 'The live latency mode (Default = `1`, High latency = `2`, Small Latency = `3`)',
  },
)

export type LiveVideoLatencyMode = Static<typeof LiveVideoLatencyModeSchema>

export const LiveVideoResponseSchema = Type.Object(
  {
    latencyMode: Type.Optional(LiveVideoLatencyModeSchema),
    permanentLive: Type.Optional(
      Type.Boolean({ description: 'User can stream multiple times in a permanent live' }),
    ),
    rtmpUrl: Type.Optional(
      Type.String({ description: 'Included in the response if an appropriate token is provided' }),
    ),
    rtmpsUrl: Type.Optional(
      Type.String({ description: 'Included in the response if an appropriate token is provided' }),
    ),
    saveReplay: Type.Optional(Type.Boolean()),
    streamKey: Type.Optional(
      Type.String({
        description:
          'RTMP stream key to use to stream into this live video. Included in the response if an appropriate token is provided',
      }),
    ),
  },
  { ref: 'LiveVideoResponse' },
)

export type LiveVideoResponse = Static<typeof LiveVideoResponseSchema>

export const ShortUUIDSchema = Type.String({
  ref: 'shortUUID',
  description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
  examples: ['2y84q2MQUMWPbiEcxNXMgC'],
})

export type ShortUUID = Static<typeof ShortUUIDSchema>

export const UUIDv4Schema = Type.String({
  ref: 'UUIDv4',
  format: 'uuid',
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
  minLength: 36,
  maxLength: 36,
  examples: ['9c9de5e8-0a1e-484a-b099-e80766180a6d'],
})

export type UUIDv4 = Static<typeof UUIDv4Schema>

export const LiveVideoSessionResponseSchema = Type.Object(
  {
    endDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'End date of the live session' }),
        Type.Null(),
      ]),
    ),
    error: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4), Type.Literal(5)],
          {
            description:
              'Error type if an error occurred during the live session:\n  - `1`: Bad socket health (transcoding is too slow)\n  - `2`: Max duration exceeded\n  - `3`: Quota exceeded\n  - `4`: Quota FFmpeg error\n  - `5`: Video has been blacklisted during the live\n',
          },
        ),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.Integer()),
    replayVideo: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(Type.Number()),
          shortUUID: Type.Optional(ShortUUIDSchema),
          uuid: Type.Optional(UUIDv4Schema),
        },
        { description: 'Video replay information' },
      ),
    ),
    startDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Start date of the live session' }),
    ),
  },
  { ref: 'LiveVideoSessionResponse' },
)

export type LiveVideoSessionResponse = Static<typeof LiveVideoSessionResponseSchema>

export const LiveVideoUpdateSchema = Type.Object(
  {
    latencyMode: Type.Optional(LiveVideoLatencyModeSchema),
    permanentLive: Type.Optional(
      Type.Boolean({ description: 'User can stream multiple times in a permanent live' }),
    ),
    saveReplay: Type.Optional(Type.Boolean()),
  },
  { ref: 'LiveVideoUpdate' },
)

export type LiveVideoUpdate = Static<typeof LiveVideoUpdateSchema>

export const MRSSGroupContentSchema = Type.Object(
  {
    duration: Type.Optional(Type.Integer()),
    fileSize: Type.Optional(Type.Integer()),
    framerate: Type.Optional(Type.Integer()),
    height: Type.Optional(Type.Integer()),
    lang: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'MRSSGroupContent' },
)

export type MRSSGroupContent = Static<typeof MRSSGroupContentSchema>

export const MRSSPeerLinkSchema = Type.Object(
  {
    href: Type.Optional(Type.String()),
    type: Type.Optional(Type.Literal('application/x-bittorrent')),
  },
  { ref: 'MRSSPeerLink' },
)

export type MRSSPeerLink = Static<typeof MRSSPeerLinkSchema>

export const NSFWPolicySchema = Type.Union(
  [Type.Literal('display'), Type.Literal('blur'), Type.Literal('do_not_list')],
  { ref: 'NSFWPolicy' },
)

export type NSFWPolicy = Static<typeof NSFWPolicySchema>

export const NotificationSchema = Type.Object(
  {
    account: Type.Optional(Type.Union([ActorInfoSchema, Type.Null()])),
    actorFollow: Type.Optional(
      Type.Union([
        Type.Object({
          follower: Type.Optional(ActorInfoSchema),
          following: Type.Optional(
            Type.Object({
              displayName: Type.Optional(Type.String()),
              host: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
              type: Type.Optional(
                Type.Union([
                  Type.Literal('account'),
                  Type.Literal('channel'),
                  Type.Literal('instance'),
                ]),
              ),
            }),
          ),
          id: Type.Optional(IdSchema),
          state: Type.Optional(Type.Union([Type.Literal('pending'), Type.Literal('accepted')])),
        }),
        Type.Null(),
      ]),
    ),
    comment: Type.Optional(
      Type.Union([
        Type.Object({
          account: Type.Optional(ActorInfoSchema),
          id: Type.Optional(IdSchema),
          threadId: Type.Optional(Type.Integer()),
          video: Type.Optional(VideoInfoSchema),
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(IdSchema),
    read: Type.Optional(Type.Boolean()),
    type: Type.Optional(
      Type.Integer({
        description:
          'Notification type, following the `UserNotificationType` enum:\n- `1` NEW_VIDEO_FROM_SUBSCRIPTION\n- `2` NEW_COMMENT_ON_MY_VIDEO\n- `3` NEW_ABUSE_FOR_MODERATORS\n- `4` BLACKLIST_ON_MY_VIDEO\n- `5` UNBLACKLIST_ON_MY_VIDEO\n- `6` MY_VIDEO_PUBLISHED\n- `7` MY_VIDEO_IMPORT_SUCCESS\n- `8` MY_VIDEO_IMPORT_ERROR\n- `9` NEW_USER_REGISTRATION\n- `10` NEW_FOLLOW\n- `11` COMMENT_MENTION\n- `12` VIDEO_AUTO_BLACKLIST_FOR_MODERATORS\n- `13` NEW_INSTANCE_FOLLOWER\n- `14` AUTO_INSTANCE_FOLLOWING\n- `15` ABUSE_STATE_CHANGE\n- `16` ABUSE_NEW_MESSAGE\n- `17` NEW_PLUGIN_VERSION\n- `18` NEW_PEERTUBE_VERSION\n',
      }),
    ),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    video: Type.Optional(
      Type.Union([
        Type.Intersect([VideoInfoSchema, Type.Object({ channel: Type.Optional(ActorInfoSchema) })]),
        Type.Null(),
      ]),
    ),
    videoAbuse: Type.Optional(
      Type.Union([
        Type.Object({ id: Type.Optional(IdSchema), video: Type.Optional(VideoInfoSchema) }),
        Type.Null(),
      ]),
    ),
    videoBlacklist: Type.Optional(
      Type.Union([
        Type.Object({ id: Type.Optional(IdSchema), video: Type.Optional(VideoInfoSchema) }),
        Type.Null(),
      ]),
    ),
    videoImport: Type.Optional(
      Type.Union([
        Type.Object({
          id: Type.Optional(IdSchema),
          magnetUri: Type.Optional(Type.Unknown()),
          targetUri: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
          torrentName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          video: Type.Optional(Type.Union([VideoInfoSchema, Type.Null()])),
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const NotificationListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(NotificationSchema, { maxItems: 100 })),
    total: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'NotificationListResponse' },
)

export type NotificationListResponse = Static<typeof NotificationListResponseSchema>

export const NotificationSettingValueSchema = Type.Integer({
  ref: 'NotificationSettingValue',
  description:
    'Notification type. One of the following values, or a sum of multiple values:\n- `0` NONE\n- `1` WEB\n- `2` EMAIL\n',
})

export type NotificationSettingValue = Static<typeof NotificationSettingValueSchema>

export const OAuthClientSchema = Type.Object(
  {
    client_id: Type.Optional(
      Type.String({
        pattern: '/^[a-z0-9]$/',
        minLength: 32,
        maxLength: 32,
        examples: ['v1ikx5hnfop4mdpnci8nsqh93c45rldf'],
      }),
    ),
    client_secret: Type.Optional(
      Type.String({
        pattern: '/^[a-zA-Z0-9]$/',
        minLength: 32,
        maxLength: 32,
        examples: ['AjWiOapPltI6EnsWQwlFarRtLh4u8tDt'],
      }),
    ),
  },
  { ref: 'OAuthClient' },
)

export type OAuthClient = Static<typeof OAuthClientSchema>

export const OAuthTokenPasswordSchema = Type.Intersect(
  [
    OAuthClientSchema,
    Type.Object({
      grant_type: Type.Optional(
        Type.Union([Type.Literal('password'), Type.Literal('refresh_token')], {
          default: 'password',
        }),
      ),
      password: Type.Optional(PasswordSchema),
      username: Type.Optional(UsernameSchema),
    }),
  ],
  { ref: 'OAuthToken-password' },
)

export type OAuthTokenPassword = Static<typeof OAuthTokenPasswordSchema>

export const OAuthTokenRefreshTokenSchema = Type.Intersect(
  [
    OAuthClientSchema,
    Type.Object({
      grant_type: Type.Optional(
        Type.Union([Type.Literal('password'), Type.Literal('refresh_token')], {
          default: 'password',
        }),
      ),
      refresh_token: Type.Optional(
        Type.String({ examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'] }),
      ),
    }),
  ],
  { ref: 'OAuthToken-refresh_token' },
)

export type OAuthTokenRefreshToken = Static<typeof OAuthTokenRefreshTokenSchema>

export const PlaybackMetricCreateSchema = Type.Object(
  {
    downloadedBytesHTTP: Type.Number({
      description: 'How many bytes were downloaded with HTTP since the last metric creation',
    }),
    downloadedBytesP2P: Type.Number({
      description: 'How many bytes were downloaded with P2P since the last metric creation',
    }),
    errors: Type.Number({ description: 'How many errors occured since the last metric creation' }),
    fps: Type.Optional(Type.Number({ description: 'Current player video fps' })),
    playerMode: Type.Union([Type.Literal('p2p-media-loader'), Type.Literal('webtorrent')]),
    resolution: Type.Optional(Type.Number({ description: 'Current player video resolution' })),
    resolutionChanges: Type.Number({
      description: 'How many resolution changes occured since the last metric creation',
    }),
    uploadedBytesP2P: Type.Number({
      description: 'How many bytes were uploaded with P2P since the last metric creation',
    }),
    videoId: Type.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
  },
  { ref: 'PlaybackMetricCreate' },
)

export type PlaybackMetricCreate = Static<typeof PlaybackMetricCreateSchema>

export const VideoCategorySetSchema = Type.Integer({
  ref: 'VideoCategorySet',
  description: 'category id of the video (see [/videos/categories](#operation/getCategories))',
  examples: [15],
})

export type VideoCategorySet = Static<typeof VideoCategorySetSchema>

export const VideoConstantNumberCategorySchema = Type.Object(
  {
    id: Type.Optional(VideoCategorySetSchema),
    label: Type.Optional(Type.String({ examples: ['Science & Technology'] })),
  },
  { ref: 'VideoConstantNumber-Category' },
)

export type VideoConstantNumberCategory = Static<typeof VideoConstantNumberCategorySchema>

export const VideoChannelSummarySchema = Type.Object(
  {
    avatars: Type.Optional(Type.Array(ActorImageSchema)),
    displayName: Type.Optional(Type.String()),
    host: Type.Optional(Type.String()),
    id: Type.Optional(IdSchema),
    name: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'VideoChannelSummary' },
)

export type VideoChannelSummary = Static<typeof VideoChannelSummarySchema>

export const VideoLanguageSetSchema = Type.String({
  ref: 'VideoLanguageSet',
  description: 'language id of the video (see [/videos/languages](#operation/getLanguages))',
  examples: ['en'],
})

export type VideoLanguageSet = Static<typeof VideoLanguageSetSchema>

export const VideoConstantStringLanguageSchema = Type.Object(
  {
    id: Type.Optional(VideoLanguageSetSchema),
    label: Type.Optional(Type.String({ examples: ['English'] })),
  },
  { ref: 'VideoConstantString-Language' },
)

export type VideoConstantStringLanguage = Static<typeof VideoConstantStringLanguageSchema>

export const VideoLicenceSetSchema = Type.Integer({
  ref: 'VideoLicenceSet',
  description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
  examples: [2],
})

export type VideoLicenceSet = Static<typeof VideoLicenceSetSchema>

export const VideoConstantNumberLicenceSchema = Type.Object(
  {
    id: Type.Optional(VideoLicenceSetSchema),
    label: Type.Optional(Type.String({ examples: ['Attribution - Share Alike'] })),
  },
  { ref: 'VideoConstantNumber-Licence' },
)

export type VideoConstantNumberLicence = Static<typeof VideoConstantNumberLicenceSchema>

export const VideoPrivacySetSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'VideoPrivacySet',
    description: 'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
  },
)

export type VideoPrivacySet = Static<typeof VideoPrivacySetSchema>

export const VideoPrivacyConstantSchema = Type.Object(
  { id: Type.Optional(VideoPrivacySetSchema), label: Type.Optional(Type.String()) },
  { ref: 'VideoPrivacyConstant' },
)

export type VideoPrivacyConstant = Static<typeof VideoPrivacyConstantSchema>

export const VideoScheduledUpdateSchema = Type.Object(
  {
    privacy: Type.Optional(VideoPrivacySetSchema),
    updateAt: Type.String({ format: 'date', description: 'When to update the video' }),
  },
  { ref: 'VideoScheduledUpdate' },
)

export type VideoScheduledUpdate = Static<typeof VideoScheduledUpdateSchema>

export const VideoStateConstantSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union(
        [
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
          Type.Literal(5),
          Type.Literal(6),
          Type.Literal(7),
          Type.Literal(8),
          Type.Literal(9),
        ],
        {
          description:
            'The video state:\n- `1`: Published\n- `2`: To transcode\n- `3`: To import\n- `4`: Waiting for live stream\n- `5`: Live ended\n- `6`: To move to an external storage (object storage...)\n- `7`: Transcoding failed\n- `8`: Moving to an external storage failed\n- `9`: To edit using studio edition feature\n',
        },
      ),
    ),
    label: Type.Optional(Type.String()),
  },
  { ref: 'VideoStateConstant' },
)

export type VideoStateConstant = Static<typeof VideoStateConstantSchema>

export const VideoSchema = Type.Object(
  {
    account: Type.Optional(AccountSummarySchema),
    blacklisted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    blacklistedReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    category: Type.Optional(VideoConstantNumberCategorySchema),
    channel: Type.Optional(VideoChannelSummarySchema),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'time at which the video object was first drafted',
        examples: ['2017-10-01T10:52:46.396Z'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 250,
        description:
          'truncated description of the video, written in Markdown.\nResolve `descriptionPath` to get the full description of maximum `10000` characters.\n',
        examples: [
          '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\\r\\n*A decentralized video hosting network, based on fr...\n',
        ],
      }),
    ),
    dislikes: Type.Optional(Type.Integer({ examples: [7] })),
    duration: Type.Optional(
      Type.Integer({ description: 'duration of the video in seconds', examples: [1419] }),
    ),
    embedPath: Type.Optional(
      Type.String({ examples: ['/videos/embed/a65bc12f-9383-462e-81ae-8207e8b434ee'] }),
    ),
    id: Type.Optional(IdSchema),
    isLive: Type.Optional(Type.Boolean()),
    isLocal: Type.Optional(Type.Boolean()),
    language: Type.Optional(VideoConstantStringLanguageSchema),
    licence: Type.Optional(VideoConstantNumberLicenceSchema),
    likes: Type.Optional(Type.Integer({ examples: [42] })),
    name: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 120,
        description: 'title of the video',
        examples: ['What is PeerTube?'],
      }),
    ),
    nsfw: Type.Optional(Type.Boolean()),
    originallyPublishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'used to represent a date of first publication, prior to the practical publication date of `publishedAt`',
        examples: ['2010-10-01T10:52:46.396Z'],
      }),
    ),
    previewPath: Type.Optional(
      Type.String({ examples: ['/lazy-static/previews/a65bc12f-9383-462e-81ae-8207e8b434ee.jpg'] }),
    ),
    privacy: Type.Optional(VideoPrivacyConstantSchema),
    publishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'time at which the video was marked as ready for playback (with restrictions depending on `privacy`). Usually set after a `state` evolution.',
        examples: ['2018-10-01T10:52:46.396Z'],
      }),
    ),
    scheduledUpdate: Type.Optional(Type.Union([VideoScheduledUpdateSchema, Type.Null()])),
    shortUUID: Type.Optional(ShortUUIDSchema),
    state: Type.Optional(VideoStateConstantSchema),
    thumbnailPath: Type.Optional(
      Type.String({ examples: ['/static/thumbnails/a65bc12f-9383-462e-81ae-8207e8b434ee.jpg'] }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "last time the video's metadata was modified",
        examples: ['2021-05-04T08:01:01.502Z'],
      }),
    ),
    userHistory: Type.Optional(
      Type.Union([Type.Object({ currentTime: Type.Optional(Type.Integer()) }), Type.Null()]),
    ),
    uuid: Type.Optional(UUIDv4Schema),
    views: Type.Optional(Type.Integer({ examples: [1337] })),
    waitTranscoding: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'Video' },
)

export type Video = Static<typeof VideoSchema>

export const PlaylistElementSchema = Type.Object(
  {
    position: Type.Optional(Type.Integer()),
    startTimestamp: Type.Optional(Type.Integer()),
    stopTimestamp: Type.Optional(Type.Integer()),
    video: Type.Optional(Type.Union([VideoSchema, Type.Null()])),
  },
  { ref: 'PlaylistElement' },
)

export type PlaylistElement = Static<typeof PlaylistElementSchema>

export const PluginSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    homepage: Type.Optional(
      Type.String({
        examples: [
          'https://framagit.org/framasoft/peertube/official-plugins/tree/master/peertube-plugin-auth-ldap',
        ],
      }),
    ),
    latestVersion: Type.Optional(Type.String({ examples: ['0.0.3'] })),
    name: Type.Optional(Type.String({ examples: ['peertube-plugin-auth-ldap'] })),
    peertubeEngine: Type.Optional(Type.String({ examples: ['2.2.0'] })),
    settings: Type.Optional(Type.Any()),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2)], {
        description: '- `1`: PLUGIN\n- `2`: THEME\n',
      }),
    ),
    uninstalled: Type.Optional(Type.Boolean()),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    version: Type.Optional(Type.String({ examples: ['0.0.1'] })),
  },
  { ref: 'Plugin' },
)

export type Plugin = Static<typeof PluginSchema>

export const PluginResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PluginSchema, { maxItems: 100 })),
    total: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'PluginResponse' },
)

export type PluginResponse = Static<typeof PluginResponseSchema>

export const PredefinedAbuseReasonsSchema = Type.Array(
  Type.Union([
    Type.Literal('violentOrAbusive'),
    Type.Literal('hatefulOrAbusive'),
    Type.Literal('spamOrMisleading'),
    Type.Literal('privacy'),
    Type.Literal('rights'),
    Type.Literal('serverRules'),
    Type.Literal('thumbnails'),
    Type.Literal('captions'),
  ]),
  {
    ref: 'PredefinedAbuseReasons',
    maxItems: 8,
    description: 'Reason categories that help triage reports',
  },
)

export type PredefinedAbuseReasons = Static<typeof PredefinedAbuseReasonsSchema>

export const RegisterUserSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.Object(
        { displayName: Type.Optional(Type.String()), name: Type.Optional(UsernameChannelSchema) },
        { description: 'channel base information used to create the first channel of the user' },
      ),
    ),
    displayName: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 120,
        description: 'editable name of the user, displayed in its representations',
      }),
    ),
    email: Type.String({
      format: 'email',
      description: 'email of the user, used for login or service communications',
    }),
    password: PasswordSchema,
    username: UsernameSchema,
  },
  { ref: 'RegisterUser' },
)

export type RegisterUser = Static<typeof RegisterUserSchema>

export const RequestTwoFactorResponseSchema = Type.Object(
  {
    otpRequest: Type.Optional(
      Type.Object({
        requestToken: Type.Optional(
          Type.String({ description: 'The token to send to confirm this request' }),
        ),
        secret: Type.Optional(Type.String({ description: 'The OTP secret' })),
        uri: Type.Optional(Type.String({ description: 'The OTP URI' })),
      }),
    ),
  },
  { ref: 'RequestTwoFactorResponse' },
)

export type RequestTwoFactorResponse = Static<typeof RequestTwoFactorResponseSchema>

export const SendClientLogSchema = Type.Object(
  {
    level: Type.Union([Type.Literal('error'), Type.Literal('warn')]),
    message: Type.String(),
    meta: Type.Optional(Type.String({ description: 'Additional information regarding this log' })),
    stackTrace: Type.Optional(
      Type.String({ description: 'Stack trace of the error if there is one' }),
    ),
    url: Type.String({ description: 'URL of the current user page' }),
    userAgent: Type.Optional(
      Type.String({ description: 'User agent of the web browser that sends the message' }),
    ),
  },
  { ref: 'SendClientLog' },
)

export type SendClientLog = Static<typeof SendClientLogSchema>

export const VideoResolutionSetSchema = Type.Integer({
  ref: 'VideoResolutionSet',
  description:
    'Video resolution (`0`, `240`, `360`, `720`, `1080`, `1440` or `2160`)\n\n`0` is used as a special value for stillimage videos dedicated to audio, a.k.a. audio-only videos.\n',
  examples: [240],
})

export type VideoResolutionSet = Static<typeof VideoResolutionSetSchema>

export const ServerConfigSchema = Type.Object(
  {
    autoBlacklist: Type.Optional(
      Type.Object({
        videos: Type.Optional(
          Type.Object({
            ofUsers: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
          }),
        ),
      }),
    ),
    avatar: Type.Optional(
      Type.Object({
        extensions: Type.Optional(Type.Array(Type.String())),
        file: Type.Optional(
          Type.Object({ size: Type.Optional(Type.Object({ max: Type.Optional(Type.Integer()) })) }),
        ),
      }),
    ),
    contactForm: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
    email: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
    followings: Type.Optional(
      Type.Object({
        instance: Type.Optional(
          Type.Object({
            autoFollowIndex: Type.Optional(Type.Object({ indexUrl: Type.Optional(Type.String()) })),
          }),
        ),
      }),
    ),
    homepage: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
    import: Type.Optional(
      Type.Object({
        videoChannelSynchronization: Type.Optional(
          Type.Object({ enabled: Type.Optional(Type.Boolean()) }),
        ),
        videos: Type.Optional(
          Type.Object({
            http: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
            torrent: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
          }),
        ),
      }),
    ),
    instance: Type.Optional(
      Type.Object({
        customizations: Type.Optional(
          Type.Object({
            css: Type.Optional(Type.String()),
            javascript: Type.Optional(Type.String()),
          }),
        ),
        defaultClientRoute: Type.Optional(Type.String()),
        defaultNSFWPolicy: Type.Optional(Type.String()),
        isNSFW: Type.Optional(Type.Boolean()),
        name: Type.Optional(Type.String()),
        shortDescription: Type.Optional(Type.String()),
      }),
    ),
    plugin: Type.Optional(Type.Object({ registered: Type.Optional(Type.Array(Type.String())) })),
    search: Type.Optional(
      Type.Object({
        remoteUri: Type.Optional(
          Type.Object({
            anonymous: Type.Optional(Type.Boolean()),
            users: Type.Optional(Type.Boolean()),
          }),
        ),
      }),
    ),
    serverCommit: Type.Optional(Type.String()),
    serverVersion: Type.Optional(Type.String()),
    signup: Type.Optional(
      Type.Object({
        allowed: Type.Optional(Type.Boolean()),
        allowedForCurrentIP: Type.Optional(Type.Boolean()),
        requiresEmailVerification: Type.Optional(Type.Boolean()),
      }),
    ),
    theme: Type.Optional(Type.Object({ registered: Type.Optional(Type.Array(Type.String())) })),
    tracker: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
    transcoding: Type.Optional(
      Type.Object({
        enabledResolutions: Type.Optional(Type.Array(VideoResolutionSetSchema)),
        hls: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
        webtorrent: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
      }),
    ),
    trending: Type.Optional(
      Type.Object({
        videos: Type.Optional(Type.Object({ intervalDays: Type.Optional(Type.Integer()) })),
      }),
    ),
    user: Type.Optional(
      Type.Object({
        videoQuota: Type.Optional(Type.Integer({ examples: [16810141515] })),
        videoQuotaDaily: Type.Optional(Type.Integer({ examples: [1681014151] })),
      }),
    ),
    video: Type.Optional(
      Type.Object({
        file: Type.Optional(Type.Object({ extensions: Type.Optional(Type.Array(Type.String())) })),
        image: Type.Optional(
          Type.Object({
            extensions: Type.Optional(Type.Array(Type.String())),
            size: Type.Optional(Type.Object({ max: Type.Optional(Type.Integer()) })),
          }),
        ),
      }),
    ),
    videoCaption: Type.Optional(
      Type.Object({
        file: Type.Optional(
          Type.Object({
            extensions: Type.Optional(Type.Array(Type.String())),
            size: Type.Optional(Type.Object({ max: Type.Optional(Type.Integer()) })),
          }),
        ),
      }),
    ),
  },
  { ref: 'ServerConfig' },
)

export type ServerConfig = Static<typeof ServerConfigSchema>

export const ServerConfigAboutSchema = Type.Object(
  {
    instance: Type.Optional(
      Type.Object({
        description: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        shortDescription: Type.Optional(Type.String()),
        terms: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'ServerConfigAbout' },
)

export type ServerConfigAbout = Static<typeof ServerConfigAboutSchema>

export const ServerConfigCustomSchema = Type.Object(
  {
    admin: Type.Optional(Type.Object({ email: Type.Optional(Type.String({ format: 'email' })) })),
    autoBlacklist: Type.Optional(
      Type.Object({
        videos: Type.Optional(
          Type.Object({
            ofUsers: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
          }),
        ),
      }),
    ),
    cache: Type.Optional(
      Type.Object({
        captions: Type.Optional(Type.Object({ size: Type.Optional(Type.Integer()) })),
        previews: Type.Optional(Type.Object({ size: Type.Optional(Type.Integer()) })),
      }),
    ),
    contactForm: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
    followers: Type.Optional(
      Type.Object({
        instance: Type.Optional(
          Type.Object({
            enabled: Type.Optional(Type.Boolean()),
            manualApproval: Type.Optional(Type.Boolean()),
          }),
        ),
      }),
    ),
    import: Type.Optional(
      Type.Object({
        video_channel_synchronization: Type.Optional(
          Type.Object({ enabled: Type.Optional(Type.Boolean()) }),
        ),
        videos: Type.Optional(
          Type.Object({
            http: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
            torrent: Type.Optional(Type.Object({ enabled: Type.Optional(Type.Boolean()) })),
          }),
        ),
      }),
    ),
    instance: Type.Optional(
      Type.Object({
        customizations: Type.Optional(
          Type.Object({
            css: Type.Optional(Type.String()),
            javascript: Type.Optional(Type.String()),
          }),
        ),
        defaultClientRoute: Type.Optional(Type.String()),
        defaultNSFWPolicy: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        isNSFW: Type.Optional(Type.Boolean()),
        name: Type.Optional(Type.String()),
        shortDescription: Type.Optional(Type.String()),
        terms: Type.Optional(Type.String()),
      }),
    ),
    services: Type.Optional(
      Type.Object({
        twitter: Type.Optional(
          Type.Object({
            username: Type.Optional(Type.String()),
            whitelisted: Type.Optional(Type.Boolean()),
          }),
        ),
      }),
    ),
    signup: Type.Optional(
      Type.Object({
        enabled: Type.Optional(Type.Boolean()),
        limit: Type.Optional(Type.Integer()),
        requiresEmailVerification: Type.Optional(Type.Boolean()),
      }),
    ),
    theme: Type.Optional(Type.Object({ default: Type.Optional(Type.String()) })),
    transcoding: Type.Optional(
      Type.Object(
        {
          allowAdditionalExtensions: Type.Optional(
            Type.Boolean({
              description:
                'Allow your users to upload .mkv, .mov, .avi, .wmv, .flv, .f4v, .3g2, .3gp, .mts, m2ts, .mxf, .nut videos',
            }),
          ),
          allowAudioFiles: Type.Optional(
            Type.Boolean({
              description:
                'If a user uploads an audio file, PeerTube will create a video by merging the preview file and the audio file',
            }),
          ),
          concurrency: Type.Optional(
            Type.Number({ description: 'Amount of transcoding jobs to execute in parallel' }),
          ),
          enabled: Type.Optional(Type.Boolean()),
          hls: Type.Optional(
            Type.Object(
              { enabled: Type.Optional(Type.Boolean()) },
              { description: 'HLS-specific settings' },
            ),
          ),
          profile: Type.Optional(
            Type.Literal('default', {
              description:
                "New profiles can be added by plugins ; available in core PeerTube: 'default'.\n",
            }),
          ),
          resolutions: Type.Optional(
            Type.Object(
              {
                '0p': Type.Optional(Type.Boolean()),
                '1080p': Type.Optional(Type.Boolean()),
                '1440p': Type.Optional(Type.Boolean()),
                '144p': Type.Optional(Type.Boolean()),
                '2160p': Type.Optional(Type.Boolean()),
                '240p': Type.Optional(Type.Boolean()),
                '360p': Type.Optional(Type.Boolean()),
                '480p': Type.Optional(Type.Boolean()),
                '720p': Type.Optional(Type.Boolean()),
              },
              { description: 'Resolutions to transcode _new videos_ to' },
            ),
          ),
          threads: Type.Optional(
            Type.Integer({ description: 'Amount of threads used by ffmpeg for 1 transcoding job' }),
          ),
          webtorrent: Type.Optional(
            Type.Object(
              { enabled: Type.Optional(Type.Boolean()) },
              { description: 'WebTorrent-specific settings' },
            ),
          ),
        },
        { description: 'Settings pertaining to transcoding jobs' },
      ),
    ),
    user: Type.Optional(
      Type.Object(
        {
          videoQuota: Type.Optional(Type.Integer({ examples: [16810141515] })),
          videoQuotaDaily: Type.Optional(Type.Integer({ examples: [1681014151] })),
        },
        { description: 'Settings that apply to new users, if registration is enabled' },
      ),
    ),
  },
  { ref: 'ServerConfigCustom' },
)

export type ServerConfigCustom = Static<typeof ServerConfigCustomSchema>

export const ServerStatsSchema = Type.Object(
  {
    activityPubMessagesProcessedPerSecond: Type.Optional(Type.Number()),
    totalActivityPubMessagesErrors: Type.Optional(Type.Number()),
    totalActivityPubMessagesProcessed: Type.Optional(Type.Number()),
    totalActivityPubMessagesSuccesses: Type.Optional(Type.Number()),
    totalActivityPubMessagesWaiting: Type.Optional(Type.Number()),
    totalDailyActiveUsers: Type.Optional(Type.Number()),
    totalInstanceFollowers: Type.Optional(Type.Number()),
    totalInstanceFollowing: Type.Optional(Type.Number()),
    totalLocalDailyActiveVideoChannels: Type.Optional(Type.Number()),
    totalLocalMonthlyActiveVideoChannels: Type.Optional(Type.Number()),
    totalLocalPlaylists: Type.Optional(Type.Number()),
    totalLocalVideoChannels: Type.Optional(Type.Number()),
    totalLocalVideoComments: Type.Optional(
      Type.Number({ description: 'Total comments made by local users' }),
    ),
    totalLocalVideoFilesSize: Type.Optional(Type.Number()),
    totalLocalVideoViews: Type.Optional(
      Type.Number({ description: 'Total video views made on the instance' }),
    ),
    totalLocalVideos: Type.Optional(Type.Number()),
    totalLocalWeeklyActiveVideoChannels: Type.Optional(Type.Number()),
    totalMonthlyActiveUsers: Type.Optional(Type.Number()),
    totalUsers: Type.Optional(Type.Number()),
    totalVideoComments: Type.Optional(Type.Number()),
    totalVideos: Type.Optional(Type.Number()),
    totalWeeklyActiveUsers: Type.Optional(Type.Number()),
    videosRedundancy: Type.Optional(
      Type.Array(
        Type.Object({
          strategy: Type.Optional(Type.String()),
          totalSize: Type.Optional(Type.Number()),
          totalUsed: Type.Optional(Type.Number()),
          totalVideoFiles: Type.Optional(Type.Number()),
          totalVideos: Type.Optional(Type.Number()),
        }),
      ),
    ),
  },
  { ref: 'ServerStats' },
)

export type ServerStats = Static<typeof ServerStatsSchema>

export const UpdateMeSchema = Type.Object(
  {
    autoPlayNextVideo: Type.Optional(
      Type.Boolean({
        description: 'new preference regarding playing following videos automatically',
      }),
    ),
    autoPlayNextVideoPlaylist: Type.Optional(
      Type.Boolean({
        description: 'new preference regarding playing following playlist videos automatically',
      }),
    ),
    autoPlayVideo: Type.Optional(
      Type.Boolean({ description: 'new preference regarding playing videos automatically' }),
    ),
    currentPassword: Type.Optional(PasswordSchema),
    displayNSFW: Type.Optional(
      Type.Union([Type.Literal('true'), Type.Literal('false'), Type.Literal('both')], {
        description: 'new NSFW display policy',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 120,
        description: 'new name of the user in its representations',
      }),
    ),
    email: Type.Optional(Type.Unknown()),
    noAccountSetupWarningModal: Type.Optional(Type.Boolean()),
    noInstanceConfigWarningModal: Type.Optional(Type.Boolean()),
    noWelcomeModal: Type.Optional(Type.Boolean()),
    p2pEnabled: Type.Optional(
      Type.Boolean({ description: 'whether to enable P2P in the player or not' }),
    ),
    password: Type.Optional(PasswordSchema),
    theme: Type.Optional(Type.String()),
    videoLanguages: Type.Optional(
      Type.Array(Type.String(), { description: 'list of languages to filter videos down to' }),
    ),
    videosHistoryEnabled: Type.Optional(
      Type.Boolean({ description: 'whether to keep track of watched history or not' }),
    ),
  },
  { ref: 'UpdateMe' },
)

export type UpdateMe = Static<typeof UpdateMeSchema>

export const UpdateUserSchema = Type.Object(
  {
    adminFlags: Type.Optional(UserAdminFlagsSchema),
    email: Type.Optional(Type.Unknown()),
    emailVerified: Type.Optional(Type.Boolean({ description: 'Set the email as verified' })),
    password: Type.Optional(PasswordSchema),
    pluginAuth: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The auth plugin to use to authenticate the user',
          examples: ['peertube-plugin-auth-saml2'],
        }),
        Type.Null(),
      ]),
    ),
    role: Type.Optional(UserRoleSchema),
    videoQuota: Type.Optional(
      Type.Integer({ description: 'The updated video quota of the user in bytes' }),
    ),
    videoQuotaDaily: Type.Optional(
      Type.Integer({ description: 'The updated daily video quota of the user in bytes' }),
    ),
  },
  { ref: 'UpdateUser' },
)

export type UpdateUser = Static<typeof UpdateUserSchema>

export const VideoChannelSchema = Type.Intersect(
  [
    ActorSchema,
    Type.Object({
      banners: Type.Optional(Type.Array(ActorImageSchema)),
      description: Type.Optional(
        Type.String({
          minLength: 3,
          maxLength: 1000,
          examples: ['Videos made with <3 by Framasoft'],
        }),
      ),
      displayName: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 120,
          description: 'editable name of the channel, displayed in its representations',
          examples: ['Videos of Framasoft'],
        }),
      ),
      isLocal: Type.Optional(Type.Boolean({ readOnly: true })),
      ownerAccount: Type.Optional(
        Type.Union([
          Type.Object(
            { id: Type.Optional(Type.Integer()), uuid: Type.Optional(UUIDv4Schema) },
            { readOnly: true },
          ),
          Type.Null(),
        ]),
      ),
      support: Type.Optional(
        Type.String({
          minLength: 3,
          maxLength: 1000,
          description:
            'text shown by default on all videos of this channel, to tell the audience how to support it',
          examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        }),
      ),
      updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    }),
  ],
  { ref: 'VideoChannel' },
)

export type VideoChannel = Static<typeof VideoChannelSchema>

export const UserSchema = Type.Object(
  {
    account: Type.Optional(AccountSchema),
    autoPlayNextVideo: Type.Optional(
      Type.Boolean({
        description:
          'Automatically start playing the upcoming video after the currently playing video',
      }),
    ),
    autoPlayNextVideoPlaylist: Type.Optional(
      Type.Boolean({
        description:
          'Automatically start playing the video on the playlist after the currently playing video',
      }),
    ),
    autoPlayVideo: Type.Optional(
      Type.Boolean({ description: 'Automatically start playing the video on the watch page' }),
    ),
    blocked: Type.Optional(Type.Boolean()),
    blockedReason: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.String()),
    email: Type.Optional(Type.String({ format: 'email', description: 'The user email' })),
    emailVerified: Type.Optional(
      Type.Boolean({ description: 'Has the user confirmed their email address?' }),
    ),
    id: Type.Optional(IdSchema),
    lastLoginDate: Type.Optional(Type.String({ format: 'date-time' })),
    noAccountSetupWarningModal: Type.Optional(Type.Boolean()),
    noInstanceConfigWarningModal: Type.Optional(Type.Boolean()),
    noWelcomeModal: Type.Optional(Type.Boolean()),
    nsfwPolicy: Type.Optional(NSFWPolicySchema),
    p2pEnabled: Type.Optional(Type.Boolean({ description: 'Enable P2P in the player' })),
    pluginAuth: Type.Optional(
      Type.String({ description: 'Auth plugin to use to authenticate the user' }),
    ),
    role: Type.Optional(
      Type.Object({
        id: Type.Optional(UserRoleSchema),
        label: Type.Optional(
          Type.Union([
            Type.Literal('User'),
            Type.Literal('Moderator'),
            Type.Literal('Administrator'),
          ]),
        ),
      }),
    ),
    theme: Type.Optional(Type.String({ description: 'Theme enabled by this user' })),
    username: Type.Optional(UsernameSchema),
    videoChannels: Type.Optional(Type.Array(VideoChannelSchema)),
    videoQuota: Type.Optional(
      Type.Integer({ description: 'The user video quota in bytes', examples: [-1] }),
    ),
    videoQuotaDaily: Type.Optional(
      Type.Integer({ description: 'The user daily video quota in bytes', examples: [-1] }),
    ),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const UserRegistrationSchema = Type.Object(
  {
    accountDisplayName: Type.Optional(Type.String()),
    channelDisplayName: Type.Optional(Type.String()),
    channelHandle: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    email: Type.Optional(Type.String({ format: 'email' })),
    emailVerified: Type.Optional(Type.Boolean()),
    id: Type.Optional(IdSchema),
    moderationResponse: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    registrationReason: Type.Optional(Type.String()),
    state: Type.Optional(
      Type.Object({
        id: Type.Optional(
          Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description: 'The registration state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
          }),
        ),
        label: Type.Optional(Type.String()),
      }),
    ),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    user: Type.Optional(
      Type.Union([
        Type.Object(
          { id: Type.Optional(IdSchema) },
          {
            description:
              'If the registration has been accepted, this is a partial user object created by the registration',
          },
        ),
        Type.Null(),
      ]),
    ),
    username: Type.Optional(Type.String()),
  },
  { ref: 'UserRegistration' },
)

export type UserRegistration = Static<typeof UserRegistrationSchema>

export const UserRegistrationAcceptOrRejectSchema = Type.Object(
  {
    moderationResponse: Type.String({ description: 'Moderation response to send to the user' }),
    preventEmailDelivery: Type.Optional(
      Type.Boolean({
        description: "Set it to true if you don't want PeerTube to send an email to the user",
      }),
    ),
  },
  { ref: 'UserRegistrationAcceptOrReject' },
)

export type UserRegistrationAcceptOrReject = Static<typeof UserRegistrationAcceptOrRejectSchema>

export const UserRegistrationRequestSchema = Type.Intersect(
  [
    RegisterUserSchema,
    Type.Object({
      registrationReason: Type.String({
        description: 'reason for the user to register on the instance',
      }),
    }),
  ],
  { ref: 'UserRegistrationRequest' },
)

export type UserRegistrationRequest = Static<typeof UserRegistrationRequestSchema>

export const UserViewingVideoSchema = Type.Object(
  {
    currentTime: Type.Integer({
      description: 'timestamp within the video, in seconds',
      examples: [5],
    }),
    viewEvent: Type.Optional(
      Type.Literal('seek', {
        description: 'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
      }),
    ),
  },
  { ref: 'UserViewingVideo' },
)

export type UserViewingVideo = Static<typeof UserViewingVideoSchema>

export const UserWithStatsSchema = Type.Intersect(
  [
    UserSchema,
    Type.Object({
      abusesAcceptedCount: Type.Optional(
        Type.Integer({
          description:
            'Count of reports/abuses created by the user and accepted/acted upon by the moderation team',
        }),
      ),
      abusesCount: Type.Optional(
        Type.Integer({ description: 'Count of reports/abuses of which the user is a target' }),
      ),
      abusesCreatedCount: Type.Optional(
        Type.Integer({ description: 'Count of reports/abuses created by the user' }),
      ),
      videoCommentsCount: Type.Optional(
        Type.Integer({ description: 'Count of comments published' }),
      ),
      videosCount: Type.Optional(Type.Integer({ description: 'Count of videos published' })),
    }),
  ],
  { ref: 'UserWithStats' },
)

export type UserWithStats = Static<typeof UserWithStatsSchema>

export const VideoBlacklistSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String({ minLength: 3, maxLength: 10000 })),
    dislikes: Type.Optional(Type.Integer()),
    duration: Type.Optional(Type.Integer()),
    id: Type.Optional(IdSchema),
    likes: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String({ minLength: 3, maxLength: 120 })),
    nsfw: Type.Optional(Type.Boolean()),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    uuid: Type.Optional(UUIDv4Schema),
    videoId: Type.Optional(Type.Unknown()),
    views: Type.Optional(Type.Integer()),
  },
  { ref: 'VideoBlacklist' },
)

export type VideoBlacklist = Static<typeof VideoBlacklistSchema>

export const VideoCaptionSchema = Type.Object(
  {
    captionPath: Type.Optional(Type.String()),
    language: Type.Optional(VideoConstantStringLanguageSchema),
  },
  { ref: 'VideoCaption' },
)

export type VideoCaption = Static<typeof VideoCaptionSchema>

export const VideoChannelEditSchema = Type.Object(
  {
    description: Type.Optional(Type.Any({ description: 'Channel description' })),
    displayName: Type.Optional(Type.Any({ description: 'Channel display name' })),
    support: Type.Optional(Type.Any({ description: 'How to support/fund the channel' })),
  },
  { ref: 'VideoChannelEdit' },
)

export type VideoChannelEdit = Static<typeof VideoChannelEditSchema>

export const VideoChannelCreateSchema = Type.Intersect(
  [VideoChannelEditSchema, Type.Object({ name: Type.Optional(UsernameChannelSchema) })],
  { ref: 'VideoChannelCreate' },
)

export type VideoChannelCreate = Static<typeof VideoChannelCreateSchema>

export const VideoChannelListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(Type.Intersect([VideoChannelSchema, ActorSchema]))),
    total: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'VideoChannelList' },
)

export type VideoChannelList = Static<typeof VideoChannelListSchema>

export const VideoChannelSyncSchema = Type.Object(
  {
    channel: Type.Optional(VideoChannelSchema),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    externalChannelUrl: Type.Optional(
      Type.String({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
    ),
    id: Type.Optional(IdSchema),
    lastSyncAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    state: Type.Optional(
      Type.Object({
        id: Type.Optional(Type.Integer({ examples: [2] })),
        label: Type.Optional(Type.String({ examples: ['PROCESSING'] })),
      }),
    ),
  },
  { ref: 'VideoChannelSync' },
)

export type VideoChannelSync = Static<typeof VideoChannelSyncSchema>

export const VideoChannelSyncCreateSchema = Type.Object(
  {
    externalChannelUrl: Type.Optional(
      Type.String({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
    ),
    videoChannelId: Type.Optional(IdSchema),
  },
  { ref: 'VideoChannelSyncCreate' },
)

export type VideoChannelSyncCreate = Static<typeof VideoChannelSyncCreateSchema>

export const VideoChannelSyncListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(VideoChannelSyncSchema)),
    total: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'VideoChannelSyncList' },
)

export type VideoChannelSyncList = Static<typeof VideoChannelSyncListSchema>

export const VideoChannelUpdateSchema = Type.Intersect(
  [
    VideoChannelEditSchema,
    Type.Object({
      bulkVideosSupportUpdate: Type.Optional(
        Type.Boolean({ description: 'Update the support field for all videos of this channel' }),
      ),
    }),
  ],
  { ref: 'VideoChannelUpdate' },
)

export type VideoChannelUpdate = Static<typeof VideoChannelUpdateSchema>

export const VideoCommentThreadTreeSchema = Type.Cyclic(
  {
    VideoCommentThreadTreeSchema: Type.Object({
      children: Type.Optional(Type.Array(Type.Ref('VideoCommentThreadTreeSchema'))),
      comment: Type.Optional(VideoCommentSchema),
    }),
  },
  'VideoCommentThreadTreeSchema',
  { ref: 'VideoCommentThreadTree' },
)

export type VideoCommentThreadTree = Static<typeof VideoCommentThreadTreeSchema>

export const VideoCommentsForXMLSchema = Type.Array(
  Type.Object({
    'content:encoded': Type.Optional(Type.String()),
    'dc:creator': Type.Optional(Type.String()),
    guid: Type.Optional(Type.String()),
    link: Type.Optional(Type.String()),
    pubDate: Type.Optional(Type.String({ format: 'date-time' })),
  }),
  { ref: 'VideoCommentsForXML' },
)

export type VideoCommentsForXML = Static<typeof VideoCommentsForXMLSchema>

export const VideoUploadRequestCommonSchema = Type.Object(
  {
    category: Type.Optional(VideoCategorySetSchema),
    channelId: Type.Integer({
      minimum: 1,
      description: 'Channel id that will contain this video',
      examples: [3],
    }),
    commentsEnabled: Type.Optional(
      Type.Boolean({ description: 'Enable or disable comments for this video' }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Video description',
        examples: [
          '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
        ],
      }),
    ),
    downloadEnabled: Type.Optional(
      Type.Boolean({ description: 'Enable or disable downloading for this video' }),
    ),
    language: Type.Optional(VideoLanguageSetSchema),
    licence: Type.Optional(VideoLicenceSetSchema),
    name: Type.String({
      minLength: 3,
      maxLength: 120,
      description: 'Video name',
      examples: ['What is PeerTube?'],
    }),
    nsfw: Type.Optional(
      Type.Boolean({ description: 'Whether or not this video contains sensitive content' }),
    ),
    originallyPublishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date when the content was originally published',
      }),
    ),
    previewfile: Type.Optional(Type.String({ description: 'Video preview file' })),
    privacy: Type.Optional(VideoPrivacySetSchema),
    scheduleUpdate: Type.Optional(VideoScheduledUpdateSchema),
    support: Type.Optional(
      Type.String({
        description: 'A text tell the audience how to support the video creator',
        examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ minLength: 2, maxLength: 30 }), {
        minItems: 1,
        maxItems: 5,
        uniqueItems: true,
        description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
        examples: [['framasoft', 'peertube']],
      }),
    ),
    thumbnailfile: Type.Optional(Type.String({ description: 'Video thumbnail file' })),
    waitTranscoding: Type.Optional(
      Type.Boolean({ description: 'Whether or not we wait transcoding before publish the video' }),
    ),
  },
  { ref: 'VideoUploadRequestCommon' },
)

export type VideoUploadRequestCommon = Static<typeof VideoUploadRequestCommonSchema>

export const VideoCreateImportSchema = Type.Intersect(
  [
    Type.Union([
      Type.Object({ targetUrl: Type.Unknown() }),
      Type.Object({ magnetUri: Type.Unknown() }),
      Type.Object({ torrentfile: Type.Unknown() }),
    ]),
    VideoUploadRequestCommonSchema,
  ],
  { ref: 'VideoCreateImport' },
)

export type VideoCreateImport = Static<typeof VideoCreateImportSchema>

export const VideoResolutionConstantSchema = Type.Object(
  {
    id: Type.Optional(VideoResolutionSetSchema),
    label: Type.Optional(Type.String({ examples: ['240p'] })),
  },
  { ref: 'VideoResolutionConstant', description: 'resolutions and their labels for the video' },
)

export type VideoResolutionConstant = Static<typeof VideoResolutionConstantSchema>

export const VideoFileSchema = Type.Object(
  {
    fileDownloadUrl: Type.Optional(
      Type.String({
        description:
          'URL endpoint that transfers the video file as an attachment (so that the browser opens a download dialog)',
      }),
    ),
    fileUrl: Type.Optional(Type.String({ description: 'Direct URL of the video' })),
    fps: Type.Optional(Type.Number({ description: 'Frames per second of the video file' })),
    id: Type.Optional(IdSchema),
    magnetUri: Type.Optional(
      Type.String({
        format: 'uri',
        pattern: '/magnet:\\?xt=urn:[a-z0-9]+:[a-z0-9]{32}/i',
        description:
          'magnet URI allowing to resolve the video via BitTorrent without a metainfo file',
      }),
    ),
    metadataUrl: Type.Optional(
      Type.String({ description: 'URL dereferencing the output of ffprobe on the file' }),
    ),
    resolution: Type.Optional(VideoResolutionConstantSchema),
    size: Type.Optional(Type.Integer({ description: 'Video file size in bytes' })),
    torrentDownloadUrl: Type.Optional(
      Type.String({
        description:
          'URL endpoint that transfers the torrent file as an attachment (so that the browser opens a download dialog)',
      }),
    ),
    torrentUrl: Type.Optional(Type.String({ description: 'Direct URL of the torrent file' })),
  },
  { ref: 'VideoFile', readOnly: true },
)

export type VideoFile = Static<typeof VideoFileSchema>

export const VideoStreamingPlaylistsHLSSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(VideoFileSchema, {
        description:
          'Video files associated to this playlist.\n\nThe difference with the root `files` property is that these files are fragmented, so they can be used in this streaming playlist (HLS, etc.)\n',
      }),
    ),
    playlistUrl: Type.Optional(Type.String()),
    redundancies: Type.Optional(Type.Array(Type.Object({ baseUrl: Type.Optional(Type.String()) }))),
    segmentsSha256Url: Type.Optional(Type.String()),
  },
  { ref: 'VideoStreamingPlaylists-HLS' },
)

export type VideoStreamingPlaylistsHLS = Static<typeof VideoStreamingPlaylistsHLSSchema>

export const VideoStreamingPlaylistsSchema = Type.Intersect(
  [
    Type.Object({
      id: Type.Optional(IdSchema),
      type: Type.Optional(Type.Literal(1, { description: 'Playlist type:\n- `1`: HLS\n' })),
    }),
    VideoStreamingPlaylistsHLSSchema,
  ],
  { ref: 'VideoStreamingPlaylists' },
)

export type VideoStreamingPlaylists = Static<typeof VideoStreamingPlaylistsSchema>

export const VideoDetailsSchema = Type.Intersect(
  [
    VideoSchema,
    Type.Object({
      account: Type.Optional(AccountSchema),
      channel: Type.Optional(VideoChannelSchema),
      commentsEnabled: Type.Optional(Type.Boolean()),
      descriptionPath: Type.Optional(
        Type.String({
          description: 'path at which to get the full description of maximum `10000` characters',
          examples: ['/api/v1/videos/9c9de5e8-0a1e-484a-b099-e80766180a6d/description'],
        }),
      ),
      downloadEnabled: Type.Optional(Type.Boolean()),
      files: Type.Optional(
        Type.Array(VideoFileSchema, {
          description:
            'WebTorrent/raw video files. If WebTorrent is disabled on the server:\n\n- field will be empty\n- video files will be found in `streamingPlaylists[].files` field\n',
        }),
      ),
      streamingPlaylists: Type.Optional(
        Type.Array(VideoStreamingPlaylistsSchema, {
          description:
            'HLS playlists/manifest files. If HLS is disabled on the server:\n\n- field will be empty\n- video files will be found in `files` field\n',
        }),
      ),
      support: Type.Optional(
        Type.String({
          minLength: 3,
          maxLength: 1000,
          description: 'A text tell the audience how to support the video creator',
          examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        }),
      ),
      tags: Type.Optional(
        Type.Array(Type.String({ minLength: 2, maxLength: 30 }), {
          minItems: 1,
          maxItems: 5,
          examples: [['flowers', 'gardening']],
        }),
      ),
      trackerUrls: Type.Optional(
        Type.Array(Type.String(), {
          examples: [
            ['https://peertube2.cpy.re/tracker/announce', 'wss://peertube2.cpy.re/tracker/socket'],
          ],
        }),
      ),
      viewers: Type.Optional(
        Type.Integer({
          description: 'If the video is a live, you have the amount of current viewers',
        }),
      ),
    }),
  ],
  { ref: 'VideoDetails' },
)

export type VideoDetails = Static<typeof VideoDetailsSchema>

export const VideoImportStateConstantSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description: 'The video import state (Pending = `1`, Success = `2`, Failed = `3`)',
      }),
    ),
    label: Type.Optional(Type.String({ examples: ['Pending'] })),
  },
  { ref: 'VideoImportStateConstant' },
)

export type VideoImportStateConstant = Static<typeof VideoImportStateConstantSchema>

export const VideoImportSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    error: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(IdSchema),
    magnetUri: Type.Optional(
      Type.String({
        format: 'uri',
        pattern: '/magnet:\\?xt=urn:[a-z0-9]+:[a-z0-9]{32}/i',
        description: "magnet URI allowing to resolve the import's source video",
      }),
    ),
    state: Type.Optional(VideoImportStateConstantSchema),
    targetUrl: Type.Optional(
      Type.String({
        description: "remote URL where to find the import's source video",
        examples: ['https://framatube.org/videos/watch/9c9de5e8-0a1e-484a-b099-e80766180a6d'],
      }),
    ),
    torrentName: Type.Optional(Type.String({ readOnly: true })),
    torrentfile: Type.Optional(
      Type.String({ description: 'Torrent file containing only the video file', writeOnly: true }),
    ),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    video: Type.Optional(Type.Union([VideoSchema, Type.Null()])),
  },
  { ref: 'VideoImport' },
)

export type VideoImport = Static<typeof VideoImportSchema>

export const VideoImportsListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(VideoImportSchema, { maxItems: 100 })),
    total: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'VideoImportsList' },
)

export type VideoImportsList = Static<typeof VideoImportsListSchema>

export const VideoListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(VideoSchema, { maxItems: 100 })),
    total: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'VideoListResponse' },
)

export type VideoListResponse = Static<typeof VideoListResponseSchema>

export const VideoPlaylistPrivacySetSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'VideoPlaylistPrivacySet',
    description: 'Video playlist privacy policy (see [/video-playlists/privacies])',
  },
)

export type VideoPlaylistPrivacySet = Static<typeof VideoPlaylistPrivacySetSchema>

export const VideoPlaylistPrivacyConstantSchema = Type.Object(
  { id: Type.Optional(VideoPlaylistPrivacySetSchema), label: Type.Optional(Type.String()) },
  { ref: 'VideoPlaylistPrivacyConstant' },
)

export type VideoPlaylistPrivacyConstant = Static<typeof VideoPlaylistPrivacyConstantSchema>

export const VideoPlaylistTypeSetSchema = Type.Union([Type.Literal(1), Type.Literal(2)], {
  ref: 'VideoPlaylistTypeSet',
  description: 'The video playlist type (Regular = `1`, Watch Later = `2`)',
})

export type VideoPlaylistTypeSet = Static<typeof VideoPlaylistTypeSetSchema>

export const VideoPlaylistTypeConstantSchema = Type.Object(
  { id: Type.Optional(VideoPlaylistTypeSetSchema), label: Type.Optional(Type.String()) },
  { ref: 'VideoPlaylistTypeConstant' },
)

export type VideoPlaylistTypeConstant = Static<typeof VideoPlaylistTypeConstantSchema>

export const VideoPlaylistSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String({ minLength: 3, maxLength: 1000 })),
    displayName: Type.Optional(Type.String({ minLength: 1, maxLength: 120 })),
    id: Type.Optional(IdSchema),
    isLocal: Type.Optional(Type.Boolean()),
    ownerAccount: Type.Optional(AccountSummarySchema),
    privacy: Type.Optional(VideoPlaylistPrivacyConstantSchema),
    shortUUID: Type.Optional(ShortUUIDSchema),
    thumbnailPath: Type.Optional(Type.String()),
    type: Type.Optional(VideoPlaylistTypeConstantSchema),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    uuid: Type.Optional(UUIDv4Schema),
    videoChannel: Type.Optional(VideoChannelSummarySchema),
    videoLength: Type.Optional(Type.Integer({ minimum: 0 })),
  },
  { ref: 'VideoPlaylist' },
)

export type VideoPlaylist = Static<typeof VideoPlaylistSchema>

export const VideoRatingSchema = Type.Object(
  {
    rating: Type.Union([Type.Literal('like'), Type.Literal('dislike'), Type.Literal('none')], {
      description: 'Rating of the video',
    }),
    video: VideoSchema,
  },
  { ref: 'VideoRating' },
)

export type VideoRating = Static<typeof VideoRatingSchema>

export const VideoRedundancySchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    name: Type.Optional(Type.String()),
    redundancies: Type.Optional(
      Type.Object({
        files: Type.Optional(Type.Array(FileRedundancyInformationSchema)),
        streamingPlaylists: Type.Optional(Type.Array(FileRedundancyInformationSchema)),
      }),
    ),
    url: Type.Optional(Type.String()),
    uuid: Type.Optional(UUIDv4Schema),
  },
  { ref: 'VideoRedundancy' },
)

export type VideoRedundancy = Static<typeof VideoRedundancySchema>

export const VideoSourceSchema = Type.Object(
  { filename: Type.Optional(Type.String()) },
  { ref: 'VideoSource' },
)

export type VideoSource = Static<typeof VideoSourceSchema>

export const VideoStatsOverallSchema = Type.Object(
  {
    averageWatchTime: Type.Optional(Type.Number()),
    countries: Type.Optional(
      Type.Array(
        Type.Object({
          isoCode: Type.Optional(Type.String()),
          viewers: Type.Optional(Type.Number()),
        }),
      ),
    ),
    totalWatchTime: Type.Optional(Type.Number()),
    viewersPeak: Type.Optional(Type.Number()),
    viewersPeakDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'VideoStatsOverall' },
)

export type VideoStatsOverall = Static<typeof VideoStatsOverallSchema>

export const VideoStatsRetentionSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          retentionPercent: Type.Optional(Type.Number()),
          second: Type.Optional(Type.Number()),
        }),
      ),
    ),
  },
  { ref: 'VideoStatsRetention' },
)

export type VideoStatsRetention = Static<typeof VideoStatsRetentionSchema>

export const VideoStatsTimeserieSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({ date: Type.Optional(Type.String()), value: Type.Optional(Type.Number()) }),
      ),
    ),
  },
  { ref: 'VideoStatsTimeserie' },
)

export type VideoStatsTimeserie = Static<typeof VideoStatsTimeserieSchema>

export const VideoStudioCreateTaskSchema = Type.Array(
  Type.Union([
    Type.Object({
      name: Type.Optional(Type.Literal('cut')),
      options: Type.Optional(
        Type.Object({ end: Type.Optional(Type.Integer()), start: Type.Optional(Type.Integer()) }),
      ),
    }),
    Type.Object({
      name: Type.Optional(Type.Literal('add-intro')),
      options: Type.Optional(Type.Object({ file: Type.Optional(Type.String()) })),
    }),
    Type.Object({
      name: Type.Optional(Type.Literal('add-outro')),
      options: Type.Optional(Type.Object({ file: Type.Optional(Type.String()) })),
    }),
    Type.Object({
      name: Type.Optional(Type.Literal('add-watermark')),
      options: Type.Optional(Type.Object({ file: Type.Optional(Type.String()) })),
    }),
  ]),
  { ref: 'VideoStudioCreateTask' },
)

export type VideoStudioCreateTask = Static<typeof VideoStudioCreateTaskSchema>

export const VideoTokenResponseSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Object({
        expires: Type.Optional(Type.String({ format: 'date-time' })),
        token: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'VideoTokenResponse' },
)

export type VideoTokenResponse = Static<typeof VideoTokenResponseSchema>

export const VideoUploadRequestLegacySchema = Type.Intersect(
  [
    VideoUploadRequestCommonSchema,
    Type.Object({ videofile: Type.String({ description: 'Video file' }) }),
  ],
  { ref: 'VideoUploadRequestLegacy' },
)

export type VideoUploadRequestLegacy = Static<typeof VideoUploadRequestLegacySchema>

export const VideoUploadRequestResumableSchema = Type.Intersect(
  [
    VideoUploadRequestCommonSchema,
    Type.Object({
      filename: Type.String({
        description: 'Video filename including extension',
        examples: ['what_is_peertube.mp4'],
      }),
      previewfile: Type.Optional(Type.String({ description: 'Video preview file' })),
      thumbnailfile: Type.Optional(Type.String({ description: 'Video thumbnail file' })),
    }),
  ],
  { ref: 'VideoUploadRequestResumable' },
)

export type VideoUploadRequestResumable = Static<typeof VideoUploadRequestResumableSchema>

export const VideoUploadResponseSchema = Type.Object(
  {
    video: Type.Optional(
      Type.Object({
        id: Type.Optional(Type.Unknown()),
        shortUUID: Type.Optional(Type.Unknown()),
        uuid: Type.Optional(Type.Unknown()),
      }),
    ),
  },
  { ref: 'VideoUploadResponse' },
)

export type VideoUploadResponse = Static<typeof VideoUploadResponseSchema>

export const VideosForXMLSchema = Type.Array(
  Type.Object({
    'content:encoded': Type.Optional(Type.String({ description: 'video description' })),
    'dc:creator': Type.Optional(Type.String({ description: 'publisher user name' })),
    description: Type.Optional(Type.String({ description: 'video description' })),
    enclosure: Type.Optional(
      Type.Object(
        {
          length: Type.Optional(Type.Integer()),
          type: Type.Optional(Type.Literal('application/x-bittorrent')),
          url: Type.Optional(Type.String()),
        },
        { description: 'main streamable file for the video' },
      ),
    ),
    guid: Type.Optional(Type.String({ description: 'video canonical URL' })),
    link: Type.Optional(Type.String({ description: 'video watch page URL' })),
    'media:category': Type.Optional(Type.Integer({ description: 'video category (MRSS)' })),
    'media:community': Type.Optional(
      Type.Object(
        {
          'media:statistics': Type.Optional(Type.Object({ views: Type.Optional(Type.Integer()) })),
        },
        {
          description:
            'see [media:community](https://www.rssboard.org/media-rss#media-community) (MRSS)',
        },
      ),
    ),
    'media:description': Type.Optional(Type.String()),
    'media:embed': Type.Optional(
      Type.Object({
        url: Type.Optional(
          Type.String({
            description: 'video embed path, relative to the canonical URL domain (MRSS)',
          }),
        ),
      }),
    ),
    'media:group': Type.Optional(
      Type.Array(Type.Union([MRSSPeerLinkSchema, MRSSGroupContentSchema]), {
        description:
          'list of streamable files for the video. see [media:peerLink](https://www.rssboard.org/media-rss#media-peerlink) and [media:content](https://www.rssboard.org/media-rss#media-content) or  (MRSS)',
      }),
    ),
    'media:player': Type.Optional(
      Type.Object({
        url: Type.Optional(
          Type.String({
            description: 'video watch path, relative to the canonical URL domain (MRSS)',
          }),
        ),
      }),
    ),
    'media:rating': Type.Optional(
      Type.Union([Type.Literal('nonadult'), Type.Literal('adult')], {
        description: 'see [media:rating](https://www.rssboard.org/media-rss#media-rating) (MRSS)',
      }),
    ),
    'media:thumbnail': Type.Optional(
      Type.Object({
        height: Type.Optional(Type.Integer()),
        url: Type.Optional(Type.String()),
        width: Type.Optional(Type.Integer()),
      }),
    ),
    'media:title': Type.Optional(
      Type.String({
        description:
          'see [media:title](https://www.rssboard.org/media-rss#media-title) (MRSS). We only use `plain` titles.',
      }),
    ),
    pubDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'video publication date' }),
    ),
  }),
  { ref: 'VideosForXML' },
)

export type VideosForXML = Static<typeof VideosForXMLSchema>

export const AbuseIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const AbuseMessageIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const AbusesSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('-id'), Type.Literal('-createdAt'), Type.Literal('-state')]),
  ),
)
export const ActorTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('Person'),
      Type.Literal('Application'),
      Type.Literal('Group'),
      Type.Literal('Service'),
      Type.Literal('Organization'),
    ]),
  ),
)
export const BlacklistsSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('-id'),
      Type.Literal('name'),
      Type.Literal('-duration'),
      Type.Literal('-views'),
      Type.Literal('-likes'),
      Type.Literal('-dislikes'),
      Type.Literal('-uuid'),
      Type.Literal('-createdAt'),
    ]),
  ),
)
export const CaptionLanguageParamsSchema = resolver(toStandardSchemaV1(VideoLanguageSetSchema))
export const CategoryOneOfParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([VideoCategorySetSchema, Type.Array(VideoCategorySetSchema)])),
)
export const ChannelHandleParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['my_username | my_username@example.com'] })),
)
export const ChannelSyncIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const CommentIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const CommentsSortParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('-createdAt'), Type.Literal('-totalReplies')])),
)
export const CountParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '15' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const FollowStateParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('pending'), Type.Literal('accepted')])),
)
export const FollowersSortParamsSchema = resolver(toStandardSchemaV1(Type.Literal('createdAt')))
export const HasHLSFilesParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const HasWebtorrentFilesParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const IdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const IdOrUUIDParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema])),
)
export const IncludeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal(0),
      Type.Literal(1),
      Type.Literal(2),
      Type.Literal(4),
      Type.Literal(8),
    ]),
  ),
)
export const IsLiveParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const IsLocalParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const JobTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('activitypub-follow'),
      Type.Literal('activitypub-http-broadcast'),
      Type.Literal('activitypub-http-fetcher'),
      Type.Literal('activitypub-http-unicast'),
      Type.Literal('email'),
      Type.Literal('video-transcoding'),
      Type.Literal('video-file-import'),
      Type.Literal('video-import'),
      Type.Literal('videos-views-stats'),
      Type.Literal('activitypub-refresher'),
      Type.Literal('video-redundancy'),
      Type.Literal('video-live-ending'),
      Type.Literal('video-channel-import'),
    ]),
  ),
)
export const LanguageOneOfParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([VideoLanguageSetSchema, Type.Array(VideoLanguageSetSchema)])),
)
export const LicenceOneOfParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([VideoLicenceSetSchema, Type.Array(VideoLicenceSetSchema)])),
)
export const NameParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['chocobozzz | chocobozzz@example.org'] })),
)
export const NpmNameParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['peertube-plugin-auth-ldap'] })),
)
export const NsfwParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('true'), Type.Literal('false')])),
)
export const PlaylistElementIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const PlaylistIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const PrivacyOneOfParamsSchema = resolver(toStandardSchemaV1(VideoPrivacySetSchema))
export const RegistrationIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const ReinjectVideoFileTokenParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const SearchParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SearchTargetParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('local'), Type.Literal('search-index')])),
)
export const SkipCountParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' })),
  ),
)
export const SortParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['-createdAt'] })),
)
export const StartParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const StaticFilenameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SubscriptionHandleParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['my_username | my_username@example.com'] })),
)
export const SubscriptionsUrisParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String({ format: 'uri' }))),
)
export const TagsAllOfParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Array(Type.String())])),
)
export const TagsOneOfParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 5 })])),
)
export const ThreadIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const UsersBlockedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const UsersSearchParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UsersSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('-id'), Type.Literal('-username'), Type.Literal('-createdAt')]),
  ),
)
export const UuidsParamsSchema = resolver(toStandardSchemaV1(Type.Any()))
export const VideoFileTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VideoPlaylistTypeParamsSchema = resolver(
  toStandardSchemaV1(VideoPlaylistTypeSetSchema),
)
export const VideoRedundanciesSortParamsSchema = resolver(toStandardSchemaV1(Type.Literal('name')))
export const VideosSearchSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('name'),
      Type.Literal('-duration'),
      Type.Literal('-createdAt'),
      Type.Literal('-publishedAt'),
      Type.Literal('-views'),
      Type.Literal('-likes'),
      Type.Literal('-match'),
    ]),
  ),
)
export const VideosSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('name'),
        Type.Literal('-duration'),
        Type.Literal('-createdAt'),
        Type.Literal('-publishedAt'),
        Type.Literal('-views'),
        Type.Literal('-likes'),
        Type.Literal('-trending'),
        Type.Literal('-hot'),
        Type.Literal('-best'),
      ],
      {
        description:
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
      },
    ),
  ),
)

export const OAuth2SecurityScheme = {
  description:
    'Authenticating via OAuth requires the following steps:\n- Have an activated account\n- [Generate] an access token for that account at `/api/v1/users/token`.\n- Make requests with the *Authorization: Bearer <token\\>* header\n- Profit, depending on the role assigned to the account\n\nNote that the __access token is valid for 1 day__ and is given\nalong with a __refresh token valid for 2 weeks__.\n\n[Generate]: https://docs.joinpeertube.org/api/rest-getting-started\n',
  flows: {
    password: {
      scopes: { admin: 'Admin scope', moderator: 'Moderator scope', user: 'User scope' },
      tokenUrl: '/api/v1/users/token',
    },
  },
  type: 'oauth2',
}

export const SearchIndexCallback = {
  'https://search.example.org/api/v1/search/videos': {
    post: {
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary:
        'third-party search index MAY be used instead of the local index, if enabled by the instance admin. see `searchTarget`',
    },
  },
}
