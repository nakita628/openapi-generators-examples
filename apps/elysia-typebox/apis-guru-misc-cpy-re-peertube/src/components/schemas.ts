import { t } from 'elysia'

export const IdSchema = t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 })

export const AbusePredefinedReasonsSchema = t.Array(
  t.UnionEnum(
    [
      'violentOrAbusive',
      'hatefulOrAbusive',
      'spamOrMisleading',
      'privacy',
      'rights',
      'serverRules',
      'thumbnails',
      'captions',
    ],
    { default: undefined },
  ),
  { example: ['spamOrMisleading'] },
)

export const UsernameSchema = t.String({
  pattern: '/^[a-z0-9._]+$/',
  minLength: 1,
  maxLength: 50,
  example: 'chocobozzz',
  description: 'immutable name of the user, used to find or mention its actor',
})

export const ActorSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  followersCount: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'number of followers of this actor, as seen by this instance',
    }),
  ),
  followingCount: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'number of actors subscribed to by this actor, as seen by this instance',
    }),
  ),
  host: t.Optional(
    t.String({ format: 'hostname', description: 'server on which the actor is resident' }),
  ),
  hostRedundancyAllowed: t.Optional(
    t.Boolean({ description: "whether this actor's host allows redundancy of its videos" }),
  ),
  id: t.Optional(IdSchema),
  name: t.Optional(UsernameSchema),
  updatedAt: t.Optional(t.Date()),
  url: t.Optional(t.String({ format: 'url' })),
})

export const AccountSchema = t.Intersect([
  ActorSchema,
  t.Object({
    description: t.Optional(
      t.String({ description: "text or bio displayed on the account's profile" }),
    ),
    displayName: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 120,
        description: 'editable name of the account, displayed in its representations',
      }),
    ),
    userId: t.Optional(t.Unknown()),
  }),
])

export const AbuseStateSetSchema = t.UnionEnum([1, 2, 3], {
  description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
  default: undefined,
})

export const AbuseStateConstantSchema = t.Object({
  id: t.Optional(AbuseStateSetSchema),
  label: t.Optional(t.String()),
})

export const VideoInfoSchema = t.Object({
  id: t.Optional(t.Unknown()),
  name: t.Optional(t.Unknown()),
  uuid: t.Optional(t.Unknown()),
})

export const AbuseSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  id: t.Optional(IdSchema),
  moderationComment: t.Optional(
    t.String({
      minLength: 2,
      maxLength: 3000,
      example: 'Decided to ban the server since it spams us regularly',
    }),
  ),
  predefinedReasons: t.Optional(AbusePredefinedReasonsSchema),
  reason: t.Optional(t.String({ minLength: 2, maxLength: 3000, example: 'The video is a spam' })),
  reporterAccount: t.Optional(AccountSchema),
  state: t.Optional(AbuseStateConstantSchema),
  video: t.Optional(VideoInfoSchema),
})

export const ActorImageSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  path: t.Optional(t.String()),
  updatedAt: t.Optional(t.Date()),
  width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const AccountSummarySchema = t.Object({
  avatars: t.Optional(t.Array(ActorImageSchema)),
  displayName: t.Optional(t.String()),
  host: t.Optional(t.String({ format: 'hostname' })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  url: t.Optional(t.String({ format: 'url' })),
})

export const AbuseMessageSchema = t.Object({
  account: t.Optional(AccountSummarySchema),
  byModerator: t.Optional(t.Boolean()),
  createdAt: t.Optional(t.Date()),
  id: t.Optional(IdSchema),
  message: t.Optional(t.String({ minLength: 2, maxLength: 3000 })),
})

export const ActorInfoSchema = t.Object({
  avatars: t.Optional(t.Array(ActorImageSchema)),
  displayName: t.Optional(t.String()),
  host: t.Optional(t.String({ format: 'hostname' })),
  id: t.Optional(IdSchema),
  name: t.Optional(t.String()),
})

export const UserAdminFlagsSchema = t.UnionEnum([0, 1], {
  example: 1,
  description: 'Admin flags for the user (None = `0`, Bypass video blocklist = `1`)',
  default: undefined,
})

export const UsernameChannelSchema = t.String({
  pattern: '/^[a-zA-Z0-9\\\\-_.:]+$/',
  minLength: 1,
  maxLength: 50,
  example: 'framasoft_videos',
  description: 'immutable name of the channel, used to interact with its actor',
})

export const PasswordSchema = t.String({ minLength: 6, maxLength: 255 })

export const UserRoleSchema = t.UnionEnum([0, 1, 2], {
  example: 2,
  description: 'The user role (Admin = `0`, Moderator = `1`, User = `2`)',
  default: undefined,
})

export const AddUserSchema = t.Object({
  adminFlags: t.Optional(UserAdminFlagsSchema),
  channelName: t.Optional(UsernameChannelSchema),
  email: t.String({ format: 'email', description: 'The user email' }),
  password: PasswordSchema,
  role: UserRoleSchema,
  username: UsernameSchema,
  videoQuota: t.Integer({
    maximum: 9007199254740991,
    example: -1,
    description: 'The user video quota in bytes',
  }),
  videoQuotaDaily: t.Integer({
    maximum: 9007199254740991,
    example: -1,
    description: 'The user daily video quota in bytes',
  }),
})

export const AddUserResponseSchema = t.Object({
  user: t.Optional(
    t.Object({
      account: t.Optional(t.Object({ id: t.Optional(IdSchema) })),
      id: t.Optional(IdSchema),
    }),
  ),
})

export const BlockStatusSchema = t.Object({
  accounts: t.Optional(
    t.Record(
      t.String(),
      t.Object({
        blockedByServer: t.Optional(t.Boolean()),
        blockedByUser: t.Optional(t.Boolean()),
      }),
    ),
  ),
  hosts: t.Optional(
    t.Record(
      t.String(),
      t.Object({
        blockedByServer: t.Optional(t.Boolean()),
        blockedByUser: t.Optional(t.Boolean()),
      }),
    ),
  ),
})

export const VideoCommentSchema = t.Object({
  account: t.Optional(AccountSchema),
  createdAt: t.Optional(t.Date()),
  deletedAt: t.Optional(t.Union([t.Date({ default: null }), t.Null()])),
  id: t.Optional(IdSchema),
  inReplyToCommentId: t.Optional(t.Union([IdSchema, t.Null()])),
  isDeleted: t.Optional(t.Boolean({ default: false })),
  text: t.Optional(
    t.String({
      minLength: 1,
      example: 'This video is wonderful!',
      description: 'Text of the comment',
    }),
  ),
  threadId: t.Optional(IdSchema),
  totalReplies: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  totalRepliesFromVideoAuthor: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  updatedAt: t.Optional(t.Date()),
  url: t.Optional(t.String({ format: 'url' })),
  videoId: t.Optional(t.Unknown()),
})

export const CommentThreadPostResponseSchema = t.Object({ comment: t.Optional(VideoCommentSchema) })

export const CommentThreadResponseSchema = t.Object({
  data: t.Optional(t.Array(VideoCommentSchema, { maxItems: 100 })),
  total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})

export const CustomHomepageSchema = t.Object({ content: t.Optional(t.String()) })

export const FileRedundancyInformationSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  expiresOn: t.Optional(t.Date()),
  fileUrl: t.Optional(t.String({ format: 'url' })),
  id: t.Optional(IdSchema),
  size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  strategy: t.Optional(
    t.UnionEnum(['manual', 'most-views', 'trending', 'recently-added'], { default: undefined }),
  ),
  updatedAt: t.Optional(t.Date()),
})

export const FollowSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  follower: t.Optional(ActorSchema),
  following: t.Optional(ActorSchema),
  id: t.Optional(IdSchema),
  score: t.Optional(
    t.Number({
      description:
        'score reflecting the reachability of the actor, with steps of `10` and a base score of `1000`.',
    }),
  ),
  state: t.Optional(t.UnionEnum(['pending', 'accepted'], { default: undefined })),
  updatedAt: t.Optional(t.Date()),
})

