import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const IdSchema = v.pipe(
  v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.metadata({ examples: [42] })),
  v.metadata({ ref: 'id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const AbusePredefinedReasonsSchema = v.pipe(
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
    v.metadata({ examples: [['spamOrMisleading']] }),
  ),
  v.metadata({ ref: 'AbusePredefinedReasons' }),
)

export type AbusePredefinedReasons = v.InferOutput<typeof AbusePredefinedReasonsSchema>

export const UsernameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/\/^[a-z0-9._]+$\//), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description('immutable name of the user, used to find or mention its actor'),
    v.metadata({ examples: ['chocobozzz'] }),
  ),
  v.metadata({ ref: 'username' }),
)

export type Username = v.InferOutput<typeof UsernameSchema>

export const ActorSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Actor' }),
)

export type Actor = v.InferOutput<typeof ActorSchema>

export const AccountSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AbuseStateSetSchema = v.pipe(
  v.pipe(
    v.union([v.literal(1), v.literal(2), v.literal(3)]),
    v.description('The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
  ),
  v.metadata({ ref: 'AbuseStateSet' }),
)

export type AbuseStateSet = v.InferOutput<typeof AbuseStateSetSchema>

export const AbuseStateConstantSchema = v.pipe(
  v.partial(v.object({ id: AbuseStateSetSchema, label: v.string() })),
  v.metadata({ ref: 'AbuseStateConstant' }),
)

export type AbuseStateConstant = v.InferOutput<typeof AbuseStateConstantSchema>

export const VideoInfoSchema = v.pipe(
  v.partial(v.object({ id: v.unknown(), name: v.unknown(), uuid: v.unknown() })),
  v.metadata({ ref: 'VideoInfo' }),
)

export type VideoInfo = v.InferOutput<typeof VideoInfoSchema>

export const AbuseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Abuse' }),
)

export type Abuse = v.InferOutput<typeof AbuseSchema>

export const ActorImageSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ActorImage' }),
)

export type ActorImage = v.InferOutput<typeof ActorImageSchema>

export const AccountSummarySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AccountSummary' }),
)

export type AccountSummary = v.InferOutput<typeof AccountSummarySchema>

export const AbuseMessageSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AbuseMessage' }),
)

export type AbuseMessage = v.InferOutput<typeof AbuseMessageSchema>

export const ActorInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ActorInfo' }),
)

export type ActorInfo = v.InferOutput<typeof ActorInfoSchema>

export const UserAdminFlagsSchema = v.pipe(
  v.pipe(
    v.union([v.literal(0), v.literal(1)]),
    v.description('Admin flags for the user (None = `0`, Bypass video blocklist = `1`)'),
    v.metadata({ examples: [1] }),
  ),
  v.metadata({ ref: 'UserAdminFlags' }),
)

export type UserAdminFlags = v.InferOutput<typeof UserAdminFlagsSchema>

export const UsernameChannelSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/\/^[a-zA-Z0-9\\-_.:]+$\//),
      v.minCodePoints(1),
      v.maxCodePoints(50),
    ),
    v.description('immutable name of the channel, used to interact with its actor'),
    v.metadata({ examples: ['framasoft_videos'] }),
  ),
  v.metadata({ ref: 'usernameChannel' }),
)

export type UsernameChannel = v.InferOutput<typeof UsernameChannelSchema>

export const PasswordSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(255)),
  v.metadata({ ref: 'password' }),
)

export type Password = v.InferOutput<typeof PasswordSchema>

export const UserRoleSchema = v.pipe(
  v.pipe(
    v.union([v.literal(0), v.literal(1), v.literal(2)]),
    v.description('The user role (Admin = `0`, Moderator = `1`, User = `2`)'),
    v.metadata({ examples: [2] }),
  ),
  v.metadata({ ref: 'UserRole' }),
)

export type UserRole = v.InferOutput<typeof UserRoleSchema>

export const AddUserSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AddUser' }),
)

export type AddUser = v.InferOutput<typeof AddUserSchema>

export const AddUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      user: v.partial(v.object({ account: v.partial(v.object({ id: IdSchema })), id: IdSchema })),
    }),
  ),
  v.metadata({ ref: 'AddUserResponse' }),
)

export type AddUserResponse = v.InferOutput<typeof AddUserResponseSchema>

export const BlockStatusSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BlockStatus' }),
)

export type BlockStatus = v.InferOutput<typeof BlockStatusSchema>

export const VideoCommentSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'VideoComment' }),
)

export type VideoComment = v.InferOutput<typeof VideoCommentSchema>

