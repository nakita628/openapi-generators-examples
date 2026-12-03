import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const IdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ examples: [42] }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const AbusePredefinedReasonsSchema = v.pipe(
  v.array(
    v.picklist([
      'violentOrAbusive',
      'hatefulOrAbusive',
      'spamOrMisleading',
      'privacy',
      'rights',
      'serverRules',
      'thumbnails',
      'captions',
    ]),
  ),
  v.metadata({ examples: [['spamOrMisleading']] }),
)

export type AbusePredefinedReasons = v.InferOutput<typeof AbusePredefinedReasonsSchema>

export const UsernameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\/^[a-z0-9._]+$\//), v.minCodePoints(1), v.maxCodePoints(50)),
  v.description('immutable name of the user, used to find or mention its actor'),
  v.metadata({ examples: ['chocobozzz'] }),
)

export type Username = v.InferOutput<typeof UsernameSchema>

export const ActorSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    followersCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('number of followers of this actor, as seen by this instance'),
    ),
    followingCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('number of actors subscribed to by this actor, as seen by this instance'),
    ),
    host: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ),
      v.description('server on which the actor is resident'),
    ),
    hostRedundancyAllowed: v.pipe(
      v.boolean(),
      v.description("whether this actor's host allows redundancy of its videos"),
    ),
    id: IdSchema,
    name: v.pipe(
      UsernameSchema,
      v.description('immutable name of the actor, used to find or mention it'),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    url: v.pipe(v.string(), v.url()),
  }),
)

export type Actor = v.InferOutput<typeof ActorSchema>

export const AccountSchema = v.intersect([
  ActorSchema,
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description("text or bio displayed on the account's profile"),
      ),
      displayName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
        v.description('editable name of the account, displayed in its representations'),
      ),
      userId: v.pipe(v.unknown(), v.description('object id for the user tied to this account')),
    }),
  ),
])

export type Account = v.InferOutput<typeof AccountSchema>

export const AbuseStateSetSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description('The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
)

export type AbuseStateSet = v.InferOutput<typeof AbuseStateSetSchema>

export const AbuseStateConstantSchema = v.partial(
  v.object({ id: AbuseStateSetSchema, label: v.string() }),
)

export type AbuseStateConstant = v.InferOutput<typeof AbuseStateConstantSchema>

export const VideoInfoSchema = v.partial(
  v.object({ id: v.unknown(), name: v.unknown(), uuid: v.unknown() }),
)

export type VideoInfo = v.InferOutput<typeof VideoInfoSchema>

export const AbuseSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: IdSchema,
    moderationComment: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
      v.metadata({ examples: ['Decided to ban the server since it spams us regularly'] }),
    ),
    predefinedReasons: AbusePredefinedReasonsSchema,
    reason: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
      v.metadata({ examples: ['The video is a spam'] }),
    ),
    reporterAccount: AccountSchema,
    state: AbuseStateConstantSchema,
    video: VideoInfoSchema,
  }),
)

export type Abuse = v.InferOutput<typeof AbuseSchema>

export const ActorImageSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    path: v.string(),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    width: v.pipe(v.number(), v.integer()),
  }),
)

export type ActorImage = v.InferOutput<typeof ActorImageSchema>

export const AccountSummarySchema = v.partial(
  v.object({
    avatars: v.array(ActorImageSchema),
    displayName: v.string(),
    host: v.pipe(
      v.string(),
      v.regex(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    url: v.pipe(v.string(), v.url()),
  }),
)

export type AccountSummary = v.InferOutput<typeof AccountSummarySchema>

export const AbuseMessageSchema = v.partial(
  v.object({
    account: AccountSummarySchema,
    byModerator: v.boolean(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: IdSchema,
    message: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
  }),
)

export type AbuseMessage = v.InferOutput<typeof AbuseMessageSchema>

export const ActorInfoSchema = v.partial(
  v.object({
    avatars: v.array(ActorImageSchema),
    displayName: v.string(),
    host: v.pipe(
      v.string(),
      v.regex(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
    id: IdSchema,
    name: v.string(),
  }),
)

export type ActorInfo = v.InferOutput<typeof ActorInfoSchema>

export const UserAdminFlagsSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Admin flags for the user (None = `0`, Bypass video blocklist = `1`)'),
  v.metadata({ examples: [1] }),
)

export type UserAdminFlags = v.InferOutput<typeof UserAdminFlagsSchema>

export const UsernameChannelSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\/^[a-zA-Z0-9\\-_.:]+$\//), v.minCodePoints(1), v.maxCodePoints(50)),
  v.description('immutable name of the channel, used to interact with its actor'),
  v.metadata({ examples: ['framasoft_videos'] }),
)

export type UsernameChannel = v.InferOutput<typeof UsernameChannelSchema>

export const PasswordSchema = v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(255))

export type Password = v.InferOutput<typeof PasswordSchema>

export const UserRoleSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('The user role (Admin = `0`, Moderator = `1`, User = `2`)'),
  v.metadata({ examples: [2] }),
)

export type UserRole = v.InferOutput<typeof UserRoleSchema>

export const AddUserSchema = v.object({
  adminFlags: v.optional(UserAdminFlagsSchema),
  channelName: v.optional(UsernameChannelSchema),
  email: v.pipe(v.pipe(v.string(), v.email()), v.description('The user email')),
  password: PasswordSchema,
  role: UserRoleSchema,
  username: UsernameSchema,
  videoQuota: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The user video quota in bytes'),
    v.metadata({ examples: [-1] }),
  ),
  videoQuotaDaily: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The user daily video quota in bytes'),
    v.metadata({ examples: [-1] }),
  ),
})

export type AddUser = v.InferOutput<typeof AddUserSchema>

export const AddUserResponseSchema = v.partial(
  v.object({
    user: v.partial(v.object({ account: v.partial(v.object({ id: IdSchema })), id: IdSchema })),
  }),
)

export type AddUserResponse = v.InferOutput<typeof AddUserResponseSchema>

export const BlockStatusSchema = v.partial(
  v.object({
    accounts: v.record(
      v.string(),
      v.partial(v.object({ blockedByServer: v.boolean(), blockedByUser: v.boolean() })),
    ),
    hosts: v.record(
      v.string(),
      v.partial(v.object({ blockedByServer: v.boolean(), blockedByUser: v.boolean() })),
    ),
  }),
)

export type BlockStatus = v.InferOutput<typeof BlockStatusSchema>

export const VideoCommentSchema = v.object({
  account: v.optional(AccountSchema),
  createdAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  deletedAt: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    null,
  ),
  id: v.optional(IdSchema),
  inReplyToCommentId: v.optional(v.nullable(IdSchema)),
  isDeleted: v.optional(v.boolean(), false),
  text: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Text of the comment'),
      v.metadata({ examples: ['This video is wonderful!'] }),
    ),
  ),
  threadId: v.optional(IdSchema),
  totalReplies: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
  totalRepliesFromVideoAuthor: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
  updatedAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  url: v.optional(v.pipe(v.string(), v.url())),
  videoId: v.optional(v.unknown()),
})

export type VideoComment = v.InferOutput<typeof VideoCommentSchema>

export const CommentThreadPostResponseSchema = v.partial(v.object({ comment: VideoCommentSchema }))

export type CommentThreadPostResponse = v.InferOutput<typeof CommentThreadPostResponseSchema>

export const CommentThreadResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(VideoCommentSchema), v.maxLength(100)),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  }),
)

export type CommentThreadResponse = v.InferOutput<typeof CommentThreadResponseSchema>

export const CustomHomepageSchema = v.partial(v.object({ content: v.string() }))

export type CustomHomepage = v.InferOutput<typeof CustomHomepageSchema>

export const FileRedundancyInformationSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    expiresOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    fileUrl: v.pipe(v.string(), v.url()),
    id: IdSchema,
    size: v.pipe(v.number(), v.integer()),
    strategy: v.picklist(['manual', 'most-views', 'trending', 'recently-added']),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type FileRedundancyInformation = v.InferOutput<typeof FileRedundancyInformationSchema>

export const FollowSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    follower: ActorSchema,
    following: ActorSchema,
    id: IdSchema,
    score: v.pipe(
      v.number(),
      v.description(
        'score reflecting the reachability of the actor, with steps of `10` and a base score of `1000`.',
      ),
    ),
    state: v.picklist(['pending', 'accepted']),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type Follow = v.InferOutput<typeof FollowSchema>

export const GetMeVideoRatingSchema = v.object({
  id: IdSchema,
  rating: v.pipe(v.picklist(['like', 'dislike', 'none']), v.description('Rating of the video')),
})

export type GetMeVideoRating = v.InferOutput<typeof GetMeVideoRatingSchema>

export const ImportVideosInChannelCreateSchema = v.object({
  externalChannelUrl: v.pipe(
    v.string(),
    v.metadata({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
  ),
  videoChannelSyncId: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
      ),
    ),
  ),
})

export type ImportVideosInChannelCreate = v.InferOutput<typeof ImportVideosInChannelCreateSchema>

export const JobSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    data: v.any(),
    error: v.any(),
    finishedOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: IdSchema,
    processedOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    state: v.picklist(['active', 'completed', 'failed', 'waiting', 'delayed']),
    type: v.picklist([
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
    ]),
  }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const LiveVideoLatencyModeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description('The live latency mode (Default = `1`, High latency = `2`, Small Latency = `3`)'),
)

export type LiveVideoLatencyMode = v.InferOutput<typeof LiveVideoLatencyModeSchema>

export const LiveVideoResponseSchema = v.partial(
  v.object({
    latencyMode: v.pipe(
      LiveVideoLatencyModeSchema,
      v.description('User can select live latency mode if enabled by the instance'),
    ),
    permanentLive: v.pipe(
      v.boolean(),
      v.description('User can stream multiple times in a permanent live'),
    ),
    rtmpUrl: v.pipe(
      v.string(),
      v.description('Included in the response if an appropriate token is provided'),
    ),
    rtmpsUrl: v.pipe(
      v.string(),
      v.description('Included in the response if an appropriate token is provided'),
    ),
    saveReplay: v.boolean(),
    streamKey: v.pipe(
      v.string(),
      v.description(
        'RTMP stream key to use to stream into this live video. Included in the response if an appropriate token is provided',
      ),
    ),
  }),
)

export type LiveVideoResponse = v.InferOutput<typeof LiveVideoResponseSchema>

export const ShortUUIDSchema = v.pipe(
  v.string(),
  v.description('translation of a uuid v4 with a bigger alphabet to have a shorter uuid'),
  v.metadata({ examples: ['2y84q2MQUMWPbiEcxNXMgC'] }),
)

export type ShortUUID = v.InferOutput<typeof ShortUUIDSchema>

export const UUIDv4Schema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
    v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
    v.codePoints(36),
  ),
  v.metadata({ examples: ['9c9de5e8-0a1e-484a-b099-e80766180a6d'] }),
)

export type UUIDv4 = v.InferOutput<typeof UUIDv4Schema>

export const LiveVideoSessionResponseSchema = v.partial(
  v.object({
    endDate: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('End date of the live session'),
    ),
    error: v.pipe(
      v.nullable(v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)])),
      v.description(
        'Error type if an error occurred during the live session:\n  - `1`: Bad socket health (transcoding is too slow)\n  - `2`: Max duration exceeded\n  - `3`: Quota exceeded\n  - `4`: Quota FFmpeg error\n  - `5`: Video has been blacklisted during the live\n',
      ),
    ),
    id: v.pipe(v.number(), v.integer()),
    replayVideo: v.pipe(
      v.partial(v.object({ id: v.number(), shortUUID: ShortUUIDSchema, uuid: UUIDv4Schema })),
      v.description('Video replay information'),
    ),
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Start date of the live session'),
    ),
  }),
)

export type LiveVideoSessionResponse = v.InferOutput<typeof LiveVideoSessionResponseSchema>

export const LiveVideoUpdateSchema = v.partial(
  v.object({
    latencyMode: v.pipe(
      LiveVideoLatencyModeSchema,
      v.description('User can select live latency mode if enabled by the instance'),
    ),
    permanentLive: v.pipe(
      v.boolean(),
      v.description('User can stream multiple times in a permanent live'),
    ),
    saveReplay: v.boolean(),
  }),
)

export type LiveVideoUpdate = v.InferOutput<typeof LiveVideoUpdateSchema>

export const MRSSGroupContentSchema = v.partial(
  v.object({
    duration: v.pipe(v.number(), v.integer()),
    fileSize: v.pipe(v.number(), v.integer()),
    framerate: v.pipe(v.number(), v.integer()),
    height: v.pipe(v.number(), v.integer()),
    lang: v.string(),
    type: v.string(),
    url: v.pipe(v.string(), v.url()),
  }),
)

export type MRSSGroupContent = v.InferOutput<typeof MRSSGroupContentSchema>

export const MRSSPeerLinkSchema = v.partial(
  v.object({ href: v.string(), type: v.literal('application/x-bittorrent') }),
)

export type MRSSPeerLink = v.InferOutput<typeof MRSSPeerLinkSchema>

export const NSFWPolicySchema = v.picklist(['display', 'blur', 'do_not_list'])

export type NSFWPolicy = v.InferOutput<typeof NSFWPolicySchema>

export const NotificationSchema = v.partial(
  v.object({
    account: v.nullable(ActorInfoSchema),
    actorFollow: v.nullable(
      v.partial(
        v.object({
          follower: ActorInfoSchema,
          following: v.partial(
            v.object({
              displayName: v.string(),
              host: v.pipe(
                v.string(),
                v.regex(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
              name: v.string(),
              type: v.picklist(['account', 'channel', 'instance']),
            }),
          ),
          id: IdSchema,
          state: v.picklist(['pending', 'accepted']),
        }),
      ),
    ),
    comment: v.nullable(
      v.partial(
        v.object({
          account: ActorInfoSchema,
          id: IdSchema,
          threadId: v.pipe(v.number(), v.integer()),
          video: VideoInfoSchema,
        }),
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: IdSchema,
    read: v.boolean(),
    type: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Notification type, following the `UserNotificationType` enum:\n- `1` NEW_VIDEO_FROM_SUBSCRIPTION\n- `2` NEW_COMMENT_ON_MY_VIDEO\n- `3` NEW_ABUSE_FOR_MODERATORS\n- `4` BLACKLIST_ON_MY_VIDEO\n- `5` UNBLACKLIST_ON_MY_VIDEO\n- `6` MY_VIDEO_PUBLISHED\n- `7` MY_VIDEO_IMPORT_SUCCESS\n- `8` MY_VIDEO_IMPORT_ERROR\n- `9` NEW_USER_REGISTRATION\n- `10` NEW_FOLLOW\n- `11` COMMENT_MENTION\n- `12` VIDEO_AUTO_BLACKLIST_FOR_MODERATORS\n- `13` NEW_INSTANCE_FOLLOWER\n- `14` AUTO_INSTANCE_FOLLOWING\n- `15` ABUSE_STATE_CHANGE\n- `16` ABUSE_NEW_MESSAGE\n- `17` NEW_PLUGIN_VERSION\n- `18` NEW_PEERTUBE_VERSION\n',
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    video: v.nullable(
      v.intersect([VideoInfoSchema, v.partial(v.object({ channel: ActorInfoSchema }))]),
    ),
    videoAbuse: v.nullable(v.partial(v.object({ id: IdSchema, video: VideoInfoSchema }))),
    videoBlacklist: v.nullable(v.partial(v.object({ id: IdSchema, video: VideoInfoSchema }))),
    videoImport: v.nullable(
      v.partial(
        v.object({
          id: IdSchema,
          magnetUri: v.unknown(),
          targetUri: v.nullable(v.pipe(v.string(), v.url())),
          torrentName: v.nullable(v.string()),
          video: v.nullable(VideoInfoSchema),
        }),
      ),
    ),
  }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotificationListResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(NotificationSchema), v.maxLength(100)),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  }),
)

export type NotificationListResponse = v.InferOutput<typeof NotificationListResponseSchema>

export const NotificationSettingValueSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'Notification type. One of the following values, or a sum of multiple values:\n- `0` NONE\n- `1` WEB\n- `2` EMAIL\n',
  ),
)