export const GetMeVideoRatingSchema = t.Object({
  id: IdSchema,
  rating: t.UnionEnum(['like', 'dislike', 'none'], {
    description: 'Rating of the video',
    default: undefined,
  }),
})

export const ImportVideosInChannelCreateSchema = t.Object({
  externalChannelUrl: t.String({ example: 'https://youtube.com/c/UC_myfancychannel' }),
  videoChannelSyncId: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
    }),
  ),
})

export const JobSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  data: t.Optional(t.Object({})),
  error: t.Optional(t.Object({})),
  finishedOn: t.Optional(t.Date()),
  id: t.Optional(IdSchema),
  processedOn: t.Optional(t.Date()),
  state: t.Optional(
    t.UnionEnum(['active', 'completed', 'failed', 'waiting', 'delayed'], { default: undefined }),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
})

export const LiveVideoLatencyModeSchema = t.UnionEnum([1, 2, 3], {
  description: 'The live latency mode (Default = `1`, High latency = `2`, Small Latency = `3`)',
  default: undefined,
})

export const LiveVideoResponseSchema = t.Object({
  latencyMode: t.Optional(LiveVideoLatencyModeSchema),
  permanentLive: t.Optional(
    t.Boolean({ description: 'User can stream multiple times in a permanent live' }),
  ),
  rtmpUrl: t.Optional(
    t.String({ description: 'Included in the response if an appropriate token is provided' }),
  ),
  rtmpsUrl: t.Optional(
    t.String({ description: 'Included in the response if an appropriate token is provided' }),
  ),
  saveReplay: t.Optional(t.Boolean()),
  streamKey: t.Optional(
    t.String({
      description:
        'RTMP stream key to use to stream into this live video. Included in the response if an appropriate token is provided',
    }),
  ),
})

export const ShortUUIDSchema = t.String({
  example: '2y84q2MQUMWPbiEcxNXMgC',
  description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
})

export const UUIDv4Schema = t.String({
  format: 'uuid',
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
  minLength: 36,
  maxLength: 36,
  example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
})

export const LiveVideoSessionResponseSchema = t.Object({
  endDate: t.Optional(t.Union([t.Date({ description: 'End date of the live session' }), t.Null()])),
  error: t.Optional(
    t.Union([
      t.UnionEnum([1, 2, 3, 4, 5], {
        description:
          'Error type if an error occurred during the live session:\n  - `1`: Bad socket health (transcoding is too slow)\n  - `2`: Max duration exceeded\n  - `3`: Quota exceeded\n  - `4`: Quota FFmpeg error\n  - `5`: Video has been blacklisted during the live\n',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  replayVideo: t.Optional(
    t.Object(
      {
        id: t.Optional(t.Number()),
        shortUUID: t.Optional(ShortUUIDSchema),
        uuid: t.Optional(UUIDv4Schema),
      },
      { description: 'Video replay information' },
    ),
  ),
  startDate: t.Optional(t.Date({ description: 'Start date of the live session' })),
})

export const LiveVideoUpdateSchema = t.Object({
  latencyMode: t.Optional(LiveVideoLatencyModeSchema),
  permanentLive: t.Optional(
    t.Boolean({ description: 'User can stream multiple times in a permanent live' }),
  ),
  saveReplay: t.Optional(t.Boolean()),
})

export const MRSSGroupContentSchema = t.Object({
  duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  fileSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  framerate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  lang: t.Optional(t.String()),
  type: t.Optional(t.String()),
  url: t.Optional(t.String({ format: 'url' })),
})

export const MRSSPeerLinkSchema = t.Object({
  href: t.Optional(t.String()),
  type: t.Optional(t.Literal('application/x-bittorrent')),
})

export const NSFWPolicySchema = t.UnionEnum(['display', 'blur', 'do_not_list'], {
  default: undefined,
})

export const NotificationSchema = t.Object({
  account: t.Optional(t.Union([ActorInfoSchema, t.Null()])),
  actorFollow: t.Optional(
    t.Union([
      t.Object({
        follower: t.Optional(ActorInfoSchema),
        following: t.Optional(
          t.Object({
            displayName: t.Optional(t.String()),
            host: t.Optional(t.String({ format: 'hostname' })),
            name: t.Optional(t.String()),
            type: t.Optional(
              t.UnionEnum(['account', 'channel', 'instance'], { default: undefined }),
            ),
          }),
        ),
        id: t.Optional(IdSchema),
        state: t.Optional(t.UnionEnum(['pending', 'accepted'], { default: undefined })),
      }),
      t.Null(),
    ]),
  ),
  comment: t.Optional(
    t.Union([
      t.Object({
        account: t.Optional(ActorInfoSchema),
        id: t.Optional(IdSchema),
        threadId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        video: t.Optional(VideoInfoSchema),
      }),
      t.Null(),
    ]),
  ),
  createdAt: t.Optional(t.Date()),
  id: t.Optional(IdSchema),
  read: t.Optional(t.Boolean()),
  type: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Notification type, following the `UserNotificationType` enum:\n- `1` NEW_VIDEO_FROM_SUBSCRIPTION\n- `2` NEW_COMMENT_ON_MY_VIDEO\n- `3` NEW_ABUSE_FOR_MODERATORS\n- `4` BLACKLIST_ON_MY_VIDEO\n- `5` UNBLACKLIST_ON_MY_VIDEO\n- `6` MY_VIDEO_PUBLISHED\n- `7` MY_VIDEO_IMPORT_SUCCESS\n- `8` MY_VIDEO_IMPORT_ERROR\n- `9` NEW_USER_REGISTRATION\n- `10` NEW_FOLLOW\n- `11` COMMENT_MENTION\n- `12` VIDEO_AUTO_BLACKLIST_FOR_MODERATORS\n- `13` NEW_INSTANCE_FOLLOWER\n- `14` AUTO_INSTANCE_FOLLOWING\n- `15` ABUSE_STATE_CHANGE\n- `16` ABUSE_NEW_MESSAGE\n- `17` NEW_PLUGIN_VERSION\n- `18` NEW_PEERTUBE_VERSION\n',
    }),
  ),
  updatedAt: t.Optional(t.Date()),
  video: t.Optional(
    t.Union([
      t.Intersect([VideoInfoSchema, t.Object({ channel: t.Optional(ActorInfoSchema) })]),
      t.Null(),
    ]),
  ),
  videoAbuse: t.Optional(
    t.Union([t.Object({ id: t.Optional(IdSchema), video: t.Optional(VideoInfoSchema) }), t.Null()]),
  ),
  videoBlacklist: t.Optional(
    t.Union([t.Object({ id: t.Optional(IdSchema), video: t.Optional(VideoInfoSchema) }), t.Null()]),
  ),
  videoImport: t.Optional(
    t.Union([
      t.Object({
        id: t.Optional(IdSchema),
        magnetUri: t.Optional(t.Unknown()),
        targetUri: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
        torrentName: t.Optional(t.Union([t.String(), t.Null()])),
        video: t.Optional(VideoInfoSchema),
      }),
      t.Null(),
    ]),
  ),
})

export const NotificationListResponseSchema = t.Object({
  data: t.Optional(t.Array(NotificationSchema, { maxItems: 100 })),
  total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})

export const NotificationSettingValueSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'Notification type. One of the following values, or a sum of multiple values:\n- `0` NONE\n- `1` WEB\n- `2` EMAIL\n',
})

export const OAuthClientSchema = t.Object({
  client_id: t.Optional(
    t.String({
      pattern: '/^[a-z0-9]$/',
      minLength: 32,
      maxLength: 32,
      example: 'v1ikx5hnfop4mdpnci8nsqh93c45rldf',
    }),
  ),
  client_secret: t.Optional(
    t.String({
      pattern: '/^[a-zA-Z0-9]$/',
      minLength: 32,
      maxLength: 32,
      example: 'AjWiOapPltI6EnsWQwlFarRtLh4u8tDt',
    }),
  ),
})

