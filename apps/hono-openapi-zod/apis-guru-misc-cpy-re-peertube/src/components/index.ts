import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const IdSchema = z
  .int()
  .min(1)
  .meta({ examples: [42] })
  .meta({ ref: 'id' })

export type Id = z.infer<typeof IdSchema>

export const AbusePredefinedReasonsSchema = z
  .array(
    z.enum([
      'violentOrAbusive',
      'hatefulOrAbusive',
      'spamOrMisleading',
      'privacy',
      'rights',
      'serverRules',
      'thumbnails',
      'captions',
    ]),
  )
  .meta({ examples: [['spamOrMisleading']] })
  .meta({ ref: 'AbusePredefinedReasons' })

export type AbusePredefinedReasons = z.infer<typeof AbusePredefinedReasonsSchema>

export const UsernameSchema = z
  .string()
  .regex(/\/^[a-z0-9._]+$\//)
  .min(1)
  .max(50)
  .meta({
    description: 'immutable name of the user, used to find or mention its actor',
    examples: ['chocobozzz'],
  })
  .meta({ ref: 'username' })

export type Username = z.infer<typeof UsernameSchema>

export const ActorSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    followersCount: z
      .int()
      .min(0)
      .meta({ description: 'number of followers of this actor, as seen by this instance' })
      .exactOptional(),
    followingCount: z
      .int()
      .min(0)
      .meta({
        description: 'number of actors subscribed to by this actor, as seen by this instance',
      })
      .exactOptional(),
    host: z
      .hostname()
      .meta({ description: 'server on which the actor is resident' })
      .exactOptional(),
    hostRedundancyAllowed: z
      .boolean()
      .meta({ description: "whether this actor's host allows redundancy of its videos" })
      .exactOptional(),
    id: IdSchema.exactOptional(),
    name: UsernameSchema.meta({
      description: 'immutable name of the actor, used to find or mention it',
    }).exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
    url: z.url().exactOptional(),
  })
  .meta({ ref: 'Actor' })

export type Actor = z.infer<typeof ActorSchema>