export type NotificationSettingValue = v.InferOutput<typeof NotificationSettingValueSchema>

export const OAuthClientSchema = v.partial(
  v.object({
    client_id: v.pipe(
      v.pipe(v.string(), v.regex(/\/^[a-z0-9]$\//), v.codePoints(32)),
      v.metadata({ examples: ['v1ikx5hnfop4mdpnci8nsqh93c45rldf'] }),
    ),
    client_secret: v.pipe(
      v.pipe(v.string(), v.regex(/\/^[a-zA-Z0-9]$\//), v.codePoints(32)),
      v.metadata({ examples: ['AjWiOapPltI6EnsWQwlFarRtLh4u8tDt'] }),
    ),
  }),
)

export type OAuthClient = v.InferOutput<typeof OAuthClientSchema>

export const OAuthTokenPasswordSchema = v.intersect([
  OAuthClientSchema,
  v.object({
    grant_type: v.optional(v.picklist(['password', 'refresh_token']), 'password'),
    password: v.optional(PasswordSchema),
    username: v.optional(UsernameSchema),
  }),
])

export type OAuthTokenPassword = v.InferOutput<typeof OAuthTokenPasswordSchema>

export const OAuthTokenRefreshTokenSchema = v.intersect([
  OAuthClientSchema,
  v.object({
    grant_type: v.optional(v.picklist(['password', 'refresh_token']), 'password'),
    refresh_token: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'] })),
    ),
  }),
])

export type OAuthTokenRefreshToken = v.InferOutput<typeof OAuthTokenRefreshTokenSchema>

export const PlaybackMetricCreateSchema = v.object({
  downloadedBytesHTTP: v.pipe(
    v.number(),
    v.description('How many bytes were downloaded with HTTP since the last metric creation'),
  ),
  downloadedBytesP2P: v.pipe(
    v.number(),
    v.description('How many bytes were downloaded with P2P since the last metric creation'),
  ),
  errors: v.pipe(
    v.number(),
    v.description('How many errors occured since the last metric creation'),
  ),
  fps: v.optional(v.pipe(v.number(), v.description('Current player video fps'))),
  playerMode: v.picklist(['p2p-media-loader', 'webtorrent']),
  resolution: v.optional(v.pipe(v.number(), v.description('Current player video resolution'))),
  resolutionChanges: v.pipe(
    v.number(),
    v.description('How many resolution changes occured since the last metric creation'),
  ),
  uploadedBytesP2P: v.pipe(
    v.number(),
    v.description('How many bytes were uploaded with P2P since the last metric creation'),
  ),
  videoId: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
})

export type PlaybackMetricCreate = v.InferOutput<typeof PlaybackMetricCreateSchema>

export const VideoCategorySetSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('category id of the video (see [/videos/categories](#operation/getCategories))'),
  v.metadata({ examples: [15] }),
)

export type VideoCategorySet = v.InferOutput<typeof VideoCategorySetSchema>

export const VideoConstantNumberCategorySchema = v.partial(
  v.object({
    id: VideoCategorySetSchema,
    label: v.pipe(v.string(), v.metadata({ examples: ['Science & Technology'] })),
  }),
)

export type VideoConstantNumberCategory = v.InferOutput<typeof VideoConstantNumberCategorySchema>

export const VideoChannelSummarySchema = v.partial(
  v.object({
    avatars: v.array(ActorImageSchema),
    displayName: v.string(),
    host: v.pipe(
      v.string(),
      v.regex(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
    id: IdSchema,
    name: v.string(),
    url: v.pipe(v.string(), v.url()),
  }),
)

export type VideoChannelSummary = v.InferOutput<typeof VideoChannelSummarySchema>

export const VideoLanguageSetSchema = v.pipe(
  v.string(),
  v.description('language id of the video (see [/videos/languages](#operation/getLanguages))'),
  v.metadata({ examples: ['en'] }),
)

export type VideoLanguageSet = v.InferOutput<typeof VideoLanguageSetSchema>

export const VideoConstantStringLanguageSchema = v.partial(
  v.object({
    id: VideoLanguageSetSchema,
    label: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
  }),
)

export type VideoConstantStringLanguage = v.InferOutput<typeof VideoConstantStringLanguageSchema>

export const VideoLicenceSetSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('licence id of the video (see [/videos/licences](#operation/getLicences))'),
  v.metadata({ examples: [2] }),
)

export type VideoLicenceSet = v.InferOutput<typeof VideoLicenceSetSchema>

export const VideoConstantNumberLicenceSchema = v.partial(
  v.object({
    id: VideoLicenceSetSchema,
    label: v.pipe(v.string(), v.metadata({ examples: ['Attribution - Share Alike'] })),
  }),
)

export type VideoConstantNumberLicence = v.InferOutput<typeof VideoConstantNumberLicenceSchema>

export const VideoPrivacySetSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description('privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))'),
)

export type VideoPrivacySet = v.InferOutput<typeof VideoPrivacySetSchema>

export const VideoPrivacyConstantSchema = v.partial(
  v.object({ id: VideoPrivacySetSchema, label: v.string() }),
)

export type VideoPrivacyConstant = v.InferOutput<typeof VideoPrivacyConstantSchema>

export const VideoScheduledUpdateSchema = v.object({
  privacy: v.optional(VideoPrivacySetSchema),
  updateAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('When to update the video'),
  ),
})

export type VideoScheduledUpdate = v.InferOutput<typeof VideoScheduledUpdateSchema>

export const VideoStateConstantSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.literal(1),
        v.literal(2),
        v.literal(3),
        v.literal(4),
        v.literal(5),
        v.literal(6),
        v.literal(7),
        v.literal(8),
        v.literal(9),
      ]),
      v.description(
        'The video state:\n- `1`: Published\n- `2`: To transcode\n- `3`: To import\n- `4`: Waiting for live stream\n- `5`: Live ended\n- `6`: To move to an external storage (object storage...)\n- `7`: Transcoding failed\n- `8`: Moving to an external storage failed\n- `9`: To edit using studio edition feature\n',
      ),
    ),
    label: v.string(),
  }),
)

export type VideoStateConstant = v.InferOutput<typeof VideoStateConstantSchema>

export const VideoSchema = v.partial(
  v.object({
    account: AccountSummarySchema,
    blacklisted: v.nullable(v.boolean()),
    blacklistedReason: v.nullable(v.string()),
    category: v.pipe(
      VideoConstantNumberCategorySchema,
      v.description('category in which the video is classified'),
    ),
    channel: VideoChannelSummarySchema,
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('time at which the video object was first drafted'),
      v.metadata({ examples: ['2017-10-01T10:52:46.396Z'] }),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(250)),
      v.description(
        'truncated description of the video, written in Markdown.\nResolve `descriptionPath` to get the full description of maximum `10000` characters.\n',
      ),
      v.metadata({
        examples: [
          '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\\r\\n*A decentralized video hosting network, based on fr...\n',
        ],
      }),
    ),
    dislikes: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [7] })),
    duration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('duration of the video in seconds'),
      v.metadata({ examples: [1419] }),
    ),
    embedPath: v.pipe(
      v.string(),
      v.metadata({ examples: ['/videos/embed/a65bc12f-9383-462e-81ae-8207e8b434ee'] }),
    ),
    id: v.pipe(IdSchema, v.description('object id for the video')),
    isLive: v.boolean(),
    isLocal: v.boolean(),
    language: v.pipe(
      VideoConstantStringLanguageSchema,
      v.description('main language used in the video'),
    ),
    licence: v.pipe(
      VideoConstantNumberLicenceSchema,
      v.description('licence under which the video is distributed'),
    ),
    likes: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [42] })),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
      v.description('title of the video'),
      v.metadata({ examples: ['What is PeerTube?'] }),
    ),
    nsfw: v.boolean(),
    originallyPublishedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'used to represent a date of first publication, prior to the practical publication date of `publishedAt`',
      ),
      v.metadata({ examples: ['2010-10-01T10:52:46.396Z'] }),
    ),
    previewPath: v.pipe(
      v.string(),
      v.metadata({ examples: ['/lazy-static/previews/a65bc12f-9383-462e-81ae-8207e8b434ee.jpg'] }),
    ),
    privacy: v.pipe(
      VideoPrivacyConstantSchema,
      v.description('privacy policy used to distribute the video'),
    ),
    publishedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'time at which the video was marked as ready for playback (with restrictions depending on `privacy`). Usually set after a `state` evolution.',
      ),
      v.metadata({ examples: ['2018-10-01T10:52:46.396Z'] }),
    ),
    scheduledUpdate: v.nullable(VideoScheduledUpdateSchema),
    shortUUID: ShortUUIDSchema,
    state: v.pipe(
      VideoStateConstantSchema,
      v.description(
        'represents the internal state of the video processing within the PeerTube instance',
      ),
    ),
    thumbnailPath: v.pipe(
      v.string(),
      v.metadata({ examples: ['/static/thumbnails/a65bc12f-9383-462e-81ae-8207e8b434ee.jpg'] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("last time the video's metadata was modified"),
      v.metadata({ examples: ['2021-05-04T08:01:01.502Z'] }),
    ),
    userHistory: v.nullable(v.partial(v.object({ currentTime: v.pipe(v.number(), v.integer()) }))),
    uuid: v.pipe(
      UUIDv4Schema,
      v.description('universal identifier for the video, that can be used across instances'),
    ),
    views: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1337] })),
    waitTranscoding: v.nullable(v.boolean()),
  }),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const PlaylistElementSchema = v.partial(
  v.object({
    position: v.pipe(v.number(), v.integer()),
    startTimestamp: v.pipe(v.number(), v.integer()),
    stopTimestamp: v.pipe(v.number(), v.integer()),
    video: v.nullable(VideoSchema),
  }),
)

export type PlaylistElement = v.InferOutput<typeof PlaylistElementSchema>

export const PluginSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.string(),
    enabled: v.boolean(),
    homepage: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({
        examples: [
          'https://framagit.org/framasoft/peertube/official-plugins/tree/master/peertube-plugin-auth-ldap',
        ],
      }),
    ),
    latestVersion: v.pipe(v.string(), v.metadata({ examples: ['0.0.3'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
    peertubeEngine: v.pipe(v.string(), v.metadata({ examples: ['2.2.0'] })),
    settings: v.any(),
    type: v.pipe(
      v.union([v.literal(1), v.literal(2)]),
      v.description('- `1`: PLUGIN\n- `2`: THEME\n'),
    ),
    uninstalled: v.boolean(),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    version: v.pipe(v.string(), v.metadata({ examples: ['0.0.1'] })),
  }),
)

export type Plugin = v.InferOutput<typeof PluginSchema>

export const PluginResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(PluginSchema), v.maxLength(100)),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  }),
)

export type PluginResponse = v.InferOutput<typeof PluginResponseSchema>

export const PredefinedAbuseReasonsSchema = v.pipe(
  v.pipe(
    v.array(
      v.picklist([
        'violentOrAbusive',
        'hatefulOrAbusive',
        'spamOrMisleading',
        'privacy',
        'rights',
        'serverRules',
        'thumbnails',
        'captions',
      ]),
    ),
    v.maxLength(8),
  ),
  v.description('Reason categories that help triage reports'),
)

export type PredefinedAbuseReasons = v.InferOutput<typeof PredefinedAbuseReasonsSchema>

export const RegisterUserSchema = v.object({
  channel: v.optional(
    v.pipe(
      v.partial(v.object({ displayName: v.string(), name: UsernameChannelSchema })),
      v.description('channel base information used to create the first channel of the user'),
    ),
  ),
  displayName: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)),
      v.description('editable name of the user, displayed in its representations'),
    ),
  ),
  email: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description('email of the user, used for login or service communications'),
  ),
  password: PasswordSchema,
  username: v.pipe(
    UsernameSchema,
    v.description('immutable name of the user, used to find or mention its actor'),
  ),
})

export type RegisterUser = v.InferOutput<typeof RegisterUserSchema>

export const RequestTwoFactorResponseSchema = v.partial(
  v.object({
    otpRequest: v.partial(
      v.object({
        requestToken: v.pipe(
          v.string(),
          v.description('The token to send to confirm this request'),
        ),
        secret: v.pipe(v.string(), v.description('The OTP secret')),
        uri: v.pipe(v.string(), v.description('The OTP URI')),
      }),
    ),
  }),
)

export type RequestTwoFactorResponse = v.InferOutput<typeof RequestTwoFactorResponseSchema>

export const SendClientLogSchema = v.object({
  level: v.picklist(['error', 'warn']),
  message: v.string(),
  meta: v.optional(v.pipe(v.string(), v.description('Additional information regarding this log'))),
  stackTrace: v.optional(
    v.pipe(v.string(), v.description('Stack trace of the error if there is one')),
  ),
  url: v.pipe(v.string(), v.description('URL of the current user page')),
  userAgent: v.optional(
    v.pipe(v.string(), v.description('User agent of the web browser that sends the message')),
  ),
})

export type SendClientLog = v.InferOutput<typeof SendClientLogSchema>

export const VideoResolutionSetSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'Video resolution (`0`, `240`, `360`, `720`, `1080`, `1440` or `2160`)\n\n`0` is used as a special value for stillimage videos dedicated to audio, a.k.a. audio-only videos.\n',
  ),
  v.metadata({ examples: [240] }),
)

export type VideoResolutionSet = v.InferOutput<typeof VideoResolutionSetSchema>