export const OAuthTokenPasswordSchema = t.Intersect([
  OAuthClientSchema,
  t.Object({
    grant_type: t.Optional(t.UnionEnum(['password', 'refresh_token'], { default: 'password' })),
    password: t.Optional(PasswordSchema),
    username: t.Optional(UsernameSchema),
  }),
])

export const OAuthTokenRefreshTokenSchema = t.Intersect([
  OAuthClientSchema,
  t.Object({
    grant_type: t.Optional(t.UnionEnum(['password', 'refresh_token'], { default: 'password' })),
    refresh_token: t.Optional(t.String({ example: '2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7' })),
  }),
])

export const PlaybackMetricCreateSchema = t.Object({
  downloadedBytesHTTP: t.Number({
    description: 'How many bytes were downloaded with HTTP since the last metric creation',
  }),
  downloadedBytesP2P: t.Number({
    description: 'How many bytes were downloaded with P2P since the last metric creation',
  }),
  errors: t.Number({ description: 'How many errors occured since the last metric creation' }),
  fps: t.Optional(t.Number({ description: 'Current player video fps' })),
  playerMode: t.UnionEnum(['p2p-media-loader', 'webtorrent'], { default: undefined }),
  resolution: t.Optional(t.Number({ description: 'Current player video resolution' })),
  resolutionChanges: t.Number({
    description: 'How many resolution changes occured since the last metric creation',
  }),
  uploadedBytesP2P: t.Number({
    description: 'How many bytes were uploaded with P2P since the last metric creation',
  }),
  videoId: t.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
})

export const VideoCategorySetSchema = t.Integer({
  maximum: 9007199254740991,
  example: 15,
  description: 'category id of the video (see [/videos/categories](#operation/getCategories))',
})

export const VideoConstantNumberCategorySchema = t.Object({
  id: t.Optional(VideoCategorySetSchema),
  label: t.Optional(t.String({ example: 'Science & Technology' })),
})

export const VideoChannelSummarySchema = t.Object({
  avatars: t.Optional(t.Array(ActorImageSchema)),
  displayName: t.Optional(t.String()),
  host: t.Optional(t.String({ format: 'hostname' })),
  id: t.Optional(IdSchema),
  name: t.Optional(t.String()),
  url: t.Optional(t.String({ format: 'url' })),
})

export const VideoLanguageSetSchema = t.String({
  example: 'en',
  description: 'language id of the video (see [/videos/languages](#operation/getLanguages))',
})

export const VideoConstantStringLanguageSchema = t.Object({
  id: t.Optional(VideoLanguageSetSchema),
  label: t.Optional(t.String({ example: 'English' })),
})

export const VideoLicenceSetSchema = t.Integer({
  maximum: 9007199254740991,
  example: 2,
  description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
})

export const VideoConstantNumberLicenceSchema = t.Object({
  id: t.Optional(VideoLicenceSetSchema),
  label: t.Optional(t.String({ example: 'Attribution - Share Alike' })),
})

export const VideoPrivacySetSchema = t.UnionEnum([1, 2, 3, 4], {
  description: 'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
  default: undefined,
})

export const VideoPrivacyConstantSchema = t.Object({
  id: t.Optional(VideoPrivacySetSchema),
  label: t.Optional(t.String()),
})

export const VideoScheduledUpdateSchema = t.Object({
  privacy: t.Optional(VideoPrivacySetSchema),
  updateAt: t.Date({ description: 'When to update the video' }),
})

export const VideoStateConstantSchema = t.Object({
  id: t.Optional(
    t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8, 9], {
      description:
        'The video state:\n- `1`: Published\n- `2`: To transcode\n- `3`: To import\n- `4`: Waiting for live stream\n- `5`: Live ended\n- `6`: To move to an external storage (object storage...)\n- `7`: Transcoding failed\n- `8`: Moving to an external storage failed\n- `9`: To edit using studio edition feature\n',
      default: undefined,
    }),
  ),
  label: t.Optional(t.String()),
})

export const VideoSchema = t.Object({
  account: t.Optional(AccountSummarySchema),
  blacklisted: t.Optional(t.Union([t.Boolean(), t.Null()])),
  blacklistedReason: t.Optional(t.Union([t.String(), t.Null()])),
  category: t.Optional(VideoConstantNumberCategorySchema),
  channel: t.Optional(VideoChannelSummarySchema),
  createdAt: t.Optional(
    t.Date({
      example: '2017-10-01T10:52:46.396Z',
      description: 'time at which the video object was first drafted',
    }),
  ),
  description: t.Optional(
    t.String({
      minLength: 3,
      maxLength: 250,
      example:
        '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\\r\\n*A decentralized video hosting network, based on fr...\n',
      description:
        'truncated description of the video, written in Markdown.\nResolve `descriptionPath` to get the full description of maximum `10000` characters.\n',
    }),
  ),
  dislikes: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7 })),
  duration: t.Optional(
    t.Integer({
      format: 'seconds',
      maximum: 9007199254740991,
      example: 1419,
      description: 'duration of the video in seconds',
    }),
  ),
  embedPath: t.Optional(
    t.String({ example: '/videos/embed/a65bc12f-9383-462e-81ae-8207e8b434ee' }),
  ),
  id: t.Optional(IdSchema),
  isLive: t.Optional(t.Boolean()),
  isLocal: t.Optional(t.Boolean()),
  language: t.Optional(VideoConstantStringLanguageSchema),
  licence: t.Optional(VideoConstantNumberLicenceSchema),
  likes: t.Optional(t.Integer({ maximum: 9007199254740991, example: 42 })),
  name: t.Optional(
    t.String({
      minLength: 3,
      maxLength: 120,
      example: 'What is PeerTube?',
      description: 'title of the video',
    }),
  ),
  nsfw: t.Optional(t.Boolean()),
  originallyPublishedAt: t.Optional(
    t.Date({
      example: '2010-10-01T10:52:46.396Z',
      description:
        'used to represent a date of first publication, prior to the practical publication date of `publishedAt`',
    }),
  ),
  previewPath: t.Optional(
    t.String({ example: '/lazy-static/previews/a65bc12f-9383-462e-81ae-8207e8b434ee.jpg' }),
  ),
  privacy: t.Optional(VideoPrivacyConstantSchema),
  publishedAt: t.Optional(
    t.Date({
      example: '2018-10-01T10:52:46.396Z',
      description:
        'time at which the video was marked as ready for playback (with restrictions depending on `privacy`). Usually set after a `state` evolution.',
    }),
  ),
  scheduledUpdate: t.Optional(t.Union([VideoScheduledUpdateSchema, t.Null()])),
  shortUUID: t.Optional(ShortUUIDSchema),
  state: t.Optional(VideoStateConstantSchema),
  thumbnailPath: t.Optional(
    t.String({ example: '/static/thumbnails/a65bc12f-9383-462e-81ae-8207e8b434ee.jpg' }),
  ),
  updatedAt: t.Optional(
    t.Date({
      example: '2021-05-04T08:01:01.502Z',
      description: "last time the video's metadata was modified",
    }),
  ),
  userHistory: t.Optional(
    t.Union([
      t.Object({ currentTime: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
      t.Null(),
    ]),
  ),
  uuid: t.Optional(UUIDv4Schema),
  views: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1337 })),
  waitTranscoding: t.Optional(t.Union([t.Boolean(), t.Null()])),
})

export const PlaylistElementSchema = t.Object({
  position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  startTimestamp: t.Optional(t.Integer({ format: 'seconds', maximum: 9007199254740991 })),
  stopTimestamp: t.Optional(t.Integer({ format: 'seconds', maximum: 9007199254740991 })),
  video: t.Optional(t.Union([VideoSchema, t.Null()])),
})