export const CommentThreadPostResponseSchema = v.pipe(
  v.partial(v.object({ comment: VideoCommentSchema })),
  v.metadata({ ref: 'CommentThreadPostResponse' }),
)

export type CommentThreadPostResponse = v.InferOutput<typeof CommentThreadPostResponseSchema>

export const CommentThreadResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(VideoCommentSchema), v.maxLength(100)),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({ ref: 'CommentThreadResponse' }),
)

export type CommentThreadResponse = v.InferOutput<typeof CommentThreadResponseSchema>

export const CustomHomepageSchema = v.pipe(
  v.partial(v.object({ content: v.string() })),
  v.metadata({ ref: 'CustomHomepage' }),
)

export type CustomHomepage = v.InferOutput<typeof CustomHomepageSchema>

export const FileRedundancyInformationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FileRedundancyInformation' }),
)

export type FileRedundancyInformation = v.InferOutput<typeof FileRedundancyInformationSchema>

export const FollowSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Follow' }),
)

export type Follow = v.InferOutput<typeof FollowSchema>

export const GetMeVideoRatingSchema = v.pipe(
  v.object({
    id: IdSchema,
    rating: v.pipe(v.picklist(['like', 'dislike', 'none']), v.description('Rating of the video')),
  }),
  v.metadata({ ref: 'GetMeVideoRating' }),
)

export type GetMeVideoRating = v.InferOutput<typeof GetMeVideoRatingSchema>

export const ImportVideosInChannelCreateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ImportVideosInChannelCreate' }),
)

export type ImportVideosInChannelCreate = v.InferOutput<typeof ImportVideosInChannelCreateSchema>

export const JobSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Job' }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const LiveVideoLatencyModeSchema = v.pipe(
  v.pipe(
    v.union([v.literal(1), v.literal(2), v.literal(3)]),
    v.description('The live latency mode (Default = `1`, High latency = `2`, Small Latency = `3`)'),
  ),
  v.metadata({ ref: 'LiveVideoLatencyMode' }),
)

export type LiveVideoLatencyMode = v.InferOutput<typeof LiveVideoLatencyModeSchema>

export const LiveVideoResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LiveVideoResponse' }),
)

export type LiveVideoResponse = v.InferOutput<typeof LiveVideoResponseSchema>

export const ShortUUIDSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('translation of a uuid v4 with a bigger alphabet to have a shorter uuid'),
    v.metadata({ examples: ['2y84q2MQUMWPbiEcxNXMgC'] }),
  ),
  v.metadata({ ref: 'shortUUID' }),
)

export type ShortUUID = v.InferOutput<typeof ShortUUIDSchema>

export const UUIDv4Schema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
    v.metadata({ examples: ['9c9de5e8-0a1e-484a-b099-e80766180a6d'] }),
  ),
  v.metadata({ ref: 'UUIDv4' }),
)

export type UUIDv4 = v.InferOutput<typeof UUIDv4Schema>

export const LiveVideoSessionResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LiveVideoSessionResponse' }),
)

export type LiveVideoSessionResponse = v.InferOutput<typeof LiveVideoSessionResponseSchema>

export const LiveVideoUpdateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LiveVideoUpdate' }),
)

export type LiveVideoUpdate = v.InferOutput<typeof LiveVideoUpdateSchema>

export const MRSSGroupContentSchema = v.pipe(
  v.partial(
    v.object({
      duration: v.pipe(v.number(), v.integer()),
      fileSize: v.pipe(v.number(), v.integer()),
      framerate: v.pipe(v.number(), v.integer()),
      height: v.pipe(v.number(), v.integer()),
      lang: v.string(),
      type: v.string(),
      url: v.pipe(v.string(), v.url()),
    }),
  ),
  v.metadata({ ref: 'MRSSGroupContent' }),
)

export type MRSSGroupContent = v.InferOutput<typeof MRSSGroupContentSchema>

export const MRSSPeerLinkSchema = v.pipe(
  v.partial(v.object({ href: v.string(), type: v.literal('application/x-bittorrent') })),
  v.metadata({ ref: 'MRSSPeerLink' }),
)

export type MRSSPeerLink = v.InferOutput<typeof MRSSPeerLinkSchema>

export const NSFWPolicySchema = v.pipe(
  v.picklist(['display', 'blur', 'do_not_list']),
  v.metadata({ ref: 'NSFWPolicy' }),
)

export type NSFWPolicy = v.InferOutput<typeof NSFWPolicySchema>