export const ServerConfigSchema = v.partial(
  v.object({
    autoBlacklist: v.partial(
      v.object({
        videos: v.partial(v.object({ ofUsers: v.partial(v.object({ enabled: v.boolean() })) })),
      }),
    ),
    avatar: v.partial(
      v.object({
        extensions: v.array(v.string()),
        file: v.partial(
          v.object({ size: v.partial(v.object({ max: v.pipe(v.number(), v.integer()) })) }),
        ),
      }),
    ),
    contactForm: v.partial(v.object({ enabled: v.boolean() })),
    email: v.partial(v.object({ enabled: v.boolean() })),
    followings: v.partial(
      v.object({
        instance: v.partial(
          v.object({
            autoFollowIndex: v.partial(v.object({ indexUrl: v.pipe(v.string(), v.url()) })),
          }),
        ),
      }),
    ),
    homepage: v.partial(v.object({ enabled: v.boolean() })),
    import: v.partial(
      v.object({
        videoChannelSynchronization: v.partial(v.object({ enabled: v.boolean() })),
        videos: v.partial(
          v.object({
            http: v.partial(v.object({ enabled: v.boolean() })),
            torrent: v.partial(v.object({ enabled: v.boolean() })),
          }),
        ),
      }),
    ),
    instance: v.partial(
      v.object({
        customizations: v.partial(v.object({ css: v.string(), javascript: v.string() })),
        defaultClientRoute: v.string(),
        defaultNSFWPolicy: v.string(),
        isNSFW: v.boolean(),
        name: v.string(),
        shortDescription: v.string(),
      }),
    ),
    plugin: v.partial(v.object({ registered: v.array(v.string()) })),
    search: v.partial(
      v.object({ remoteUri: v.partial(v.object({ anonymous: v.boolean(), users: v.boolean() })) }),
    ),
    serverCommit: v.string(),
    serverVersion: v.string(),
    signup: v.partial(
      v.object({
        allowed: v.boolean(),
        allowedForCurrentIP: v.boolean(),
        requiresEmailVerification: v.boolean(),
      }),
    ),
    theme: v.partial(v.object({ registered: v.array(v.string()) })),
    tracker: v.partial(v.object({ enabled: v.boolean() })),
    transcoding: v.partial(
      v.object({
        enabledResolutions: v.array(VideoResolutionSetSchema),
        hls: v.partial(v.object({ enabled: v.boolean() })),
        webtorrent: v.partial(v.object({ enabled: v.boolean() })),
      }),
    ),
    trending: v.partial(
      v.object({ videos: v.partial(v.object({ intervalDays: v.pipe(v.number(), v.integer()) })) }),
    ),
    user: v.partial(
      v.object({
        videoQuota: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.metadata({ examples: [16810141515] }),
        ),
        videoQuotaDaily: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.metadata({ examples: [1681014151] }),
        ),
      }),
    ),
    video: v.partial(
      v.object({
        file: v.partial(v.object({ extensions: v.array(v.string()) })),
        image: v.partial(
          v.object({
            extensions: v.array(v.string()),
            size: v.partial(v.object({ max: v.pipe(v.number(), v.integer()) })),
          }),
        ),
      }),
    ),
    videoCaption: v.partial(
      v.object({
        file: v.partial(
          v.object({
            extensions: v.array(v.string()),
            size: v.partial(v.object({ max: v.pipe(v.number(), v.integer()) })),
          }),
        ),
      }),
    ),
  }),
)

export type ServerConfig = v.InferOutput<typeof ServerConfigSchema>

export const ServerConfigAboutSchema = v.partial(
  v.object({
    instance: v.partial(
      v.object({
        description: v.string(),
        name: v.string(),
        shortDescription: v.string(),
        terms: v.string(),
      }),
    ),
  }),
)

export type ServerConfigAbout = v.InferOutput<typeof ServerConfigAboutSchema>

export const ServerConfigCustomSchema = v.partial(
  v.object({
    admin: v.partial(v.object({ email: v.pipe(v.string(), v.email()) })),
    autoBlacklist: v.partial(
      v.object({
        videos: v.partial(v.object({ ofUsers: v.partial(v.object({ enabled: v.boolean() })) })),
      }),
    ),
    cache: v.partial(
      v.object({
        captions: v.partial(v.object({ size: v.pipe(v.number(), v.integer()) })),
        previews: v.partial(v.object({ size: v.pipe(v.number(), v.integer()) })),
      }),
    ),
    contactForm: v.partial(v.object({ enabled: v.boolean() })),
    followers: v.partial(
      v.object({
        instance: v.partial(v.object({ enabled: v.boolean(), manualApproval: v.boolean() })),
      }),
    ),
    import: v.partial(
      v.object({
        video_channel_synchronization: v.partial(v.object({ enabled: v.boolean() })),
        videos: v.partial(
          v.object({
            http: v.partial(v.object({ enabled: v.boolean() })),
            torrent: v.partial(v.object({ enabled: v.boolean() })),
          }),
        ),
      }),
    ),
    instance: v.partial(
      v.object({
        customizations: v.partial(v.object({ css: v.string(), javascript: v.string() })),
        defaultClientRoute: v.string(),
        defaultNSFWPolicy: v.string(),
        description: v.string(),
        isNSFW: v.boolean(),
        name: v.string(),
        shortDescription: v.string(),
        terms: v.string(),
      }),
    ),
    services: v.partial(
      v.object({
        twitter: v.partial(v.object({ username: v.string(), whitelisted: v.boolean() })),
      }),
    ),
    signup: v.partial(
      v.object({
        enabled: v.boolean(),
        limit: v.pipe(v.number(), v.integer()),
        requiresEmailVerification: v.boolean(),
      }),
    ),
    theme: v.partial(v.object({ default: v.string() })),
    transcoding: v.pipe(
      v.partial(
        v.object({
          allowAdditionalExtensions: v.pipe(
            v.boolean(),
            v.description(
              'Allow your users to upload .mkv, .mov, .avi, .wmv, .flv, .f4v, .3g2, .3gp, .mts, m2ts, .mxf, .nut videos',
            ),
          ),
          allowAudioFiles: v.pipe(
            v.boolean(),
            v.description(
              'If a user uploads an audio file, PeerTube will create a video by merging the preview file and the audio file',
            ),
          ),
          concurrency: v.pipe(
            v.number(),
            v.description('Amount of transcoding jobs to execute in parallel'),
          ),
          enabled: v.boolean(),
          hls: v.pipe(
            v.partial(v.object({ enabled: v.boolean() })),
            v.description('HLS-specific settings'),
          ),
          profile: v.pipe(
            v.literal('default'),
            v.description(
              "New profiles can be added by plugins ; available in core PeerTube: 'default'.\n",
            ),
          ),
          resolutions: v.pipe(
            v.partial(
              v.object({
                '0p': v.boolean(),
                '1080p': v.boolean(),
                '1440p': v.boolean(),
                '144p': v.boolean(),
                '2160p': v.boolean(),
                '240p': v.boolean(),
                '360p': v.boolean(),
                '480p': v.boolean(),
                '720p': v.boolean(),
              }),
            ),
            v.description('Resolutions to transcode _new videos_ to'),
          ),
          threads: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Amount of threads used by ffmpeg for 1 transcoding job'),
          ),
          webtorrent: v.pipe(
            v.partial(v.object({ enabled: v.boolean() })),
            v.description('WebTorrent-specific settings'),
          ),
        }),
      ),
      v.description('Settings pertaining to transcoding jobs'),
    ),
    user: v.pipe(
      v.partial(
        v.object({
          videoQuota: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.metadata({ examples: [16810141515] }),
          ),
          videoQuotaDaily: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.metadata({ examples: [1681014151] }),
          ),
        }),
      ),
      v.description('Settings that apply to new users, if registration is enabled'),
    ),
  }),
)

export type ServerConfigCustom = v.InferOutput<typeof ServerConfigCustomSchema>

export const ServerStatsSchema = v.partial(
  v.object({
    activityPubMessagesProcessedPerSecond: v.number(),
    totalActivityPubMessagesErrors: v.number(),
    totalActivityPubMessagesProcessed: v.number(),
    totalActivityPubMessagesSuccesses: v.number(),
    totalActivityPubMessagesWaiting: v.number(),
    totalDailyActiveUsers: v.number(),
    totalInstanceFollowers: v.number(),
    totalInstanceFollowing: v.number(),
    totalLocalDailyActiveVideoChannels: v.number(),
    totalLocalMonthlyActiveVideoChannels: v.number(),
    totalLocalPlaylists: v.number(),
    totalLocalVideoChannels: v.number(),
    totalLocalVideoComments: v.pipe(
      v.number(),
      v.description('Total comments made by local users'),
    ),
    totalLocalVideoFilesSize: v.number(),
    totalLocalVideoViews: v.pipe(
      v.number(),
      v.description('Total video views made on the instance'),
    ),
    totalLocalVideos: v.number(),
    totalLocalWeeklyActiveVideoChannels: v.number(),
    totalMonthlyActiveUsers: v.number(),
    totalUsers: v.number(),
    totalVideoComments: v.number(),
    totalVideos: v.number(),
    totalWeeklyActiveUsers: v.number(),
    videosRedundancy: v.array(
      v.partial(
        v.object({
          strategy: v.string(),
          totalSize: v.number(),
          totalUsed: v.number(),
          totalVideoFiles: v.number(),
          totalVideos: v.number(),
        }),
      ),
    ),
  }),
)

export type ServerStats = v.InferOutput<typeof ServerStatsSchema>

export const UpdateMeSchema = v.partial(
  v.object({
    autoPlayNextVideo: v.pipe(
      v.boolean(),
      v.description('new preference regarding playing following videos automatically'),
    ),
    autoPlayNextVideoPlaylist: v.pipe(
      v.boolean(),
      v.description('new preference regarding playing following playlist videos automatically'),
    ),
    autoPlayVideo: v.pipe(
      v.boolean(),
      v.description('new preference regarding playing videos automatically'),
    ),
    currentPassword: PasswordSchema,
    displayNSFW: v.pipe(
      v.picklist(['true', 'false', 'both']),
      v.description('new NSFW display policy'),
    ),
    displayName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
      v.description('new name of the user in its representations'),
    ),
    email: v.pipe(
      v.unknown(),
      v.description('new email used for login and service communications'),
    ),
    noAccountSetupWarningModal: v.boolean(),
    noInstanceConfigWarningModal: v.boolean(),
    noWelcomeModal: v.boolean(),
    p2pEnabled: v.pipe(v.boolean(), v.description('whether to enable P2P in the player or not')),
    password: PasswordSchema,
    theme: v.string(),
    videoLanguages: v.pipe(
      v.array(v.string()),
      v.description('list of languages to filter videos down to'),
    ),
    videosHistoryEnabled: v.pipe(
      v.boolean(),
      v.description('whether to keep track of watched history or not'),
    ),
  }),
)

export type UpdateMe = v.InferOutput<typeof UpdateMeSchema>

export const UpdateUserSchema = v.partial(
  v.object({
    adminFlags: UserAdminFlagsSchema,
    email: v.pipe(v.unknown(), v.description('The updated email of the user')),
    emailVerified: v.pipe(v.boolean(), v.description('Set the email as verified')),
    password: PasswordSchema,
    pluginAuth: v.pipe(
      v.nullable(v.string()),
      v.description('The auth plugin to use to authenticate the user'),
      v.metadata({ examples: ['peertube-plugin-auth-saml2'] }),
    ),
    role: UserRoleSchema,
    videoQuota: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The updated video quota of the user in bytes'),
    ),
    videoQuotaDaily: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The updated daily video quota of the user in bytes'),
    ),
  }),
)

export type UpdateUser = v.InferOutput<typeof UpdateUserSchema>

export const VideoChannelSchema = v.intersect([
  ActorSchema,
  v.partial(
    v.object({
      banners: v.array(ActorImageSchema),
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
        v.metadata({ examples: ['Videos made with <3 by Framasoft'] }),
      ),
      displayName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)),
        v.description('editable name of the channel, displayed in its representations'),
        v.metadata({ examples: ['Videos of Framasoft'] }),
      ),
      isLocal: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      ownerAccount: v.pipe(
        v.nullable(
          v.partial(v.object({ id: v.pipe(v.number(), v.integer()), uuid: UUIDv4Schema })),
        ),
        v.metadata({ readOnly: true }),
      ),
      support: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
        v.description(
          'text shown by default on all videos of this channel, to tell the audience how to support it',
        ),
        v.metadata({
          examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type VideoChannel = v.InferOutput<typeof VideoChannelSchema>

export const UserSchema = v.partial(
  v.object({
    account: AccountSchema,
    autoPlayNextVideo: v.pipe(
      v.boolean(),
      v.description(
        'Automatically start playing the upcoming video after the currently playing video',
      ),
    ),
    autoPlayNextVideoPlaylist: v.pipe(
      v.boolean(),
      v.description(
        'Automatically start playing the video on the playlist after the currently playing video',
      ),
    ),
    autoPlayVideo: v.pipe(
      v.boolean(),
      v.description('Automatically start playing the video on the watch page'),
    ),
    blocked: v.boolean(),
    blockedReason: v.string(),
    createdAt: v.string(),
    email: v.pipe(v.pipe(v.string(), v.email()), v.description('The user email')),
    emailVerified: v.pipe(
      v.boolean(),
      v.description('Has the user confirmed their email address?'),
    ),
    id: v.pipe(IdSchema, v.metadata({ readOnly: true })),
    lastLoginDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    noAccountSetupWarningModal: v.boolean(),
    noInstanceConfigWarningModal: v.boolean(),
    noWelcomeModal: v.boolean(),
    nsfwPolicy: NSFWPolicySchema,
    p2pEnabled: v.pipe(v.boolean(), v.description('Enable P2P in the player')),
    pluginAuth: v.pipe(v.string(), v.description('Auth plugin to use to authenticate the user')),
    role: v.partial(
      v.object({ id: UserRoleSchema, label: v.picklist(['User', 'Moderator', 'Administrator']) }),
    ),
    theme: v.pipe(v.string(), v.description('Theme enabled by this user')),
    username: UsernameSchema,
    videoChannels: v.array(VideoChannelSchema),
    videoQuota: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The user video quota in bytes'),
      v.metadata({ examples: [-1] }),
    ),
    videoQuotaDaily: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The user daily video quota in bytes'),
      v.metadata({ examples: [-1] }),
    ),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserRegistrationSchema = v.partial(
  v.object({
    accountDisplayName: v.string(),
    channelDisplayName: v.string(),
    channelHandle: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    email: v.pipe(v.string(), v.email()),
    emailVerified: v.boolean(),
    id: IdSchema,
    moderationResponse: v.nullable(v.string()),
    registrationReason: v.string(),
    state: v.partial(
      v.object({
        id: v.pipe(
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
          v.description('The registration state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
        ),
        label: v.string(),
      }),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    user: v.pipe(
      v.nullable(v.partial(v.object({ id: IdSchema }))),
      v.description(
        'If the registration has been accepted, this is a partial user object created by the registration',
      ),
    ),
    username: v.string(),
  }),
)

export type UserRegistration = v.InferOutput<typeof UserRegistrationSchema>

export const UserRegistrationAcceptOrRejectSchema = v.object({
  moderationResponse: v.pipe(v.string(), v.description('Moderation response to send to the user')),
  preventEmailDelivery: v.optional(
    v.pipe(
      v.boolean(),
      v.description("Set it to true if you don't want PeerTube to send an email to the user"),
    ),
  ),
})

export type UserRegistrationAcceptOrReject = v.InferOutput<
  typeof UserRegistrationAcceptOrRejectSchema
>

export const UserRegistrationRequestSchema = v.intersect([
  RegisterUserSchema,
  v.object({
    registrationReason: v.pipe(
      v.string(),
      v.description('reason for the user to register on the instance'),
    ),
  }),
])

export type UserRegistrationRequest = v.InferOutput<typeof UserRegistrationRequestSchema>

export const UserViewingVideoSchema = v.object({
  currentTime: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('timestamp within the video, in seconds'),
    v.metadata({ examples: [5] }),
  ),
  viewEvent: v.optional(
    v.pipe(
      v.literal('seek'),
      v.description('Event since last viewing call:\n * `seek` - If the user seeked the video\n'),
    ),
  ),
})

export type UserViewingVideo = v.InferOutput<typeof UserViewingVideoSchema>

export const UserWithStatsSchema = v.intersect([
  UserSchema,
  v.partial(
    v.object({
      abusesAcceptedCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Count of reports/abuses created by the user and accepted/acted upon by the moderation team',
        ),
      ),
      abusesCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of reports/abuses of which the user is a target'),
      ),
      abusesCreatedCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of reports/abuses created by the user'),
      ),
      videoCommentsCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of comments published'),
      ),
      videosCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of videos published'),
      ),
    }),
  ),
])