export const PluginSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  homepage: t.Optional(
    t.String({
      format: 'url',
      example:
        'https://framagit.org/framasoft/peertube/official-plugins/tree/master/peertube-plugin-auth-ldap',
    }),
  ),
  latestVersion: t.Optional(t.String({ example: '0.0.3' })),
  name: t.Optional(t.String({ example: 'peertube-plugin-auth-ldap' })),
  peertubeEngine: t.Optional(t.String({ example: '2.2.0' })),
  settings: t.Optional(t.Object({})),
  type: t.Optional(
    t.UnionEnum([1, 2], { description: '- `1`: PLUGIN\n- `2`: THEME\n', default: undefined }),
  ),
  uninstalled: t.Optional(t.Boolean()),
  updatedAt: t.Optional(t.Date()),
  version: t.Optional(t.String({ example: '0.0.1' })),
})

export const PluginResponseSchema = t.Object({
  data: t.Optional(t.Array(PluginSchema, { maxItems: 100 })),
  total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})

export const PredefinedAbuseReasonsSchema = t.Array(
  t.UnionEnum(
    [
      'violentOrAbusive',
      'hatefulOrAbusive',
      'spamOrMisleading',
      'privacy',
      'rights',
      'serverRules',
      'thumbnails',
      'captions',
    ],
    { default: undefined },
  ),
  { maxItems: 8, description: 'Reason categories that help triage reports' },
)

export const RegisterUserSchema = t.Object({
  channel: t.Optional(
    t.Object(
      { displayName: t.Optional(t.String()), name: t.Optional(UsernameChannelSchema) },
      { description: 'channel base information used to create the first channel of the user' },
    ),
  ),
  displayName: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 120,
      description: 'editable name of the user, displayed in its representations',
    }),
  ),
  email: t.String({
    format: 'email',
    description: 'email of the user, used for login or service communications',
  }),
  password: PasswordSchema,
  username: UsernameSchema,
})

export const RequestTwoFactorResponseSchema = t.Object({
  otpRequest: t.Optional(
    t.Object({
      requestToken: t.Optional(
        t.String({ description: 'The token to send to confirm this request' }),
      ),
      secret: t.Optional(t.String({ description: 'The OTP secret' })),
      uri: t.Optional(t.String({ description: 'The OTP URI' })),
    }),
  ),
})

export const SendClientLogSchema = t.Object({
  level: t.UnionEnum(['error', 'warn'], { default: undefined }),
  message: t.String(),
  meta: t.Optional(t.String({ description: 'Additional information regarding this log' })),
  stackTrace: t.Optional(t.String({ description: 'Stack trace of the error if there is one' })),
  url: t.String({ description: 'URL of the current user page' }),
  userAgent: t.Optional(
    t.String({ description: 'User agent of the web browser that sends the message' }),
  ),
})

export const VideoResolutionSetSchema = t.Integer({
  maximum: 9007199254740991,
  example: 240,
  description:
    'Video resolution (`0`, `240`, `360`, `720`, `1080`, `1440` or `2160`)\n\n`0` is used as a special value for stillimage videos dedicated to audio, a.k.a. audio-only videos.\n',
})

export const ServerConfigSchema = t.Object({
  autoBlacklist: t.Optional(
    t.Object({
      videos: t.Optional(
        t.Object({ ofUsers: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })) }),
      ),
    }),
  ),
  avatar: t.Optional(
    t.Object({
      extensions: t.Optional(t.Array(t.String())),
      file: t.Optional(
        t.Object({
          size: t.Optional(t.Object({ max: t.Optional(t.Integer({ maximum: 9007199254740991 })) })),
        }),
      ),
    }),
  ),
  contactForm: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })),
  email: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })),
  followings: t.Optional(
    t.Object({
      instance: t.Optional(
        t.Object({
          autoFollowIndex: t.Optional(
            t.Object({ indexUrl: t.Optional(t.String({ format: 'url' })) }),
          ),
        }),
      ),
    }),
  ),
  homepage: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })),
  import: t.Optional(
    t.Object({
      videoChannelSynchronization: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })),
      videos: t.Optional(
        t.Object({
          http: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })),
          torrent: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })),
        }),
      ),
    }),
  ),
  instance: t.Optional(
    t.Object({
      customizations: t.Optional(
        t.Object({ css: t.Optional(t.String()), javascript: t.Optional(t.String()) }),
      ),
      defaultClientRoute: t.Optional(t.String()),
      defaultNSFWPolicy: t.Optional(t.String()),
      isNSFW: t.Optional(t.Boolean()),
      name: t.Optional(t.String()),
      shortDescription: t.Optional(t.String()),
    }),
  ),
  plugin: t.Optional(t.Object({ registered: t.Optional(t.Array(t.String())) })),
  search: t.Optional(
    t.Object({
      remoteUri: t.Optional(
        t.Object({ anonymous: t.Optional(t.Boolean()), users: t.Optional(t.Boolean()) }),
      ),
    }),
  ),
  serverCommit: t.Optional(t.String()),
  serverVersion: t.Optional(t.String()),
  signup: t.Optional(
    t.Object({
      allowed: t.Optional(t.Boolean()),
      allowedForCurrentIP: t.Optional(t.Boolean()),
      requiresEmailVerification: t.Optional(t.Boolean()),
    }),
  ),
  theme: t.Optional(t.Object({ registered: t.Optional(t.Array(t.String())) })),
  tracker: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })),
  transcoding: t.Optional(
    t.Object({
      enabledResolutions: t.Optional(t.Array(VideoResolutionSetSchema)),
      hls: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })),
      webtorrent: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })),
    }),
  ),
  trending: t.Optional(
    t.Object({
      videos: t.Optional(
        t.Object({ intervalDays: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
      ),
    }),
  ),
  user: t.Optional(
    t.Object({
      videoQuota: t.Optional(t.Integer({ maximum: 9007199254740991, example: 16810141515 })),
      videoQuotaDaily: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1681014151 })),
    }),
  ),
  video: t.Optional(
    t.Object({
      file: t.Optional(t.Object({ extensions: t.Optional(t.Array(t.String())) })),
      image: t.Optional(
        t.Object({
          extensions: t.Optional(t.Array(t.String())),
          size: t.Optional(t.Object({ max: t.Optional(t.Integer({ maximum: 9007199254740991 })) })),
        }),
      ),
    }),
  ),
  videoCaption: t.Optional(
    t.Object({
      file: t.Optional(
        t.Object({
          extensions: t.Optional(t.Array(t.String())),
          size: t.Optional(t.Object({ max: t.Optional(t.Integer({ maximum: 9007199254740991 })) })),
        }),
      ),
    }),
  ),
})

export const ServerConfigAboutSchema = t.Object({
  instance: t.Optional(
    t.Object({
      description: t.Optional(t.String()),
      name: t.Optional(t.String()),
      shortDescription: t.Optional(t.String()),
      terms: t.Optional(t.String()),
    }),
  ),
})