export const NotificationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotificationListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(NotificationSchema), v.maxLength(100)),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({ ref: 'NotificationListResponse' }),
)

export type NotificationListResponse = v.InferOutput<typeof NotificationListResponseSchema>

export const NotificationSettingValueSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Notification type. One of the following values, or a sum of multiple values:\n- `0` NONE\n- `1` WEB\n- `2` EMAIL\n',
    ),
  ),
  v.metadata({ ref: 'NotificationSettingValue' }),
)

export type NotificationSettingValue = v.InferOutput<typeof NotificationSettingValueSchema>

export const OAuthClientSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OAuthClient' }),
)

export type OAuthClient = v.InferOutput<typeof OAuthClientSchema>

export const OAuthTokenPasswordSchema = v.pipe(
  v.intersect([
    OAuthClientSchema,
    v.object({
      grant_type: v.optional(v.picklist(['password', 'refresh_token']), 'password'),
      password: v.optional(PasswordSchema),
      username: v.optional(UsernameSchema),
    }),
  ]),
  v.metadata({ ref: 'OAuthToken-password' }),
)

export type OAuthTokenPassword = v.InferOutput<typeof OAuthTokenPasswordSchema>

export const OAuthTokenRefreshTokenSchema = v.pipe(
  v.intersect([
    OAuthClientSchema,
    v.object({
      grant_type: v.optional(v.picklist(['password', 'refresh_token']), 'password'),
      refresh_token: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'] })),
      ),
    }),
  ]),
  v.metadata({ ref: 'OAuthToken-refresh_token' }),
)

export type OAuthTokenRefreshToken = v.InferOutput<typeof OAuthTokenRefreshTokenSchema>

export const PlaybackMetricCreateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PlaybackMetricCreate' }),
)

export type PlaybackMetricCreate = v.InferOutput<typeof PlaybackMetricCreateSchema>

export const VideoCategorySetSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('category id of the video (see [/videos/categories](#operation/getCategories))'),
    v.metadata({ examples: [15] }),
  ),
  v.metadata({ ref: 'VideoCategorySet' }),
)

export type VideoCategorySet = v.InferOutput<typeof VideoCategorySetSchema>

export const VideoConstantNumberCategorySchema = v.pipe(
  v.partial(
    v.object({
      id: VideoCategorySetSchema,
      label: v.pipe(v.string(), v.metadata({ examples: ['Science & Technology'] })),
    }),
  ),
  v.metadata({ ref: 'VideoConstantNumber-Category' }),
)

export type VideoConstantNumberCategory = v.InferOutput<typeof VideoConstantNumberCategorySchema>

export const VideoChannelSummarySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VideoChannelSummary' }),
)

export type VideoChannelSummary = v.InferOutput<typeof VideoChannelSummarySchema>

export const VideoLanguageSetSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('language id of the video (see [/videos/languages](#operation/getLanguages))'),
    v.metadata({ examples: ['en'] }),
  ),
  v.metadata({ ref: 'VideoLanguageSet' }),
)

export type VideoLanguageSet = v.InferOutput<typeof VideoLanguageSetSchema>

export const VideoConstantStringLanguageSchema = v.pipe(
  v.partial(
    v.object({
      id: VideoLanguageSetSchema,
      label: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
    }),
  ),
  v.metadata({ ref: 'VideoConstantString-Language' }),
)

export type VideoConstantStringLanguage = v.InferOutput<typeof VideoConstantStringLanguageSchema>

export const VideoLicenceSetSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('licence id of the video (see [/videos/licences](#operation/getLicences))'),
    v.metadata({ examples: [2] }),
  ),
  v.metadata({ ref: 'VideoLicenceSet' }),
)

export type VideoLicenceSet = v.InferOutput<typeof VideoLicenceSetSchema>

export const VideoConstantNumberLicenceSchema = v.pipe(
  v.partial(
    v.object({
      id: VideoLicenceSetSchema,
      label: v.pipe(v.string(), v.metadata({ examples: ['Attribution - Share Alike'] })),
    }),
  ),
  v.metadata({ ref: 'VideoConstantNumber-Licence' }),
)

export type VideoConstantNumberLicence = v.InferOutput<typeof VideoConstantNumberLicenceSchema>

export const VideoPrivacySetSchema = v.pipe(
  v.pipe(
    v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
    v.description(
      'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
    ),
  ),
  v.metadata({ ref: 'VideoPrivacySet' }),
)

export type VideoPrivacySet = v.InferOutput<typeof VideoPrivacySetSchema>