export type UserWithStats = v.InferOutput<typeof UserWithStatsSchema>

export const VideoBlacklistSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(10000)),
    dislikes: v.pipe(v.number(), v.integer()),
    duration: v.pipe(v.number(), v.integer()),
    id: IdSchema,
    likes: v.pipe(v.number(), v.integer()),
    name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
    nsfw: v.boolean(),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    uuid: UUIDv4Schema,
    videoId: v.unknown(),
    views: v.pipe(v.number(), v.integer()),
  }),
)

export type VideoBlacklist = v.InferOutput<typeof VideoBlacklistSchema>

export const VideoCaptionSchema = v.partial(
  v.object({ captionPath: v.string(), language: VideoConstantStringLanguageSchema }),
)

export type VideoCaption = v.InferOutput<typeof VideoCaptionSchema>

export const VideoChannelEditSchema = v.partial(
  v.object({
    description: v.pipe(v.any(), v.description('Channel description')),
    displayName: v.pipe(v.any(), v.description('Channel display name')),
    support: v.pipe(v.any(), v.description('How to support/fund the channel')),
  }),
)

export type VideoChannelEdit = v.InferOutput<typeof VideoChannelEditSchema>

export const VideoChannelCreateSchema = v.intersect([
  VideoChannelEditSchema,
  v.partial(
    v.object({
      name: v.pipe(UsernameChannelSchema, v.description('username of the channel to create')),
    }),
  ),
])

export type VideoChannelCreate = v.InferOutput<typeof VideoChannelCreateSchema>

export const VideoChannelListSchema = v.partial(
  v.object({
    data: v.array(v.intersect([VideoChannelSchema, ActorSchema])),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  }),
)

export type VideoChannelList = v.InferOutput<typeof VideoChannelListSchema>

export const VideoChannelSyncSchema = v.partial(
  v.object({
    channel: VideoChannelSchema,
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    externalChannelUrl: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
    ),
    id: IdSchema,
    lastSyncAt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    state: v.partial(
      v.object({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
        label: v.pipe(v.string(), v.metadata({ examples: ['PROCESSING'] })),
      }),
    ),
  }),
)

export type VideoChannelSync = v.InferOutput<typeof VideoChannelSyncSchema>

export const VideoChannelSyncCreateSchema = v.partial(
  v.object({
    externalChannelUrl: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
    ),
    videoChannelId: IdSchema,
  }),
)

export type VideoChannelSyncCreate = v.InferOutput<typeof VideoChannelSyncCreateSchema>

export const VideoChannelSyncListSchema = v.partial(
  v.object({
    data: v.array(VideoChannelSyncSchema),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  }),
)

export type VideoChannelSyncList = v.InferOutput<typeof VideoChannelSyncListSchema>

export const VideoChannelUpdateSchema = v.intersect([
  VideoChannelEditSchema,
  v.partial(
    v.object({
      bulkVideosSupportUpdate: v.pipe(
        v.boolean(),
        v.description('Update the support field for all videos of this channel'),
      ),
    }),
  ),
])

export type VideoChannelUpdate = v.InferOutput<typeof VideoChannelUpdateSchema>

type VideoCommentThreadTreeType = {
  children?: VideoCommentThreadTreeType[] | undefined
  comment?: v.InferOutput<typeof VideoCommentSchema> | undefined
}

export const VideoCommentThreadTreeSchema: v.GenericSchema<VideoCommentThreadTreeType> = v.partial(
  v.object({
    children: v.array(v.lazy(() => VideoCommentThreadTreeSchema)),
    comment: VideoCommentSchema,
  }),
)

export type VideoCommentThreadTree = v.InferOutput<typeof VideoCommentThreadTreeSchema>

export const VideoCommentsForXMLSchema = v.array(
  v.partial(
    v.object({
      'content:encoded': v.string(),
      'dc:creator': v.string(),
      guid: v.string(),
      link: v.pipe(v.string(), v.url()),
      pubDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
)

export type VideoCommentsForXML = v.InferOutput<typeof VideoCommentsForXMLSchema>

export const VideoUploadRequestCommonSchema = v.object({
  category: v.optional(VideoCategorySetSchema),
  channelId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description('Channel id that will contain this video'),
    v.metadata({ examples: [3] }),
  ),
  commentsEnabled: v.optional(
    v.pipe(v.boolean(), v.description('Enable or disable comments for this video')),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Video description'),
      v.metadata({
        examples: [
          '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
        ],
      }),
    ),
  ),
  downloadEnabled: v.optional(
    v.pipe(v.boolean(), v.description('Enable or disable downloading for this video')),
  ),
  language: v.optional(VideoLanguageSetSchema),
  licence: v.optional(VideoLicenceSetSchema),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
    v.description('Video name'),
    v.metadata({ examples: ['What is PeerTube?'] }),
  ),
  nsfw: v.optional(
    v.pipe(v.boolean(), v.description('Whether or not this video contains sensitive content')),
  ),
  originallyPublishedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date when the content was originally published'),
    ),
  ),
  previewfile: v.optional(v.pipe(v.file(), v.description('Video preview file'))),
  privacy: v.optional(VideoPrivacySetSchema),
  scheduleUpdate: v.optional(VideoScheduledUpdateSchema),
  support: v.optional(
    v.pipe(
      v.string(),
      v.description('A text tell the audience how to support the video creator'),
      v.metadata({
        examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
      }),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
        v.minLength(1),
        v.maxLength(5),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Video tags (maximum 5 tags each between 2 and 30 characters)'),
      v.metadata({ examples: [['framasoft', 'peertube']] }),
    ),
  ),
  thumbnailfile: v.optional(v.pipe(v.file(), v.description('Video thumbnail file'))),
  waitTranscoding: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether or not we wait transcoding before publish the video'),
    ),
  ),
})

export type VideoUploadRequestCommon = v.InferOutput<typeof VideoUploadRequestCommonSchema>

export const VideoCreateImportSchema = v.intersect([
  v.union([
    v.object({ targetUrl: v.unknown() }),
    v.object({ magnetUri: v.unknown() }),
    v.object({ torrentfile: v.unknown() }),
  ]),
  VideoUploadRequestCommonSchema,
])

export type VideoCreateImport = v.InferOutput<typeof VideoCreateImportSchema>

export const VideoResolutionConstantSchema = v.pipe(
  v.partial(
    v.object({
      id: VideoResolutionSetSchema,
      label: v.pipe(v.string(), v.metadata({ examples: ['240p'] })),
    }),
  ),
  v.description('resolutions and their labels for the video'),
)

export type VideoResolutionConstant = v.InferOutput<typeof VideoResolutionConstantSchema>

export const VideoFileSchema = v.pipe(
  v.partial(
    v.object({
      fileDownloadUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'URL endpoint that transfers the video file as an attachment (so that the browser opens a download dialog)',
        ),
      ),
      fileUrl: v.pipe(v.pipe(v.string(), v.url()), v.description('Direct URL of the video')),
      fps: v.pipe(v.number(), v.description('Frames per second of the video file')),
      id: IdSchema,
      magnetUri: v.pipe(
        v.pipe(v.string(), v.url(), v.regex(/\/magnet:\?xt=urn:[a-z0-9]+:[a-z0-9]{32}\/i/)),
        v.description(
          'magnet URI allowing to resolve the video via BitTorrent without a metainfo file',
        ),
      ),
      metadataUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL dereferencing the output of ffprobe on the file'),
      ),
      resolution: VideoResolutionConstantSchema,
      size: v.pipe(v.pipe(v.number(), v.integer()), v.description('Video file size in bytes')),
      torrentDownloadUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'URL endpoint that transfers the torrent file as an attachment (so that the browser opens a download dialog)',
        ),
      ),
      torrentUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Direct URL of the torrent file'),
      ),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type VideoFile = v.InferOutput<typeof VideoFileSchema>

export const VideoStreamingPlaylistsHLSSchema = v.partial(
  v.object({
    files: v.pipe(
      v.array(VideoFileSchema),
      v.description(
        'Video files associated to this playlist.\n\nThe difference with the root `files` property is that these files are fragmented, so they can be used in this streaming playlist (HLS, etc.)\n',
      ),
    ),
    playlistUrl: v.pipe(v.string(), v.url()),
    redundancies: v.array(v.partial(v.object({ baseUrl: v.pipe(v.string(), v.url()) }))),
    segmentsSha256Url: v.pipe(v.string(), v.url()),
  }),
)

export type VideoStreamingPlaylistsHLS = v.InferOutput<typeof VideoStreamingPlaylistsHLSSchema>

export const VideoStreamingPlaylistsSchema = v.intersect([
  v.partial(
    v.object({
      id: IdSchema,
      type: v.pipe(v.literal(1), v.description('Playlist type:\n- `1`: HLS\n')),
    }),
  ),
  VideoStreamingPlaylistsHLSSchema,
])

export type VideoStreamingPlaylists = v.InferOutput<typeof VideoStreamingPlaylistsSchema>

export const VideoDetailsSchema = v.intersect([
  VideoSchema,
  v.partial(
    v.object({
      account: AccountSchema,
      channel: VideoChannelSchema,
      commentsEnabled: v.boolean(),
      descriptionPath: v.pipe(
        v.string(),
        v.description('path at which to get the full description of maximum `10000` characters'),
        v.metadata({
          examples: ['/api/v1/videos/9c9de5e8-0a1e-484a-b099-e80766180a6d/description'],
        }),
      ),
      downloadEnabled: v.boolean(),
      files: v.pipe(
        v.array(VideoFileSchema),
        v.description(
          'WebTorrent/raw video files. If WebTorrent is disabled on the server:\n\n- field will be empty\n- video files will be found in `streamingPlaylists[].files` field\n',
        ),
      ),
      streamingPlaylists: v.pipe(
        v.array(VideoStreamingPlaylistsSchema),
        v.description(
          'HLS playlists/manifest files. If HLS is disabled on the server:\n\n- field will be empty\n- video files will be found in `files` field\n',
        ),
      ),
      support: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
        v.description('A text tell the audience how to support the video creator'),
        v.metadata({
          examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        }),
      ),
      tags: v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
          v.minLength(1),
          v.maxLength(5),
        ),
        v.metadata({ examples: [['flowers', 'gardening']] }),
      ),
      trackerUrls: v.pipe(
        v.array(v.pipe(v.string(), v.url())),
        v.metadata({
          examples: [
            ['https://peertube2.cpy.re/tracker/announce', 'wss://peertube2.cpy.re/tracker/socket'],
          ],
        }),
      ),
      viewers: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('If the video is a live, you have the amount of current viewers'),
      ),
    }),
  ),
])

export type VideoDetails = v.InferOutput<typeof VideoDetailsSchema>

export const VideoImportStateConstantSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([v.literal(1), v.literal(2), v.literal(3)]),
      v.description('The video import state (Pending = `1`, Success = `2`, Failed = `3`)'),
    ),
    label: v.pipe(v.string(), v.metadata({ examples: ['Pending'] })),
  }),
)

export type VideoImportStateConstant = v.InferOutput<typeof VideoImportStateConstantSchema>

export const VideoImportSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    error: v.pipe(v.string(), v.metadata({ readOnly: true })),
    id: v.pipe(IdSchema, v.metadata({ readOnly: true })),
    magnetUri: v.pipe(
      v.pipe(v.string(), v.url(), v.regex(/\/magnet:\?xt=urn:[a-z0-9]+:[a-z0-9]{32}\/i/)),
      v.description("magnet URI allowing to resolve the import's source video"),
    ),
    state: v.pipe(VideoImportStateConstantSchema, v.metadata({ readOnly: true })),
    targetUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description("remote URL where to find the import's source video"),
      v.metadata({
        examples: ['https://framatube.org/videos/watch/9c9de5e8-0a1e-484a-b099-e80766180a6d'],
      }),
    ),
    torrentName: v.pipe(v.string(), v.metadata({ readOnly: true })),
    torrentfile: v.pipe(
      v.file(),
      v.description('Torrent file containing only the video file'),
      v.metadata({ writeOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    video: v.pipe(v.nullable(VideoSchema), v.metadata({ readOnly: true })),
  }),
)

export type VideoImport = v.InferOutput<typeof VideoImportSchema>

export const VideoImportsListSchema = v.partial(
  v.object({
    data: v.pipe(v.array(VideoImportSchema), v.maxLength(100)),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  }),
)

export type VideoImportsList = v.InferOutput<typeof VideoImportsListSchema>

export const VideoListResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(VideoSchema), v.maxLength(100)),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  }),
)

export type VideoListResponse = v.InferOutput<typeof VideoListResponseSchema>

export const VideoPlaylistPrivacySetSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Video playlist privacy policy (see [/video-playlists/privacies])'),
)

export type VideoPlaylistPrivacySet = v.InferOutput<typeof VideoPlaylistPrivacySetSchema>

export const VideoPlaylistPrivacyConstantSchema = v.partial(
  v.object({ id: VideoPlaylistPrivacySetSchema, label: v.string() }),
)

export type VideoPlaylistPrivacyConstant = v.InferOutput<typeof VideoPlaylistPrivacyConstantSchema>

export const VideoPlaylistTypeSetSchema = v.pipe(
  v.union([v.literal(1), v.literal(2)]),
  v.description('The video playlist type (Regular = `1`, Watch Later = `2`)'),
)

export type VideoPlaylistTypeSet = v.InferOutput<typeof VideoPlaylistTypeSetSchema>

export const VideoPlaylistTypeConstantSchema = v.partial(
  v.object({ id: VideoPlaylistTypeSetSchema, label: v.string() }),
)

export type VideoPlaylistTypeConstant = v.InferOutput<typeof VideoPlaylistTypeConstantSchema>

export const VideoPlaylistSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
    displayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)),
    id: IdSchema,
    isLocal: v.boolean(),
    ownerAccount: AccountSummarySchema,
    privacy: VideoPlaylistPrivacyConstantSchema,
    shortUUID: ShortUUIDSchema,
    thumbnailPath: v.string(),
    type: VideoPlaylistTypeConstantSchema,
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    uuid: UUIDv4Schema,
    videoChannel: VideoChannelSummarySchema,
    videoLength: v.pipe(v.number(), v.integer(), v.minValue(0)),
  }),
)

export type VideoPlaylist = v.InferOutput<typeof VideoPlaylistSchema>

export const VideoRatingSchema = v.object({
  rating: v.pipe(v.picklist(['like', 'dislike', 'none']), v.description('Rating of the video')),
  video: VideoSchema,
})

export type VideoRating = v.InferOutput<typeof VideoRatingSchema>

export const VideoRedundancySchema = v.partial(
  v.object({
    id: IdSchema,
    name: v.string(),
    redundancies: v.partial(
      v.object({
        files: v.array(FileRedundancyInformationSchema),
        streamingPlaylists: v.array(FileRedundancyInformationSchema),
      }),
    ),
    url: v.pipe(v.string(), v.url()),
    uuid: UUIDv4Schema,
  }),
)

export type VideoRedundancy = v.InferOutput<typeof VideoRedundancySchema>

export const VideoSourceSchema = v.partial(v.object({ filename: v.string() }))

export type VideoSource = v.InferOutput<typeof VideoSourceSchema>

export const VideoStatsOverallSchema = v.partial(
  v.object({
    averageWatchTime: v.number(),
    countries: v.array(v.partial(v.object({ isoCode: v.string(), viewers: v.number() }))),
    totalWatchTime: v.number(),
    viewersPeak: v.number(),
    viewersPeakDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type VideoStatsOverall = v.InferOutput<typeof VideoStatsOverallSchema>

export const VideoStatsRetentionSchema = v.partial(
  v.object({
    data: v.array(v.partial(v.object({ retentionPercent: v.number(), second: v.number() }))),
  }),
)

export type VideoStatsRetention = v.InferOutput<typeof VideoStatsRetentionSchema>

export const VideoStatsTimeserieSchema = v.partial(
  v.object({ data: v.array(v.partial(v.object({ date: v.string(), value: v.number() }))) }),
)

export type VideoStatsTimeserie = v.InferOutput<typeof VideoStatsTimeserieSchema>

export const VideoStudioCreateTaskSchema = v.array(
  v.union([
    v.partial(
      v.object({
        name: v.literal('cut'),
        options: v.partial(
          v.object({
            end: v.pipe(v.number(), v.integer()),
            start: v.pipe(v.number(), v.integer()),
          }),
        ),
      }),
    ),
    v.partial(
      v.object({ name: v.literal('add-intro'), options: v.partial(v.object({ file: v.file() })) }),
    ),
    v.partial(
      v.object({ name: v.literal('add-outro'), options: v.partial(v.object({ file: v.file() })) }),
    ),
    v.partial(
      v.object({
        name: v.literal('add-watermark'),
        options: v.partial(v.object({ file: v.file() })),
      }),
    ),
  ]),
)

export type VideoStudioCreateTask = v.InferOutput<typeof VideoStudioCreateTaskSchema>

export const VideoTokenResponseSchema = v.partial(
  v.object({
    files: v.partial(
      v.object({
        expires: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        token: v.string(),
      }),
    ),
  }),
)

export type VideoTokenResponse = v.InferOutput<typeof VideoTokenResponseSchema>

export const VideoUploadRequestLegacySchema = v.intersect([
  VideoUploadRequestCommonSchema,
  v.object({ videofile: v.pipe(v.file(), v.description('Video file')) }),
])

export type VideoUploadRequestLegacy = v.InferOutput<typeof VideoUploadRequestLegacySchema>

export const VideoUploadRequestResumableSchema = v.intersect([
  VideoUploadRequestCommonSchema,
  v.object({
    filename: v.pipe(
      v.string(),
      v.description('Video filename including extension'),
      v.metadata({ examples: ['what_is_peertube.mp4'] }),
    ),
    previewfile: v.optional(v.pipe(v.file(), v.description('Video preview file'))),
    thumbnailfile: v.optional(v.pipe(v.file(), v.description('Video thumbnail file'))),
  }),
])

export type VideoUploadRequestResumable = v.InferOutput<typeof VideoUploadRequestResumableSchema>

export const VideoUploadResponseSchema = v.partial(
  v.object({
    video: v.partial(v.object({ id: v.unknown(), shortUUID: v.unknown(), uuid: v.unknown() })),
  }),
)

export type VideoUploadResponse = v.InferOutput<typeof VideoUploadResponseSchema>

export const VideosForXMLSchema = v.array(
  v.partial(
    v.object({
      'content:encoded': v.pipe(v.string(), v.description('video description')),
      'dc:creator': v.pipe(v.string(), v.description('publisher user name')),
      description: v.pipe(v.string(), v.description('video description')),
      enclosure: v.pipe(
        v.partial(
          v.object({
            length: v.pipe(v.number(), v.integer()),
            type: v.literal('application/x-bittorrent'),
            url: v.pipe(v.string(), v.url()),
          }),
        ),
        v.description('main streamable file for the video'),
      ),
      guid: v.pipe(v.string(), v.description('video canonical URL')),
      link: v.pipe(v.pipe(v.string(), v.url()), v.description('video watch page URL')),
      'media:category': v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('video category (MRSS)'),
      ),
      'media:community': v.pipe(
        v.partial(
          v.object({
            'media:statistics': v.partial(v.object({ views: v.pipe(v.number(), v.integer()) })),
          }),
        ),
        v.description(
          'see [media:community](https://www.rssboard.org/media-rss#media-community) (MRSS)',
        ),
      ),
      'media:description': v.string(),
      'media:embed': v.partial(
        v.object({
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('video embed path, relative to the canonical URL domain (MRSS)'),
          ),
        }),
      ),
      'media:group': v.pipe(
        v.array(v.union([MRSSPeerLinkSchema, MRSSGroupContentSchema])),
        v.description(
          'list of streamable files for the video. see [media:peerLink](https://www.rssboard.org/media-rss#media-peerlink) and [media:content](https://www.rssboard.org/media-rss#media-content) or  (MRSS)',
        ),
      ),
      'media:player': v.partial(
        v.object({
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('video watch path, relative to the canonical URL domain (MRSS)'),
          ),
        }),
      ),
      'media:rating': v.pipe(
        v.picklist(['nonadult', 'adult']),
        v.description('see [media:rating](https://www.rssboard.org/media-rss#media-rating) (MRSS)'),
      ),
      'media:thumbnail': v.partial(
        v.object({
          height: v.pipe(v.number(), v.integer()),
          url: v.pipe(v.string(), v.url()),
          width: v.pipe(v.number(), v.integer()),
        }),
      ),
      'media:title': v.pipe(
        v.string(),
        v.description(
          'see [media:title](https://www.rssboard.org/media-rss#media-title) (MRSS). We only use `plain` titles.',
        ),
      ),
      pubDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('video publication date'),
      ),
    }),
  ),
)

export type VideosForXML = v.InferOutput<typeof VideosForXMLSchema>

export const AbuseIdParamsSchema = IdSchema
export const AbuseMessageIdParamsSchema = IdSchema
export const AbusesSortParamsSchema = v.picklist(['-id', '-createdAt', '-state'])
export const ActorTypeParamsSchema = v.picklist([
  'Person',
  'Application',
  'Group',
  'Service',
  'Organization',
])
export const BlacklistsSortParamsSchema = v.picklist([
  '-id',
  'name',
  '-duration',
  '-views',
  '-likes',
  '-dislikes',
  '-uuid',
  '-createdAt',
])
export const CaptionLanguageParamsSchema = VideoLanguageSetSchema
export const CategoryOneOfParamsSchema = v.union([
  VideoCategorySetSchema,
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(VideoCategorySetSchema),
  ),
])
export const ChannelHandleParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['my_username | my_username@example.com'] }),
)
export const ChannelSyncIdParamsSchema = IdSchema
export const CommentIdParamsSchema = IdSchema
export const CommentsSortParamsSchema = v.picklist(['-createdAt', '-totalReplies'])
export const CountParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(100),
    ),
    '15',
  ),
  v.metadata({ default: 15 }),
)
export const FollowStateParamsSchema = v.picklist(['pending', 'accepted'])
export const FollowersSortParamsSchema = v.literal('createdAt')
export const HasHLSFilesParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const HasWebtorrentFilesParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const IdParamsSchema = IdSchema
export const IdOrUUIDParamsSchema = v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema])
export const IncludeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
  v.transform((input) => Number(input)),
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
)
export const IsLiveParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const IsLocalParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const JobTypeParamsSchema = v.picklist([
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
])
export const LanguageOneOfParamsSchema = v.union([
  VideoLanguageSetSchema,
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(VideoLanguageSetSchema),
  ),
])
export const LicenceOneOfParamsSchema = v.union([
  VideoLicenceSetSchema,
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(VideoLicenceSetSchema),
  ),
])
export const NameParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] }),
)
export const NpmNameParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['peertube-plugin-auth-ldap'] }),
)
export const NsfwParamsSchema = v.picklist(['true', 'false'])
export const PlaylistElementIdParamsSchema = IdSchema
export const PlaylistIdParamsSchema = IdSchema
export const PrivacyOneOfParamsSchema = VideoPrivacySetSchema
export const RegistrationIdParamsSchema = IdSchema
export const ReinjectVideoFileTokenParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const SearchParamsSchema = v.string()
export const SearchTargetParamsSchema = v.picklist(['local', 'search-index'])
export const SkipCountParamsSchema = v.optional(v.picklist(['true', 'false']), 'false')
export const SortParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))
export const StartParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
)
export const StaticFilenameParamsSchema = v.string()
export const SubscriptionHandleParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['my_username | my_username@example.com'] }),
)
export const SubscriptionsUrisParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.pipe(v.string(), v.url())),
)
export const TagsAllOfParamsSchema = v.union([
  v.string(),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
])
export const TagsOneOfParamsSchema = v.union([
  v.string(),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
    v.maxLength(5),
  ),
])
export const ThreadIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const UsersBlockedParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const UsersSearchParamsSchema = v.string()
export const UsersSortParamsSchema = v.picklist(['-id', '-username', '-createdAt'])
export const UuidsParamsSchema = v.any()
export const VideoFileTokenParamsSchema = v.string()
export const VideoPlaylistTypeParamsSchema = VideoPlaylistTypeSetSchema
export const VideoRedundanciesSortParamsSchema = v.literal('name')
export const VideosSearchSortParamsSchema = v.picklist([
  'name',
  '-duration',
  '-createdAt',
  '-publishedAt',
  '-views',
  '-likes',
  '-match',
])
export const VideosSortParamsSchema = v.pipe(
  v.picklist([
    'name',
    '-duration',
    '-createdAt',
    '-publishedAt',
    '-views',
    '-likes',
    '-trending',
    '-hot',
    '-best',
  ]),
  v.description(
    'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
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
          content: { 'application/json': { schema: VideoListResponseSchema } },
          description: 'successful operation',
        },
      },
      summary:
        'third-party search index MAY be used instead of the local index, if enabled by the instance admin. see `searchTarget`',
    },
  },
}

export const getApiV1AbusesHandler = defineHandler({
  query: v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    predefinedReason: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'violentOrAbusive',
              'hatefulOrAbusive',
              'spamOrMisleading',
              'privacy',
              'rights',
              'serverRules',
              'thumbnails',
              'captions',
            ]),
          ),
          v.maxLength(8),
        ),
        v.description('Reason categories that help triage reports'),
      ),
    ),
    search: v.optional(v.string()),
    state: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description('The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
      ),
    ),
    searchReporter: v.optional(v.string()),
    searchReportee: v.optional(v.string()),
    searchVideo: v.optional(v.string()),
    searchVideoChannel: v.optional(v.string()),
    videoIs: v.optional(v.picklist(['deleted', 'blacklisted'])),
    filter: v.optional(v.picklist(['video', 'comment', 'account'])),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.picklist(['-id', '-createdAt', '-state'])),
  }),
  response: v.partial(
    v.object({
      data: v.array(AbuseSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const postApiV1AbusesHandler = defineHandler({
  json: v.object({
    account: v.optional(
      v.partial(
        v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Account id to report')),
        }),
      ),
    ),
    comment: v.optional(
      v.partial(v.object({ id: v.pipe(IdSchema, v.description('Comment id to report')) })),
    ),
    predefinedReasons: v.optional(PredefinedAbuseReasonsSchema),
    reason: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
      v.description('Reason why the user reports this video'),
    ),
    video: v.optional(
      v.partial(
        v.object({
          endAt: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Timestamp in the video that marks the ending of the report'),
          ),
          id: v.pipe(v.unknown(), v.description('Video id to report')),
          startAt: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Timestamp in the video that marks the beginning of the report'),
          ),
        }),
      ),
    ),
  }),
  response: v.partial(v.object({ abuse: v.partial(v.object({ id: IdSchema })) })),
})