export const ServerConfigCustomSchema = t.Object({
  admin: t.Optional(t.Object({ email: t.Optional(t.String({ format: 'email' })) })),
  autoBlacklist: t.Optional(
    t.Object({
      videos: t.Optional(
        t.Object({ ofUsers: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })) }),
      ),
    }),
  ),
  cache: t.Optional(
    t.Object({
      captions: t.Optional(
        t.Object({ size: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
      ),
      previews: t.Optional(
        t.Object({ size: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
      ),
    }),
  ),
  contactForm: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })),
  followers: t.Optional(
    t.Object({
      instance: t.Optional(
        t.Object({ enabled: t.Optional(t.Boolean()), manualApproval: t.Optional(t.Boolean()) }),
      ),
    }),
  ),
  import: t.Optional(
    t.Object({
      video_channel_synchronization: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })),
      videos: t.Optional(
        t.Object({
          http: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })),
          torrent: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })),
        }),
      ),
    }),
  ),
  instance: t.Optional(
    t.Object({
      customizations: t.Optional(
        t.Object({ css: t.Optional(t.String()), javascript: t.Optional(t.String()) }),
      ),
      defaultClientRoute: t.Optional(t.String()),
      defaultNSFWPolicy: t.Optional(t.String()),
      description: t.Optional(t.String()),
      isNSFW: t.Optional(t.Boolean()),
      name: t.Optional(t.String()),
      shortDescription: t.Optional(t.String()),
      terms: t.Optional(t.String()),
    }),
  ),
  services: t.Optional(
    t.Object({
      twitter: t.Optional(
        t.Object({ username: t.Optional(t.String()), whitelisted: t.Optional(t.Boolean()) }),
      ),
    }),
  ),
  signup: t.Optional(
    t.Object({
      enabled: t.Optional(t.Boolean()),
      limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      requiresEmailVerification: t.Optional(t.Boolean()),
    }),
  ),
  theme: t.Optional(t.Object({ default: t.Optional(t.String()) })),
  transcoding: t.Optional(
    t.Object(
      {
        allowAdditionalExtensions: t.Optional(
          t.Boolean({
            description:
              'Allow your users to upload .mkv, .mov, .avi, .wmv, .flv, .f4v, .3g2, .3gp, .mts, m2ts, .mxf, .nut videos',
          }),
        ),
        allowAudioFiles: t.Optional(
          t.Boolean({
            description:
              'If a user uploads an audio file, PeerTube will create a video by merging the preview file and the audio file',
          }),
        ),
        concurrency: t.Optional(
          t.Number({ description: 'Amount of transcoding jobs to execute in parallel' }),
        ),
        enabled: t.Optional(t.Boolean()),
        hls: t.Optional(
          t.Object({ enabled: t.Optional(t.Boolean()) }, { description: 'HLS-specific settings' }),
        ),
        profile: t.Optional(
          t.Literal('default', {
            description:
              "New profiles can be added by plugins ; available in core PeerTube: 'default'.\n",
          }),
        ),
        resolutions: t.Optional(
          t.Object(
            {
              '0p': t.Optional(t.Boolean()),
              '1080p': t.Optional(t.Boolean()),
              '1440p': t.Optional(t.Boolean()),
              '144p': t.Optional(t.Boolean()),
              '2160p': t.Optional(t.Boolean()),
              '240p': t.Optional(t.Boolean()),
              '360p': t.Optional(t.Boolean()),
              '480p': t.Optional(t.Boolean()),
              '720p': t.Optional(t.Boolean()),
            },
            { description: 'Resolutions to transcode _new videos_ to' },
          ),
        ),
        threads: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Amount of threads used by ffmpeg for 1 transcoding job',
          }),
        ),
        webtorrent: t.Optional(
          t.Object(
            { enabled: t.Optional(t.Boolean()) },
            { description: 'WebTorrent-specific settings' },
          ),
        ),
      },
      { description: 'Settings pertaining to transcoding jobs' },
    ),
  ),
  user: t.Optional(
    t.Object(
      {
        videoQuota: t.Optional(t.Integer({ maximum: 9007199254740991, example: 16810141515 })),
        videoQuotaDaily: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1681014151 })),
      },
      { description: 'Settings that apply to new users, if registration is enabled' },
    ),
  ),
})

export const ServerStatsSchema = t.Object({
  activityPubMessagesProcessedPerSecond: t.Optional(t.Number()),
  totalActivityPubMessagesErrors: t.Optional(t.Number()),
  totalActivityPubMessagesProcessed: t.Optional(t.Number()),
  totalActivityPubMessagesSuccesses: t.Optional(t.Number()),
  totalActivityPubMessagesWaiting: t.Optional(t.Number()),
  totalDailyActiveUsers: t.Optional(t.Number()),
  totalInstanceFollowers: t.Optional(t.Number()),
  totalInstanceFollowing: t.Optional(t.Number()),
  totalLocalDailyActiveVideoChannels: t.Optional(t.Number()),
  totalLocalMonthlyActiveVideoChannels: t.Optional(t.Number()),
  totalLocalPlaylists: t.Optional(t.Number()),
  totalLocalVideoChannels: t.Optional(t.Number()),
  totalLocalVideoComments: t.Optional(
    t.Number({ description: 'Total comments made by local users' }),
  ),
  totalLocalVideoFilesSize: t.Optional(t.Number()),
  totalLocalVideoViews: t.Optional(
    t.Number({ description: 'Total video views made on the instance' }),
  ),
  totalLocalVideos: t.Optional(t.Number()),
  totalLocalWeeklyActiveVideoChannels: t.Optional(t.Number()),
  totalMonthlyActiveUsers: t.Optional(t.Number()),
  totalUsers: t.Optional(t.Number()),
  totalVideoComments: t.Optional(t.Number()),
  totalVideos: t.Optional(t.Number()),
  totalWeeklyActiveUsers: t.Optional(t.Number()),
  videosRedundancy: t.Optional(
    t.Array(
      t.Object({
        strategy: t.Optional(t.String()),
        totalSize: t.Optional(t.Number()),
        totalUsed: t.Optional(t.Number()),
        totalVideoFiles: t.Optional(t.Number()),
        totalVideos: t.Optional(t.Number()),
      }),
    ),
  ),
})

export const UpdateMeSchema = t.Object({
  autoPlayNextVideo: t.Optional(
    t.Boolean({ description: 'new preference regarding playing following videos automatically' }),
  ),
  autoPlayNextVideoPlaylist: t.Optional(
    t.Boolean({
      description: 'new preference regarding playing following playlist videos automatically',
    }),
  ),
  autoPlayVideo: t.Optional(
    t.Boolean({ description: 'new preference regarding playing videos automatically' }),
  ),
  currentPassword: t.Optional(PasswordSchema),
  displayNSFW: t.Optional(
    t.UnionEnum(['true', 'false', 'both'], {
      description: 'new NSFW display policy',
      default: undefined,
    }),
  ),
  displayName: t.Optional(
    t.String({
      minLength: 3,
      maxLength: 120,
      description: 'new name of the user in its representations',
    }),
  ),
  email: t.Optional(t.Unknown()),
  noAccountSetupWarningModal: t.Optional(t.Boolean()),
  noInstanceConfigWarningModal: t.Optional(t.Boolean()),
  noWelcomeModal: t.Optional(t.Boolean()),
  p2pEnabled: t.Optional(t.Boolean({ description: 'whether to enable P2P in the player or not' })),
  password: t.Optional(PasswordSchema),
  theme: t.Optional(t.String()),
  videoLanguages: t.Optional(
    t.Array(t.String(), { description: 'list of languages to filter videos down to' }),
  ),
  videosHistoryEnabled: t.Optional(
    t.Boolean({ description: 'whether to keep track of watched history or not' }),
  ),
})

export const UpdateUserSchema = t.Object({
  adminFlags: t.Optional(UserAdminFlagsSchema),
  email: t.Optional(t.Unknown()),
  emailVerified: t.Optional(t.Boolean({ description: 'Set the email as verified' })),
  password: t.Optional(PasswordSchema),
  pluginAuth: t.Optional(
    t.Union([
      t.String({
        example: 'peertube-plugin-auth-saml2',
        description: 'The auth plugin to use to authenticate the user',
      }),
      t.Null(),
    ]),
  ),
  role: t.Optional(UserRoleSchema),
  videoQuota: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The updated video quota of the user in bytes',
    }),
  ),
  videoQuotaDaily: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The updated daily video quota of the user in bytes',
    }),
  ),
})