export const VideoPrivacyConstantSchema = v.pipe(
  v.partial(v.object({ id: VideoPrivacySetSchema, label: v.string() })),
  v.metadata({ ref: 'VideoPrivacyConstant' }),
)

export type VideoPrivacyConstant = v.InferOutput<typeof VideoPrivacyConstantSchema>

export const VideoScheduledUpdateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'VideoScheduledUpdate' }),
)

export type VideoScheduledUpdate = v.InferOutput<typeof VideoScheduledUpdateSchema>

export const VideoStateConstantSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VideoStateConstant' }),
)

export type VideoStateConstant = v.InferOutput<typeof VideoStateConstantSchema>

export const VideoSchema = v.pipe(
  v.partial(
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
        v.metadata({
          examples: ['/lazy-static/previews/a65bc12f-9383-462e-81ae-8207e8b434ee.jpg'],
        }),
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
      userHistory: v.nullable(
        v.partial(v.object({ currentTime: v.pipe(v.number(), v.integer()) })),
      ),
      uuid: v.pipe(
        UUIDv4Schema,
        v.description('universal identifier for the video, that can be used across instances'),
      ),
      views: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1337] })),
      waitTranscoding: v.nullable(v.boolean()),
    }),
  ),
  v.metadata({ ref: 'Video' }),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const PlaylistElementSchema = v.pipe(
  v.partial(
    v.object({
      position: v.pipe(v.number(), v.integer()),
      startTimestamp: v.pipe(v.number(), v.integer()),
      stopTimestamp: v.pipe(v.number(), v.integer()),
      video: v.nullable(VideoSchema),
    }),
  ),
  v.metadata({ ref: 'PlaylistElement' }),
)

export type PlaylistElement = v.InferOutput<typeof PlaylistElementSchema>

export const PluginSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Plugin' }),
)

export type Plugin = v.InferOutput<typeof PluginSchema>

export const PluginResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(PluginSchema), v.maxLength(100)),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({ ref: 'PluginResponse' }),
)

export type PluginResponse = v.InferOutput<typeof PluginResponseSchema>

export const PredefinedAbuseReasonsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PredefinedAbuseReasons' }),
)

export type PredefinedAbuseReasons = v.InferOutput<typeof PredefinedAbuseReasonsSchema>

export const RegisterUserSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RegisterUser' }),
)

export type RegisterUser = v.InferOutput<typeof RegisterUserSchema>

export const RequestTwoFactorResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RequestTwoFactorResponse' }),
)

export type RequestTwoFactorResponse = v.InferOutput<typeof RequestTwoFactorResponseSchema>

export const SendClientLogSchema = v.pipe(
  v.object({
    level: v.picklist(['error', 'warn']),
    message: v.string(),
    meta: v.optional(
      v.pipe(v.string(), v.description('Additional information regarding this log')),
    ),
    stackTrace: v.optional(
      v.pipe(v.string(), v.description('Stack trace of the error if there is one')),
    ),
    url: v.pipe(v.string(), v.description('URL of the current user page')),
    userAgent: v.optional(
      v.pipe(v.string(), v.description('User agent of the web browser that sends the message')),
    ),
  }),
  v.metadata({ ref: 'SendClientLog' }),
)

export type SendClientLog = v.InferOutput<typeof SendClientLogSchema>

export const VideoResolutionSetSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Video resolution (`0`, `240`, `360`, `720`, `1080`, `1440` or `2160`)\n\n`0` is used as a special value for stillimage videos dedicated to audio, a.k.a. audio-only videos.\n',
    ),
    v.metadata({ examples: [240] }),
  ),
  v.metadata({ ref: 'VideoResolutionSet' }),
)

export type VideoResolutionSet = v.InferOutput<typeof VideoResolutionSetSchema>

export const ServerConfigSchema = v.pipe(
  v.partial(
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
        v.object({
          remoteUri: v.partial(v.object({ anonymous: v.boolean(), users: v.boolean() })),
        }),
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
        v.object({
          videos: v.partial(v.object({ intervalDays: v.pipe(v.number(), v.integer()) })),
        }),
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
  ),
  v.metadata({ ref: 'ServerConfig' }),
)

export type ServerConfig = v.InferOutput<typeof ServerConfigSchema>

export const ServerConfigAboutSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ServerConfigAbout' }),
)

export type ServerConfigAbout = v.InferOutput<typeof ServerConfigAboutSchema>

export const ServerConfigCustomSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ServerConfigCustom' }),
)

export type ServerConfigCustom = v.InferOutput<typeof ServerConfigCustomSchema>