export const putApiV1AbusesAbuseIdHandler = defineHandler({
  param: v.object({
    abuseId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.partial(
    v.object({
      moderationComment: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
        v.description('Update the report comment visible only to the moderation team'),
      ),
      state: AbuseStateSetSchema,
    }),
  ),
})

export const deleteApiV1AbusesAbuseIdHandler = defineHandler({
  param: v.object({
    abuseId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const getApiV1AbusesAbuseIdMessagesHandler = defineHandler({
  param: v.object({
    abuseId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.array(AbuseMessageSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const postApiV1AbusesAbuseIdMessagesHandler = defineHandler({
  param: v.object({
    abuseId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.object({
    message: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
      v.description('Message to send'),
    ),
  }),
})

export const deleteApiV1AbusesAbuseIdMessagesAbuseMessageIdHandler = defineHandler({
  param: v.object({
    abuseId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
    abuseMessageId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const getApiV1AccountsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: v.array(AccountSchema),
})

export const getApiV1AccountsNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
  }),
  response: AccountSchema,
})

export const getApiV1AccountsNameFollowersHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.literal('createdAt')),
    search: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      data: v.array(FollowSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const getApiV1AccountsNameRatingsHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    rating: v.optional(v.picklist(['like', 'dislike'])),
  }),
  response: v.array(VideoRatingSchema),
})

export const getApiV1AccountsNameVideoChannelSyncsHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: VideoChannelSyncListSchema,
})

export const getApiV1AccountsNameVideoChannelsHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
  }),
  query: v.object({
    withStats: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: VideoChannelListSchema,
})

export const getApiV1AccountsNameVideoPlaylistsHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    search: v.optional(v.string()),
    playlistType: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
        v.description('The video playlist type (Regular = `1`, Watch Later = `2`)'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.array(VideoPlaylistSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const getApiV1AccountsNameVideosHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
  }),
  query: v.object({
    categoryOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'category id of the video (see [/videos/categories](#operation/getCategories))',
          ),
          v.metadata({ examples: [15] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'category id of the video (see [/videos/categories](#operation/getCategories))',
              ),
              v.metadata({ examples: [15] }),
            ),
          ),
        ),
      ]),
    ),
    isLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    tagsOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(5),
        ),
      ]),
    ),
    tagsAllOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    licenceOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('licence id of the video (see [/videos/licences](#operation/getLicences))'),
          v.metadata({ examples: [2] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'licence id of the video (see [/videos/licences](#operation/getLicences))',
              ),
              v.metadata({ examples: [2] }),
            ),
          ),
        ),
      ]),
    ),
    languageOneOf: v.optional(
      v.union([
        VideoLanguageSetSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VideoLanguageSetSchema),
        ),
      ]),
    ),
    nsfw: v.optional(v.picklist(['true', 'false'])),
    isLocal: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
      ),
    ),
    privacyOneOf: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
        ),
      ),
    ),
    hasHLSFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasWebtorrentFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(
      v.pipe(
        v.picklist([
          'name',
          '-duration',
          '-createdAt',
          '-publishedAt',
          '-views',
          '-likes',
          '-trending',
          '-hot',
          '-best',
        ]),
        v.description(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
      ),
    ),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1BlocklistStatusHandler = defineHandler({
  query: v.partial(
    v.object({
      accounts: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      hosts: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: BlockStatusSchema,
})

export const getApiV1ConfigHandler = defineHandler({ response: ServerConfigSchema })

export const getApiV1ConfigAboutHandler = defineHandler({ response: ServerConfigAboutSchema })

export const getApiV1ConfigCustomHandler = defineHandler({ response: ServerConfigCustomSchema })

export const putApiV1ConfigCustomHandler = defineHandler({})

export const deleteApiV1ConfigCustomHandler = defineHandler({})

export const getApiV1CustomPagesHomepageInstanceHandler = defineHandler({
  response: CustomHomepageSchema,
})

export const putApiV1CustomPagesHomepageInstanceHandler = defineHandler({
  json: v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('content of the homepage, that will be injected in the client'),
      ),
    }),
  ),
})

export const postApiV1JobsPauseHandler = defineHandler({})

export const postApiV1JobsResumeHandler = defineHandler({})

export const getApiV1JobsStateHandler = defineHandler({
  param: v.object({
    state: v.picklist(['', 'active', 'completed', 'failed', 'waiting', 'delayed']),
  }),
  query: v.object({
    jobType: v.optional(
      v.picklist([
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
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: v.partial(
    v.object({
      data: v.pipe(v.array(JobSchema), v.maxLength(100)),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const postApiV1MetricsPlaybackHandler = defineHandler({ json: PlaybackMetricCreateSchema })

export const getApiV1OauthClientsLocalHandler = defineHandler({ response: OAuthClientSchema })

export const getApiV1PluginsHandler = defineHandler({
  query: v.object({
    pluginType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    uninstalled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: PluginResponseSchema,
})

export const getApiV1PluginsAvailableHandler = defineHandler({
  query: v.object({
    search: v.optional(v.string()),
    pluginType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    currentPeerTubeEngine: v.optional(v.string()),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: PluginResponseSchema,
})

export const postApiV1PluginsInstallHandler = defineHandler({
  json: v.union([
    v.strictObject({
      npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
    }),
    v.strictObject({ path: v.string() }),
  ]),
})

export const postApiV1PluginsUninstallHandler = defineHandler({
  json: v.object({
    npmName: v.pipe(
      v.string(),
      v.description('name of the plugin/theme in its package.json'),
      v.metadata({ examples: ['peertube-plugin-auth-ldap'] }),
    ),
  }),
})

export const postApiV1PluginsUpdateHandler = defineHandler({
  json: v.union([
    v.strictObject({
      npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
    }),
    v.strictObject({ path: v.string() }),
  ]),
})

export const getApiV1PluginsNpmNameHandler = defineHandler({
  param: v.object({
    npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
  }),
  response: PluginSchema,
})

export const getApiV1PluginsNpmNamePublicSettingsHandler = defineHandler({
  param: v.object({
    npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
  }),
  response: v.any(),
})

export const getApiV1PluginsNpmNameRegisteredSettingsHandler = defineHandler({
  param: v.object({
    npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
  }),
  response: v.any(),
})

export const putApiV1PluginsNpmNameSettingsHandler = defineHandler({
  param: v.object({
    npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
  }),
  json: v.partial(v.object({ settings: v.any() })),
})

export const getApiV1SearchVideoChannelsHandler = defineHandler({
  query: v.object({
    search: v.string(),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    searchTarget: v.optional(v.picklist(['local', 'search-index'])),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: VideoChannelListSchema,
})

export const getApiV1SearchVideoPlaylistsHandler = defineHandler({
  query: v.object({
    search: v.string(),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    searchTarget: v.optional(v.picklist(['local', 'search-index'])),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: v.partial(
    v.object({
      data: v.array(VideoPlaylistSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const getApiV1SearchVideosHandler = defineHandler({
  query: v.object({
    search: v.string(),
    categoryOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'category id of the video (see [/videos/categories](#operation/getCategories))',
          ),
          v.metadata({ examples: [15] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'category id of the video (see [/videos/categories](#operation/getCategories))',
              ),
              v.metadata({ examples: [15] }),
            ),
          ),
        ),
      ]),
    ),
    isLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    tagsOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(5),
        ),
      ]),
    ),
    tagsAllOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    licenceOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('licence id of the video (see [/videos/licences](#operation/getLicences))'),
          v.metadata({ examples: [2] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'licence id of the video (see [/videos/licences](#operation/getLicences))',
              ),
              v.metadata({ examples: [2] }),
            ),
          ),
        ),
      ]),
    ),
    languageOneOf: v.optional(
      v.union([
        VideoLanguageSetSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VideoLanguageSetSchema),
        ),
      ]),
    ),
    nsfw: v.optional(v.picklist(['true', 'false'])),
    isLocal: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
      ),
    ),
    privacyOneOf: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
        ),
      ),
    ),
    uuids: v.optional(v.any()),
    hasHLSFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasWebtorrentFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    searchTarget: v.optional(v.picklist(['local', 'search-index'])),
    sort: v.optional(
      v.picklist(['name', '-duration', '-createdAt', '-publishedAt', '-views', '-likes', '-match']),
    ),
    startDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    endDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    originallyPublishedStartDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    originallyPublishedEndDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    durationMin: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    durationMax: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1ServerAuditLogsHandler = defineHandler({ response: v.array(v.string()) })

export const getApiV1ServerBlocklistAccountsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
})

export const postApiV1ServerBlocklistAccountsHandler = defineHandler({
  json: v.object({
    accountName: v.pipe(
      v.string(),
      v.description('account to block, in the form `username@domain`'),
      v.metadata({ examples: ['chocobozzz@example.org'] }),
    ),
  }),
})

export const deleteApiV1ServerBlocklistAccountsAccountNameHandler = defineHandler({
  param: v.object({ accountName: v.string() }),
})

export const getApiV1ServerBlocklistServersHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
})

export const postApiV1ServerBlocklistServersHandler = defineHandler({
  json: v.object({
    host: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ),
      v.description('server domain to block'),
    ),
  }),
})