export const VideoChannelSchema = t.Intersect([
  ActorSchema,
  t.Object({
    banners: t.Optional(t.Array(ActorImageSchema)),
    description: t.Optional(
      t.String({ minLength: 3, maxLength: 1000, example: 'Videos made with <3 by Framasoft' }),
    ),
    displayName: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 120,
        example: 'Videos of Framasoft',
        description: 'editable name of the channel, displayed in its representations',
      }),
    ),
    isLocal: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    ownerAccount: t.ReadonlyOptional(
      t.Union([
        t.Object(
          {
            id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            uuid: t.Optional(UUIDv4Schema),
          },
          { readOnly: true },
        ),
        t.Null(),
      ]),
    ),
    support: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 1000,
        example: 'Please support our work on https://soutenir.framasoft.org/en/ <3',
        description:
          'text shown by default on all videos of this channel, to tell the audience how to support it',
      }),
    ),
    updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  }),
])

export const UserSchema = t.Object({
  account: t.Optional(AccountSchema),
  autoPlayNextVideo: t.Optional(
    t.Boolean({
      description:
        'Automatically start playing the upcoming video after the currently playing video',
    }),
  ),
  autoPlayNextVideoPlaylist: t.Optional(
    t.Boolean({
      description:
        'Automatically start playing the video on the playlist after the currently playing video',
    }),
  ),
  autoPlayVideo: t.Optional(
    t.Boolean({ description: 'Automatically start playing the video on the watch page' }),
  ),
  blocked: t.Optional(t.Boolean()),
  blockedReason: t.Optional(t.String()),
  createdAt: t.Optional(t.String()),
  email: t.Optional(t.String({ format: 'email', description: 'The user email' })),
  emailVerified: t.Optional(
    t.Boolean({ description: 'Has the user confirmed their email address?' }),
  ),
  id: t.ReadonlyOptional(IdSchema),
  lastLoginDate: t.Optional(t.Date()),
  noAccountSetupWarningModal: t.Optional(t.Boolean()),
  noInstanceConfigWarningModal: t.Optional(t.Boolean()),
  noWelcomeModal: t.Optional(t.Boolean()),
  nsfwPolicy: t.Optional(NSFWPolicySchema),
  p2pEnabled: t.Optional(t.Boolean({ description: 'Enable P2P in the player' })),
  pluginAuth: t.Optional(t.String({ description: 'Auth plugin to use to authenticate the user' })),
  role: t.Optional(
    t.Object({
      id: t.Optional(UserRoleSchema),
      label: t.Optional(
        t.UnionEnum(['User', 'Moderator', 'Administrator'], { default: undefined }),
      ),
    }),
  ),
  theme: t.Optional(t.String({ description: 'Theme enabled by this user' })),
  username: t.Optional(UsernameSchema),
  videoChannels: t.Optional(t.Array(VideoChannelSchema)),
  videoQuota: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: -1,
      description: 'The user video quota in bytes',
    }),
  ),
  videoQuotaDaily: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: -1,
      description: 'The user daily video quota in bytes',
    }),
  ),
})

export const UserRegistrationSchema = t.Object({
  accountDisplayName: t.Optional(t.String()),
  channelDisplayName: t.Optional(t.String()),
  channelHandle: t.Optional(t.String()),
  createdAt: t.Optional(t.Date()),
  email: t.Optional(t.String({ format: 'email' })),
  emailVerified: t.Optional(t.Boolean()),
  id: t.Optional(IdSchema),
  moderationResponse: t.Optional(t.Union([t.String(), t.Null()])),
  registrationReason: t.Optional(t.String()),
  state: t.Optional(
    t.Object({
      id: t.Optional(
        t.UnionEnum([1, 2, 3], {
          description: 'The registration state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
          default: undefined,
        }),
      ),
      label: t.Optional(t.String()),
    }),
  ),
  updatedAt: t.Optional(t.Date()),
  user: t.Optional(
    t.Union([
      t.Object(
        { id: t.Optional(IdSchema) },
        {
          description:
            'If the registration has been accepted, this is a partial user object created by the registration',
        },
      ),
      t.Null(),
    ]),
  ),
  username: t.Optional(t.String()),
})

export const UserRegistrationAcceptOrRejectSchema = t.Object({
  moderationResponse: t.String({ description: 'Moderation response to send to the user' }),
  preventEmailDelivery: t.Optional(
    t.Boolean({
      description: "Set it to true if you don't want PeerTube to send an email to the user",
    }),
  ),
})

export const UserRegistrationRequestSchema = t.Intersect([
  RegisterUserSchema,
  t.Object({
    registrationReason: t.String({
      description: 'reason for the user to register on the instance',
    }),
  }),
])

export const UserViewingVideoSchema = t.Object({
  currentTime: t.Integer({
    format: 'seconds',
    maximum: 9007199254740991,
    example: 5,
    description: 'timestamp within the video, in seconds',
  }),
  viewEvent: t.Optional(
    t.Literal('seek', {
      description: 'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
    }),
  ),
})

export const UserWithStatsSchema = t.Intersect([
  UserSchema,
  t.Object({
    abusesAcceptedCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Count of reports/abuses created by the user and accepted/acted upon by the moderation team',
      }),
    ),
    abusesCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Count of reports/abuses of which the user is a target',
      }),
    ),
    abusesCreatedCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Count of reports/abuses created by the user',
      }),
    ),
    videoCommentsCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Count of comments published' }),
    ),
    videosCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Count of videos published' }),
    ),
  }),
])

export const VideoBlacklistSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  description: t.Optional(t.String({ minLength: 3, maxLength: 10000 })),
  dislikes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.Optional(IdSchema),
  likes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String({ minLength: 3, maxLength: 120 })),
  nsfw: t.Optional(t.Boolean()),
  updatedAt: t.Optional(t.Date()),
  uuid: t.Optional(UUIDv4Schema),
  videoId: t.Optional(t.Unknown()),
  views: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const VideoCaptionSchema = t.Object({
  captionPath: t.Optional(t.String()),
  language: t.Optional(VideoConstantStringLanguageSchema),
})

export const VideoChannelEditSchema = t.Object({
  description: t.Optional(t.Unknown()),
  displayName: t.Optional(t.Unknown()),
  support: t.Optional(t.Unknown()),
})

export const VideoChannelCreateSchema = t.Intersect([
  VideoChannelEditSchema,
  t.Object({ name: t.Optional(UsernameChannelSchema) }),
])

export const VideoChannelListSchema = t.Object({
  data: t.Optional(t.Array(t.Intersect([VideoChannelSchema, ActorSchema]))),
  total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})

export const VideoChannelSyncSchema = t.Object({
  channel: t.Optional(VideoChannelSchema),
  createdAt: t.Optional(t.Date()),
  externalChannelUrl: t.Optional(t.String({ example: 'https://youtube.com/c/UC_myfancychannel' })),
  id: t.Optional(IdSchema),
  lastSyncAt: t.Optional(t.Union([t.Date(), t.Null()])),
  state: t.Optional(
    t.Object({
      id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
      label: t.Optional(t.String({ example: 'PROCESSING' })),
    }),
  ),
})

export const VideoChannelSyncCreateSchema = t.Object({
  externalChannelUrl: t.Optional(t.String({ example: 'https://youtube.com/c/UC_myfancychannel' })),
  videoChannelId: t.Optional(IdSchema),
})

export const VideoChannelSyncListSchema = t.Object({
  data: t.Optional(t.Array(VideoChannelSyncSchema)),
  total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})

export const VideoChannelUpdateSchema = t.Intersect([
  VideoChannelEditSchema,
  t.Object({
    bulkVideosSupportUpdate: t.Optional(
      t.Boolean({ description: 'Update the support field for all videos of this channel' }),
    ),
  }),
])

export const VideoCommentThreadTreeSchema = t.Recursive((Self) =>
  t.Object({ children: t.Optional(t.Array(Self)), comment: t.Optional(VideoCommentSchema) }),
)

export const VideoCommentsForXMLSchema = t.Array(
  t.Object({
    'content:encoded': t.Optional(t.String()),
    'dc:creator': t.Optional(t.String()),
    guid: t.Optional(t.String()),
    link: t.Optional(t.String({ format: 'url' })),
    pubDate: t.Optional(t.Date()),
  }),
)