export const AccountSchema = z
  .intersection(
    ActorSchema,
    z.object({
      description: z
        .string()
        .meta({ description: "text or bio displayed on the account's profile" })
        .exactOptional(),
      displayName: z
        .string()
        .min(3)
        .max(120)
        .meta({ description: 'editable name of the account, displayed in its representations' })
        .exactOptional(),
      userId: z
        .unknown()
        .meta({ description: 'object id for the user tied to this account' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Account' })

export type Account = z.infer<typeof AccountSchema>

export const AbuseStateSetSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({ description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)' })
  .meta({ ref: 'AbuseStateSet' })

export type AbuseStateSet = z.infer<typeof AbuseStateSetSchema>

export const AbuseStateConstantSchema = z
  .object({ id: AbuseStateSetSchema.exactOptional(), label: z.string().exactOptional() })
  .meta({ ref: 'AbuseStateConstant' })

export type AbuseStateConstant = z.infer<typeof AbuseStateConstantSchema>

export const VideoInfoSchema = z
  .object({
    id: z.unknown().exactOptional(),
    name: z.unknown().exactOptional(),
    uuid: z.unknown().exactOptional(),
  })
  .meta({ ref: 'VideoInfo' })

export type VideoInfo = z.infer<typeof VideoInfoSchema>

export const AbuseSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    id: IdSchema.exactOptional(),
    moderationComment: z
      .string()
      .min(2)
      .max(3000)
      .meta({ examples: ['Decided to ban the server since it spams us regularly'] })
      .exactOptional(),
    predefinedReasons: AbusePredefinedReasonsSchema.exactOptional(),
    reason: z
      .string()
      .min(2)
      .max(3000)
      .meta({ examples: ['The video is a spam'] })
      .exactOptional(),
    reporterAccount: AccountSchema.exactOptional(),
    state: AbuseStateConstantSchema.exactOptional(),
    video: VideoInfoSchema.exactOptional(),
  })
  .meta({ ref: 'Abuse' })

export type Abuse = z.infer<typeof AbuseSchema>

export const ActorImageSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    path: z.string().exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
    width: z.int().exactOptional(),
  })
  .meta({ ref: 'ActorImage' })

export type ActorImage = z.infer<typeof ActorImageSchema>

export const AccountSummarySchema = z
  .object({
    avatars: z.array(ActorImageSchema).exactOptional(),
    displayName: z.string().exactOptional(),
    host: z.hostname().exactOptional(),
    id: z.int().exactOptional(),
    name: z.string().exactOptional(),
    url: z.url().exactOptional(),
  })
  .meta({ ref: 'AccountSummary' })

export type AccountSummary = z.infer<typeof AccountSummarySchema>

export const AbuseMessageSchema = z
  .object({
    account: AccountSummarySchema.exactOptional(),
    byModerator: z.boolean().exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    id: IdSchema.exactOptional(),
    message: z.string().min(2).max(3000).exactOptional(),
  })
  .meta({ ref: 'AbuseMessage' })

export type AbuseMessage = z.infer<typeof AbuseMessageSchema>

export const ActorInfoSchema = z
  .object({
    avatars: z.array(ActorImageSchema).exactOptional(),
    displayName: z.string().exactOptional(),
    host: z.hostname().exactOptional(),
    id: IdSchema.exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'ActorInfo' })

export type ActorInfo = z.infer<typeof ActorInfoSchema>

export const UserAdminFlagsSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({
    description: 'Admin flags for the user (None = `0`, Bypass video blocklist = `1`)',
    examples: [1],
  })
  .meta({ ref: 'UserAdminFlags' })

export type UserAdminFlags = z.infer<typeof UserAdminFlagsSchema>

export const UsernameChannelSchema = z
  .string()
  .regex(/\/^[a-zA-Z0-9\\-_.:]+$\//)
  .min(1)
  .max(50)
  .meta({
    description: 'immutable name of the channel, used to interact with its actor',
    examples: ['framasoft_videos'],
  })
  .meta({ ref: 'usernameChannel' })

export type UsernameChannel = z.infer<typeof UsernameChannelSchema>

export const PasswordSchema = z.string().min(6).max(255).meta({ ref: 'password' })

export type Password = z.infer<typeof PasswordSchema>

export const UserRoleSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: 'The user role (Admin = `0`, Moderator = `1`, User = `2`)', examples: [2] })
  .meta({ ref: 'UserRole' })

export type UserRole = z.infer<typeof UserRoleSchema>

export const AddUserSchema = z
  .object({
    adminFlags: UserAdminFlagsSchema.exactOptional(),
    channelName: UsernameChannelSchema.exactOptional(),
    email: z.email().meta({ description: 'The user email' }),
    password: PasswordSchema,
    role: UserRoleSchema,
    username: UsernameSchema,
    videoQuota: z.int().meta({ description: 'The user video quota in bytes', examples: [-1] }),
    videoQuotaDaily: z
      .int()
      .meta({ description: 'The user daily video quota in bytes', examples: [-1] }),
  })
  .meta({ ref: 'AddUser' })

export type AddUser = z.infer<typeof AddUserSchema>

export const AddUserResponseSchema = z
  .object({
    user: z
      .object({
        account: z.object({ id: IdSchema.exactOptional() }).exactOptional(),
        id: IdSchema.exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'AddUserResponse' })

export type AddUserResponse = z.infer<typeof AddUserResponseSchema>

export const BlockStatusSchema = z
  .object({
    accounts: z
      .record(
        z.string(),
        z.object({
          blockedByServer: z.boolean().exactOptional(),
          blockedByUser: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
    hosts: z
      .record(
        z.string(),
        z.object({
          blockedByServer: z.boolean().exactOptional(),
          blockedByUser: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BlockStatus' })

export type BlockStatus = z.infer<typeof BlockStatusSchema>

export const VideoCommentSchema = z
  .object({
    account: AccountSchema.exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    deletedAt: z.iso.datetime({ offset: true }).nullable().default(null).exactOptional(),
    id: IdSchema.exactOptional(),
    inReplyToCommentId: IdSchema.nullable().exactOptional(),
    isDeleted: z.boolean().default(false).exactOptional(),
    text: z
      .string()
      .min(1)
      .meta({ description: 'Text of the comment', examples: ['This video is wonderful!'] })
      .exactOptional(),
    threadId: IdSchema.exactOptional(),
    totalReplies: z.int().min(0).exactOptional(),
    totalRepliesFromVideoAuthor: z.int().min(0).exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
    url: z.url().exactOptional(),
    videoId: z.unknown().exactOptional(),
  })
  .meta({ ref: 'VideoComment' })

export type VideoComment = z.infer<typeof VideoCommentSchema>

export const CommentThreadPostResponseSchema = z
  .object({ comment: VideoCommentSchema.exactOptional() })
  .meta({ ref: 'CommentThreadPostResponse' })

export type CommentThreadPostResponse = z.infer<typeof CommentThreadPostResponseSchema>

export const CommentThreadResponseSchema = z
  .object({
    data: z.array(VideoCommentSchema).max(100).exactOptional(),
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({ ref: 'CommentThreadResponse' })

export type CommentThreadResponse = z.infer<typeof CommentThreadResponseSchema>

export const CustomHomepageSchema = z
  .object({ content: z.string().exactOptional() })
  .meta({ ref: 'CustomHomepage' })

export type CustomHomepage = z.infer<typeof CustomHomepageSchema>

export const FileRedundancyInformationSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    expiresOn: z.iso.datetime({ offset: true }).exactOptional(),
    fileUrl: z.url().exactOptional(),
    id: IdSchema.exactOptional(),
    size: z.int().exactOptional(),
    strategy: z.enum(['manual', 'most-views', 'trending', 'recently-added']).exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'FileRedundancyInformation' })

export type FileRedundancyInformation = z.infer<typeof FileRedundancyInformationSchema>

export const FollowSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    follower: ActorSchema.exactOptional(),
    following: ActorSchema.exactOptional(),
    id: IdSchema.exactOptional(),
    score: z
      .number()
      .meta({
        description:
          'score reflecting the reachability of the actor, with steps of `10` and a base score of `1000`.',
      })
      .exactOptional(),
    state: z.enum(['pending', 'accepted']).exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'Follow' })

export type Follow = z.infer<typeof FollowSchema>

export const GetMeVideoRatingSchema = z
  .object({
    id: IdSchema,
    rating: z.enum(['like', 'dislike', 'none']).meta({ description: 'Rating of the video' }),
  })
  .meta({ ref: 'GetMeVideoRating' })

export type GetMeVideoRating = z.infer<typeof GetMeVideoRatingSchema>

export const ImportVideosInChannelCreateSchema = z
  .object({
    externalChannelUrl: z.string().meta({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
    videoChannelSyncId: z
      .int()
      .meta({
        description:
          'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ImportVideosInChannelCreate' })

export type ImportVideosInChannelCreate = z.infer<typeof ImportVideosInChannelCreateSchema>

export const JobSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    data: z.any().exactOptional(),
    error: z.any().exactOptional(),
    finishedOn: z.iso.datetime({ offset: true }).exactOptional(),
    id: IdSchema.exactOptional(),
    processedOn: z.iso.datetime({ offset: true }).exactOptional(),
    state: z.enum(['active', 'completed', 'failed', 'waiting', 'delayed']).exactOptional(),
    type: z
      .enum([
        'activitypub-http-unicast',
        'activitypub-http-broadcast',
        'activitypub-http-fetcher',
        'activitypub-follow',
        'video-file-import',
        'video-transcoding',
        'email',
        'video-import',
        'videos-views-stats',
        'activitypub-refresher',
        'video-redundancy',
        'video-channel-import',
      ])
      .exactOptional(),
  })
  .meta({ ref: 'Job' })

export type Job = z.infer<typeof JobSchema>

export const LiveVideoLatencyModeSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description: 'The live latency mode (Default = `1`, High latency = `2`, Small Latency = `3`)',
  })
  .meta({ ref: 'LiveVideoLatencyMode' })

export type LiveVideoLatencyMode = z.infer<typeof LiveVideoLatencyModeSchema>

export const LiveVideoResponseSchema = z
  .object({
    latencyMode: LiveVideoLatencyModeSchema.meta({
      description: 'User can select live latency mode if enabled by the instance',
    }).exactOptional(),
    permanentLive: z
      .boolean()
      .meta({ description: 'User can stream multiple times in a permanent live' })
      .exactOptional(),
    rtmpUrl: z
      .string()
      .meta({ description: 'Included in the response if an appropriate token is provided' })
      .exactOptional(),
    rtmpsUrl: z
      .string()
      .meta({ description: 'Included in the response if an appropriate token is provided' })
      .exactOptional(),
    saveReplay: z.boolean().exactOptional(),
    streamKey: z
      .string()
      .meta({
        description:
          'RTMP stream key to use to stream into this live video. Included in the response if an appropriate token is provided',
      })
      .exactOptional(),
  })
  .meta({ ref: 'LiveVideoResponse' })

export type LiveVideoResponse = z.infer<typeof LiveVideoResponseSchema>

export const ShortUUIDSchema = z
  .string()
  .meta({
    description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
    examples: ['2y84q2MQUMWPbiEcxNXMgC'],
  })
  .meta({ ref: 'shortUUID' })

export type ShortUUID = z.infer<typeof ShortUUIDSchema>

export const UUIDv4Schema = z
  .uuid()
  .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
  .length(36)
  .meta({ examples: ['9c9de5e8-0a1e-484a-b099-e80766180a6d'] })
  .meta({ ref: 'UUIDv4' })

export type UUIDv4 = z.infer<typeof UUIDv4Schema>

export const LiveVideoSessionResponseSchema = z
  .object({
    endDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'End date of the live session' })
      .exactOptional(),
    error: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
      .nullable()
      .meta({
        description:
          'Error type if an error occurred during the live session:\n  - `1`: Bad socket health (transcoding is too slow)\n  - `2`: Max duration exceeded\n  - `3`: Quota exceeded\n  - `4`: Quota FFmpeg error\n  - `5`: Video has been blacklisted during the live\n',
      })
      .exactOptional(),
    id: z.int().exactOptional(),
    replayVideo: z
      .object({
        id: z.number().exactOptional(),
        shortUUID: ShortUUIDSchema.exactOptional(),
        uuid: UUIDv4Schema.exactOptional(),
      })
      .meta({ description: 'Video replay information' })
      .exactOptional(),
    startDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Start date of the live session' })
      .exactOptional(),
  })
  .meta({ ref: 'LiveVideoSessionResponse' })

export type LiveVideoSessionResponse = z.infer<typeof LiveVideoSessionResponseSchema>

export const LiveVideoUpdateSchema = z
  .object({
    latencyMode: LiveVideoLatencyModeSchema.meta({
      description: 'User can select live latency mode if enabled by the instance',
    }).exactOptional(),
    permanentLive: z
      .boolean()
      .meta({ description: 'User can stream multiple times in a permanent live' })
      .exactOptional(),
    saveReplay: z.boolean().exactOptional(),
  })
  .meta({ ref: 'LiveVideoUpdate' })

export type LiveVideoUpdate = z.infer<typeof LiveVideoUpdateSchema>

export const MRSSGroupContentSchema = z
  .object({
    duration: z.int().exactOptional(),
    fileSize: z.int().exactOptional(),
    framerate: z.int().exactOptional(),
    height: z.int().exactOptional(),
    lang: z.string().exactOptional(),
    type: z.string().exactOptional(),
    url: z.url().exactOptional(),
  })
  .meta({ ref: 'MRSSGroupContent' })

export type MRSSGroupContent = z.infer<typeof MRSSGroupContentSchema>

export const MRSSPeerLinkSchema = z
  .object({
    href: z.string().exactOptional(),
    type: z.literal('application/x-bittorrent').exactOptional(),
  })
  .meta({ ref: 'MRSSPeerLink' })

export type MRSSPeerLink = z.infer<typeof MRSSPeerLinkSchema>

export const NSFWPolicySchema = z
  .enum(['display', 'blur', 'do_not_list'])
  .meta({ ref: 'NSFWPolicy' })

export type NSFWPolicy = z.infer<typeof NSFWPolicySchema>

export const NotificationSchema = z
  .object({
    account: ActorInfoSchema.nullable().exactOptional(),
    actorFollow: z
      .object({
        follower: ActorInfoSchema.exactOptional(),
        following: z
          .object({
            displayName: z.string().exactOptional(),
            host: z.hostname().exactOptional(),
            name: z.string().exactOptional(),
            type: z.enum(['account', 'channel', 'instance']).exactOptional(),
          })
          .exactOptional(),
        id: IdSchema.exactOptional(),
        state: z.enum(['pending', 'accepted']).exactOptional(),
      })
      .nullable()
      .exactOptional(),
    comment: z
      .object({
        account: ActorInfoSchema.exactOptional(),
        id: IdSchema.exactOptional(),
        threadId: z.int().exactOptional(),
        video: VideoInfoSchema.exactOptional(),
      })
      .nullable()
      .exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    id: IdSchema.exactOptional(),
    read: z.boolean().exactOptional(),
    type: z
      .int()
      .meta({
        description:
          'Notification type, following the `UserNotificationType` enum:\n- `1` NEW_VIDEO_FROM_SUBSCRIPTION\n- `2` NEW_COMMENT_ON_MY_VIDEO\n- `3` NEW_ABUSE_FOR_MODERATORS\n- `4` BLACKLIST_ON_MY_VIDEO\n- `5` UNBLACKLIST_ON_MY_VIDEO\n- `6` MY_VIDEO_PUBLISHED\n- `7` MY_VIDEO_IMPORT_SUCCESS\n- `8` MY_VIDEO_IMPORT_ERROR\n- `9` NEW_USER_REGISTRATION\n- `10` NEW_FOLLOW\n- `11` COMMENT_MENTION\n- `12` VIDEO_AUTO_BLACKLIST_FOR_MODERATORS\n- `13` NEW_INSTANCE_FOLLOWER\n- `14` AUTO_INSTANCE_FOLLOWING\n- `15` ABUSE_STATE_CHANGE\n- `16` ABUSE_NEW_MESSAGE\n- `17` NEW_PLUGIN_VERSION\n- `18` NEW_PEERTUBE_VERSION\n',
      })
      .exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
    video: z
      .intersection(VideoInfoSchema, z.object({ channel: ActorInfoSchema.exactOptional() }))
      .nullable()
      .exactOptional(),
    videoAbuse: z
      .object({ id: IdSchema.exactOptional(), video: VideoInfoSchema.exactOptional() })
      .nullable()
      .exactOptional(),
    videoBlacklist: z
      .object({ id: IdSchema.exactOptional(), video: VideoInfoSchema.exactOptional() })
      .nullable()
      .exactOptional(),
    videoImport: z
      .object({
        id: IdSchema.exactOptional(),
        magnetUri: z.unknown().exactOptional(),
        targetUri: z.url().nullable().exactOptional(),
        torrentName: z.string().nullable().exactOptional(),
        video: VideoInfoSchema.nullable().exactOptional(),
      })
      .nullable()
      .exactOptional(),
  })
  .meta({ ref: 'Notification' })

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationListResponseSchema = z
  .object({
    data: z.array(NotificationSchema).max(100).exactOptional(),
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({ ref: 'NotificationListResponse' })

export type NotificationListResponse = z.infer<typeof NotificationListResponseSchema>

export const NotificationSettingValueSchema = z
  .int()
  .meta({
    description:
      'Notification type. One of the following values, or a sum of multiple values:\n- `0` NONE\n- `1` WEB\n- `2` EMAIL\n',
  })
  .meta({ ref: 'NotificationSettingValue' })

export type NotificationSettingValue = z.infer<typeof NotificationSettingValueSchema>

export const OAuthClientSchema = z
  .object({
    client_id: z
      .string()
      .regex(/\/^[a-z0-9]$\//)
      .length(32)
      .meta({ examples: ['v1ikx5hnfop4mdpnci8nsqh93c45rldf'] })
      .exactOptional(),
    client_secret: z
      .string()
      .regex(/\/^[a-zA-Z0-9]$\//)
      .length(32)
      .meta({ examples: ['AjWiOapPltI6EnsWQwlFarRtLh4u8tDt'] })
      .exactOptional(),
  })
  .meta({ ref: 'OAuthClient' })

export type OAuthClient = z.infer<typeof OAuthClientSchema>

export const OAuthTokenPasswordSchema = z
  .intersection(
    OAuthClientSchema,
    z.object({
      grant_type: z.enum(['password', 'refresh_token']).default('password').exactOptional(),
      password: PasswordSchema.exactOptional(),
      username: UsernameSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'OAuthToken-password' })

export type OAuthTokenPassword = z.infer<typeof OAuthTokenPasswordSchema>

export const OAuthTokenRefreshTokenSchema = z
  .intersection(
    OAuthClientSchema,
    z.object({
      grant_type: z.enum(['password', 'refresh_token']).default('password').exactOptional(),
      refresh_token: z
        .string()
        .meta({ examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'OAuthToken-refresh_token' })

export type OAuthTokenRefreshToken = z.infer<typeof OAuthTokenRefreshTokenSchema>

export const PlaybackMetricCreateSchema = z
  .object({
    downloadedBytesHTTP: z
      .number()
      .meta({
        description: 'How many bytes were downloaded with HTTP since the last metric creation',
      }),
    downloadedBytesP2P: z
      .number()
      .meta({
        description: 'How many bytes were downloaded with P2P since the last metric creation',
      }),
    errors: z
      .number()
      .meta({ description: 'How many errors occured since the last metric creation' }),
    fps: z.number().meta({ description: 'Current player video fps' }).exactOptional(),
    playerMode: z.enum(['p2p-media-loader', 'webtorrent']),
    resolution: z.number().meta({ description: 'Current player video resolution' }).exactOptional(),
    resolutionChanges: z
      .number()
      .meta({ description: 'How many resolution changes occured since the last metric creation' }),
    uploadedBytesP2P: z
      .number()
      .meta({
        description: 'How many bytes were uploaded with P2P since the last metric creation',
      }),
    videoId: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
  })
  .meta({ ref: 'PlaybackMetricCreate' })

export type PlaybackMetricCreate = z.infer<typeof PlaybackMetricCreateSchema>

export const VideoCategorySetSchema = z
  .int()
  .meta({
    description: 'category id of the video (see [/videos/categories](#operation/getCategories))',
    examples: [15],
  })
  .meta({ ref: 'VideoCategorySet' })

export type VideoCategorySet = z.infer<typeof VideoCategorySetSchema>

export const VideoConstantNumberCategorySchema = z
  .object({
    id: VideoCategorySetSchema.exactOptional(),
    label: z
      .string()
      .meta({ examples: ['Science & Technology'] })
      .exactOptional(),
  })
  .meta({ ref: 'VideoConstantNumber-Category' })

export type VideoConstantNumberCategory = z.infer<typeof VideoConstantNumberCategorySchema>

export const VideoChannelSummarySchema = z
  .object({
    avatars: z.array(ActorImageSchema).exactOptional(),
    displayName: z.string().exactOptional(),
    host: z.hostname().exactOptional(),
    id: IdSchema.exactOptional(),
    name: z.string().exactOptional(),
    url: z.url().exactOptional(),
  })
  .meta({ ref: 'VideoChannelSummary' })

export type VideoChannelSummary = z.infer<typeof VideoChannelSummarySchema>

export const VideoLanguageSetSchema = z
  .string()
  .meta({
    description: 'language id of the video (see [/videos/languages](#operation/getLanguages))',
    examples: ['en'],
  })
  .meta({ ref: 'VideoLanguageSet' })

export type VideoLanguageSet = z.infer<typeof VideoLanguageSetSchema>

export const VideoConstantStringLanguageSchema = z
  .object({
    id: VideoLanguageSetSchema.exactOptional(),
    label: z
      .string()
      .meta({ examples: ['English'] })
      .exactOptional(),
  })
  .meta({ ref: 'VideoConstantString-Language' })

export type VideoConstantStringLanguage = z.infer<typeof VideoConstantStringLanguageSchema>

export const VideoLicenceSetSchema = z
  .int()
  .meta({
    description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
    examples: [2],
  })
  .meta({ ref: 'VideoLicenceSet' })

export type VideoLicenceSet = z.infer<typeof VideoLicenceSetSchema>

export const VideoConstantNumberLicenceSchema = z
  .object({
    id: VideoLicenceSetSchema.exactOptional(),
    label: z
      .string()
      .meta({ examples: ['Attribution - Share Alike'] })
      .exactOptional(),
  })
  .meta({ ref: 'VideoConstantNumber-Licence' })

export type VideoConstantNumberLicence = z.infer<typeof VideoConstantNumberLicenceSchema>

export const VideoPrivacySetSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description: 'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
  })
  .meta({ ref: 'VideoPrivacySet' })

export type VideoPrivacySet = z.infer<typeof VideoPrivacySetSchema>

export const VideoPrivacyConstantSchema = z
  .object({ id: VideoPrivacySetSchema.exactOptional(), label: z.string().exactOptional() })
  .meta({ ref: 'VideoPrivacyConstant' })

export type VideoPrivacyConstant = z.infer<typeof VideoPrivacyConstantSchema>

export const VideoScheduledUpdateSchema = z
  .object({
    privacy: VideoPrivacySetSchema.exactOptional(),
    updateAt: z.iso.date().meta({ description: 'When to update the video' }),
  })
  .meta({ ref: 'VideoScheduledUpdate' })

export type VideoScheduledUpdate = z.infer<typeof VideoScheduledUpdateSchema>

export const VideoStateConstantSchema = z
  .object({
    id: z
      .union([
        z.literal(1),
        z.literal(2),
        z.literal(3),
        z.literal(4),
        z.literal(5),
        z.literal(6),
        z.literal(7),
        z.literal(8),
        z.literal(9),
      ])
      .meta({
        description:
          'The video state:\n- `1`: Published\n- `2`: To transcode\n- `3`: To import\n- `4`: Waiting for live stream\n- `5`: Live ended\n- `6`: To move to an external storage (object storage...)\n- `7`: Transcoding failed\n- `8`: Moving to an external storage failed\n- `9`: To edit using studio edition feature\n',
      })
      .exactOptional(),
    label: z.string().exactOptional(),
  })
  .meta({ ref: 'VideoStateConstant' })

export type VideoStateConstant = z.infer<typeof VideoStateConstantSchema>

export const VideoSchema = z
  .object({
    account: AccountSummarySchema.exactOptional(),
    blacklisted: z.boolean().nullable().exactOptional(),
    blacklistedReason: z.string().nullable().exactOptional(),
    category: VideoConstantNumberCategorySchema.meta({
      description: 'category in which the video is classified',
    }).exactOptional(),
    channel: VideoChannelSummarySchema.exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'time at which the video object was first drafted',
        examples: ['2017-10-01T10:52:46.396Z'],
      })
      .exactOptional(),
    description: z
      .string()
      .min(3)
      .max(250)
      .meta({
        description:
          'truncated description of the video, written in Markdown.\nResolve `descriptionPath` to get the full description of maximum `10000` characters.\n',
        examples: [
          '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\\r\\n*A decentralized video hosting network, based on fr...\n',
        ],
      })
      .exactOptional(),
    dislikes: z
      .int()
      .meta({ examples: [7] })
      .exactOptional(),
    duration: z
      .int()
      .meta({ description: 'duration of the video in seconds', examples: [1419] })
      .exactOptional(),
    embedPath: z
      .string()
      .meta({ examples: ['/videos/embed/a65bc12f-9383-462e-81ae-8207e8b434ee'] })
      .exactOptional(),
    id: IdSchema.meta({ description: 'object id for the video' }).exactOptional(),
    isLive: z.boolean().exactOptional(),
    isLocal: z.boolean().exactOptional(),
    language: VideoConstantStringLanguageSchema.meta({
      description: 'main language used in the video',
    }).exactOptional(),
    licence: VideoConstantNumberLicenceSchema.meta({
      description: 'licence under which the video is distributed',
    }).exactOptional(),
    likes: z
      .int()
      .meta({ examples: [42] })
      .exactOptional(),
    name: z
      .string()
      .min(3)
      .max(120)
      .meta({ description: 'title of the video', examples: ['What is PeerTube?'] })
      .exactOptional(),
    nsfw: z.boolean().exactOptional(),
    originallyPublishedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'used to represent a date of first publication, prior to the practical publication date of `publishedAt`',
        examples: ['2010-10-01T10:52:46.396Z'],
      })
      .exactOptional(),
    previewPath: z
      .string()
      .meta({ examples: ['/lazy-static/previews/a65bc12f-9383-462e-81ae-8207e8b434ee.jpg'] })
      .exactOptional(),
    privacy: VideoPrivacyConstantSchema.meta({
      description: 'privacy policy used to distribute the video',
    }).exactOptional(),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'time at which the video was marked as ready for playback (with restrictions depending on `privacy`). Usually set after a `state` evolution.',
        examples: ['2018-10-01T10:52:46.396Z'],
      })
      .exactOptional(),
    scheduledUpdate: VideoScheduledUpdateSchema.nullable().exactOptional(),
    shortUUID: ShortUUIDSchema.exactOptional(),
    state: VideoStateConstantSchema.meta({
      description:
        'represents the internal state of the video processing within the PeerTube instance',
    }).exactOptional(),
    thumbnailPath: z
      .string()
      .meta({ examples: ['/static/thumbnails/a65bc12f-9383-462e-81ae-8207e8b434ee.jpg'] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: "last time the video's metadata was modified",
        examples: ['2021-05-04T08:01:01.502Z'],
      })
      .exactOptional(),
    userHistory: z.object({ currentTime: z.int().exactOptional() }).nullable().exactOptional(),
    uuid: UUIDv4Schema.meta({
      description: 'universal identifier for the video, that can be used across instances',
    }).exactOptional(),
    views: z
      .int()
      .meta({ examples: [1337] })
      .exactOptional(),
    waitTranscoding: z.boolean().nullable().exactOptional(),
  })
  .meta({ ref: 'Video' })

export type Video = z.infer<typeof VideoSchema>

export const PlaylistElementSchema = z
  .object({
    position: z.int().exactOptional(),
    startTimestamp: z.int().exactOptional(),
    stopTimestamp: z.int().exactOptional(),
    video: VideoSchema.nullable().exactOptional(),
  })
  .meta({ ref: 'PlaylistElement' })

export type PlaylistElement = z.infer<typeof PlaylistElementSchema>

export const PluginSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    description: z.string().exactOptional(),
    enabled: z.boolean().exactOptional(),
    homepage: z
      .url()
      .meta({
        examples: [
          'https://framagit.org/framasoft/peertube/official-plugins/tree/master/peertube-plugin-auth-ldap',
        ],
      })
      .exactOptional(),
    latestVersion: z
      .string()
      .meta({ examples: ['0.0.3'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['peertube-plugin-auth-ldap'] })
      .exactOptional(),
    peertubeEngine: z
      .string()
      .meta({ examples: ['2.2.0'] })
      .exactOptional(),
    settings: z.any().exactOptional(),
    type: z
      .union([z.literal(1), z.literal(2)])
      .meta({ description: '- `1`: PLUGIN\n- `2`: THEME\n' })
      .exactOptional(),
    uninstalled: z.boolean().exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
    version: z
      .string()
      .meta({ examples: ['0.0.1'] })
      .exactOptional(),
  })
  .meta({ ref: 'Plugin' })

export type Plugin = z.infer<typeof PluginSchema>

export const PluginResponseSchema = z
  .object({
    data: z.array(PluginSchema).max(100).exactOptional(),
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({ ref: 'PluginResponse' })

export type PluginResponse = z.infer<typeof PluginResponseSchema>

export const PredefinedAbuseReasonsSchema = z
  .array(
    z.enum([
      'violentOrAbusive',
      'hatefulOrAbusive',
      'spamOrMisleading',
      'privacy',
      'rights',
      'serverRules',
      'thumbnails',
      'captions',
    ]),
  )
  .max(8)
  .meta({ description: 'Reason categories that help triage reports' })
  .meta({ ref: 'PredefinedAbuseReasons' })

export type PredefinedAbuseReasons = z.infer<typeof PredefinedAbuseReasonsSchema>

export const RegisterUserSchema = z
  .object({
    channel: z
      .object({
        displayName: z.string().exactOptional(),
        name: UsernameChannelSchema.exactOptional(),
      })
      .meta({
        description: 'channel base information used to create the first channel of the user',
      })
      .exactOptional(),
    displayName: z
      .string()
      .min(1)
      .max(120)
      .meta({ description: 'editable name of the user, displayed in its representations' })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'email of the user, used for login or service communications' }),
    password: PasswordSchema,
    username: UsernameSchema.meta({
      description: 'immutable name of the user, used to find or mention its actor',
    }),
  })
  .meta({ ref: 'RegisterUser' })

export type RegisterUser = z.infer<typeof RegisterUserSchema>

export const RequestTwoFactorResponseSchema = z
  .object({
    otpRequest: z
      .object({
        requestToken: z
          .string()
          .meta({ description: 'The token to send to confirm this request' })
          .exactOptional(),
        secret: z.string().meta({ description: 'The OTP secret' }).exactOptional(),
        uri: z.string().meta({ description: 'The OTP URI' }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'RequestTwoFactorResponse' })

export type RequestTwoFactorResponse = z.infer<typeof RequestTwoFactorResponseSchema>

export const SendClientLogSchema = z
  .object({
    level: z.enum(['error', 'warn']),
    message: z.string(),
    meta: z
      .string()
      .meta({ description: 'Additional information regarding this log' })
      .exactOptional(),
    stackTrace: z
      .string()
      .meta({ description: 'Stack trace of the error if there is one' })
      .exactOptional(),
    url: z.string().meta({ description: 'URL of the current user page' }),
    userAgent: z
      .string()
      .meta({ description: 'User agent of the web browser that sends the message' })
      .exactOptional(),
  })
  .meta({ ref: 'SendClientLog' })

export type SendClientLog = z.infer<typeof SendClientLogSchema>

export const VideoResolutionSetSchema = z
  .int()
  .meta({
    description:
      'Video resolution (`0`, `240`, `360`, `720`, `1080`, `1440` or `2160`)\n\n`0` is used as a special value for stillimage videos dedicated to audio, a.k.a. audio-only videos.\n',
    examples: [240],
  })
  .meta({ ref: 'VideoResolutionSet' })

export type VideoResolutionSet = z.infer<typeof VideoResolutionSetSchema>

export const ServerConfigSchema = z
  .object({
    autoBlacklist: z
      .object({
        videos: z
          .object({ ofUsers: z.object({ enabled: z.boolean().exactOptional() }).exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    avatar: z
      .object({
        extensions: z.array(z.string()).exactOptional(),
        file: z
          .object({ size: z.object({ max: z.int().exactOptional() }).exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    contactForm: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
    email: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
    followings: z
      .object({
        instance: z
          .object({
            autoFollowIndex: z.object({ indexUrl: z.url().exactOptional() }).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    homepage: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
    import: z
      .object({
        videoChannelSynchronization: z
          .object({ enabled: z.boolean().exactOptional() })
          .exactOptional(),
        videos: z
          .object({
            http: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
            torrent: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    instance: z
      .object({
        customizations: z
          .object({ css: z.string().exactOptional(), javascript: z.string().exactOptional() })
          .exactOptional(),
        defaultClientRoute: z.string().exactOptional(),
        defaultNSFWPolicy: z.string().exactOptional(),
        isNSFW: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        shortDescription: z.string().exactOptional(),
      })
      .exactOptional(),
    plugin: z.object({ registered: z.array(z.string()).exactOptional() }).exactOptional(),
    search: z
      .object({
        remoteUri: z
          .object({ anonymous: z.boolean().exactOptional(), users: z.boolean().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    serverCommit: z.string().exactOptional(),
    serverVersion: z.string().exactOptional(),
    signup: z
      .object({
        allowed: z.boolean().exactOptional(),
        allowedForCurrentIP: z.boolean().exactOptional(),
        requiresEmailVerification: z.boolean().exactOptional(),
      })
      .exactOptional(),
    theme: z.object({ registered: z.array(z.string()).exactOptional() }).exactOptional(),
    tracker: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
    transcoding: z
      .object({
        enabledResolutions: z.array(VideoResolutionSetSchema).exactOptional(),
        hls: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
        webtorrent: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
      })
      .exactOptional(),
    trending: z
      .object({ videos: z.object({ intervalDays: z.int().exactOptional() }).exactOptional() })
      .exactOptional(),
    user: z
      .object({
        videoQuota: z
          .int()
          .meta({ examples: [16810141515] })
          .exactOptional(),
        videoQuotaDaily: z
          .int()
          .meta({ examples: [1681014151] })
          .exactOptional(),
      })
      .exactOptional(),
    video: z
      .object({
        file: z.object({ extensions: z.array(z.string()).exactOptional() }).exactOptional(),
        image: z
          .object({
            extensions: z.array(z.string()).exactOptional(),
            size: z.object({ max: z.int().exactOptional() }).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    videoCaption: z
      .object({
        file: z
          .object({
            extensions: z.array(z.string()).exactOptional(),
            size: z.object({ max: z.int().exactOptional() }).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ServerConfig' })

export type ServerConfig = z.infer<typeof ServerConfigSchema>

export const ServerConfigAboutSchema = z
  .object({
    instance: z
      .object({
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        shortDescription: z.string().exactOptional(),
        terms: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ServerConfigAbout' })

export type ServerConfigAbout = z.infer<typeof ServerConfigAboutSchema>

export const ServerConfigCustomSchema = z
  .object({
    admin: z.object({ email: z.email().exactOptional() }).exactOptional(),
    autoBlacklist: z
      .object({
        videos: z
          .object({ ofUsers: z.object({ enabled: z.boolean().exactOptional() }).exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    cache: z
      .object({
        captions: z.object({ size: z.int().exactOptional() }).exactOptional(),
        previews: z.object({ size: z.int().exactOptional() }).exactOptional(),
      })
      .exactOptional(),
    contactForm: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
    followers: z
      .object({
        instance: z
          .object({
            enabled: z.boolean().exactOptional(),
            manualApproval: z.boolean().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    import: z
      .object({
        video_channel_synchronization: z
          .object({ enabled: z.boolean().exactOptional() })
          .exactOptional(),
        videos: z
          .object({
            http: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
            torrent: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    instance: z
      .object({
        customizations: z
          .object({ css: z.string().exactOptional(), javascript: z.string().exactOptional() })
          .exactOptional(),
        defaultClientRoute: z.string().exactOptional(),
        defaultNSFWPolicy: z.string().exactOptional(),
        description: z.string().exactOptional(),
        isNSFW: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        shortDescription: z.string().exactOptional(),
        terms: z.string().exactOptional(),
      })
      .exactOptional(),
    services: z
      .object({
        twitter: z
          .object({
            username: z.string().exactOptional(),
            whitelisted: z.boolean().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    signup: z
      .object({
        enabled: z.boolean().exactOptional(),
        limit: z.int().exactOptional(),
        requiresEmailVerification: z.boolean().exactOptional(),
      })
      .exactOptional(),
    theme: z.object({ default: z.string().exactOptional() }).exactOptional(),
    transcoding: z
      .object({
        allowAdditionalExtensions: z
          .boolean()
          .meta({
            description:
              'Allow your users to upload .mkv, .mov, .avi, .wmv, .flv, .f4v, .3g2, .3gp, .mts, m2ts, .mxf, .nut videos',
          })
          .exactOptional(),
        allowAudioFiles: z
          .boolean()
          .meta({
            description:
              'If a user uploads an audio file, PeerTube will create a video by merging the preview file and the audio file',
          })
          .exactOptional(),
        concurrency: z
          .number()
          .meta({ description: 'Amount of transcoding jobs to execute in parallel' })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        hls: z
          .object({ enabled: z.boolean().exactOptional() })
          .meta({ description: 'HLS-specific settings' })
          .exactOptional(),
        profile: z
          .literal('default')
          .meta({
            description:
              "New profiles can be added by plugins ; available in core PeerTube: 'default'.\n",
          })
          .exactOptional(),
        resolutions: z
          .object({
            '0p': z.boolean().exactOptional(),
            '1080p': z.boolean().exactOptional(),
            '1440p': z.boolean().exactOptional(),
            '144p': z.boolean().exactOptional(),
            '2160p': z.boolean().exactOptional(),
            '240p': z.boolean().exactOptional(),
            '360p': z.boolean().exactOptional(),
            '480p': z.boolean().exactOptional(),
            '720p': z.boolean().exactOptional(),
          })
          .meta({ description: 'Resolutions to transcode _new videos_ to' })
          .exactOptional(),
        threads: z
          .int()
          .meta({ description: 'Amount of threads used by ffmpeg for 1 transcoding job' })
          .exactOptional(),
        webtorrent: z
          .object({ enabled: z.boolean().exactOptional() })
          .meta({ description: 'WebTorrent-specific settings' })
          .exactOptional(),
      })
      .meta({ description: 'Settings pertaining to transcoding jobs' })
      .exactOptional(),
    user: z
      .object({
        videoQuota: z
          .int()
          .meta({ examples: [16810141515] })
          .exactOptional(),
        videoQuotaDaily: z
          .int()
          .meta({ examples: [1681014151] })
          .exactOptional(),
      })
      .meta({ description: 'Settings that apply to new users, if registration is enabled' })
      .exactOptional(),
  })
  .meta({ ref: 'ServerConfigCustom' })

export type ServerConfigCustom = z.infer<typeof ServerConfigCustomSchema>

export const ServerStatsSchema = z
  .object({
    activityPubMessagesProcessedPerSecond: z.number().exactOptional(),
    totalActivityPubMessagesErrors: z.number().exactOptional(),
    totalActivityPubMessagesProcessed: z.number().exactOptional(),
    totalActivityPubMessagesSuccesses: z.number().exactOptional(),
    totalActivityPubMessagesWaiting: z.number().exactOptional(),
    totalDailyActiveUsers: z.number().exactOptional(),
    totalInstanceFollowers: z.number().exactOptional(),
    totalInstanceFollowing: z.number().exactOptional(),
    totalLocalDailyActiveVideoChannels: z.number().exactOptional(),
    totalLocalMonthlyActiveVideoChannels: z.number().exactOptional(),
    totalLocalPlaylists: z.number().exactOptional(),
    totalLocalVideoChannels: z.number().exactOptional(),
    totalLocalVideoComments: z
      .number()
      .meta({ description: 'Total comments made by local users' })
      .exactOptional(),
    totalLocalVideoFilesSize: z.number().exactOptional(),
    totalLocalVideoViews: z
      .number()
      .meta({ description: 'Total video views made on the instance' })
      .exactOptional(),
    totalLocalVideos: z.number().exactOptional(),
    totalLocalWeeklyActiveVideoChannels: z.number().exactOptional(),
    totalMonthlyActiveUsers: z.number().exactOptional(),
    totalUsers: z.number().exactOptional(),
    totalVideoComments: z.number().exactOptional(),
    totalVideos: z.number().exactOptional(),
    totalWeeklyActiveUsers: z.number().exactOptional(),
    videosRedundancy: z
      .array(
        z.object({
          strategy: z.string().exactOptional(),
          totalSize: z.number().exactOptional(),
          totalUsed: z.number().exactOptional(),
          totalVideoFiles: z.number().exactOptional(),
          totalVideos: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ServerStats' })

export type ServerStats = z.infer<typeof ServerStatsSchema>

export const UpdateMeSchema = z
  .object({
    autoPlayNextVideo: z
      .boolean()
      .meta({ description: 'new preference regarding playing following videos automatically' })
      .exactOptional(),
    autoPlayNextVideoPlaylist: z
      .boolean()
      .meta({
        description: 'new preference regarding playing following playlist videos automatically',
      })
      .exactOptional(),
    autoPlayVideo: z
      .boolean()
      .meta({ description: 'new preference regarding playing videos automatically' })
      .exactOptional(),
    currentPassword: PasswordSchema.exactOptional(),
    displayNSFW: z
      .enum(['true', 'false', 'both'])
      .meta({ description: 'new NSFW display policy' })
      .exactOptional(),
    displayName: z
      .string()
      .min(3)
      .max(120)
      .meta({ description: 'new name of the user in its representations' })
      .exactOptional(),
    email: z
      .unknown()
      .meta({ description: 'new email used for login and service communications' })
      .exactOptional(),
    noAccountSetupWarningModal: z.boolean().exactOptional(),
    noInstanceConfigWarningModal: z.boolean().exactOptional(),
    noWelcomeModal: z.boolean().exactOptional(),
    p2pEnabled: z
      .boolean()
      .meta({ description: 'whether to enable P2P in the player or not' })
      .exactOptional(),
    password: PasswordSchema.exactOptional(),
    theme: z.string().exactOptional(),
    videoLanguages: z
      .array(z.string())
      .meta({ description: 'list of languages to filter videos down to' })
      .exactOptional(),
    videosHistoryEnabled: z
      .boolean()
      .meta({ description: 'whether to keep track of watched history or not' })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateMe' })

export type UpdateMe = z.infer<typeof UpdateMeSchema>

export const UpdateUserSchema = z
  .object({
    adminFlags: UserAdminFlagsSchema.exactOptional(),
    email: z.unknown().meta({ description: 'The updated email of the user' }).exactOptional(),
    emailVerified: z.boolean().meta({ description: 'Set the email as verified' }).exactOptional(),
    password: PasswordSchema.exactOptional(),
    pluginAuth: z
      .string()
      .nullable()
      .meta({
        description: 'The auth plugin to use to authenticate the user',
        examples: ['peertube-plugin-auth-saml2'],
      })
      .exactOptional(),
    role: UserRoleSchema.exactOptional(),
    videoQuota: z
      .int()
      .meta({ description: 'The updated video quota of the user in bytes' })
      .exactOptional(),
    videoQuotaDaily: z
      .int()
      .meta({ description: 'The updated daily video quota of the user in bytes' })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateUser' })

export type UpdateUser = z.infer<typeof UpdateUserSchema>

export const VideoChannelSchema = z
  .intersection(
    ActorSchema,
    z.object({
      banners: z.array(ActorImageSchema).exactOptional(),
      description: z
        .string()
        .min(3)
        .max(1000)
        .meta({ examples: ['Videos made with <3 by Framasoft'] })
        .exactOptional(),
      displayName: z
        .string()
        .min(1)
        .max(120)
        .meta({
          description: 'editable name of the channel, displayed in its representations',
          examples: ['Videos of Framasoft'],
        })
        .exactOptional(),
      isLocal: z.boolean().meta({ readOnly: true }).exactOptional(),
      ownerAccount: z
        .object({ id: z.int().exactOptional(), uuid: UUIDv4Schema.exactOptional() })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      support: z
        .string()
        .min(3)
        .max(1000)
        .meta({
          description:
            'text shown by default on all videos of this channel, to tell the audience how to support it',
          examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        })
        .exactOptional(),
      updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    }),
  )
  .meta({ ref: 'VideoChannel' })

export type VideoChannel = z.infer<typeof VideoChannelSchema>

export const UserSchema = z
  .object({
    account: AccountSchema.exactOptional(),
    autoPlayNextVideo: z
      .boolean()
      .meta({
        description:
          'Automatically start playing the upcoming video after the currently playing video',
      })
      .exactOptional(),
    autoPlayNextVideoPlaylist: z
      .boolean()
      .meta({
        description:
          'Automatically start playing the video on the playlist after the currently playing video',
      })
      .exactOptional(),
    autoPlayVideo: z
      .boolean()
      .meta({ description: 'Automatically start playing the video on the watch page' })
      .exactOptional(),
    blocked: z.boolean().exactOptional(),
    blockedReason: z.string().exactOptional(),
    createdAt: z.string().exactOptional(),
    email: z.email().meta({ description: 'The user email' }).exactOptional(),
    emailVerified: z
      .boolean()
      .meta({ description: 'Has the user confirmed their email address?' })
      .exactOptional(),
    id: IdSchema.meta({ readOnly: true }).exactOptional(),
    lastLoginDate: z.iso.datetime({ offset: true }).exactOptional(),
    noAccountSetupWarningModal: z.boolean().exactOptional(),
    noInstanceConfigWarningModal: z.boolean().exactOptional(),
    noWelcomeModal: z.boolean().exactOptional(),
    nsfwPolicy: NSFWPolicySchema.exactOptional(),
    p2pEnabled: z.boolean().meta({ description: 'Enable P2P in the player' }).exactOptional(),
    pluginAuth: z
      .string()
      .meta({ description: 'Auth plugin to use to authenticate the user' })
      .exactOptional(),
    role: z
      .object({
        id: UserRoleSchema.exactOptional(),
        label: z.enum(['User', 'Moderator', 'Administrator']).exactOptional(),
      })
      .exactOptional(),
    theme: z.string().meta({ description: 'Theme enabled by this user' }).exactOptional(),
    username: UsernameSchema.exactOptional(),
    videoChannels: z.array(VideoChannelSchema).exactOptional(),
    videoQuota: z
      .int()
      .meta({ description: 'The user video quota in bytes', examples: [-1] })
      .exactOptional(),
    videoQuotaDaily: z
      .int()
      .meta({ description: 'The user daily video quota in bytes', examples: [-1] })
      .exactOptional(),
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const UserRegistrationSchema = z
  .object({
    accountDisplayName: z.string().exactOptional(),
    channelDisplayName: z.string().exactOptional(),
    channelHandle: z.string().exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    email: z.email().exactOptional(),
    emailVerified: z.boolean().exactOptional(),
    id: IdSchema.exactOptional(),
    moderationResponse: z.string().nullable().exactOptional(),
    registrationReason: z.string().exactOptional(),
    state: z
      .object({
        id: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description: 'The registration state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
          })
          .exactOptional(),
        label: z.string().exactOptional(),
      })
      .exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
    user: z
      .object({ id: IdSchema.exactOptional() })
      .nullable()
      .meta({
        description:
          'If the registration has been accepted, this is a partial user object created by the registration',
      })
      .exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({ ref: 'UserRegistration' })

export type UserRegistration = z.infer<typeof UserRegistrationSchema>

export const UserRegistrationAcceptOrRejectSchema = z
  .object({
    moderationResponse: z.string().meta({ description: 'Moderation response to send to the user' }),
    preventEmailDelivery: z
      .boolean()
      .meta({
        description: "Set it to true if you don't want PeerTube to send an email to the user",
      })
      .exactOptional(),
  })
  .meta({ ref: 'UserRegistrationAcceptOrReject' })

export type UserRegistrationAcceptOrReject = z.infer<typeof UserRegistrationAcceptOrRejectSchema>

export const UserRegistrationRequestSchema = z
  .intersection(
    RegisterUserSchema,
    z.object({
      registrationReason: z
        .string()
        .meta({ description: 'reason for the user to register on the instance' }),
    }),
  )
  .meta({ ref: 'UserRegistrationRequest' })

export type UserRegistrationRequest = z.infer<typeof UserRegistrationRequestSchema>

export const UserViewingVideoSchema = z
  .object({
    currentTime: z
      .int()
      .meta({ description: 'timestamp within the video, in seconds', examples: [5] }),
    viewEvent: z
      .literal('seek')
      .meta({
        description: 'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'UserViewingVideo' })

export type UserViewingVideo = z.infer<typeof UserViewingVideoSchema>

export const UserWithStatsSchema = z
  .intersection(
    UserSchema,
    z.object({
      abusesAcceptedCount: z
        .int()
        .meta({
          description:
            'Count of reports/abuses created by the user and accepted/acted upon by the moderation team',
        })
        .exactOptional(),
      abusesCount: z
        .int()
        .meta({ description: 'Count of reports/abuses of which the user is a target' })
        .exactOptional(),
      abusesCreatedCount: z
        .int()
        .meta({ description: 'Count of reports/abuses created by the user' })
        .exactOptional(),
      videoCommentsCount: z
        .int()
        .meta({ description: 'Count of comments published' })
        .exactOptional(),
      videosCount: z.int().meta({ description: 'Count of videos published' }).exactOptional(),
    }),
  )
  .meta({ ref: 'UserWithStats' })

export type UserWithStats = z.infer<typeof UserWithStatsSchema>

export const VideoBlacklistSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    description: z.string().min(3).max(10000).exactOptional(),
    dislikes: z.int().exactOptional(),
    duration: z.int().exactOptional(),
    id: IdSchema.exactOptional(),
    likes: z.int().exactOptional(),
    name: z.string().min(3).max(120).exactOptional(),
    nsfw: z.boolean().exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
    uuid: UUIDv4Schema.exactOptional(),
    videoId: z.unknown().exactOptional(),
    views: z.int().exactOptional(),
  })
  .meta({ ref: 'VideoBlacklist' })

export type VideoBlacklist = z.infer<typeof VideoBlacklistSchema>

export const VideoCaptionSchema = z
  .object({
    captionPath: z.string().exactOptional(),
    language: VideoConstantStringLanguageSchema.exactOptional(),
  })
  .meta({ ref: 'VideoCaption' })

export type VideoCaption = z.infer<typeof VideoCaptionSchema>

export const VideoChannelEditSchema = z
  .object({
    description: z.any().meta({ description: 'Channel description' }).exactOptional(),
    displayName: z.any().meta({ description: 'Channel display name' }).exactOptional(),
    support: z.any().meta({ description: 'How to support/fund the channel' }).exactOptional(),
  })
  .meta({ ref: 'VideoChannelEdit' })

export type VideoChannelEdit = z.infer<typeof VideoChannelEditSchema>

export const VideoChannelCreateSchema = z
  .intersection(
    VideoChannelEditSchema,
    z.object({
      name: UsernameChannelSchema.meta({
        description: 'username of the channel to create',
      }).exactOptional(),
    }),
  )
  .meta({ ref: 'VideoChannelCreate' })

export type VideoChannelCreate = z.infer<typeof VideoChannelCreateSchema>

export const VideoChannelListSchema = z
  .object({
    data: z.array(z.intersection(VideoChannelSchema, ActorSchema)).exactOptional(),
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({ ref: 'VideoChannelList' })

export type VideoChannelList = z.infer<typeof VideoChannelListSchema>

export const VideoChannelSyncSchema = z
  .object({
    channel: VideoChannelSchema.exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    externalChannelUrl: z
      .string()
      .meta({ examples: ['https://youtube.com/c/UC_myfancychannel'] })
      .exactOptional(),
    id: IdSchema.exactOptional(),
    lastSyncAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    state: z
      .object({
        id: z
          .int()
          .meta({ examples: [2] })
          .exactOptional(),
        label: z
          .string()
          .meta({ examples: ['PROCESSING'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'VideoChannelSync' })

export type VideoChannelSync = z.infer<typeof VideoChannelSyncSchema>

export const VideoChannelSyncCreateSchema = z
  .object({
    externalChannelUrl: z
      .string()
      .meta({ examples: ['https://youtube.com/c/UC_myfancychannel'] })
      .exactOptional(),
    videoChannelId: IdSchema.exactOptional(),
  })
  .meta({ ref: 'VideoChannelSyncCreate' })

export type VideoChannelSyncCreate = z.infer<typeof VideoChannelSyncCreateSchema>

export const VideoChannelSyncListSchema = z
  .object({
    data: z.array(VideoChannelSyncSchema).exactOptional(),
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({ ref: 'VideoChannelSyncList' })

export type VideoChannelSyncList = z.infer<typeof VideoChannelSyncListSchema>

export const VideoChannelUpdateSchema = z
  .intersection(
    VideoChannelEditSchema,
    z.object({
      bulkVideosSupportUpdate: z
        .boolean()
        .meta({ description: 'Update the support field for all videos of this channel' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'VideoChannelUpdate' })

export type VideoChannelUpdate = z.infer<typeof VideoChannelUpdateSchema>

type VideoCommentThreadTreeType = {
  children?: VideoCommentThreadTreeType[]
  comment?: z.infer<typeof VideoCommentSchema>
}

export const VideoCommentThreadTreeSchema: z.ZodType<VideoCommentThreadTreeType> = z
  .object({
    children: z.array(z.lazy(() => VideoCommentThreadTreeSchema)).exactOptional(),
    comment: VideoCommentSchema.exactOptional(),
  })
  .meta({ ref: 'VideoCommentThreadTree' })

export type VideoCommentThreadTree = z.infer<typeof VideoCommentThreadTreeSchema>

export const VideoCommentsForXMLSchema = z
  .array(
    z.object({
      'content:encoded': z.string().exactOptional(),
      'dc:creator': z.string().exactOptional(),
      guid: z.string().exactOptional(),
      link: z.url().exactOptional(),
      pubDate: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .meta({ ref: 'VideoCommentsForXML' })

export type VideoCommentsForXML = z.infer<typeof VideoCommentsForXMLSchema>

export const VideoUploadRequestCommonSchema = z
  .object({
    category: VideoCategorySetSchema.exactOptional(),
    channelId: z
      .int()
      .min(1)
      .meta({ description: 'Channel id that will contain this video', examples: [3] }),
    commentsEnabled: z
      .boolean()
      .meta({ description: 'Enable or disable comments for this video' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Video description',
        examples: [
          '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
        ],
      })
      .exactOptional(),
    downloadEnabled: z
      .boolean()
      .meta({ description: 'Enable or disable downloading for this video' })
      .exactOptional(),
    language: VideoLanguageSetSchema.exactOptional(),
    licence: VideoLicenceSetSchema.exactOptional(),
    name: z
      .string()
      .min(3)
      .max(120)
      .meta({ description: 'Video name', examples: ['What is PeerTube?'] }),
    nsfw: z
      .boolean()
      .meta({ description: 'Whether or not this video contains sensitive content' })
      .exactOptional(),
    originallyPublishedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when the content was originally published' })
      .exactOptional(),
    previewfile: z.file().meta({ description: 'Video preview file' }).exactOptional(),
    privacy: VideoPrivacySetSchema.exactOptional(),
    scheduleUpdate: VideoScheduledUpdateSchema.exactOptional(),
    support: z
      .string()
      .meta({
        description: 'A text tell the audience how to support the video creator',
        examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
      })
      .exactOptional(),
    tags: z
      .array(z.string().min(2).max(30))
      .min(1)
      .max(5)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
        examples: [['framasoft', 'peertube']],
      })
      .exactOptional(),
    thumbnailfile: z.file().meta({ description: 'Video thumbnail file' }).exactOptional(),
    waitTranscoding: z
      .boolean()
      .meta({ description: 'Whether or not we wait transcoding before publish the video' })
      .exactOptional(),
  })
  .meta({ ref: 'VideoUploadRequestCommon' })

export type VideoUploadRequestCommon = z.infer<typeof VideoUploadRequestCommonSchema>

export const VideoCreateImportSchema = z
  .intersection(
    z.xor([
      z.object({ targetUrl: z.unknown() }),
      z.object({ magnetUri: z.unknown() }),
      z.object({ torrentfile: z.unknown() }),
    ]),
    VideoUploadRequestCommonSchema,
  )
  .meta({ ref: 'VideoCreateImport' })

export type VideoCreateImport = z.infer<typeof VideoCreateImportSchema>

export const VideoResolutionConstantSchema = z
  .object({
    id: VideoResolutionSetSchema.exactOptional(),
    label: z
      .string()
      .meta({ examples: ['240p'] })
      .exactOptional(),
  })
  .meta({ description: 'resolutions and their labels for the video' })
  .meta({ ref: 'VideoResolutionConstant' })

export type VideoResolutionConstant = z.infer<typeof VideoResolutionConstantSchema>

export const VideoFileSchema = z
  .object({
    fileDownloadUrl: z
      .url()
      .meta({
        description:
          'URL endpoint that transfers the video file as an attachment (so that the browser opens a download dialog)',
      })
      .exactOptional(),
    fileUrl: z.url().meta({ description: 'Direct URL of the video' }).exactOptional(),
    fps: z.number().meta({ description: 'Frames per second of the video file' }).exactOptional(),
    id: IdSchema.exactOptional(),
    magnetUri: z
      .url()
      .regex(/\/magnet:\?xt=urn:[a-z0-9]+:[a-z0-9]{32}\/i/)
      .meta({
        description:
          'magnet URI allowing to resolve the video via BitTorrent without a metainfo file',
      })
      .exactOptional(),
    metadataUrl: z
      .url()
      .meta({ description: 'URL dereferencing the output of ffprobe on the file' })
      .exactOptional(),
    resolution: VideoResolutionConstantSchema.exactOptional(),
    size: z.int().meta({ description: 'Video file size in bytes' }).exactOptional(),
    torrentDownloadUrl: z
      .url()
      .meta({
        description:
          'URL endpoint that transfers the torrent file as an attachment (so that the browser opens a download dialog)',
      })
      .exactOptional(),
    torrentUrl: z.url().meta({ description: 'Direct URL of the torrent file' }).exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'VideoFile' })

export type VideoFile = z.infer<typeof VideoFileSchema>

export const VideoStreamingPlaylistsHLSSchema = z
  .object({
    files: z
      .array(VideoFileSchema)
      .meta({
        description:
          'Video files associated to this playlist.\n\nThe difference with the root `files` property is that these files are fragmented, so they can be used in this streaming playlist (HLS, etc.)\n',
      })
      .exactOptional(),
    playlistUrl: z.url().exactOptional(),
    redundancies: z.array(z.object({ baseUrl: z.url().exactOptional() })).exactOptional(),
    segmentsSha256Url: z.url().exactOptional(),
  })
  .meta({ ref: 'VideoStreamingPlaylists-HLS' })

export type VideoStreamingPlaylistsHLS = z.infer<typeof VideoStreamingPlaylistsHLSSchema>

export const VideoStreamingPlaylistsSchema = z
  .intersection(
    z.object({
      id: IdSchema.exactOptional(),
      type: z.literal(1).meta({ description: 'Playlist type:\n- `1`: HLS\n' }).exactOptional(),
    }),
    VideoStreamingPlaylistsHLSSchema,
  )
  .meta({ ref: 'VideoStreamingPlaylists' })

export type VideoStreamingPlaylists = z.infer<typeof VideoStreamingPlaylistsSchema>

export const VideoDetailsSchema = z
  .intersection(
    VideoSchema,
    z.object({
      account: AccountSchema.exactOptional(),
      channel: VideoChannelSchema.exactOptional(),
      commentsEnabled: z.boolean().exactOptional(),
      descriptionPath: z
        .string()
        .meta({
          description: 'path at which to get the full description of maximum `10000` characters',
          examples: ['/api/v1/videos/9c9de5e8-0a1e-484a-b099-e80766180a6d/description'],
        })
        .exactOptional(),
      downloadEnabled: z.boolean().exactOptional(),
      files: z
        .array(VideoFileSchema)
        .meta({
          description:
            'WebTorrent/raw video files. If WebTorrent is disabled on the server:\n\n- field will be empty\n- video files will be found in `streamingPlaylists[].files` field\n',
        })
        .exactOptional(),
      streamingPlaylists: z
        .array(VideoStreamingPlaylistsSchema)
        .meta({
          description:
            'HLS playlists/manifest files. If HLS is disabled on the server:\n\n- field will be empty\n- video files will be found in `files` field\n',
        })
        .exactOptional(),
      support: z
        .string()
        .min(3)
        .max(1000)
        .meta({
          description: 'A text tell the audience how to support the video creator',
          examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        })
        .exactOptional(),
      tags: z
        .array(z.string().min(2).max(30))
        .min(1)
        .max(5)
        .meta({ examples: [['flowers', 'gardening']] })
        .exactOptional(),
      trackerUrls: z
        .array(z.url())
        .meta({
          examples: [
            ['https://peertube2.cpy.re/tracker/announce', 'wss://peertube2.cpy.re/tracker/socket'],
          ],
        })
        .exactOptional(),
      viewers: z
        .int()
        .meta({ description: 'If the video is a live, you have the amount of current viewers' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'VideoDetails' })

export type VideoDetails = z.infer<typeof VideoDetailsSchema>

export const VideoImportStateConstantSchema = z
  .object({
    id: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .meta({ description: 'The video import state (Pending = `1`, Success = `2`, Failed = `3`)' })
      .exactOptional(),
    label: z
      .string()
      .meta({ examples: ['Pending'] })
      .exactOptional(),
  })
  .meta({ ref: 'VideoImportStateConstant' })

export type VideoImportStateConstant = z.infer<typeof VideoImportStateConstantSchema>

export const VideoImportSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    error: z.string().meta({ readOnly: true }).exactOptional(),
    id: IdSchema.meta({ readOnly: true }).exactOptional(),
    magnetUri: z
      .url()
      .regex(/\/magnet:\?xt=urn:[a-z0-9]+:[a-z0-9]{32}\/i/)
      .meta({ description: "magnet URI allowing to resolve the import's source video" })
      .exactOptional(),
    state: VideoImportStateConstantSchema.meta({ readOnly: true }).exactOptional(),
    targetUrl: z
      .url()
      .meta({
        description: "remote URL where to find the import's source video",
        examples: ['https://framatube.org/videos/watch/9c9de5e8-0a1e-484a-b099-e80766180a6d'],
      })
      .exactOptional(),
    torrentName: z.string().meta({ readOnly: true }).exactOptional(),
    torrentfile: z
      .file()
      .meta({ description: 'Torrent file containing only the video file', writeOnly: true })
      .exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    video: VideoSchema.nullable().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'VideoImport' })

export type VideoImport = z.infer<typeof VideoImportSchema>

export const VideoImportsListSchema = z
  .object({
    data: z.array(VideoImportSchema).max(100).exactOptional(),
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({ ref: 'VideoImportsList' })

export type VideoImportsList = z.infer<typeof VideoImportsListSchema>

export const VideoListResponseSchema = z
  .object({
    data: z.array(VideoSchema).max(100).exactOptional(),
    total: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({ ref: 'VideoListResponse' })

export type VideoListResponse = z.infer<typeof VideoListResponseSchema>

export const VideoPlaylistPrivacySetSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({ description: 'Video playlist privacy policy (see [/video-playlists/privacies])' })
  .meta({ ref: 'VideoPlaylistPrivacySet' })

export type VideoPlaylistPrivacySet = z.infer<typeof VideoPlaylistPrivacySetSchema>

export const VideoPlaylistPrivacyConstantSchema = z
  .object({ id: VideoPlaylistPrivacySetSchema.exactOptional(), label: z.string().exactOptional() })
  .meta({ ref: 'VideoPlaylistPrivacyConstant' })

export type VideoPlaylistPrivacyConstant = z.infer<typeof VideoPlaylistPrivacyConstantSchema>

export const VideoPlaylistTypeSetSchema = z
  .union([z.literal(1), z.literal(2)])
  .meta({ description: 'The video playlist type (Regular = `1`, Watch Later = `2`)' })
  .meta({ ref: 'VideoPlaylistTypeSet' })

export type VideoPlaylistTypeSet = z.infer<typeof VideoPlaylistTypeSetSchema>

export const VideoPlaylistTypeConstantSchema = z
  .object({ id: VideoPlaylistTypeSetSchema.exactOptional(), label: z.string().exactOptional() })
  .meta({ ref: 'VideoPlaylistTypeConstant' })

export type VideoPlaylistTypeConstant = z.infer<typeof VideoPlaylistTypeConstantSchema>

export const VideoPlaylistSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    description: z.string().min(3).max(1000).exactOptional(),
    displayName: z.string().min(1).max(120).exactOptional(),
    id: IdSchema.exactOptional(),
    isLocal: z.boolean().exactOptional(),
    ownerAccount: AccountSummarySchema.exactOptional(),
    privacy: VideoPlaylistPrivacyConstantSchema.exactOptional(),
    shortUUID: ShortUUIDSchema.exactOptional(),
    thumbnailPath: z.string().exactOptional(),
    type: VideoPlaylistTypeConstantSchema.exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
    uuid: UUIDv4Schema.exactOptional(),
    videoChannel: VideoChannelSummarySchema.exactOptional(),
    videoLength: z.int().min(0).exactOptional(),
  })
  .meta({ ref: 'VideoPlaylist' })

export type VideoPlaylist = z.infer<typeof VideoPlaylistSchema>

export const VideoRatingSchema = z
  .object({
    rating: z.enum(['like', 'dislike', 'none']).meta({ description: 'Rating of the video' }),
    video: VideoSchema,
  })
  .meta({ ref: 'VideoRating' })

export type VideoRating = z.infer<typeof VideoRatingSchema>

export const VideoRedundancySchema = z
  .object({
    id: IdSchema.exactOptional(),
    name: z.string().exactOptional(),
    redundancies: z
      .object({
        files: z.array(FileRedundancyInformationSchema).exactOptional(),
        streamingPlaylists: z.array(FileRedundancyInformationSchema).exactOptional(),
      })
      .exactOptional(),
    url: z.url().exactOptional(),
    uuid: UUIDv4Schema.exactOptional(),
  })
  .meta({ ref: 'VideoRedundancy' })

export type VideoRedundancy = z.infer<typeof VideoRedundancySchema>

export const VideoSourceSchema = z
  .object({ filename: z.string().exactOptional() })
  .meta({ ref: 'VideoSource' })

export type VideoSource = z.infer<typeof VideoSourceSchema>

export const VideoStatsOverallSchema = z
  .object({
    averageWatchTime: z.number().exactOptional(),
    countries: z
      .array(z.object({ isoCode: z.string().exactOptional(), viewers: z.number().exactOptional() }))
      .exactOptional(),
    totalWatchTime: z.number().exactOptional(),
    viewersPeak: z.number().exactOptional(),
    viewersPeakDate: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'VideoStatsOverall' })

export type VideoStatsOverall = z.infer<typeof VideoStatsOverallSchema>

export const VideoStatsRetentionSchema = z
  .object({
    data: z
      .array(
        z.object({
          retentionPercent: z.number().exactOptional(),
          second: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'VideoStatsRetention' })

export type VideoStatsRetention = z.infer<typeof VideoStatsRetentionSchema>

export const VideoStatsTimeserieSchema = z
  .object({
    data: z
      .array(z.object({ date: z.string().exactOptional(), value: z.number().exactOptional() }))
      .exactOptional(),
  })
  .meta({ ref: 'VideoStatsTimeserie' })

export type VideoStatsTimeserie = z.infer<typeof VideoStatsTimeserieSchema>

export const VideoStudioCreateTaskSchema = z
  .array(
    z.union([
      z.object({
        name: z.literal('cut').exactOptional(),
        options: z
          .object({ end: z.int().exactOptional(), start: z.int().exactOptional() })
          .exactOptional(),
      }),
      z.object({
        name: z.literal('add-intro').exactOptional(),
        options: z.object({ file: z.file().exactOptional() }).exactOptional(),
      }),
      z.object({
        name: z.literal('add-outro').exactOptional(),
        options: z.object({ file: z.file().exactOptional() }).exactOptional(),
      }),
      z.object({
        name: z.literal('add-watermark').exactOptional(),
        options: z.object({ file: z.file().exactOptional() }).exactOptional(),
      }),
    ]),
  )
  .meta({ ref: 'VideoStudioCreateTask' })

export type VideoStudioCreateTask = z.infer<typeof VideoStudioCreateTaskSchema>

export const VideoTokenResponseSchema = z
  .object({
    files: z
      .object({
        expires: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'VideoTokenResponse' })

export type VideoTokenResponse = z.infer<typeof VideoTokenResponseSchema>

export const VideoUploadRequestLegacySchema = z
  .intersection(
    VideoUploadRequestCommonSchema,
    z.object({ videofile: z.file().meta({ description: 'Video file' }) }),
  )
  .meta({ ref: 'VideoUploadRequestLegacy' })

export type VideoUploadRequestLegacy = z.infer<typeof VideoUploadRequestLegacySchema>

export const VideoUploadRequestResumableSchema = z
  .intersection(
    VideoUploadRequestCommonSchema,
    z.object({
      filename: z
        .string()
        .meta({
          description: 'Video filename including extension',
          examples: ['what_is_peertube.mp4'],
        }),
      previewfile: z.file().meta({ description: 'Video preview file' }).exactOptional(),
      thumbnailfile: z.file().meta({ description: 'Video thumbnail file' }).exactOptional(),
    }),
  )
  .meta({ ref: 'VideoUploadRequestResumable' })

export type VideoUploadRequestResumable = z.infer<typeof VideoUploadRequestResumableSchema>

export const VideoUploadResponseSchema = z
  .object({
    video: z
      .object({
        id: z.unknown().exactOptional(),
        shortUUID: z.unknown().exactOptional(),
        uuid: z.unknown().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'VideoUploadResponse' })

export type VideoUploadResponse = z.infer<typeof VideoUploadResponseSchema>

export const VideosForXMLSchema = z
  .array(
    z.object({
      'content:encoded': z.string().meta({ description: 'video description' }).exactOptional(),
      'dc:creator': z.string().meta({ description: 'publisher user name' }).exactOptional(),
      description: z.string().meta({ description: 'video description' }).exactOptional(),
      enclosure: z
        .object({
          length: z.int().exactOptional(),
          type: z.literal('application/x-bittorrent').exactOptional(),
          url: z.url().exactOptional(),
        })
        .meta({ description: 'main streamable file for the video' })
        .exactOptional(),
      guid: z.string().meta({ description: 'video canonical URL' }).exactOptional(),
      link: z.url().meta({ description: 'video watch page URL' }).exactOptional(),
      'media:category': z.int().meta({ description: 'video category (MRSS)' }).exactOptional(),
      'media:community': z
        .object({
          'media:statistics': z.object({ views: z.int().exactOptional() }).exactOptional(),
        })
        .meta({
          description:
            'see [media:community](https://www.rssboard.org/media-rss#media-community) (MRSS)',
        })
        .exactOptional(),
      'media:description': z.string().exactOptional(),
      'media:embed': z
        .object({
          url: z
            .url()
            .meta({ description: 'video embed path, relative to the canonical URL domain (MRSS)' })
            .exactOptional(),
        })
        .exactOptional(),
      'media:group': z
        .array(z.union([MRSSPeerLinkSchema, MRSSGroupContentSchema]))
        .meta({
          description:
            'list of streamable files for the video. see [media:peerLink](https://www.rssboard.org/media-rss#media-peerlink) and [media:content](https://www.rssboard.org/media-rss#media-content) or  (MRSS)',
        })
        .exactOptional(),
      'media:player': z
        .object({
          url: z
            .url()
            .meta({ description: 'video watch path, relative to the canonical URL domain (MRSS)' })
            .exactOptional(),
        })
        .exactOptional(),
      'media:rating': z
        .enum(['nonadult', 'adult'])
        .meta({
          description: 'see [media:rating](https://www.rssboard.org/media-rss#media-rating) (MRSS)',
        })
        .exactOptional(),
      'media:thumbnail': z
        .object({
          height: z.int().exactOptional(),
          url: z.url().exactOptional(),
          width: z.int().exactOptional(),
        })
        .exactOptional(),
      'media:title': z
        .string()
        .meta({
          description:
            'see [media:title](https://www.rssboard.org/media-rss#media-title) (MRSS). We only use `plain` titles.',
        })
        .exactOptional(),
      pubDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'video publication date' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'VideosForXML' })

export type VideosForXML = z.infer<typeof VideosForXMLSchema>

export const AbuseIdParamsSchema = resolver(IdSchema)
export const AbuseMessageIdParamsSchema = resolver(IdSchema)
export const AbusesSortParamsSchema = resolver(z.enum(['-id', '-createdAt', '-state']))
export const ActorTypeParamsSchema = resolver(
  z.enum(['Person', 'Application', 'Group', 'Service', 'Organization']),
)
export const BlacklistsSortParamsSchema = resolver(
  z.enum(['-id', 'name', '-duration', '-views', '-likes', '-dislikes', '-uuid', '-createdAt']),
)
export const CaptionLanguageParamsSchema = resolver(VideoLanguageSetSchema)
export const CategoryOneOfParamsSchema = resolver(
  z.union([
    VideoCategorySetSchema,
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(VideoCategorySetSchema),
    ),
  ]),
)
export const ChannelHandleParamsSchema = resolver(
  z.string().meta({ examples: ['my_username | my_username@example.com'] }),
)
export const ChannelSyncIdParamsSchema = resolver(IdSchema)
export const CommentIdParamsSchema = resolver(IdSchema)
export const CommentsSortParamsSchema = resolver(z.enum(['-createdAt', '-totalReplies']))
export const CountParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100),
    )
    .default(15),
)
export const FollowStateParamsSchema = resolver(z.enum(['pending', 'accepted']))
export const FollowersSortParamsSchema = resolver(z.literal('createdAt'))
export const HasHLSFilesParamsSchema = resolver(z.stringbool())
export const HasWebtorrentFilesParamsSchema = resolver(z.stringbool())
export const IdParamsSchema = resolver(IdSchema)
export const IdOrUUIDParamsSchema = resolver(z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]))
export const IncludeParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
  ),
)
export const IsLiveParamsSchema = resolver(z.stringbool())
export const IsLocalParamsSchema = resolver(z.stringbool())
export const JobTypeParamsSchema = resolver(
  z.enum([
    'activitypub-follow',
    'activitypub-http-broadcast',
    'activitypub-http-fetcher',
    'activitypub-http-unicast',
    'email',
    'video-transcoding',
    'video-file-import',
    'video-import',
    'videos-views-stats',
    'activitypub-refresher',
    'video-redundancy',
    'video-live-ending',
    'video-channel-import',
  ]),
)
export const LanguageOneOfParamsSchema = resolver(
  z.union([
    VideoLanguageSetSchema,
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(VideoLanguageSetSchema),
    ),
  ]),
)
export const LicenceOneOfParamsSchema = resolver(
  z.union([
    VideoLicenceSetSchema,
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(VideoLicenceSetSchema),
    ),
  ]),
)
export const NameParamsSchema = resolver(
  z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
)
export const NpmNameParamsSchema = resolver(
  z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }),
)
export const NsfwParamsSchema = resolver(z.enum(['true', 'false']))
export const PlaylistElementIdParamsSchema = resolver(IdSchema)
export const PlaylistIdParamsSchema = resolver(IdSchema)
export const PrivacyOneOfParamsSchema = resolver(VideoPrivacySetSchema)
export const RegistrationIdParamsSchema = resolver(IdSchema)
export const ReinjectVideoFileTokenParamsSchema = resolver(z.stringbool())
export const SearchParamsSchema = resolver(z.string())
export const SearchTargetParamsSchema = resolver(z.enum(['local', 'search-index']))
export const SkipCountParamsSchema = resolver(z.enum(['true', 'false']).default('false'))
export const SortParamsSchema = resolver(z.string().meta({ examples: ['-createdAt'] }))
export const StartParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0),
  ),
)
export const StaticFilenameParamsSchema = resolver(z.string())
export const SubscriptionHandleParamsSchema = resolver(
  z.string().meta({ examples: ['my_username | my_username@example.com'] }),
)
export const SubscriptionsUrisParamsSchema = resolver(
  z.preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.url())),
)
export const TagsAllOfParamsSchema = resolver(
  z.union([
    z.string(),
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ]),
)
export const TagsOneOfParamsSchema = resolver(
  z.union([
    z.string(),
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()).max(5),
    ),
  ]),
)
export const ThreadIdParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const UsersBlockedParamsSchema = resolver(z.stringbool())
export const UsersSearchParamsSchema = resolver(z.string())
export const UsersSortParamsSchema = resolver(z.enum(['-id', '-username', '-createdAt']))
export const UuidsParamsSchema = resolver(z.any())
export const VideoFileTokenParamsSchema = resolver(z.string())
export const VideoPlaylistTypeParamsSchema = resolver(VideoPlaylistTypeSetSchema)
export const VideoRedundanciesSortParamsSchema = resolver(z.literal('name'))
export const VideosSearchSortParamsSchema = resolver(
  z.enum(['name', '-duration', '-createdAt', '-publishedAt', '-views', '-likes', '-match']),
)
export const VideosSortParamsSchema = resolver(
  z
    .enum([
      'name',
      '-duration',
      '-createdAt',
      '-publishedAt',
      '-views',
      '-likes',
      '-trending',
      '-hot',
      '-best',
    ])
    .meta({
      description:
        'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
    }),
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
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
          description: 'successful operation',
        },
      },
      summary:
        'third-party search index MAY be used instead of the local index, if enabled by the instance admin. see `searchTarget`',
    },
  },
}