export const deleteApiV1ServerBlocklistServersHostHandler = defineHandler({
  param: v.object({
    host: v.pipe(
      v.string(),
      v.regex(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
  }),
})

export const getApiV1ServerFollowersHandler = defineHandler({
  query: v.object({
    state: v.optional(v.picklist(['pending', 'accepted'])),
    actorType: v.optional(
      v.picklist(['Person', 'Application', 'Group', 'Service', 'Organization']),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: v.partial(
    v.object({
      data: v.array(FollowSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const deleteApiV1ServerFollowersNameWithHostHandler = defineHandler({
  param: v.object({ nameWithHost: v.pipe(v.string(), v.email()) }),
})

export const postApiV1ServerFollowersNameWithHostAcceptHandler = defineHandler({
  param: v.object({ nameWithHost: v.pipe(v.string(), v.email()) }),
})

export const postApiV1ServerFollowersNameWithHostRejectHandler = defineHandler({
  param: v.object({ nameWithHost: v.pipe(v.string(), v.email()) }),
})

export const getApiV1ServerFollowingHandler = defineHandler({
  query: v.object({
    state: v.optional(v.picklist(['pending', 'accepted'])),
    actorType: v.optional(
      v.picklist(['Person', 'Application', 'Group', 'Service', 'Organization']),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: v.partial(
    v.object({
      data: v.array(FollowSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const postApiV1ServerFollowingHandler = defineHandler({
  json: v.partial(
    v.object({
      handles: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      hosts: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
})

export const deleteApiV1ServerFollowingHostOrHandleHandler = defineHandler({
  param: v.object({ hostOrHandle: v.string() }),
})

export const getApiV1ServerLogsHandler = defineHandler({ response: v.array(v.string()) })

export const postApiV1ServerLogsClientHandler = defineHandler({ json: SendClientLogSchema })

export const getApiV1ServerRedundancyVideosHandler = defineHandler({
  query: v.object({
    target: v.picklist(['my-videos', 'remote-videos']),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.literal('name')),
  }),
  response: v.array(VideoRedundancySchema),
})

export const postApiV1ServerRedundancyVideosHandler = defineHandler({
  json: v.object({ videoId: v.unknown() }),
})

export const deleteApiV1ServerRedundancyVideosRedundancyIdHandler = defineHandler({
  param: v.object({ redundancyId: v.string() }),
})

export const putApiV1ServerRedundancyHostHandler = defineHandler({
  param: v.object({
    host: v.pipe(
      v.string(),
      v.regex(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
  }),
  json: v.object({
    redundancyAllowed: v.pipe(
      v.boolean(),
      v.description("allow mirroring of the host's local videos"),
    ),
  }),
})

export const getApiV1ServerStatsHandler = defineHandler({ response: ServerStatsSchema })

export const getApiV1UsersHandler = defineHandler({
  query: v.object({
    search: v.optional(v.string()),
    blocked: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.picklist(['-id', '-username', '-createdAt'])),
  }),
  response: v.array(UserSchema),
})

export const postApiV1UsersHandler = defineHandler({
  json: AddUserSchema,
  response: AddUserResponseSchema,
})

export const postApiV1UsersAskSendVerifyEmailHandler = defineHandler({
  json: v.object({ email: v.pipe(v.string(), v.description('User email')) }),
})

export const getApiV1UsersMeHandler = defineHandler({ response: v.array(UserSchema) })

export const putApiV1UsersMeHandler = defineHandler({ json: UpdateMeSchema })

export const getApiV1UsersMeAbusesHandler = defineHandler({
  query: v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description('The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
      ),
    ),
    sort: v.optional(v.picklist(['-id', '-createdAt', '-state'])),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.array(AbuseSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const deleteApiV1UsersMeAvatarHandler = defineHandler({})

export const postApiV1UsersMeAvatarPickHandler = defineHandler({
  form: v.partial(v.object({ avatarfile: v.pipe(v.file(), v.description('The file to upload')) })),
  response: v.partial(v.object({ avatars: v.array(ActorImageSchema) })),
})

export const getApiV1UsersMeHistoryVideosHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    search: v.optional(v.string()),
  }),
  response: VideoListResponseSchema,
})

export const postApiV1UsersMeHistoryVideosRemoveHandler = defineHandler({
  form: v.partial(
    v.object({
      beforeDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('history before this date will be deleted'),
      ),
    }),
  ),
})

export const deleteApiV1UsersMeHistoryVideosVideoIdHandler = defineHandler({
  param: v.object({
    videoId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const putApiV1UsersMeNotificationSettingsHandler = defineHandler({
  json: v.partial(
    v.object({
      abuseAsModerator: NotificationSettingValueSchema,
      autoInstanceFollowing: NotificationSettingValueSchema,
      blacklistOnMyVideo: NotificationSettingValueSchema,
      commentMention: NotificationSettingValueSchema,
      myVideoImportFinished: NotificationSettingValueSchema,
      myVideoPublished: NotificationSettingValueSchema,
      newCommentOnMyVideo: NotificationSettingValueSchema,
      newFollow: NotificationSettingValueSchema,
      newInstanceFollower: NotificationSettingValueSchema,
      newUserRegistration: NotificationSettingValueSchema,
      newVideoFromSubscription: NotificationSettingValueSchema,
      videoAutoBlacklistAsModerator: NotificationSettingValueSchema,
    }),
  ),
})

export const getApiV1UsersMeNotificationsHandler = defineHandler({
  query: v.object({
    unread: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: NotificationListResponseSchema,
})

export const postApiV1UsersMeNotificationsReadHandler = defineHandler({
  json: v.object({
    ids: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('ids of the notifications to mark as read'),
    ),
  }),
})

export const postApiV1UsersMeNotificationsReadAllHandler = defineHandler({})

export const getApiV1UsersMeSubscriptionsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: VideoChannelListSchema,
})

export const postApiV1UsersMeSubscriptionsHandler = defineHandler({
  json: v.object({
    uri: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('uri of the video channels to subscribe to'),
    ),
  }),
})

export const getApiV1UsersMeSubscriptionsExistHandler = defineHandler({
  query: v.object({
    uris: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.pipe(v.string(), v.url())),
    ),
  }),
  response: v.object({}),
})

export const getApiV1UsersMeSubscriptionsVideosHandler = defineHandler({
  query: v.object({
    categoryOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'category id of the video (see [/videos/categories](#operation/getCategories))',
          ),
          v.metadata({ examples: [15] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'category id of the video (see [/videos/categories](#operation/getCategories))',
              ),
              v.metadata({ examples: [15] }),
            ),
          ),
        ),
      ]),
    ),
    isLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    tagsOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(5),
        ),
      ]),
    ),
    tagsAllOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    licenceOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('licence id of the video (see [/videos/licences](#operation/getLicences))'),
          v.metadata({ examples: [2] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'licence id of the video (see [/videos/licences](#operation/getLicences))',
              ),
              v.metadata({ examples: [2] }),
            ),
          ),
        ),
      ]),
    ),
    languageOneOf: v.optional(
      v.union([
        VideoLanguageSetSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VideoLanguageSetSchema),
        ),
      ]),
    ),
    nsfw: v.optional(v.picklist(['true', 'false'])),
    isLocal: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
      ),
    ),
    privacyOneOf: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
        ),
      ),
    ),
    hasHLSFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasWebtorrentFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(
      v.pipe(
        v.picklist([
          'name',
          '-duration',
          '-createdAt',
          '-publishedAt',
          '-views',
          '-likes',
          '-trending',
          '-hot',
          '-best',
        ]),
        v.description(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
      ),
    ),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1UsersMeSubscriptionsSubscriptionHandleHandler = defineHandler({
  param: v.object({
    subscriptionHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  response: VideoChannelSchema,
})

export const deleteApiV1UsersMeSubscriptionsSubscriptionHandleHandler = defineHandler({
  param: v.object({
    subscriptionHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
})

export const getApiV1UsersMeVideoPlaylistsVideosExistHandler = defineHandler({
  query: v.object({
    videoIds: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      videoId: v.array(
        v.partial(
          v.object({
            playlistElementId: v.pipe(v.number(), v.integer()),
            playlistId: v.pipe(v.number(), v.integer()),
            startTimestamp: v.pipe(v.number(), v.integer()),
            stopTimestamp: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
    }),
  ),
})

export const getApiV1UsersMeVideoQuotaUsedHandler = defineHandler({
  response: v.partial(
    v.object({
      videoQuotaUsed: v.pipe(
        v.number(),
        v.description('The user video quota used so far in bytes'),
        v.metadata({ examples: [16810141515] }),
      ),
      videoQuotaUsedDaily: v.pipe(
        v.number(),
        v.description('The user video quota used today in bytes'),
        v.metadata({ examples: [1681014151] }),
      ),
    }),
  ),
})

export const getApiV1UsersMeVideosHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1UsersMeVideosImportsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    targetUrl: v.optional(v.string()),
    videoChannelSyncId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    search: v.optional(v.string()),
  }),
  response: VideoImportsListSchema,
})

export const getApiV1UsersMeVideosVideoIdRatingHandler = defineHandler({
  param: v.object({
    videoId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  response: GetMeVideoRatingSchema,
})

export const postApiV1UsersRegisterHandler = defineHandler({ json: RegisterUserSchema })

export const getApiV1UsersRegistrationsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    search: v.optional(v.string()),
    sort: v.optional(v.picklist(['-createdAt', 'createdAt', 'state', '-state'])),
  }),
  response: v.partial(
    v.object({
      data: v.array(UserRegistrationSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const postApiV1UsersRegistrationsAskSendVerifyEmailHandler = defineHandler({
  json: v.object({ email: v.pipe(v.string(), v.description('Registration email')) }),
})

export const postApiV1UsersRegistrationsRequestHandler = defineHandler({
  json: UserRegistrationRequestSchema,
  response: UserRegistrationSchema,
})

export const deleteApiV1UsersRegistrationsRegistrationIdHandler = defineHandler({
  param: v.object({
    registrationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const postApiV1UsersRegistrationsRegistrationIdAcceptHandler = defineHandler({
  param: v.object({
    registrationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: UserRegistrationAcceptOrRejectSchema,
})

export const postApiV1UsersRegistrationsRegistrationIdRejectHandler = defineHandler({
  param: v.object({
    registrationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: UserRegistrationAcceptOrRejectSchema,
})

export const postApiV1UsersRegistrationsRegistrationIdVerifyEmailHandler = defineHandler({
  param: v.object({
    registrationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.object({ verificationString: v.pipe(v.string(), v.url()) }),
})

export const postApiV1UsersRevokeTokenHandler = defineHandler({})

export const postApiV1UsersTokenHandler = defineHandler({
  form: v.union([
    v.intersect([OAuthTokenPasswordSchema, v.object({ grant_type: v.literal('password') })]),
    v.intersect([
      OAuthTokenRefreshTokenSchema,
      v.object({ grant_type: v.literal('refresh_token') }),
    ]),
  ]),
  response: v.partial(
    v.object({
      access_token: v.pipe(
        v.string(),
        v.description('valid for 1 day'),
        v.metadata({ examples: ['90286a0bdf0f7315d9d3fe8dabf9e1d2be9c97d0'] }),
      ),
      expires_in: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.metadata({ examples: [14399] }),
      ),
      refresh_token: v.pipe(
        v.string(),
        v.description('valid for 2 weeks'),
        v.metadata({ examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'] }),
      ),
      refresh_token_expires_in: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.metadata({ examples: [1209600] }),
      ),
      token_type: v.pipe(v.string(), v.metadata({ examples: ['Bearer'] })),
    }),
  ),
})

export const getApiV1UsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  query: v.partial(
    v.object({
      withStats: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.union([UserSchema, UserWithStatsSchema]),
})

export const putApiV1UsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: UpdateUserSchema,
})

export const deleteApiV1UsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const postApiV1UsersIdTwoFactorConfirmRequestHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.object({
    otpToken: v.pipe(v.string(), v.description('OTP token generated by the app')),
    requestToken: v.pipe(v.string(), v.description('Token to identify the two factor request')),
  }),
})

export const postApiV1UsersIdTwoFactorDisableHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.partial(
    v.object({
      currentPassword: v.pipe(
        v.string(),
        v.description('Password of the currently authenticated user'),
      ),
    }),
  ),
})

export const postApiV1UsersIdTwoFactorRequestHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.partial(
    v.object({
      currentPassword: v.pipe(
        v.string(),
        v.description('Password of the currently authenticated user'),
      ),
    }),
  ),
  response: v.array(RequestTwoFactorResponseSchema),
})

export const postApiV1UsersIdVerifyEmailHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.object({
    isPendingEmail: v.optional(v.boolean()),
    verificationString: v.pipe(v.string(), v.url()),
  }),
})

export const postApiV1VideoChannelSyncsHandler = defineHandler({
  json: VideoChannelSyncCreateSchema,
  response: v.partial(v.object({ videoChannelSync: VideoChannelSyncSchema })),
})

export const deleteApiV1VideoChannelSyncsChannelSyncIdHandler = defineHandler({
  param: v.object({
    channelSyncId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const postApiV1VideoChannelSyncsChannelSyncIdSyncHandler = defineHandler({
  param: v.object({
    channelSyncId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const getApiV1VideoChannelsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
  }),
  response: VideoChannelListSchema,
})

export const postApiV1VideoChannelsHandler = defineHandler({
  json: VideoChannelCreateSchema,
  response: v.partial(v.object({ videoChannel: v.partial(v.object({ id: IdSchema })) })),
})

export const getApiV1VideoChannelsChannelHandleHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  response: VideoChannelSchema,
})

export const putApiV1VideoChannelsChannelHandleHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  json: VideoChannelUpdateSchema,
})

export const deleteApiV1VideoChannelsChannelHandleHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
})

export const deleteApiV1VideoChannelsChannelHandleAvatarHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
})

export const postApiV1VideoChannelsChannelHandleAvatarPickHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  form: v.partial(v.object({ avatarfile: v.pipe(v.file(), v.description('The file to upload.')) })),
  response: v.partial(v.object({ avatars: v.array(ActorImageSchema) })),
})

export const deleteApiV1VideoChannelsChannelHandleBannerHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
})

export const postApiV1VideoChannelsChannelHandleBannerPickHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  form: v.partial(v.object({ bannerfile: v.pipe(v.file(), v.description('The file to upload.')) })),
  response: v.partial(v.object({ banners: v.array(ActorImageSchema) })),
})

export const getApiV1VideoChannelsChannelHandleFollowersHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.literal('createdAt')),
    search: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      data: v.array(FollowSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const postApiV1VideoChannelsChannelHandleImportVideosHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  json: ImportVideosInChannelCreateSchema,
})

export const getApiV1VideoChannelsChannelHandleVideoPlaylistsHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    playlistType: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
        v.description('The video playlist type (Regular = `1`, Watch Later = `2`)'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.array(VideoPlaylistSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const getApiV1VideoChannelsChannelHandleVideosHandler = defineHandler({
  param: v.object({
    channelHandle: v.pipe(
      v.string(),
      v.metadata({ examples: ['my_username | my_username@example.com'] }),
    ),
  }),
  query: v.object({
    categoryOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'category id of the video (see [/videos/categories](#operation/getCategories))',
          ),
          v.metadata({ examples: [15] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'category id of the video (see [/videos/categories](#operation/getCategories))',
              ),
              v.metadata({ examples: [15] }),
            ),
          ),
        ),
      ]),
    ),
    isLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    tagsOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(5),
        ),
      ]),
    ),
    tagsAllOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    licenceOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('licence id of the video (see [/videos/licences](#operation/getLicences))'),
          v.metadata({ examples: [2] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'licence id of the video (see [/videos/licences](#operation/getLicences))',
              ),
              v.metadata({ examples: [2] }),
            ),
          ),
        ),
      ]),
    ),
    languageOneOf: v.optional(
      v.union([
        VideoLanguageSetSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VideoLanguageSetSchema),
        ),
      ]),
    ),
    nsfw: v.optional(v.picklist(['true', 'false'])),
    isLocal: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
      ),
    ),
    privacyOneOf: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
        ),
      ),
    ),
    hasHLSFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasWebtorrentFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(
      v.pipe(
        v.picklist([
          'name',
          '-duration',
          '-createdAt',
          '-publishedAt',
          '-views',
          '-likes',
          '-trending',
          '-hot',
          '-best',
        ]),
        v.description(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
      ),
    ),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1VideoPlaylistsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    playlistType: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
        v.description('The video playlist type (Regular = `1`, Watch Later = `2`)'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.array(VideoPlaylistSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const postApiV1VideoPlaylistsHandler = defineHandler({
  form: v.object({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
        v.description('Video playlist description'),
      ),
    ),
    displayName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)),
      v.description('Video playlist display name'),
    ),
    privacy: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description('Video playlist privacy policy (see [/video-playlists/privacies])'),
      ),
    ),
    thumbnailfile: v.optional(v.pipe(v.file(), v.description('Video playlist thumbnail file'))),
    videoChannelId: v.optional(
      v.pipe(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        v.description('Video channel in which the playlist will be published'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      videoPlaylist: v.partial(
        v.object({ id: IdSchema, shortUUID: v.unknown(), uuid: UUIDv4Schema }),
      ),
    }),
  ),
})

export const getApiV1VideoPlaylistsPrivaciesHandler = defineHandler({
  response: v.array(v.string()),
})

export const getApiV1VideoPlaylistsPlaylistIdHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  response: VideoPlaylistSchema,
})

export const putApiV1VideoPlaylistsPlaylistIdHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  form: v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Video playlist description')),
      displayName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)),
        v.description('Video playlist display name'),
      ),
      privacy: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description('Video playlist privacy policy (see [/video-playlists/privacies])'),
      ),
      thumbnailfile: v.pipe(v.file(), v.description('Video playlist thumbnail file')),
      videoChannelId: v.pipe(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        v.description('Video channel in which the playlist will be published'),
      ),
    }),
  ),
})

export const deleteApiV1VideoPlaylistsPlaylistIdHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const getApiV1VideoPlaylistsPlaylistIdVideosHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
  }),
  response: VideoListResponseSchema,
})

export const postApiV1VideoPlaylistsPlaylistIdVideosHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.object({
    startTimestamp: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Start the video at this specific timestamp'),
      ),
    ),
    stopTimestamp: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Stop the video at this specific timestamp'),
      ),
    ),
    videoId: v.pipe(
      v.union([v.unknown(), v.unknown()]),
      v.description('Video to add in the playlist'),
    ),
  }),
  response: v.partial(
    v.object({
      videoPlaylistElement: v.partial(
        v.object({ id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })) }),
      ),
    }),
  ),
})

export const postApiV1VideoPlaylistsPlaylistIdVideosReorderHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.object({
    insertAfterPosition: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'New position for the block to reorder, to add the block before the first element',
      ),
    ),
    reorderLength: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('How many element from `startPosition` to reorder'),
      ),
    ),
    startPosition: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Start position of the element to reorder'),
    ),
  }),
})

export const putApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
    playlistElementId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.partial(
    v.object({
      startTimestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Start the video at this specific timestamp'),
      ),
      stopTimestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Stop the video at this specific timestamp'),
      ),
    }),
  ),
})

export const deleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
    playlistElementId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const getApiV1VideosHandler = defineHandler({
  query: v.object({
    categoryOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'category id of the video (see [/videos/categories](#operation/getCategories))',
          ),
          v.metadata({ examples: [15] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'category id of the video (see [/videos/categories](#operation/getCategories))',
              ),
              v.metadata({ examples: [15] }),
            ),
          ),
        ),
      ]),
    ),
    isLive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    tagsOneOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(5),
        ),
      ]),
    ),
    tagsAllOf: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    licenceOneOf: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('licence id of the video (see [/videos/licences](#operation/getLicences))'),
          v.metadata({ examples: [2] }),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'licence id of the video (see [/videos/licences](#operation/getLicences))',
              ),
              v.metadata({ examples: [2] }),
            ),
          ),
        ),
      ]),
    ),
    languageOneOf: v.optional(
      v.union([
        VideoLanguageSetSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VideoLanguageSetSchema),
        ),
      ]),
    ),
    nsfw: v.optional(v.picklist(['true', 'false'])),
    isLocal: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
      ),
    ),
    privacyOneOf: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
        ),
      ),
    ),
    hasHLSFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasWebtorrentFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(
      v.pipe(
        v.picklist([
          'name',
          '-duration',
          '-createdAt',
          '-publishedAt',
          '-views',
          '-likes',
          '-trending',
          '-hot',
          '-best',
        ]),
        v.description(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
      ),
    ),
  }),
  response: VideoListResponseSchema,
})