export const VideoUploadRequestCommonSchema = t.Object({
  category: t.Optional(VideoCategorySetSchema),
  channelId: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    example: 3,
    description: 'Channel id that will contain this video',
  }),
  commentsEnabled: t.Optional(
    t.Boolean({ description: 'Enable or disable comments for this video' }),
  ),
  description: t.Optional(
    t.String({
      example:
        '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
      description: 'Video description',
    }),
  ),
  downloadEnabled: t.Optional(
    t.Boolean({ description: 'Enable or disable downloading for this video' }),
  ),
  language: t.Optional(VideoLanguageSetSchema),
  licence: t.Optional(VideoLicenceSetSchema),
  name: t.String({
    minLength: 3,
    maxLength: 120,
    example: 'What is PeerTube?',
    description: 'Video name',
  }),
  nsfw: t.Optional(
    t.Boolean({ description: 'Whether or not this video contains sensitive content' }),
  ),
  originallyPublishedAt: t.Optional(
    t.Date({ description: 'Date when the content was originally published' }),
  ),
  previewfile: t.Optional(t.File({ description: 'Video preview file' })),
  privacy: t.Optional(VideoPrivacySetSchema),
  scheduleUpdate: t.Optional(VideoScheduledUpdateSchema),
  support: t.Optional(
    t.String({
      example: 'Please support our work on https://soutenir.framasoft.org/en/ <3',
      description: 'A text tell the audience how to support the video creator',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String({ minLength: 2, maxLength: 30 }), {
      minItems: 1,
      maxItems: 5,
      uniqueItems: true,
      example: ['framasoft', 'peertube'],
      description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
    }),
  ),
  thumbnailfile: t.Optional(t.File({ description: 'Video thumbnail file' })),
  waitTranscoding: t.Optional(
    t.Boolean({ description: 'Whether or not we wait transcoding before publish the video' }),
  ),
})

export const VideoCreateImportSchema = t.Intersect([
  t.Union([
    t.Object({ targetUrl: t.Unknown() }),
    t.Object({ magnetUri: t.Unknown() }),
    t.Object({ torrentfile: t.Unknown() }),
  ]),
  VideoUploadRequestCommonSchema,
])

export const VideoResolutionConstantSchema = t.Object(
  { id: t.Optional(VideoResolutionSetSchema), label: t.Optional(t.String({ example: '240p' })) },
  { description: 'resolutions and their labels for the video' },
)

export const VideoFileSchema = t.Object(
  {
    fileDownloadUrl: t.Optional(
      t.String({
        format: 'url',
        description:
          'URL endpoint that transfers the video file as an attachment (so that the browser opens a download dialog)',
      }),
    ),
    fileUrl: t.Optional(t.String({ format: 'url', description: 'Direct URL of the video' })),
    fps: t.Optional(t.Number({ description: 'Frames per second of the video file' })),
    id: t.Optional(IdSchema),
    magnetUri: t.Optional(
      t.String({
        format: 'uri',
        pattern: '/magnet:\\?xt=urn:[a-z0-9]+:[a-z0-9]{32}/i',
        description:
          'magnet URI allowing to resolve the video via BitTorrent without a metainfo file',
      }),
    ),
    metadataUrl: t.Optional(
      t.String({
        format: 'url',
        description: 'URL dereferencing the output of ffprobe on the file',
      }),
    ),
    resolution: t.Optional(VideoResolutionConstantSchema),
    size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Video file size in bytes' }),
    ),
    torrentDownloadUrl: t.Optional(
      t.String({
        format: 'url',
        description:
          'URL endpoint that transfers the torrent file as an attachment (so that the browser opens a download dialog)',
      }),
    ),
    torrentUrl: t.Optional(
      t.String({ format: 'url', description: 'Direct URL of the torrent file' }),
    ),
  },
  { readOnly: true },
)

export const VideoStreamingPlaylistsHLSSchema = t.Object({
  files: t.Optional(
    t.Array(VideoFileSchema, {
      description:
        'Video files associated to this playlist.\n\nThe difference with the root `files` property is that these files are fragmented, so they can be used in this streaming playlist (HLS, etc.)\n',
    }),
  ),
  playlistUrl: t.Optional(t.String({ format: 'url' })),
  redundancies: t.Optional(t.Array(t.Object({ baseUrl: t.Optional(t.String({ format: 'url' })) }))),
  segmentsSha256Url: t.Optional(t.String({ format: 'url' })),
})

export const VideoStreamingPlaylistsSchema = t.Intersect([
  t.Object({
    id: t.Optional(IdSchema),
    type: t.Optional(t.Literal(1, { description: 'Playlist type:\n- `1`: HLS\n' })),
  }),
  VideoStreamingPlaylistsHLSSchema,
])

export const VideoDetailsSchema = t.Intersect([
  VideoSchema,
  t.Object({
    account: t.Optional(AccountSchema),
    channel: t.Optional(VideoChannelSchema),
    commentsEnabled: t.Optional(t.Boolean()),
    descriptionPath: t.Optional(
      t.String({
        example: '/api/v1/videos/9c9de5e8-0a1e-484a-b099-e80766180a6d/description',
        description: 'path at which to get the full description of maximum `10000` characters',
      }),
    ),
    downloadEnabled: t.Optional(t.Boolean()),
    files: t.Optional(
      t.Array(VideoFileSchema, {
        description:
          'WebTorrent/raw video files. If WebTorrent is disabled on the server:\n\n- field will be empty\n- video files will be found in `streamingPlaylists[].files` field\n',
      }),
    ),
    streamingPlaylists: t.Optional(
      t.Array(VideoStreamingPlaylistsSchema, {
        description:
          'HLS playlists/manifest files. If HLS is disabled on the server:\n\n- field will be empty\n- video files will be found in `files` field\n',
      }),
    ),
    support: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 1000,
        example: 'Please support our work on https://soutenir.framasoft.org/en/ <3',
        description: 'A text tell the audience how to support the video creator',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String({ minLength: 2, maxLength: 30 }), {
        minItems: 1,
        maxItems: 5,
        example: ['flowers', 'gardening'],
      }),
    ),
    trackerUrls: t.Optional(
      t.Array(t.String({ format: 'url' }), {
        example: [
          'https://peertube2.cpy.re/tracker/announce',
          'wss://peertube2.cpy.re/tracker/socket',
        ],
      }),
    ),
    viewers: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'If the video is a live, you have the amount of current viewers',
      }),
    ),
  }),
])

export const VideoImportStateConstantSchema = t.Object({
  id: t.Optional(
    t.UnionEnum([1, 2, 3], {
      description: 'The video import state (Pending = `1`, Success = `2`, Failed = `3`)',
      default: undefined,
    }),
  ),
  label: t.Optional(t.String({ example: 'Pending' })),
})

export const VideoImportSchema = t.Object({
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  error: t.ReadonlyOptional(t.String({ readOnly: true })),
  id: t.ReadonlyOptional(IdSchema),
  magnetUri: t.Optional(
    t.String({
      format: 'uri',
      pattern: '/magnet:\\?xt=urn:[a-z0-9]+:[a-z0-9]{32}/i',
      description: "magnet URI allowing to resolve the import's source video",
    }),
  ),
  state: t.ReadonlyOptional(VideoImportStateConstantSchema),
  targetUrl: t.Optional(
    t.String({
      format: 'url',
      example: 'https://framatube.org/videos/watch/9c9de5e8-0a1e-484a-b099-e80766180a6d',
      description: "remote URL where to find the import's source video",
    }),
  ),
  torrentName: t.ReadonlyOptional(t.String({ readOnly: true })),
  torrentfile: t.Optional(
    t.File({ description: 'Torrent file containing only the video file', writeOnly: true }),
  ),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  video: t.ReadonlyOptional(t.Union([VideoSchema, t.Null()])),
})