export const ServerStatsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ServerStats' }),
)

export type ServerStats = v.InferOutput<typeof ServerStatsSchema>

export const UpdateMeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateMe' }),
)

export type UpdateMe = v.InferOutput<typeof UpdateMeSchema>

export const UpdateUserSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateUser' }),
)

export type UpdateUser = v.InferOutput<typeof UpdateUserSchema>

export const VideoChannelSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'VideoChannel' }),
)

export type VideoChannel = v.InferOutput<typeof VideoChannelSchema>

export const UserSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserRegistrationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserRegistration' }),
)

export type UserRegistration = v.InferOutput<typeof UserRegistrationSchema>

export const UserRegistrationAcceptOrRejectSchema = v.pipe(
  v.object({
    moderationResponse: v.pipe(
      v.string(),
      v.description('Moderation response to send to the user'),
    ),
    preventEmailDelivery: v.optional(
      v.pipe(
        v.boolean(),
        v.description("Set it to true if you don't want PeerTube to send an email to the user"),
      ),
    ),
  }),
  v.metadata({ ref: 'UserRegistrationAcceptOrReject' }),
)

export type UserRegistrationAcceptOrReject = v.InferOutput<
  typeof UserRegistrationAcceptOrRejectSchema
>

export const UserRegistrationRequestSchema = v.pipe(
  v.intersect([
    RegisterUserSchema,
    v.object({
      registrationReason: v.pipe(
        v.string(),
        v.description('reason for the user to register on the instance'),
      ),
    }),
  ]),
  v.metadata({ ref: 'UserRegistrationRequest' }),
)

export type UserRegistrationRequest = v.InferOutput<typeof UserRegistrationRequestSchema>

export const UserViewingVideoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UserViewingVideo' }),
)

export type UserViewingVideo = v.InferOutput<typeof UserViewingVideoSchema>

export const UserWithStatsSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'UserWithStats' }),
)

export type UserWithStats = v.InferOutput<typeof UserWithStatsSchema>

export const VideoBlacklistSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VideoBlacklist' }),
)

export type VideoBlacklist = v.InferOutput<typeof VideoBlacklistSchema>

export const VideoCaptionSchema = v.pipe(
  v.partial(v.object({ captionPath: v.string(), language: VideoConstantStringLanguageSchema })),
  v.metadata({ ref: 'VideoCaption' }),
)

export type VideoCaption = v.InferOutput<typeof VideoCaptionSchema>

export const VideoChannelEditSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.any(), v.description('Channel description')),
      displayName: v.pipe(v.any(), v.description('Channel display name')),
      support: v.pipe(v.any(), v.description('How to support/fund the channel')),
    }),
  ),
  v.metadata({ ref: 'VideoChannelEdit' }),
)

export type VideoChannelEdit = v.InferOutput<typeof VideoChannelEditSchema>

export const VideoChannelCreateSchema = v.pipe(
  v.intersect([
    VideoChannelEditSchema,
    v.partial(
      v.object({
        name: v.pipe(UsernameChannelSchema, v.description('username of the channel to create')),
      }),
    ),
  ]),
  v.metadata({ ref: 'VideoChannelCreate' }),
)

export type VideoChannelCreate = v.InferOutput<typeof VideoChannelCreateSchema>

export const VideoChannelListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(v.intersect([VideoChannelSchema, ActorSchema])),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({ ref: 'VideoChannelList' }),
)

export type VideoChannelList = v.InferOutput<typeof VideoChannelListSchema>

export const VideoChannelSyncSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VideoChannelSync' }),
)

export type VideoChannelSync = v.InferOutput<typeof VideoChannelSyncSchema>