export const getApiV1VideosBlacklistHandler = defineHandler({
  query: v.object({
    type: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [1, 2] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(1), v.literal(2)]),
      ),
    ),
    search: v.optional(v.string()),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(
      v.picklist([
        '-id',
        'name',
        '-duration',
        '-views',
        '-likes',
        '-dislikes',
        '-uuid',
        '-createdAt',
      ]),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.array(VideoBlacklistSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const getApiV1VideosCategoriesHandler = defineHandler({ response: v.array(v.string()) })

export const postApiV1VideosImportsHandler = defineHandler({
  form: v.intersect([
    v.union([
      v.object({ targetUrl: v.unknown() }),
      v.object({ magnetUri: v.unknown() }),
      v.object({ torrentfile: v.unknown() }),
    ]),
    v.object({
      category: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'category id of the video (see [/videos/categories](#operation/getCategories))',
          ),
          v.metadata({ examples: [15] }),
        ),
      ),
      channelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.description('Channel id that will contain this video'),
        v.metadata({ examples: [3] }),
      ),
      commentsEnabled: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Enable or disable comments for this video'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Video description'),
          v.metadata({
            examples: [
              '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
            ],
          }),
        ),
      ),
      downloadEnabled: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Enable or disable downloading for this video'),
        ),
      ),
      language: v.optional(VideoLanguageSetSchema),
      licence: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('licence id of the video (see [/videos/licences](#operation/getLicences))'),
          v.metadata({ examples: [2] }),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
        v.description('Video name'),
        v.metadata({ examples: ['What is PeerTube?'] }),
      ),
      nsfw: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether or not this video contains sensitive content'),
        ),
      ),
      originallyPublishedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date when the content was originally published'),
        ),
      ),
      previewfile: v.optional(v.pipe(v.file(), v.description('Video preview file'))),
      privacy: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
          v.description(
            'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          ),
        ),
      ),
      scheduleUpdate: v.optional(
        v.object({
          privacy: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
              v.description(
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
              ),
            ),
          ),
          updateAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('When to update the video'),
          ),
        }),
      ),
      support: v.optional(
        v.pipe(
          v.string(),
          v.description('A text tell the audience how to support the video creator'),
          v.metadata({
            examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
          }),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
            v.minLength(1),
            v.maxLength(5),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Video tags (maximum 5 tags each between 2 and 30 characters)'),
          v.metadata({ examples: [['framasoft', 'peertube']] }),
        ),
      ),
      thumbnailfile: v.optional(v.pipe(v.file(), v.description('Video thumbnail file'))),
      waitTranscoding: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether or not we wait transcoding before publish the video'),
        ),
      ),
    }),
  ]),
  response: VideoUploadResponseSchema,
})

export const deleteApiV1VideosImportsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const postApiV1VideosImportsIdCancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const getApiV1VideosLanguagesHandler = defineHandler({ response: v.array(v.string()) })

export const getApiV1VideosLicencesHandler = defineHandler({ response: v.array(v.string()) })

export const postApiV1VideosLiveHandler = defineHandler({
  form: v.object({
    category: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'category id of the video (see [/videos/categories](#operation/getCategories))',
        ),
        v.metadata({ examples: [15] }),
      ),
    ),
    channelId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('Channel id that will contain this live video'),
    ),
    commentsEnabled: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Enable or disable comments for this live video/replay'),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('Live video/replay description'))),
    downloadEnabled: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Enable or disable downloading for the replay of this live video'),
      ),
    ),
    language: v.optional(VideoLanguageSetSchema),
    latencyMode: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description('User can select live latency mode if enabled by the instance'),
      ),
    ),
    licence: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('licence id of the video (see [/videos/licences](#operation/getLicences))'),
        v.metadata({ examples: [2] }),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
      v.description('Live video/replay name'),
    ),
    nsfw: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Whether or not this live video/replay contains sensitive content'),
      ),
    ),
    permanentLive: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('User can stream multiple times in a permanent live'),
      ),
    ),
    previewfile: v.optional(v.pipe(v.file(), v.description('Live video/replay preview file'))),
    privacy: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
        ),
      ),
    ),
    saveReplay: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    support: v.optional(
      v.pipe(
        v.string(),
        v.description('A text tell the audience how to support the creator'),
        v.metadata({
          examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        }),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
          v.minLength(1),
          v.maxLength(5),
        ),
        v.description('Live video/replay tags (maximum 5 tags each between 2 and 30 characters)'),
      ),
    ),
    thumbnailfile: v.optional(v.pipe(v.file(), v.description('Live video/replay thumbnail file'))),
  }),
  response: VideoUploadResponseSchema,
})

export const getApiV1VideosLiveIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: LiveVideoResponseSchema,
})

export const putApiV1VideosLiveIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: LiveVideoUpdateSchema,
})

export const getApiV1VideosLiveIdSessionsHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: v.partial(
    v.object({
      data: v.array(LiveVideoSessionResponseSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const getApiV1VideosOwnershipHandler = defineHandler({})

export const postApiV1VideosOwnershipIdAcceptHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const postApiV1VideosOwnershipIdRefuseHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const getApiV1VideosPrivaciesHandler = defineHandler({ response: v.array(v.string()) })

export const postApiV1VideosUploadHandler = defineHandler({
  form: v.intersect([
    v.object({
      category: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'category id of the video (see [/videos/categories](#operation/getCategories))',
          ),
          v.metadata({ examples: [15] }),
        ),
      ),
      channelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.description('Channel id that will contain this video'),
        v.metadata({ examples: [3] }),
      ),
      commentsEnabled: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Enable or disable comments for this video'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Video description'),
          v.metadata({
            examples: [
              '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
            ],
          }),
        ),
      ),
      downloadEnabled: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Enable or disable downloading for this video'),
        ),
      ),
      language: v.optional(VideoLanguageSetSchema),
      licence: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('licence id of the video (see [/videos/licences](#operation/getLicences))'),
          v.metadata({ examples: [2] }),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
        v.description('Video name'),
        v.metadata({ examples: ['What is PeerTube?'] }),
      ),
      nsfw: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether or not this video contains sensitive content'),
        ),
      ),
      originallyPublishedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date when the content was originally published'),
        ),
      ),
      previewfile: v.optional(v.pipe(v.file(), v.description('Video preview file'))),
      privacy: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
          v.description(
            'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          ),
        ),
      ),
      scheduleUpdate: v.optional(
        v.object({
          privacy: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
              v.description(
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
              ),
            ),
          ),
          updateAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('When to update the video'),
          ),
        }),
      ),
      support: v.optional(
        v.pipe(
          v.string(),
          v.description('A text tell the audience how to support the video creator'),
          v.metadata({
            examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
          }),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
            v.minLength(1),
            v.maxLength(5),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Video tags (maximum 5 tags each between 2 and 30 characters)'),
          v.metadata({ examples: [['framasoft', 'peertube']] }),
        ),
      ),
      thumbnailfile: v.optional(v.pipe(v.file(), v.description('Video thumbnail file'))),
      waitTranscoding: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether or not we wait transcoding before publish the video'),
        ),
      ),
    }),
    v.object({ videofile: v.pipe(v.file(), v.description('Video file')) }),
  ]),
  response: VideoUploadResponseSchema,
})

export const putApiV1VideosUploadResumableHandler = defineHandler({
  query: v.object({ upload_id: v.string() }),
  header: v.object({
    'content-range': v.pipe(v.string(), v.metadata({ examples: ['bytes 0-262143/2469036'] })),
    'content-length': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [262144] }),
    ),
  }),
  response: VideoUploadResponseSchema,
})

export const postApiV1VideosUploadResumableHandler = defineHandler({
  header: v.object({
    'x-upload-content-length': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [2469036] }),
    ),
    'x-upload-content-type': v.pipe(v.string(), v.metadata({ examples: ['video/mp4'] })),
  }),
  json: VideoUploadRequestResumableSchema,
})

export const deleteApiV1VideosUploadResumableHandler = defineHandler({
  query: v.object({ upload_id: v.string() }),
  header: v.object({
    'content-length': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [0] }),
    ),
  }),
})

export const getApiV1VideosIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: VideoDetailsSchema,
})

export const putApiV1VideosIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  form: v.partial(
    v.object({
      category: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'category id of the video (see [/videos/categories](#operation/getCategories))',
        ),
        v.metadata({ examples: [15] }),
      ),
      commentsEnabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Enable or disable comments for this video'),
      ),
      description: v.pipe(v.string(), v.description('Video description')),
      downloadEnabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Enable or disable downloading for this video'),
      ),
      language: VideoLanguageSetSchema,
      licence: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('licence id of the video (see [/videos/licences](#operation/getLicences))'),
        v.metadata({ examples: [2] }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
        v.description('Video name'),
      ),
      nsfw: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Whether or not this video contains sensitive content'),
      ),
      originallyPublishedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date when the content was originally published'),
      ),
      previewfile: v.pipe(v.file(), v.description('Video preview file')),
      privacy: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
        ),
      ),
      scheduleUpdate: v.object({
        privacy: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
            ),
            v.description(
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
            ),
          ),
        ),
        updateAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('When to update the video'),
        ),
      }),
      support: v.pipe(
        v.string(),
        v.description('A text tell the audience how to support the video creator'),
        v.metadata({
          examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
        }),
      ),
      tags: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
          v.minLength(1),
          v.maxLength(5),
        ),
        v.description('Video tags (maximum 5 tags each between 2 and 30 characters)'),
      ),
      thumbnailfile: v.pipe(v.file(), v.description('Video thumbnail file')),
      waitTranscoding: v.pipe(
        v.string(),
        v.description('Whether or not we wait transcoding before publish the video'),
      ),
    }),
  ),
})

export const deleteApiV1VideosIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const postApiV1VideosIdBlacklistHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const deleteApiV1VideosIdBlacklistHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const getApiV1VideosIdCaptionsHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: v.partial(
    v.object({
      data: v.array(VideoCaptionSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
})

export const putApiV1VideosIdCaptionsCaptionLanguageHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    captionLanguage: VideoLanguageSetSchema,
  }),
  form: v.partial(
    v.object({ captionfile: v.pipe(v.file(), v.description('The file to upload.')) }),
  ),
})

export const deleteApiV1VideosIdCaptionsCaptionLanguageHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    captionLanguage: VideoLanguageSetSchema,
  }),
})

export const getApiV1VideosIdCommentThreadsHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    sort: v.optional(v.picklist(['-createdAt', '-totalReplies'])),
  }),
  response: CommentThreadResponseSchema,
})

export const postApiV1VideosIdCommentThreadsHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: v.object({ text: v.unknown() }),
  response: CommentThreadPostResponseSchema,
})

export const getApiV1VideosIdCommentThreadsThreadIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    threadId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: VideoCommentThreadTreeSchema,
})

export const postApiV1VideosIdCommentsCommentIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    commentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
  json: v.object({ text: v.unknown() }),
  response: CommentThreadPostResponseSchema,
})

export const deleteApiV1VideosIdCommentsCommentIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    commentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      v.metadata({ examples: [42] }),
    ),
  }),
})

export const getApiV1VideosIdDescriptionHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: v.pipe(
    v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(10000))),
    v.metadata({
      examples: [
        '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
      ],
    }),
  ),
})

export const postApiV1VideosIdGiveOwnershipHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  form: v.object({ username: v.string() }),
})

export const deleteApiV1VideosIdHlsHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const getApiV1VideosIdLiveSessionHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: LiveVideoSessionResponseSchema,
})

export const putApiV1VideosIdRateHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: v.object({ rating: v.picklist(['like', 'dislike']) }),
})

export const postApiV1VideosIdSourceHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: VideoSourceSchema,
})

export const getApiV1VideosIdStatsOverallHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  query: v.partial(
    v.object({
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: VideoStatsOverallSchema,
})

export const getApiV1VideosIdStatsRetentionHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: VideoStatsRetentionSchema,
})

export const getApiV1VideosIdStatsTimeseriesMetricHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
    metric: v.picklist(['viewers', 'aggregateWatchTime']),
  }),
  query: v.partial(
    v.object({
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: VideoStatsTimeserieSchema,
})

export const postApiV1VideosIdStudioEditHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  form: v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.union([
        v.partial(
          v.object({
            name: v.literal('cut'),
            options: v.partial(
              v.object({
                end: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                start: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              }),
            ),
          }),
        ),
        v.partial(
          v.object({
            name: v.literal('add-intro'),
            options: v.partial(v.object({ file: v.file() })),
          }),
        ),
        v.partial(
          v.object({
            name: v.literal('add-outro'),
            options: v.partial(v.object({ file: v.file() })),
          }),
        ),
        v.partial(
          v.object({
            name: v.literal('add-watermark'),
            options: v.partial(v.object({ file: v.file() })),
          }),
        ),
      ]),
    ),
  ),
})

export const postApiV1VideosIdTokenHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  response: VideoTokenResponseSchema,
})

export const postApiV1VideosIdTranscodingHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: v.object({ transcodingType: v.picklist(['hls', 'webtorrent']) }),
})

export const postApiV1VideosIdViewsHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: UserViewingVideoSchema,
})

export const putApiV1VideosIdWatchingHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
  json: UserViewingVideoSchema,
})

export const deleteApiV1VideosIdWebtorrentHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [42] }),
      ),
      UUIDv4Schema,
      ShortUUIDSchema,
    ]),
  }),
})

export const getFeedsSubscriptionsFormatHandler = defineHandler({
  param: v.object({ format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
  query: v.object({
    accountId: v.string(),
    token: v.string(),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    nsfw: v.optional(v.picklist(['true', 'false'])),
    isLocal: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
      ),
    ),
    privacyOneOf: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
        ),
      ),
    ),
    hasHLSFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasWebtorrentFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.object({}),
})

export const getFeedsVideoCommentsFormatHandler = defineHandler({
  param: v.object({ format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
  query: v.partial(
    v.object({
      videoId: v.string(),
      accountId: v.string(),
      accountName: v.string(),
      videoChannelId: v.string(),
      videoChannelName: v.string(),
    }),
  ),
  response: v.object({}),
})

export const getFeedsVideosFormatHandler = defineHandler({
  param: v.object({ format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
  query: v.partial(
    v.object({
      accountId: v.string(),
      accountName: v.string(),
      videoChannelId: v.string(),
      videoChannelName: v.string(),
      sort: v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] })),
      nsfw: v.picklist(['true', 'false']),
      isLocal: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
      ),
      privacyOneOf: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description(
          'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
        ),
      ),
      hasHLSFiles: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hasWebtorrentFiles: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({}),
})

export const getStaticStreamingPlaylistsHlsPrivateFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
  query: v.partial(
    v.object({
      videoFileToken: v.string(),
      reinjectVideoFileToken: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getStaticStreamingPlaylistsHlsFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
})

export const getStaticWebseedPrivateFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
  query: v.partial(v.object({ videoFileToken: v.string() })),
})

export const getStaticWebseedFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
})