export const VideoImportsListSchema = t.Object({
  data: t.Optional(t.Array(VideoImportSchema, { maxItems: 100 })),
  total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})

export const VideoListResponseSchema = t.Object({
  data: t.Optional(t.Array(VideoSchema, { maxItems: 100 })),
  total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})

export const VideoPlaylistPrivacySetSchema = t.UnionEnum([1, 2, 3], {
  description: 'Video playlist privacy policy (see [/video-playlists/privacies])',
  default: undefined,
})

export const VideoPlaylistPrivacyConstantSchema = t.Object({
  id: t.Optional(VideoPlaylistPrivacySetSchema),
  label: t.Optional(t.String()),
})

export const VideoPlaylistTypeSetSchema = t.UnionEnum([1, 2], {
  description: 'The video playlist type (Regular = `1`, Watch Later = `2`)',
  default: undefined,
})

export const VideoPlaylistTypeConstantSchema = t.Object({
  id: t.Optional(VideoPlaylistTypeSetSchema),
  label: t.Optional(t.String()),
})

export const VideoPlaylistSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  description: t.Optional(t.String({ minLength: 3, maxLength: 1000 })),
  displayName: t.Optional(t.String({ minLength: 1, maxLength: 120 })),
  id: t.Optional(IdSchema),
  isLocal: t.Optional(t.Boolean()),
  ownerAccount: t.Optional(AccountSummarySchema),
  privacy: t.Optional(VideoPlaylistPrivacyConstantSchema),
  shortUUID: t.Optional(ShortUUIDSchema),
  thumbnailPath: t.Optional(t.String()),
  type: t.Optional(VideoPlaylistTypeConstantSchema),
  updatedAt: t.Optional(t.Date()),
  uuid: t.Optional(UUIDv4Schema),
  videoChannel: t.Optional(VideoChannelSummarySchema),
  videoLength: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
})

export const VideoRatingSchema = t.Object({
  rating: t.UnionEnum(['like', 'dislike', 'none'], {
    description: 'Rating of the video',
    default: undefined,
  }),
  video: VideoSchema,
})

export const VideoRedundancySchema = t.Object({
  id: t.Optional(IdSchema),
  name: t.Optional(t.String()),
  redundancies: t.Optional(
    t.Object({
      files: t.Optional(t.Array(FileRedundancyInformationSchema)),
      streamingPlaylists: t.Optional(t.Array(FileRedundancyInformationSchema)),
    }),
  ),
  url: t.Optional(t.String({ format: 'url' })),
  uuid: t.Optional(UUIDv4Schema),
})

export const VideoSourceSchema = t.Object({ filename: t.Optional(t.String()) })

export const VideoStatsOverallSchema = t.Object({
  averageWatchTime: t.Optional(t.Number()),
  countries: t.Optional(
    t.Array(t.Object({ isoCode: t.Optional(t.String()), viewers: t.Optional(t.Number()) })),
  ),
  totalWatchTime: t.Optional(t.Number()),
  viewersPeak: t.Optional(t.Number()),
  viewersPeakDate: t.Optional(t.Date()),
})

export const VideoStatsRetentionSchema = t.Object({
  data: t.Optional(
    t.Array(t.Object({ retentionPercent: t.Optional(t.Number()), second: t.Optional(t.Number()) })),
  ),
})

export const VideoStatsTimeserieSchema = t.Object({
  data: t.Optional(
    t.Array(t.Object({ date: t.Optional(t.String()), value: t.Optional(t.Number()) })),
  ),
})

export const VideoStudioCreateTaskSchema = t.Array(
  t.Union([
    t.Object(
      {
        name: t.Optional(t.Literal('cut')),
        options: t.Optional(
          t.Object({
            end: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
      },
      { title: 'cut' },
    ),
    t.Object(
      {
        name: t.Optional(t.Literal('add-intro')),
        options: t.Optional(t.Object({ file: t.Optional(t.File()) })),
      },
      { title: 'add-intro' },
    ),
    t.Object(
      {
        name: t.Optional(t.Literal('add-outro')),
        options: t.Optional(t.Object({ file: t.Optional(t.File()) })),
      },
      { title: 'add-outro' },
    ),
    t.Object(
      {
        name: t.Optional(t.Literal('add-watermark')),
        options: t.Optional(t.Object({ file: t.Optional(t.File()) })),
      },
      { title: 'add-watermark' },
    ),
  ]),
)

export const VideoTokenResponseSchema = t.Object({
  files: t.Optional(t.Object({ expires: t.Optional(t.Date()), token: t.Optional(t.String()) })),
})

export const VideoUploadRequestLegacySchema = t.Intersect([
  VideoUploadRequestCommonSchema,
  t.Object({ videofile: t.File({ description: 'Video file' }) }),
])

export const VideoUploadRequestResumableSchema = t.Intersect([
  VideoUploadRequestCommonSchema,
  t.Object({
    filename: t.String({
      example: 'what_is_peertube.mp4',
      description: 'Video filename including extension',
    }),
    previewfile: t.Optional(t.File({ description: 'Video preview file' })),
    thumbnailfile: t.Optional(t.File({ description: 'Video thumbnail file' })),
  }),
])

export const VideoUploadResponseSchema = t.Object({
  video: t.Optional(
    t.Object({
      id: t.Optional(t.Unknown()),
      shortUUID: t.Optional(t.Unknown()),
      uuid: t.Optional(t.Unknown()),
    }),
  ),
})

export const VideosForXMLSchema = t.Array(
  t.Object({
    'content:encoded': t.Optional(t.String({ description: 'video description' })),
    'dc:creator': t.Optional(t.String({ description: 'publisher user name' })),
    description: t.Optional(t.String({ description: 'video description' })),
    enclosure: t.Optional(
      t.Object(
        {
          length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          type: t.Optional(t.Literal('application/x-bittorrent')),
          url: t.Optional(t.String({ format: 'url' })),
        },
        { description: 'main streamable file for the video' },
      ),
    ),
    guid: t.Optional(t.String({ description: 'video canonical URL' })),
    link: t.Optional(t.String({ format: 'url', description: 'video watch page URL' })),
    'media:category': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'video category (MRSS)' }),
    ),
    'media:community': t.Optional(
      t.Object(
        {
          'media:statistics': t.Optional(
            t.Object({ views: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
          ),
        },
        {
          description:
            'see [media:community](https://www.rssboard.org/media-rss#media-community) (MRSS)',
        },
      ),
    ),
    'media:description': t.Optional(t.String()),
    'media:embed': t.Optional(
      t.Object({
        url: t.Optional(
          t.String({
            format: 'url',
            description: 'video embed path, relative to the canonical URL domain (MRSS)',
          }),
        ),
      }),
    ),
    'media:group': t.Optional(
      t.Array(t.Union([MRSSPeerLinkSchema, MRSSGroupContentSchema]), {
        description:
          'list of streamable files for the video. see [media:peerLink](https://www.rssboard.org/media-rss#media-peerlink) and [media:content](https://www.rssboard.org/media-rss#media-content) or  (MRSS)',
      }),
    ),
    'media:player': t.Optional(
      t.Object({
        url: t.Optional(
          t.String({
            format: 'url',
            description: 'video watch path, relative to the canonical URL domain (MRSS)',
          }),
        ),
      }),
    ),
    'media:rating': t.Optional(
      t.UnionEnum(['nonadult', 'adult'], {
        description: 'see [media:rating](https://www.rssboard.org/media-rss#media-rating) (MRSS)',
        default: undefined,
      }),
    ),
    'media:thumbnail': t.Optional(
      t.Object({
        height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        url: t.Optional(t.String({ format: 'url' })),
        width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    'media:title': t.Optional(
      t.String({
        description:
          'see [media:title](https://www.rssboard.org/media-rss#media-title) (MRSS). We only use `plain` titles.',
      }),
    ),
    pubDate: t.Optional(t.Date({ description: 'video publication date' })),
  }),
)