export const VideoChannelSyncCreateSchema = v.pipe(
  v.partial(
    v.object({
      externalChannelUrl: v.pipe(
        v.string(),
        v.metadata({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
      ),
      videoChannelId: IdSchema,
    }),
  ),
  v.metadata({ ref: 'VideoChannelSyncCreate' }),
)

export type VideoChannelSyncCreate = v.InferOutput<typeof VideoChannelSyncCreateSchema>

export const VideoChannelSyncListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(VideoChannelSyncSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({ ref: 'VideoChannelSyncList' }),
)

export type VideoChannelSyncList = v.InferOutput<typeof VideoChannelSyncListSchema>

export const VideoChannelUpdateSchema = v.pipe(
  v.intersect([
    VideoChannelEditSchema,
    v.partial(
      v.object({
        bulkVideosSupportUpdate: v.pipe(
          v.boolean(),
          v.description('Update the support field for all videos of this channel'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'VideoChannelUpdate' }),
)

export type VideoChannelUpdate = v.InferOutput<typeof VideoChannelUpdateSchema>

type VideoCommentThreadTreeType = {
  children?: VideoCommentThreadTreeType[] | undefined
  comment?: v.InferOutput<typeof VideoCommentSchema> | undefined
}

export const VideoCommentThreadTreeSchema: v.GenericSchema<VideoCommentThreadTreeType> = v.pipe(
  v.partial(
    v.object({
      children: v.array(v.lazy(() => VideoCommentThreadTreeSchema)),
      comment: VideoCommentSchema,
    }),
  ),
  v.metadata({ ref: 'VideoCommentThreadTree' }),
)

export type VideoCommentThreadTree = v.InferOutput<typeof VideoCommentThreadTreeSchema>

export const VideoCommentsForXMLSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'VideoCommentsForXML' }),
)

export type VideoCommentsForXML = v.InferOutput<typeof VideoCommentsForXMLSchema>

export const VideoUploadRequestCommonSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'VideoUploadRequestCommon' }),
)

export type VideoUploadRequestCommon = v.InferOutput<typeof VideoUploadRequestCommonSchema>

export const VideoCreateImportSchema = v.pipe(
  v.intersect([
    v.union([
      v.object({ targetUrl: v.unknown() }),
      v.object({ magnetUri: v.unknown() }),
      v.object({ torrentfile: v.unknown() }),
    ]),
    VideoUploadRequestCommonSchema,
  ]),
  v.metadata({ ref: 'VideoCreateImport' }),
)

export type VideoCreateImport = v.InferOutput<typeof VideoCreateImportSchema>

export const VideoResolutionConstantSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: VideoResolutionSetSchema,
        label: v.pipe(v.string(), v.metadata({ examples: ['240p'] })),
      }),
    ),
    v.description('resolutions and their labels for the video'),
  ),
  v.metadata({ ref: 'VideoResolutionConstant' }),
)

export type VideoResolutionConstant = v.InferOutput<typeof VideoResolutionConstantSchema>

export const VideoFileSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'VideoFile' }),
)

export type VideoFile = v.InferOutput<typeof VideoFileSchema>

export const VideoStreamingPlaylistsHLSSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VideoStreamingPlaylists-HLS' }),
)

export type VideoStreamingPlaylistsHLS = v.InferOutput<typeof VideoStreamingPlaylistsHLSSchema>

export const VideoStreamingPlaylistsSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        id: IdSchema,
        type: v.pipe(v.literal(1), v.description('Playlist type:\n- `1`: HLS\n')),
      }),
    ),
    VideoStreamingPlaylistsHLSSchema,
  ]),
  v.metadata({ ref: 'VideoStreamingPlaylists' }),
)

export type VideoStreamingPlaylists = v.InferOutput<typeof VideoStreamingPlaylistsSchema>

export const VideoDetailsSchema = v.pipe(
  v.intersect([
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
              [
                'https://peertube2.cpy.re/tracker/announce',
                'wss://peertube2.cpy.re/tracker/socket',
              ],
            ],
          }),
        ),
        viewers: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('If the video is a live, you have the amount of current viewers'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'VideoDetails' }),
)

export type VideoDetails = v.InferOutput<typeof VideoDetailsSchema>

export const VideoImportStateConstantSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
        v.description('The video import state (Pending = `1`, Success = `2`, Failed = `3`)'),
      ),
      label: v.pipe(v.string(), v.metadata({ examples: ['Pending'] })),
    }),
  ),
  v.metadata({ ref: 'VideoImportStateConstant' }),
)

export type VideoImportStateConstant = v.InferOutput<typeof VideoImportStateConstantSchema>

export const VideoImportSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VideoImport' }),
)

export type VideoImport = v.InferOutput<typeof VideoImportSchema>

export const VideoImportsListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(VideoImportSchema), v.maxLength(100)),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({ ref: 'VideoImportsList' }),
)

export type VideoImportsList = v.InferOutput<typeof VideoImportsListSchema>

export const VideoListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(VideoSchema), v.maxLength(100)),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({ ref: 'VideoListResponse' }),
)

export type VideoListResponse = v.InferOutput<typeof VideoListResponseSchema>

export const VideoPlaylistPrivacySetSchema = v.pipe(
  v.pipe(
    v.union([v.literal(1), v.literal(2), v.literal(3)]),
    v.description('Video playlist privacy policy (see [/video-playlists/privacies])'),
  ),
  v.metadata({ ref: 'VideoPlaylistPrivacySet' }),
)

export type VideoPlaylistPrivacySet = v.InferOutput<typeof VideoPlaylistPrivacySetSchema>

export const VideoPlaylistPrivacyConstantSchema = v.pipe(
  v.partial(v.object({ id: VideoPlaylistPrivacySetSchema, label: v.string() })),
  v.metadata({ ref: 'VideoPlaylistPrivacyConstant' }),
)

export type VideoPlaylistPrivacyConstant = v.InferOutput<typeof VideoPlaylistPrivacyConstantSchema>

export const VideoPlaylistTypeSetSchema = v.pipe(
  v.pipe(
    v.union([v.literal(1), v.literal(2)]),
    v.description('The video playlist type (Regular = `1`, Watch Later = `2`)'),
  ),
  v.metadata({ ref: 'VideoPlaylistTypeSet' }),
)

export type VideoPlaylistTypeSet = v.InferOutput<typeof VideoPlaylistTypeSetSchema>

export const VideoPlaylistTypeConstantSchema = v.pipe(
  v.partial(v.object({ id: VideoPlaylistTypeSetSchema, label: v.string() })),
  v.metadata({ ref: 'VideoPlaylistTypeConstant' }),
)

export type VideoPlaylistTypeConstant = v.InferOutput<typeof VideoPlaylistTypeConstantSchema>

export const VideoPlaylistSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VideoPlaylist' }),
)

export type VideoPlaylist = v.InferOutput<typeof VideoPlaylistSchema>

export const VideoRatingSchema = v.pipe(
  v.object({
    rating: v.pipe(v.picklist(['like', 'dislike', 'none']), v.description('Rating of the video')),
    video: VideoSchema,
  }),
  v.metadata({ ref: 'VideoRating' }),
)

export type VideoRating = v.InferOutput<typeof VideoRatingSchema>

export const VideoRedundancySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VideoRedundancy' }),
)

export type VideoRedundancy = v.InferOutput<typeof VideoRedundancySchema>

export const VideoSourceSchema = v.pipe(
  v.partial(v.object({ filename: v.string() })),
  v.metadata({ ref: 'VideoSource' }),
)

export type VideoSource = v.InferOutput<typeof VideoSourceSchema>

export const VideoStatsOverallSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VideoStatsOverall' }),
)

export type VideoStatsOverall = v.InferOutput<typeof VideoStatsOverallSchema>

export const VideoStatsRetentionSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(v.partial(v.object({ retentionPercent: v.number(), second: v.number() }))),
    }),
  ),
  v.metadata({ ref: 'VideoStatsRetention' }),
)

export type VideoStatsRetention = v.InferOutput<typeof VideoStatsRetentionSchema>

export const VideoStatsTimeserieSchema = v.pipe(
  v.partial(
    v.object({ data: v.array(v.partial(v.object({ date: v.string(), value: v.number() }))) }),
  ),
  v.metadata({ ref: 'VideoStatsTimeserie' }),
)

export type VideoStatsTimeserie = v.InferOutput<typeof VideoStatsTimeserieSchema>

export const VideoStudioCreateTaskSchema = v.pipe(
  v.array(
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
  v.metadata({ ref: 'VideoStudioCreateTask' }),
)

export type VideoStudioCreateTask = v.InferOutput<typeof VideoStudioCreateTaskSchema>

export const VideoTokenResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VideoTokenResponse' }),
)

export type VideoTokenResponse = v.InferOutput<typeof VideoTokenResponseSchema>

export const VideoUploadRequestLegacySchema = v.pipe(
  v.intersect([
    VideoUploadRequestCommonSchema,
    v.object({ videofile: v.pipe(v.file(), v.description('Video file')) }),
  ]),
  v.metadata({ ref: 'VideoUploadRequestLegacy' }),
)

export type VideoUploadRequestLegacy = v.InferOutput<typeof VideoUploadRequestLegacySchema>

export const VideoUploadRequestResumableSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'VideoUploadRequestResumable' }),
)

export type VideoUploadRequestResumable = v.InferOutput<typeof VideoUploadRequestResumableSchema>

export const VideoUploadResponseSchema = v.pipe(
  v.partial(
    v.object({
      video: v.partial(v.object({ id: v.unknown(), shortUUID: v.unknown(), uuid: v.unknown() })),
    }),
  ),
  v.metadata({ ref: 'VideoUploadResponse' }),
)

export type VideoUploadResponse = v.InferOutput<typeof VideoUploadResponseSchema>

export const VideosForXMLSchema = v.pipe(
  v.array(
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
          v.description(
            'see [media:rating](https://www.rssboard.org/media-rss#media-rating) (MRSS)',
          ),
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
  ),
  v.metadata({ ref: 'VideosForXML' }),
)

export type VideosForXML = v.InferOutput<typeof VideosForXMLSchema>

export const AbuseIdParamsSchema = resolver(IdSchema)
export const AbuseMessageIdParamsSchema = resolver(IdSchema)
export const AbusesSortParamsSchema = resolver(v.picklist(['-id', '-createdAt', '-state']))
export const ActorTypeParamsSchema = resolver(
  v.picklist(['Person', 'Application', 'Group', 'Service', 'Organization']),
)
export const BlacklistsSortParamsSchema = resolver(
  v.picklist(['-id', 'name', '-duration', '-views', '-likes', '-dislikes', '-uuid', '-createdAt']),
)
export const CaptionLanguageParamsSchema = resolver(VideoLanguageSetSchema)
export const CategoryOneOfParamsSchema = resolver(
  v.union([
    VideoCategorySetSchema,
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(VideoCategorySetSchema),
    ),
  ]),
)
export const ChannelHandleParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['my_username | my_username@example.com'] })),
)
export const ChannelSyncIdParamsSchema = resolver(IdSchema)
export const CommentIdParamsSchema = resolver(IdSchema)
export const CommentsSortParamsSchema = resolver(v.picklist(['-createdAt', '-totalReplies']))
export const CountParamsSchema = resolver(
  v.pipe(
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
)
export const FollowStateParamsSchema = resolver(v.picklist(['pending', 'accepted']))
export const FollowersSortParamsSchema = resolver(v.literal('createdAt'))
export const HasHLSFilesParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const HasWebtorrentFilesParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const IdParamsSchema = resolver(IdSchema)
export const IdOrUUIDParamsSchema = resolver(v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]))
export const IncludeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
    v.transform((input) => Number(input)),
    v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
  ),
)
export const IsLiveParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const IsLocalParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const JobTypeParamsSchema = resolver(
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
)
export const LanguageOneOfParamsSchema = resolver(
  v.union([
    VideoLanguageSetSchema,
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(VideoLanguageSetSchema),
    ),
  ]),
)
export const LicenceOneOfParamsSchema = resolver(
  v.union([
    VideoLicenceSetSchema,
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(VideoLicenceSetSchema),
    ),
  ]),
)
export const NameParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
)
export const NpmNameParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
)
export const NsfwParamsSchema = resolver(v.picklist(['true', 'false']))
export const PlaylistElementIdParamsSchema = resolver(IdSchema)
export const PlaylistIdParamsSchema = resolver(IdSchema)
export const PrivacyOneOfParamsSchema = resolver(VideoPrivacySetSchema)
export const RegistrationIdParamsSchema = resolver(IdSchema)
export const ReinjectVideoFileTokenParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const SearchParamsSchema = resolver(v.string())
export const SearchTargetParamsSchema = resolver(v.picklist(['local', 'search-index']))
export const SkipCountParamsSchema = resolver(v.optional(v.picklist(['true', 'false']), 'false'))
export const SortParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] })),
)
export const StartParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(0),
  ),
)
export const StaticFilenameParamsSchema = resolver(v.string())
export const SubscriptionHandleParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['my_username | my_username@example.com'] })),
)
export const SubscriptionsUrisParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.pipe(v.string(), v.url())),
  ),
)
export const TagsAllOfParamsSchema = resolver(
  v.union([
    v.string(),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  ]),
)
export const TagsOneOfParamsSchema = resolver(
  v.union([
    v.string(),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
      v.maxLength(5),
    ),
  ]),
)
export const ThreadIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const UsersBlockedParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const UsersSearchParamsSchema = resolver(v.string())
export const UsersSortParamsSchema = resolver(v.picklist(['-id', '-username', '-createdAt']))
export const UuidsParamsSchema = resolver(v.any())
export const VideoFileTokenParamsSchema = resolver(v.string())
export const VideoPlaylistTypeParamsSchema = resolver(VideoPlaylistTypeSetSchema)
export const VideoRedundanciesSortParamsSchema = resolver(v.literal('name'))
export const VideosSearchSortParamsSchema = resolver(
  v.picklist(['name', '-duration', '-createdAt', '-publishedAt', '-views', '-likes', '-match']),
)
export const VideosSortParamsSchema = resolver(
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
