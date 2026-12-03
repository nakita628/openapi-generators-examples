import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const IdSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
  .annotate({ jsonSchemaExamples: [42] })
  .annotate({ identifier: 'id' })

export type Id = Schema.Schema.Type<typeof IdSchema>

export const AbusePredefinedReasonsSchema = Schema.Array(
  Schema.Literals([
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
  .annotate({ jsonSchemaExamples: [['spamOrMisleading']] })
  .annotate({ identifier: 'AbusePredefinedReasons' })

export type AbusePredefinedReasons = Schema.Schema.Type<typeof AbusePredefinedReasonsSchema>

export const UsernameSchema = Schema.String.check(
  Schema.isPattern(/\/^[a-z0-9._]+$\//),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({
    description: 'immutable name of the user, used to find or mention its actor',
    jsonSchemaExamples: ['chocobozzz'],
  })
  .annotate({ identifier: 'username' })

export type Username = Schema.Schema.Type<typeof UsernameSchema>

export const ActorSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  followersCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'number of followers of this actor, as seen by this instance',
    }),
  ),
  followingCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'number of actors subscribed to by this actor, as seen by this instance',
    }),
  ),
  host: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ).annotate({ description: 'server on which the actor is resident' }),
  ),
  hostRedundancyAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "whether this actor's host allows redundancy of its videos",
    }),
  ),
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(
    UsernameSchema.annotate({
      description: 'immutable name of the actor, used to find or mention it',
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({ identifier: 'Actor' })

export type Actor = Schema.Schema.Type<typeof ActorSchema>

export const AccountSchema = (() => {
  const M0 = ActorSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: "text or bio displayed on the account's profile" }),
    ),
    displayName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 120, {
          expected: 'a string of at most 120 characters',
        }),
      ).annotate({ description: 'editable name of the account, displayed in its representations' }),
    ),
    userId: Schema.optionalKey(
      Schema.Unknown.annotate({ description: 'object id for the user tied to this account' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AbuseStateSetSchema = Schema.Literals([1, 2, 3])
  .annotate({ description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)' })
  .annotate({ identifier: 'AbuseStateSet' })

export type AbuseStateSet = Schema.Schema.Type<typeof AbuseStateSetSchema>

export const AbuseStateConstantSchema = Schema.Struct({
  id: Schema.optionalKey(AbuseStateSetSchema),
  label: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AbuseStateConstant' })

export type AbuseStateConstant = Schema.Schema.Type<typeof AbuseStateConstantSchema>

export const VideoInfoSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Unknown),
  name: Schema.optionalKey(Schema.Unknown),
  uuid: Schema.optionalKey(Schema.Unknown),
}).annotate({ identifier: 'VideoInfo' })

export type VideoInfo = Schema.Schema.Type<typeof VideoInfoSchema>

export const AbuseSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(IdSchema),
  moderationComment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Decided to ban the server since it spams us regularly'] }),
  ),
  predefinedReasons: Schema.optionalKey(AbusePredefinedReasonsSchema),
  reason: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['The video is a spam'] }),
  ),
  reporterAccount: Schema.optionalKey(AccountSchema),
  state: Schema.optionalKey(AbuseStateConstantSchema),
  video: Schema.optionalKey(VideoInfoSchema),
}).annotate({ identifier: 'Abuse' })

export type Abuse = Schema.Schema.Type<typeof AbuseSchema>

export const ActorImageSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  path: Schema.optionalKey(Schema.String),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ActorImage' })

export type ActorImage = Schema.Schema.Type<typeof ActorImageSchema>

export const AccountSummarySchema = Schema.Struct({
  avatars: Schema.optionalKey(Schema.Array(ActorImageSchema)),
  displayName: Schema.optionalKey(Schema.String),
  host: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({ identifier: 'AccountSummary' })

export type AccountSummary = Schema.Schema.Type<typeof AccountSummarySchema>

export const AbuseMessageSchema = Schema.Struct({
  account: Schema.optionalKey(AccountSummarySchema),
  byModerator: Schema.optionalKey(Schema.Boolean),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(IdSchema),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ),
  ),
}).annotate({ identifier: 'AbuseMessage' })

export type AbuseMessage = Schema.Schema.Type<typeof AbuseMessageSchema>

export const ActorInfoSchema = Schema.Struct({
  avatars: Schema.optionalKey(Schema.Array(ActorImageSchema)),
  displayName: Schema.optionalKey(Schema.String),
  host: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
  ),
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ActorInfo' })

export type ActorInfo = Schema.Schema.Type<typeof ActorInfoSchema>

export const UserAdminFlagsSchema = Schema.Literals([0, 1])
  .annotate({
    description: 'Admin flags for the user (None = `0`, Bypass video blocklist = `1`)',
    jsonSchemaExamples: [1],
  })
  .annotate({ identifier: 'UserAdminFlags' })

export type UserAdminFlags = Schema.Schema.Type<typeof UserAdminFlagsSchema>

export const UsernameChannelSchema = Schema.String.check(
  Schema.isPattern(/\/^[a-zA-Z0-9\\-_.:]+$\//),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({
    description: 'immutable name of the channel, used to interact with its actor',
    jsonSchemaExamples: ['framasoft_videos'],
  })
  .annotate({ identifier: 'usernameChannel' })

export type UsernameChannel = Schema.Schema.Type<typeof UsernameChannelSchema>

export const PasswordSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 6, {
    expected: 'a string of at least 6 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ identifier: 'password' })

export type Password = Schema.Schema.Type<typeof PasswordSchema>

export const UserRoleSchema = Schema.Literals([0, 1, 2])
  .annotate({
    description: 'The user role (Admin = `0`, Moderator = `1`, User = `2`)',
    jsonSchemaExamples: [2],
  })
  .annotate({ identifier: 'UserRole' })

export type UserRole = Schema.Schema.Type<typeof UserRoleSchema>

export const AddUserSchema = Schema.Struct({
  adminFlags: Schema.optionalKey(UserAdminFlagsSchema),
  channelName: Schema.optionalKey(UsernameChannelSchema),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The user email' }),
  password: PasswordSchema,
  role: UserRoleSchema,
  username: UsernameSchema,
  videoQuota: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The user video quota in bytes',
    jsonSchemaExamples: [-1],
  }),
  videoQuotaDaily: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The user daily video quota in bytes',
    jsonSchemaExamples: [-1],
  }),
}).annotate({ identifier: 'AddUser' })

export type AddUser = Schema.Schema.Type<typeof AddUserSchema>

export const AddUserResponseSchema = Schema.Struct({
  user: Schema.optionalKey(
    Schema.Struct({
      account: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(IdSchema) })),
      id: Schema.optionalKey(IdSchema),
    }),
  ),
}).annotate({ identifier: 'AddUserResponse' })

export type AddUserResponse = Schema.Schema.Type<typeof AddUserResponseSchema>

export const BlockStatusSchema = Schema.Struct({
  accounts: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        blockedByServer: Schema.optionalKey(Schema.Boolean),
        blockedByUser: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
  hosts: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        blockedByServer: Schema.optionalKey(Schema.Boolean),
        blockedByUser: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
}).annotate({ identifier: 'BlockStatus' })

export type BlockStatus = Schema.Schema.Type<typeof BlockStatusSchema>

export const VideoCommentSchema = Schema.Struct({
  account: Schema.optionalKey(AccountSchema),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  deletedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  id: Schema.optionalKey(IdSchema),
  inReplyToCommentId: Schema.optionalKey(Schema.NullOr(IdSchema)),
  isDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  text: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'Text of the comment',
      jsonSchemaExamples: ['This video is wonderful!'],
    }),
  ),
  threadId: Schema.optionalKey(IdSchema),
  totalReplies: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  totalRepliesFromVideoAuthor: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  videoId: Schema.optionalKey(Schema.Unknown),
}).annotate({ identifier: 'VideoComment' })

export type VideoComment = Schema.Schema.Type<typeof VideoCommentSchema>

export const CommentThreadPostResponseSchema = Schema.Struct({
  comment: Schema.optionalKey(VideoCommentSchema),
}).annotate({ identifier: 'CommentThreadPostResponse' })

export type CommentThreadPostResponse = Schema.Schema.Type<typeof CommentThreadPostResponseSchema>

export const CommentThreadResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(VideoCommentSchema).check(Schema.isMaxLength(100))),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({ identifier: 'CommentThreadResponse' })

export type CommentThreadResponse = Schema.Schema.Type<typeof CommentThreadResponseSchema>

export const CustomHomepageSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CustomHomepage' })

export type CustomHomepage = Schema.Schema.Type<typeof CustomHomepageSchema>

export const FileRedundancyInformationSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expiresOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  fileUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  id: Schema.optionalKey(IdSchema),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  strategy: Schema.optionalKey(
    Schema.Literals(['manual', 'most-views', 'trending', 'recently-added']),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'FileRedundancyInformation' })

export type FileRedundancyInformation = Schema.Schema.Type<typeof FileRedundancyInformationSchema>

export const FollowSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  follower: Schema.optionalKey(ActorSchema),
  following: Schema.optionalKey(ActorSchema),
  id: Schema.optionalKey(IdSchema),
  score: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'score reflecting the reachability of the actor, with steps of `10` and a base score of `1000`.',
    }),
  ),
  state: Schema.optionalKey(Schema.Literals(['pending', 'accepted'])),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'Follow' })

export type Follow = Schema.Schema.Type<typeof FollowSchema>

export const GetMeVideoRatingSchema = Schema.Struct({
  id: IdSchema,
  rating: Schema.Literals(['like', 'dislike', 'none']).annotate({
    description: 'Rating of the video',
  }),
}).annotate({ identifier: 'GetMeVideoRating' })

export type GetMeVideoRating = Schema.Schema.Type<typeof GetMeVideoRatingSchema>

export const ImportVideosInChannelCreateSchema = Schema.Struct({
  externalChannelUrl: Schema.String.annotate({
    jsonSchemaExamples: ['https://youtube.com/c/UC_myfancychannel'],
  }),
  videoChannelSyncId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
    }),
  ),
}).annotate({ identifier: 'ImportVideosInChannelCreate' })

export type ImportVideosInChannelCreate = Schema.Schema.Type<
  typeof ImportVideosInChannelCreateSchema
>

export const JobSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  data: Schema.optionalKey(Schema.Unknown),
  error: Schema.optionalKey(Schema.Unknown),
  finishedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(IdSchema),
  processedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['active', 'completed', 'failed', 'waiting', 'delayed']),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
  ),
}).annotate({ identifier: 'Job' })

export type Job = Schema.Schema.Type<typeof JobSchema>

export const LiveVideoLatencyModeSchema = Schema.Literals([1, 2, 3])
  .annotate({
    description: 'The live latency mode (Default = `1`, High latency = `2`, Small Latency = `3`)',
  })
  .annotate({ identifier: 'LiveVideoLatencyMode' })

export type LiveVideoLatencyMode = Schema.Schema.Type<typeof LiveVideoLatencyModeSchema>

export const LiveVideoResponseSchema = Schema.Struct({
  latencyMode: Schema.optionalKey(
    LiveVideoLatencyModeSchema.annotate({
      description: 'User can select live latency mode if enabled by the instance',
    }),
  ),
  permanentLive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'User can stream multiple times in a permanent live' }),
  ),
  rtmpUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Included in the response if an appropriate token is provided',
    }),
  ),
  rtmpsUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Included in the response if an appropriate token is provided',
    }),
  ),
  saveReplay: Schema.optionalKey(Schema.Boolean),
  streamKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'RTMP stream key to use to stream into this live video. Included in the response if an appropriate token is provided',
    }),
  ),
}).annotate({ identifier: 'LiveVideoResponse' })

export type LiveVideoResponse = Schema.Schema.Type<typeof LiveVideoResponseSchema>

export const ShortUUIDSchema = Schema.String.annotate({
  description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
  jsonSchemaExamples: ['2y84q2MQUMWPbiEcxNXMgC'],
}).annotate({ identifier: 'shortUUID' })

export type ShortUUID = Schema.Schema.Type<typeof ShortUUIDSchema>

export const UUIDv4Schema = Schema.String.check(
  Schema.isUUID(),
  Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
  Schema.makeFilter((input) => [...input].length === 36, { expected: 'a string of 36 characters' }),
)
  .annotate({ jsonSchemaExamples: ['9c9de5e8-0a1e-484a-b099-e80766180a6d'] })
  .annotate({ identifier: 'UUIDv4' })

export type UUIDv4 = Schema.Schema.Type<typeof UUIDv4Schema>

export const LiveVideoSessionResponseSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'End date of the live session' }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.Literals([1, 2, 3, 4, 5])).annotate({
      description:
        'Error type if an error occurred during the live session:\n  - `1`: Bad socket health (transcoding is too slow)\n  - `2`: Max duration exceeded\n  - `3`: Quota exceeded\n  - `4`: Quota FFmpeg error\n  - `5`: Video has been blacklisted during the live\n',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  replayVideo: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number),
      shortUUID: Schema.optionalKey(ShortUUIDSchema),
      uuid: Schema.optionalKey(UUIDv4Schema),
    }).annotate({ description: 'Video replay information' }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Start date of the live session' }),
  ),
}).annotate({ identifier: 'LiveVideoSessionResponse' })

export type LiveVideoSessionResponse = Schema.Schema.Type<typeof LiveVideoSessionResponseSchema>

export const LiveVideoUpdateSchema = Schema.Struct({
  latencyMode: Schema.optionalKey(
    LiveVideoLatencyModeSchema.annotate({
      description: 'User can select live latency mode if enabled by the instance',
    }),
  ),
  permanentLive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'User can stream multiple times in a permanent live' }),
  ),
  saveReplay: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'LiveVideoUpdate' })

export type LiveVideoUpdate = Schema.Schema.Type<typeof LiveVideoUpdateSchema>

export const MRSSGroupContentSchema = Schema.Struct({
  duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  fileSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  framerate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lang: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({ identifier: 'MRSSGroupContent' })

export type MRSSGroupContent = Schema.Schema.Type<typeof MRSSGroupContentSchema>

export const MRSSPeerLinkSchema = Schema.Struct({
  href: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literal('application/x-bittorrent')),
}).annotate({ identifier: 'MRSSPeerLink' })

export type MRSSPeerLink = Schema.Schema.Type<typeof MRSSPeerLinkSchema>

export const NSFWPolicySchema = Schema.Literals(['display', 'blur', 'do_not_list']).annotate({
  identifier: 'NSFWPolicy',
})

export type NSFWPolicy = Schema.Schema.Type<typeof NSFWPolicySchema>

export const NotificationSchema = Schema.Struct({
  account: Schema.optionalKey(Schema.NullOr(ActorInfoSchema)),
  actorFollow: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        follower: Schema.optionalKey(ActorInfoSchema),
        following: Schema.optionalKey(
          Schema.Struct({
            displayName: Schema.optionalKey(Schema.String),
            host: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
            name: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.Literals(['account', 'channel', 'instance'])),
          }),
        ),
        id: Schema.optionalKey(IdSchema),
        state: Schema.optionalKey(Schema.Literals(['pending', 'accepted'])),
      }),
    ),
  ),
  comment: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        account: Schema.optionalKey(ActorInfoSchema),
        id: Schema.optionalKey(IdSchema),
        threadId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        video: Schema.optionalKey(VideoInfoSchema),
      }),
    ),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(IdSchema),
  read: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Notification type, following the `UserNotificationType` enum:\n- `1` NEW_VIDEO_FROM_SUBSCRIPTION\n- `2` NEW_COMMENT_ON_MY_VIDEO\n- `3` NEW_ABUSE_FOR_MODERATORS\n- `4` BLACKLIST_ON_MY_VIDEO\n- `5` UNBLACKLIST_ON_MY_VIDEO\n- `6` MY_VIDEO_PUBLISHED\n- `7` MY_VIDEO_IMPORT_SUCCESS\n- `8` MY_VIDEO_IMPORT_ERROR\n- `9` NEW_USER_REGISTRATION\n- `10` NEW_FOLLOW\n- `11` COMMENT_MENTION\n- `12` VIDEO_AUTO_BLACKLIST_FOR_MODERATORS\n- `13` NEW_INSTANCE_FOLLOWER\n- `14` AUTO_INSTANCE_FOLLOWING\n- `15` ABUSE_STATE_CHANGE\n- `16` ABUSE_NEW_MESSAGE\n- `17` NEW_PLUGIN_VERSION\n- `18` NEW_PEERTUBE_VERSION\n',
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  video: Schema.optionalKey(
    Schema.NullOr(
      (() => {
        const M0 = VideoInfoSchema
        const M1 = Schema.Struct({ channel: Schema.optionalKey(ActorInfoSchema) })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  ),
  videoAbuse: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(IdSchema),
        video: Schema.optionalKey(VideoInfoSchema),
      }),
    ),
  ),
  videoBlacklist: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(IdSchema),
        video: Schema.optionalKey(VideoInfoSchema),
      }),
    ),
  ),
  videoImport: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(IdSchema),
        magnetUri: Schema.optionalKey(Schema.Unknown),
        targetUri: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
        ),
        torrentName: Schema.optionalKey(Schema.NullOr(Schema.String)),
        video: Schema.optionalKey(Schema.NullOr(VideoInfoSchema)),
      }),
    ),
  ),
}).annotate({ identifier: 'Notification' })

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const NotificationListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(NotificationSchema).check(Schema.isMaxLength(100))),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({ identifier: 'NotificationListResponse' })

export type NotificationListResponse = Schema.Schema.Type<typeof NotificationListResponseSchema>

export const NotificationSettingValueSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      'Notification type. One of the following values, or a sum of multiple values:\n- `0` NONE\n- `1` WEB\n- `2` EMAIL\n',
  })
  .annotate({ identifier: 'NotificationSettingValue' })

export type NotificationSettingValue = Schema.Schema.Type<typeof NotificationSettingValueSchema>

export const OAuthClientSchema = Schema.Struct({
  client_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/\/^[a-z0-9]$\//),
      Schema.makeFilter((input) => [...input].length === 32, {
        expected: 'a string of 32 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['v1ikx5hnfop4mdpnci8nsqh93c45rldf'] }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/\/^[a-zA-Z0-9]$\//),
      Schema.makeFilter((input) => [...input].length === 32, {
        expected: 'a string of 32 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['AjWiOapPltI6EnsWQwlFarRtLh4u8tDt'] }),
  ),
}).annotate({ identifier: 'OAuthClient' })

export type OAuthClient = Schema.Schema.Type<typeof OAuthClientSchema>

export const OAuthTokenPasswordSchema = (() => {
  const M0 = OAuthClientSchema
  const M1 = Schema.Struct({
    grant_type: Schema.Literals(['password', 'refresh_token']).pipe(
      Schema.withDecodingDefault(Effect.succeed('password')),
    ),
    password: Schema.optionalKey(PasswordSchema),
    username: Schema.optionalKey(UsernameSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'OAuthToken-password' })

export type OAuthTokenPassword = Schema.Schema.Type<typeof OAuthTokenPasswordSchema>

export const OAuthTokenRefreshTokenSchema = (() => {
  const M0 = OAuthClientSchema
  const M1 = Schema.Struct({
    grant_type: Schema.Literals(['password', 'refresh_token']).pipe(
      Schema.withDecodingDefault(Effect.succeed('password')),
    ),
    refresh_token: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'OAuthToken-refresh_token' })

export type OAuthTokenRefreshToken = Schema.Schema.Type<typeof OAuthTokenRefreshTokenSchema>

export const PlaybackMetricCreateSchema = Schema.Struct({
  downloadedBytesHTTP: Schema.Number.annotate({
    description: 'How many bytes were downloaded with HTTP since the last metric creation',
  }),
  downloadedBytesP2P: Schema.Number.annotate({
    description: 'How many bytes were downloaded with P2P since the last metric creation',
  }),
  errors: Schema.Number.annotate({
    description: 'How many errors occured since the last metric creation',
  }),
  fps: Schema.optionalKey(Schema.Number.annotate({ description: 'Current player video fps' })),
  playerMode: Schema.Literals(['p2p-media-loader', 'webtorrent']),
  resolution: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Current player video resolution' }),
  ),
  resolutionChanges: Schema.Number.annotate({
    description: 'How many resolution changes occured since the last metric creation',
  }),
  uploadedBytesP2P: Schema.Number.annotate({
    description: 'How many bytes were uploaded with P2P since the last metric creation',
  }),
  videoId: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
}).annotate({ identifier: 'PlaybackMetricCreate' })

export type PlaybackMetricCreate = Schema.Schema.Type<typeof PlaybackMetricCreateSchema>

export const VideoCategorySetSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description: 'category id of the video (see [/videos/categories](#operation/getCategories))',
    jsonSchemaExamples: [15],
  })
  .annotate({ identifier: 'VideoCategorySet' })

export type VideoCategorySet = Schema.Schema.Type<typeof VideoCategorySetSchema>

export const VideoConstantNumberCategorySchema = Schema.Struct({
  id: Schema.optionalKey(VideoCategorySetSchema),
  label: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Science & Technology'] }),
  ),
}).annotate({ identifier: 'VideoConstantNumber-Category' })

export type VideoConstantNumberCategory = Schema.Schema.Type<
  typeof VideoConstantNumberCategorySchema
>

export const VideoChannelSummarySchema = Schema.Struct({
  avatars: Schema.optionalKey(Schema.Array(ActorImageSchema)),
  displayName: Schema.optionalKey(Schema.String),
  host: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
  ),
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({ identifier: 'VideoChannelSummary' })

export type VideoChannelSummary = Schema.Schema.Type<typeof VideoChannelSummarySchema>

export const VideoLanguageSetSchema = Schema.String.annotate({
  description: 'language id of the video (see [/videos/languages](#operation/getLanguages))',
  jsonSchemaExamples: ['en'],
}).annotate({ identifier: 'VideoLanguageSet' })

export type VideoLanguageSet = Schema.Schema.Type<typeof VideoLanguageSetSchema>

export const VideoConstantStringLanguageSchema = Schema.Struct({
  id: Schema.optionalKey(VideoLanguageSetSchema),
  label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['English'] })),
}).annotate({ identifier: 'VideoConstantString-Language' })

export type VideoConstantStringLanguage = Schema.Schema.Type<
  typeof VideoConstantStringLanguageSchema
>

export const VideoLicenceSetSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
    jsonSchemaExamples: [2],
  })
  .annotate({ identifier: 'VideoLicenceSet' })

export type VideoLicenceSet = Schema.Schema.Type<typeof VideoLicenceSetSchema>

export const VideoConstantNumberLicenceSchema = Schema.Struct({
  id: Schema.optionalKey(VideoLicenceSetSchema),
  label: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Attribution - Share Alike'] }),
  ),
}).annotate({ identifier: 'VideoConstantNumber-Licence' })

export type VideoConstantNumberLicence = Schema.Schema.Type<typeof VideoConstantNumberLicenceSchema>

export const VideoPrivacySetSchema = Schema.Literals([1, 2, 3, 4])
  .annotate({
    description: 'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
  })
  .annotate({ identifier: 'VideoPrivacySet' })

export type VideoPrivacySet = Schema.Schema.Type<typeof VideoPrivacySetSchema>

export const VideoPrivacyConstantSchema = Schema.Struct({
  id: Schema.optionalKey(VideoPrivacySetSchema),
  label: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'VideoPrivacyConstant' })

export type VideoPrivacyConstant = Schema.Schema.Type<typeof VideoPrivacyConstantSchema>

export const VideoScheduledUpdateSchema = Schema.Struct({
  privacy: Schema.optionalKey(VideoPrivacySetSchema),
  updateAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'When to update the video' }),
}).annotate({ identifier: 'VideoScheduledUpdate' })

export type VideoScheduledUpdate = Schema.Schema.Type<typeof VideoScheduledUpdateSchema>

export const VideoStateConstantSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9]).annotate({
      description:
        'The video state:\n- `1`: Published\n- `2`: To transcode\n- `3`: To import\n- `4`: Waiting for live stream\n- `5`: Live ended\n- `6`: To move to an external storage (object storage...)\n- `7`: Transcoding failed\n- `8`: Moving to an external storage failed\n- `9`: To edit using studio edition feature\n',
    }),
  ),
  label: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'VideoStateConstant' })

export type VideoStateConstant = Schema.Schema.Type<typeof VideoStateConstantSchema>

export const VideoSchema = Schema.Struct({
  account: Schema.optionalKey(AccountSummarySchema),
  blacklisted: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  blacklistedReason: Schema.optionalKey(Schema.NullOr(Schema.String)),
  category: Schema.optionalKey(
    VideoConstantNumberCategorySchema.annotate({
      description: 'category in which the video is classified',
    }),
  ),
  channel: Schema.optionalKey(VideoChannelSummarySchema),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'time at which the video object was first drafted',
      jsonSchemaExamples: ['2017-10-01T10:52:46.396Z'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description:
        'truncated description of the video, written in Markdown.\nResolve `descriptionPath` to get the full description of maximum `10000` characters.\n',
      jsonSchemaExamples: [
        '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\\r\\n*A decentralized video hosting network, based on fr...\n',
      ],
    }),
  ),
  dislikes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [7] }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'duration of the video in seconds',
      jsonSchemaExamples: [1419],
    }),
  ),
  embedPath: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['/videos/embed/a65bc12f-9383-462e-81ae-8207e8b434ee'],
    }),
  ),
  id: Schema.optionalKey(IdSchema.annotate({ description: 'object id for the video' })),
  isLive: Schema.optionalKey(Schema.Boolean),
  isLocal: Schema.optionalKey(Schema.Boolean),
  language: Schema.optionalKey(
    VideoConstantStringLanguageSchema.annotate({ description: 'main language used in the video' }),
  ),
  licence: Schema.optionalKey(
    VideoConstantNumberLicenceSchema.annotate({
      description: 'licence under which the video is distributed',
    }),
  ),
  likes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [42] }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ).annotate({ description: 'title of the video', jsonSchemaExamples: ['What is PeerTube?'] }),
  ),
  nsfw: Schema.optionalKey(Schema.Boolean),
  originallyPublishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'used to represent a date of first publication, prior to the practical publication date of `publishedAt`',
      jsonSchemaExamples: ['2010-10-01T10:52:46.396Z'],
    }),
  ),
  previewPath: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['/lazy-static/previews/a65bc12f-9383-462e-81ae-8207e8b434ee.jpg'],
    }),
  ),
  privacy: Schema.optionalKey(
    VideoPrivacyConstantSchema.annotate({
      description: 'privacy policy used to distribute the video',
    }),
  ),
  publishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'time at which the video was marked as ready for playback (with restrictions depending on `privacy`). Usually set after a `state` evolution.',
      jsonSchemaExamples: ['2018-10-01T10:52:46.396Z'],
    }),
  ),
  scheduledUpdate: Schema.optionalKey(Schema.NullOr(VideoScheduledUpdateSchema)),
  shortUUID: Schema.optionalKey(ShortUUIDSchema),
  state: Schema.optionalKey(
    VideoStateConstantSchema.annotate({
      description:
        'represents the internal state of the video processing within the PeerTube instance',
    }),
  ),
  thumbnailPath: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['/static/thumbnails/a65bc12f-9383-462e-81ae-8207e8b434ee.jpg'],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "last time the video's metadata was modified",
      jsonSchemaExamples: ['2021-05-04T08:01:01.502Z'],
    }),
  ),
  userHistory: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({ currentTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
    ),
  ),
  uuid: Schema.optionalKey(
    UUIDv4Schema.annotate({
      description: 'universal identifier for the video, that can be used across instances',
    }),
  ),
  views: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1337] }),
  ),
  waitTranscoding: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
}).annotate({ identifier: 'Video' })

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const PlaylistElementSchema = Schema.Struct({
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  startTimestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  stopTimestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  video: Schema.optionalKey(Schema.NullOr(VideoSchema)),
}).annotate({ identifier: 'PlaylistElement' })

export type PlaylistElement = Schema.Schema.Type<typeof PlaylistElementSchema>

export const PluginSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  homepage: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://framagit.org/framasoft/peertube/official-plugins/tree/master/peertube-plugin-auth-ldap',
      ],
    }),
  ),
  latestVersion: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.0.3'] })),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
  ),
  peertubeEngine: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2.2.0'] })),
  settings: Schema.optionalKey(Schema.Unknown),
  type: Schema.optionalKey(
    Schema.Literals([1, 2]).annotate({ description: '- `1`: PLUGIN\n- `2`: THEME\n' }),
  ),
  uninstalled: Schema.optionalKey(Schema.Boolean),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.0.1'] })),
}).annotate({ identifier: 'Plugin' })

export type Plugin = Schema.Schema.Type<typeof PluginSchema>

export const PluginResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PluginSchema).check(Schema.isMaxLength(100))),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({ identifier: 'PluginResponse' })

export type PluginResponse = Schema.Schema.Type<typeof PluginResponseSchema>

export const PredefinedAbuseReasonsSchema = Schema.Array(
  Schema.Literals([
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
  .check(Schema.isMaxLength(8))
  .annotate({ description: 'Reason categories that help triage reports' })
  .annotate({ identifier: 'PredefinedAbuseReasons' })

export type PredefinedAbuseReasons = Schema.Schema.Type<typeof PredefinedAbuseReasonsSchema>

export const RegisterUserSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.Struct({
      displayName: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(UsernameChannelSchema),
    }).annotate({
      description: 'channel base information used to create the first channel of the user',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ).annotate({ description: 'editable name of the user, displayed in its representations' }),
  ),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'email of the user, used for login or service communications' }),
  password: PasswordSchema,
  username: UsernameSchema.annotate({
    description: 'immutable name of the user, used to find or mention its actor',
  }),
}).annotate({ identifier: 'RegisterUser' })

export type RegisterUser = Schema.Schema.Type<typeof RegisterUserSchema>

export const RequestTwoFactorResponseSchema = Schema.Struct({
  otpRequest: Schema.optionalKey(
    Schema.Struct({
      requestToken: Schema.optionalKey(
        Schema.String.annotate({ description: 'The token to send to confirm this request' }),
      ),
      secret: Schema.optionalKey(Schema.String.annotate({ description: 'The OTP secret' })),
      uri: Schema.optionalKey(Schema.String.annotate({ description: 'The OTP URI' })),
    }),
  ),
}).annotate({ identifier: 'RequestTwoFactorResponse' })

export type RequestTwoFactorResponse = Schema.Schema.Type<typeof RequestTwoFactorResponseSchema>

export const SendClientLogSchema = Schema.Struct({
  level: Schema.Literals(['error', 'warn']),
  message: Schema.String,
  meta: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional information regarding this log' }),
  ),
  stackTrace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stack trace of the error if there is one' }),
  ),
  url: Schema.String.annotate({ description: 'URL of the current user page' }),
  userAgent: Schema.optionalKey(
    Schema.String.annotate({ description: 'User agent of the web browser that sends the message' }),
  ),
}).annotate({ identifier: 'SendClientLog' })

export type SendClientLog = Schema.Schema.Type<typeof SendClientLogSchema>

export const VideoResolutionSetSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      'Video resolution (`0`, `240`, `360`, `720`, `1080`, `1440` or `2160`)\n\n`0` is used as a special value for stillimage videos dedicated to audio, a.k.a. audio-only videos.\n',
    jsonSchemaExamples: [240],
  })
  .annotate({ identifier: 'VideoResolutionSet' })

export type VideoResolutionSet = Schema.Schema.Type<typeof VideoResolutionSetSchema>

export const ServerConfigSchema = Schema.Struct({
  autoBlacklist: Schema.optionalKey(
    Schema.Struct({
      videos: Schema.optionalKey(
        Schema.Struct({
          ofUsers: Schema.optionalKey(
            Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
          ),
        }),
      ),
    }),
  ),
  avatar: Schema.optionalKey(
    Schema.Struct({
      extensions: Schema.optionalKey(Schema.Array(Schema.String)),
      file: Schema.optionalKey(
        Schema.Struct({
          size: Schema.optionalKey(
            Schema.Struct({ max: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
        }),
      ),
    }),
  ),
  contactForm: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
  email: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
  followings: Schema.optionalKey(
    Schema.Struct({
      instance: Schema.optionalKey(
        Schema.Struct({
          autoFollowIndex: Schema.optionalKey(
            Schema.Struct({
              indexUrl: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  homepage: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
  import: Schema.optionalKey(
    Schema.Struct({
      videoChannelSynchronization: Schema.optionalKey(
        Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
      ),
      videos: Schema.optionalKey(
        Schema.Struct({
          http: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
          torrent: Schema.optionalKey(
            Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
          ),
        }),
      ),
    }),
  ),
  instance: Schema.optionalKey(
    Schema.Struct({
      customizations: Schema.optionalKey(
        Schema.Struct({
          css: Schema.optionalKey(Schema.String),
          javascript: Schema.optionalKey(Schema.String),
        }),
      ),
      defaultClientRoute: Schema.optionalKey(Schema.String),
      defaultNSFWPolicy: Schema.optionalKey(Schema.String),
      isNSFW: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(Schema.String),
      shortDescription: Schema.optionalKey(Schema.String),
    }),
  ),
  plugin: Schema.optionalKey(
    Schema.Struct({ registered: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  search: Schema.optionalKey(
    Schema.Struct({
      remoteUri: Schema.optionalKey(
        Schema.Struct({
          anonymous: Schema.optionalKey(Schema.Boolean),
          users: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
  serverCommit: Schema.optionalKey(Schema.String),
  serverVersion: Schema.optionalKey(Schema.String),
  signup: Schema.optionalKey(
    Schema.Struct({
      allowed: Schema.optionalKey(Schema.Boolean),
      allowedForCurrentIP: Schema.optionalKey(Schema.Boolean),
      requiresEmailVerification: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  theme: Schema.optionalKey(
    Schema.Struct({ registered: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  tracker: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
  transcoding: Schema.optionalKey(
    Schema.Struct({
      enabledResolutions: Schema.optionalKey(Schema.Array(VideoResolutionSetSchema)),
      hls: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
      webtorrent: Schema.optionalKey(
        Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
      ),
    }),
  ),
  trending: Schema.optionalKey(
    Schema.Struct({
      videos: Schema.optionalKey(
        Schema.Struct({ intervalDays: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    }),
  ),
  user: Schema.optionalKey(
    Schema.Struct({
      videoQuota: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [16810141515] }),
      ),
      videoQuotaDaily: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1681014151] }),
      ),
    }),
  ),
  video: Schema.optionalKey(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.Struct({ extensions: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
      image: Schema.optionalKey(
        Schema.Struct({
          extensions: Schema.optionalKey(Schema.Array(Schema.String)),
          size: Schema.optionalKey(
            Schema.Struct({ max: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
        }),
      ),
    }),
  ),
  videoCaption: Schema.optionalKey(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.Struct({
          extensions: Schema.optionalKey(Schema.Array(Schema.String)),
          size: Schema.optionalKey(
            Schema.Struct({ max: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'ServerConfig' })

export type ServerConfig = Schema.Schema.Type<typeof ServerConfigSchema>

export const ServerConfigAboutSchema = Schema.Struct({
  instance: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      shortDescription: Schema.optionalKey(Schema.String),
      terms: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'ServerConfigAbout' })

export type ServerConfigAbout = Schema.Schema.Type<typeof ServerConfigAboutSchema>

export const ServerConfigCustomSchema = Schema.Struct({
  admin: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ),
    }),
  ),
  autoBlacklist: Schema.optionalKey(
    Schema.Struct({
      videos: Schema.optionalKey(
        Schema.Struct({
          ofUsers: Schema.optionalKey(
            Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
          ),
        }),
      ),
    }),
  ),
  cache: Schema.optionalKey(
    Schema.Struct({
      captions: Schema.optionalKey(
        Schema.Struct({ size: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      previews: Schema.optionalKey(
        Schema.Struct({ size: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    }),
  ),
  contactForm: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
  followers: Schema.optionalKey(
    Schema.Struct({
      instance: Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Boolean),
          manualApproval: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
  import: Schema.optionalKey(
    Schema.Struct({
      video_channel_synchronization: Schema.optionalKey(
        Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
      ),
      videos: Schema.optionalKey(
        Schema.Struct({
          http: Schema.optionalKey(Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })),
          torrent: Schema.optionalKey(
            Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
          ),
        }),
      ),
    }),
  ),
  instance: Schema.optionalKey(
    Schema.Struct({
      customizations: Schema.optionalKey(
        Schema.Struct({
          css: Schema.optionalKey(Schema.String),
          javascript: Schema.optionalKey(Schema.String),
        }),
      ),
      defaultClientRoute: Schema.optionalKey(Schema.String),
      defaultNSFWPolicy: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      isNSFW: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(Schema.String),
      shortDescription: Schema.optionalKey(Schema.String),
      terms: Schema.optionalKey(Schema.String),
    }),
  ),
  services: Schema.optionalKey(
    Schema.Struct({
      twitter: Schema.optionalKey(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String),
          whitelisted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
  signup: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.Boolean),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      requiresEmailVerification: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  theme: Schema.optionalKey(Schema.Struct({ default: Schema.optionalKey(Schema.String) })),
  transcoding: Schema.optionalKey(
    Schema.Struct({
      allowAdditionalExtensions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allow your users to upload .mkv, .mov, .avi, .wmv, .flv, .f4v, .3g2, .3gp, .mts, m2ts, .mxf, .nut videos',
        }),
      ),
      allowAudioFiles: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If a user uploads an audio file, PeerTube will create a video by merging the preview file and the audio file',
        }),
      ),
      concurrency: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Amount of transcoding jobs to execute in parallel',
        }),
      ),
      enabled: Schema.optionalKey(Schema.Boolean),
      hls: Schema.optionalKey(
        Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }).annotate({
          description: 'HLS-specific settings',
        }),
      ),
      profile: Schema.optionalKey(
        Schema.Literal('default').annotate({
          description:
            "New profiles can be added by plugins ; available in core PeerTube: 'default'.\n",
        }),
      ),
      resolutions: Schema.optionalKey(
        Schema.Struct({
          '0p': Schema.optionalKey(Schema.Boolean),
          '1080p': Schema.optionalKey(Schema.Boolean),
          '1440p': Schema.optionalKey(Schema.Boolean),
          '144p': Schema.optionalKey(Schema.Boolean),
          '2160p': Schema.optionalKey(Schema.Boolean),
          '240p': Schema.optionalKey(Schema.Boolean),
          '360p': Schema.optionalKey(Schema.Boolean),
          '480p': Schema.optionalKey(Schema.Boolean),
          '720p': Schema.optionalKey(Schema.Boolean),
        }).annotate({ description: 'Resolutions to transcode _new videos_ to' }),
      ),
      threads: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Amount of threads used by ffmpeg for 1 transcoding job',
        }),
      ),
      webtorrent: Schema.optionalKey(
        Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }).annotate({
          description: 'WebTorrent-specific settings',
        }),
      ),
    }).annotate({ description: 'Settings pertaining to transcoding jobs' }),
  ),
  user: Schema.optionalKey(
    Schema.Struct({
      videoQuota: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [16810141515] }),
      ),
      videoQuotaDaily: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1681014151] }),
      ),
    }).annotate({ description: 'Settings that apply to new users, if registration is enabled' }),
  ),
}).annotate({ identifier: 'ServerConfigCustom' })

export type ServerConfigCustom = Schema.Schema.Type<typeof ServerConfigCustomSchema>

export const ServerStatsSchema = Schema.Struct({
  activityPubMessagesProcessedPerSecond: Schema.optionalKey(Schema.Number),
  totalActivityPubMessagesErrors: Schema.optionalKey(Schema.Number),
  totalActivityPubMessagesProcessed: Schema.optionalKey(Schema.Number),
  totalActivityPubMessagesSuccesses: Schema.optionalKey(Schema.Number),
  totalActivityPubMessagesWaiting: Schema.optionalKey(Schema.Number),
  totalDailyActiveUsers: Schema.optionalKey(Schema.Number),
  totalInstanceFollowers: Schema.optionalKey(Schema.Number),
  totalInstanceFollowing: Schema.optionalKey(Schema.Number),
  totalLocalDailyActiveVideoChannels: Schema.optionalKey(Schema.Number),
  totalLocalMonthlyActiveVideoChannels: Schema.optionalKey(Schema.Number),
  totalLocalPlaylists: Schema.optionalKey(Schema.Number),
  totalLocalVideoChannels: Schema.optionalKey(Schema.Number),
  totalLocalVideoComments: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total comments made by local users' }),
  ),
  totalLocalVideoFilesSize: Schema.optionalKey(Schema.Number),
  totalLocalVideoViews: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total video views made on the instance' }),
  ),
  totalLocalVideos: Schema.optionalKey(Schema.Number),
  totalLocalWeeklyActiveVideoChannels: Schema.optionalKey(Schema.Number),
  totalMonthlyActiveUsers: Schema.optionalKey(Schema.Number),
  totalUsers: Schema.optionalKey(Schema.Number),
  totalVideoComments: Schema.optionalKey(Schema.Number),
  totalVideos: Schema.optionalKey(Schema.Number),
  totalWeeklyActiveUsers: Schema.optionalKey(Schema.Number),
  videosRedundancy: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        strategy: Schema.optionalKey(Schema.String),
        totalSize: Schema.optionalKey(Schema.Number),
        totalUsed: Schema.optionalKey(Schema.Number),
        totalVideoFiles: Schema.optionalKey(Schema.Number),
        totalVideos: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
}).annotate({ identifier: 'ServerStats' })

export type ServerStats = Schema.Schema.Type<typeof ServerStatsSchema>

export const UpdateMeSchema = Schema.Struct({
  autoPlayNextVideo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'new preference regarding playing following videos automatically',
    }),
  ),
  autoPlayNextVideoPlaylist: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'new preference regarding playing following playlist videos automatically',
    }),
  ),
  autoPlayVideo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'new preference regarding playing videos automatically',
    }),
  ),
  currentPassword: Schema.optionalKey(PasswordSchema),
  displayNSFW: Schema.optionalKey(
    Schema.Literals(['true', 'false', 'both']).annotate({ description: 'new NSFW display policy' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ).annotate({ description: 'new name of the user in its representations' }),
  ),
  email: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'new email used for login and service communications' }),
  ),
  noAccountSetupWarningModal: Schema.optionalKey(Schema.Boolean),
  noInstanceConfigWarningModal: Schema.optionalKey(Schema.Boolean),
  noWelcomeModal: Schema.optionalKey(Schema.Boolean),
  p2pEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether to enable P2P in the player or not' }),
  ),
  password: Schema.optionalKey(PasswordSchema),
  theme: Schema.optionalKey(Schema.String),
  videoLanguages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of languages to filter videos down to',
    }),
  ),
  videosHistoryEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether to keep track of watched history or not' }),
  ),
}).annotate({ identifier: 'UpdateMe' })

export type UpdateMe = Schema.Schema.Type<typeof UpdateMeSchema>

export const UpdateUserSchema = Schema.Struct({
  adminFlags: Schema.optionalKey(UserAdminFlagsSchema),
  email: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'The updated email of the user' }),
  ),
  emailVerified: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Set the email as verified' }),
  ),
  password: Schema.optionalKey(PasswordSchema),
  pluginAuth: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The auth plugin to use to authenticate the user',
      jsonSchemaExamples: ['peertube-plugin-auth-saml2'],
    }),
  ),
  role: Schema.optionalKey(UserRoleSchema),
  videoQuota: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The updated video quota of the user in bytes',
    }),
  ),
  videoQuotaDaily: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The updated daily video quota of the user in bytes',
    }),
  ),
}).annotate({ identifier: 'UpdateUser' })

export type UpdateUser = Schema.Schema.Type<typeof UpdateUserSchema>

export const VideoChannelSchema = (() => {
  const M0 = ActorSchema
  const M1 = Schema.Struct({
    banners: Schema.optionalKey(Schema.Array(ActorImageSchema)),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['Videos made with <3 by Framasoft'] }),
    ),
    displayName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 120, {
          expected: 'a string of at most 120 characters',
        }),
      ).annotate({
        description: 'editable name of the channel, displayed in its representations',
        jsonSchemaExamples: ['Videos of Framasoft'],
      }),
    ),
    isLocal: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    ownerAccount: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          uuid: Schema.optionalKey(UUIDv4Schema),
        }),
      ).annotate({ readOnly: true }),
    ),
    support: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({
        description:
          'text shown by default on all videos of this channel, to tell the audience how to support it',
        jsonSchemaExamples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
      }),
    ),
    updatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'VideoChannel' })

export type VideoChannel = Schema.Schema.Type<typeof VideoChannelSchema>

export const UserSchema = Schema.Struct({
  account: Schema.optionalKey(AccountSchema),
  autoPlayNextVideo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Automatically start playing the upcoming video after the currently playing video',
    }),
  ),
  autoPlayNextVideoPlaylist: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Automatically start playing the video on the playlist after the currently playing video',
    }),
  ),
  autoPlayVideo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Automatically start playing the video on the watch page',
    }),
  ),
  blocked: Schema.optionalKey(Schema.Boolean),
  blockedReason: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'The user email' }),
  ),
  emailVerified: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Has the user confirmed their email address?' }),
  ),
  id: Schema.optionalKey(IdSchema.annotate({ readOnly: true })),
  lastLoginDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  noAccountSetupWarningModal: Schema.optionalKey(Schema.Boolean),
  noInstanceConfigWarningModal: Schema.optionalKey(Schema.Boolean),
  noWelcomeModal: Schema.optionalKey(Schema.Boolean),
  nsfwPolicy: Schema.optionalKey(NSFWPolicySchema),
  p2pEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable P2P in the player' }),
  ),
  pluginAuth: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auth plugin to use to authenticate the user' }),
  ),
  role: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(UserRoleSchema),
      label: Schema.optionalKey(Schema.Literals(['User', 'Moderator', 'Administrator'])),
    }),
  ),
  theme: Schema.optionalKey(Schema.String.annotate({ description: 'Theme enabled by this user' })),
  username: Schema.optionalKey(UsernameSchema),
  videoChannels: Schema.optionalKey(Schema.Array(VideoChannelSchema)),
  videoQuota: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The user video quota in bytes',
      jsonSchemaExamples: [-1],
    }),
  ),
  videoQuotaDaily: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The user daily video quota in bytes',
      jsonSchemaExamples: [-1],
    }),
  ),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserRegistrationSchema = Schema.Struct({
  accountDisplayName: Schema.optionalKey(Schema.String),
  channelDisplayName: Schema.optionalKey(Schema.String),
  channelHandle: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  emailVerified: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(IdSchema),
  moderationResponse: Schema.optionalKey(Schema.NullOr(Schema.String)),
  registrationReason: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Literals([1, 2, 3]).annotate({
          description: 'The registration state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
        }),
      ),
      label: Schema.optionalKey(Schema.String),
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({ id: Schema.optionalKey(IdSchema) })).annotate({
      description:
        'If the registration has been accepted, this is a partial user object created by the registration',
    }),
  ),
  username: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UserRegistration' })

export type UserRegistration = Schema.Schema.Type<typeof UserRegistrationSchema>

export const UserRegistrationAcceptOrRejectSchema = Schema.Struct({
  moderationResponse: Schema.String.annotate({
    description: 'Moderation response to send to the user',
  }),
  preventEmailDelivery: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Set it to true if you don't want PeerTube to send an email to the user",
    }),
  ),
}).annotate({ identifier: 'UserRegistrationAcceptOrReject' })

export type UserRegistrationAcceptOrReject = Schema.Schema.Type<
  typeof UserRegistrationAcceptOrRejectSchema
>

export const UserRegistrationRequestSchema = (() => {
  const M0 = RegisterUserSchema
  const M1 = Schema.Struct({
    registrationReason: Schema.String.annotate({
      description: 'reason for the user to register on the instance',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'UserRegistrationRequest' })

export type UserRegistrationRequest = Schema.Schema.Type<typeof UserRegistrationRequestSchema>

export const UserViewingVideoSchema = Schema.Struct({
  currentTime: Schema.Number.check(Schema.isInt()).annotate({
    description: 'timestamp within the video, in seconds',
    jsonSchemaExamples: [5],
  }),
  viewEvent: Schema.optionalKey(
    Schema.Literal('seek').annotate({
      description: 'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
    }),
  ),
}).annotate({ identifier: 'UserViewingVideo' })

export type UserViewingVideo = Schema.Schema.Type<typeof UserViewingVideoSchema>

export const UserWithStatsSchema = (() => {
  const M0 = UserSchema
  const M1 = Schema.Struct({
    abusesAcceptedCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Count of reports/abuses created by the user and accepted/acted upon by the moderation team',
      }),
    ),
    abusesCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Count of reports/abuses of which the user is a target',
      }),
    ),
    abusesCreatedCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Count of reports/abuses created by the user',
      }),
    ),
    videoCommentsCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Count of comments published' }),
    ),
    videosCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Count of videos published' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'UserWithStats' })

export type UserWithStats = Schema.Schema.Type<typeof UserWithStatsSchema>

export const VideoBlacklistSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 10000, {
        expected: 'a string of at most 10000 characters',
      }),
    ),
  ),
  dislikes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(IdSchema),
  likes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ),
  ),
  nsfw: Schema.optionalKey(Schema.Boolean),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  uuid: Schema.optionalKey(UUIDv4Schema),
  videoId: Schema.optionalKey(Schema.Unknown),
  views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'VideoBlacklist' })

export type VideoBlacklist = Schema.Schema.Type<typeof VideoBlacklistSchema>

export const VideoCaptionSchema = Schema.Struct({
  captionPath: Schema.optionalKey(Schema.String),
  language: Schema.optionalKey(VideoConstantStringLanguageSchema),
}).annotate({ identifier: 'VideoCaption' })

export type VideoCaption = Schema.Schema.Type<typeof VideoCaptionSchema>

export const VideoChannelEditSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.Unknown.annotate({ description: 'Channel description' })),
  displayName: Schema.optionalKey(Schema.Unknown.annotate({ description: 'Channel display name' })),
  support: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'How to support/fund the channel' }),
  ),
}).annotate({ identifier: 'VideoChannelEdit' })

export type VideoChannelEdit = Schema.Schema.Type<typeof VideoChannelEditSchema>

export const VideoChannelCreateSchema = (() => {
  const M0 = VideoChannelEditSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      UsernameChannelSchema.annotate({ description: 'username of the channel to create' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'VideoChannelCreate' })

export type VideoChannelCreate = Schema.Schema.Type<typeof VideoChannelCreateSchema>

export const VideoChannelListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = VideoChannelSchema
        const M1 = ActorSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({ identifier: 'VideoChannelList' })

export type VideoChannelList = Schema.Schema.Type<typeof VideoChannelListSchema>

export const VideoChannelSyncSchema = Schema.Struct({
  channel: Schema.optionalKey(VideoChannelSchema),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  externalChannelUrl: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://youtube.com/c/UC_myfancychannel'] }),
  ),
  id: Schema.optionalKey(IdSchema),
  lastSyncAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  state: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
      ),
      label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PROCESSING'] })),
    }),
  ),
}).annotate({ identifier: 'VideoChannelSync' })

export type VideoChannelSync = Schema.Schema.Type<typeof VideoChannelSyncSchema>

export const VideoChannelSyncCreateSchema = Schema.Struct({
  externalChannelUrl: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://youtube.com/c/UC_myfancychannel'] }),
  ),
  videoChannelId: Schema.optionalKey(IdSchema),
}).annotate({ identifier: 'VideoChannelSyncCreate' })

export type VideoChannelSyncCreate = Schema.Schema.Type<typeof VideoChannelSyncCreateSchema>

export const VideoChannelSyncListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(VideoChannelSyncSchema)),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({ identifier: 'VideoChannelSyncList' })

export type VideoChannelSyncList = Schema.Schema.Type<typeof VideoChannelSyncListSchema>

export const VideoChannelUpdateSchema = (() => {
  const M0 = VideoChannelEditSchema
  const M1 = Schema.Struct({
    bulkVideosSupportUpdate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Update the support field for all videos of this channel',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'VideoChannelUpdate' })

export type VideoChannelUpdate = Schema.Schema.Type<typeof VideoChannelUpdateSchema>

type VideoCommentThreadTreeType = {
  children?: readonly VideoCommentThreadTreeType[]
  comment?: Schema.Schema.Type<typeof VideoCommentSchema>
}

export const VideoCommentThreadTreeSchema: Schema.Codec<VideoCommentThreadTreeType, unknown> =
  Schema.Struct({
    children: Schema.optionalKey(Schema.Array(Schema.suspend(() => VideoCommentThreadTreeSchema))),
    comment: Schema.optionalKey(VideoCommentSchema),
  }).annotate({ identifier: 'VideoCommentThreadTree' })

export type VideoCommentThreadTree = Schema.Schema.Type<typeof VideoCommentThreadTreeSchema>

export const VideoCommentsForXMLSchema = Schema.Array(
  Schema.Struct({
    'content:encoded': Schema.optionalKey(Schema.String),
    'dc:creator': Schema.optionalKey(Schema.String),
    guid: Schema.optionalKey(Schema.String),
    link: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    pubDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
).annotate({ identifier: 'VideoCommentsForXML' })

export type VideoCommentsForXML = Schema.Schema.Type<typeof VideoCommentsForXMLSchema>

export const VideoUploadRequestCommonSchema = Schema.Struct({
  category: Schema.optionalKey(VideoCategorySetSchema),
  channelId: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Channel id that will contain this video',
    jsonSchemaExamples: [3],
  }),
  commentsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable or disable comments for this video' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Video description',
      jsonSchemaExamples: [
        '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
      ],
    }),
  ),
  downloadEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable or disable downloading for this video' }),
  ),
  language: Schema.optionalKey(VideoLanguageSetSchema),
  licence: Schema.optionalKey(VideoLicenceSetSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 120, {
      expected: 'a string of at most 120 characters',
    }),
  ).annotate({ description: 'Video name', jsonSchemaExamples: ['What is PeerTube?'] }),
  nsfw: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not this video contains sensitive content',
    }),
  ),
  originallyPublishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date when the content was originally published' }),
  ),
  previewfile: Schema.optionalKey(
    Schema.instanceOf(File).annotate({ description: 'Video preview file' }),
  ),
  privacy: Schema.optionalKey(VideoPrivacySetSchema),
  scheduleUpdate: Schema.optionalKey(VideoScheduledUpdateSchema),
  support: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A text tell the audience how to support the video creator',
      jsonSchemaExamples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 30, {
          expected: 'a string of at most 30 characters',
        }),
      ),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique())
      .annotate({
        description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
        jsonSchemaExamples: [['framasoft', 'peertube']],
      }),
  ),
  thumbnailfile: Schema.optionalKey(
    Schema.instanceOf(File).annotate({ description: 'Video thumbnail file' }),
  ),
  waitTranscoding: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not we wait transcoding before publish the video',
    }),
  ),
}).annotate({ identifier: 'VideoUploadRequestCommon' })

export type VideoUploadRequestCommon = Schema.Schema.Type<typeof VideoUploadRequestCommonSchema>

export const VideoCreateImportSchema = (() => {
  const M0 = Schema.Union([
    Schema.Struct({ targetUrl: Schema.Unknown }),
    Schema.Struct({ magnetUri: Schema.Unknown }),
    Schema.Struct({ torrentfile: Schema.Unknown }),
  ])
  const M1 = VideoUploadRequestCommonSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'VideoCreateImport' })

export type VideoCreateImport = Schema.Schema.Type<typeof VideoCreateImportSchema>

export const VideoResolutionConstantSchema = Schema.Struct({
  id: Schema.optionalKey(VideoResolutionSetSchema),
  label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['240p'] })),
})
  .annotate({ description: 'resolutions and their labels for the video' })
  .annotate({ identifier: 'VideoResolutionConstant' })

export type VideoResolutionConstant = Schema.Schema.Type<typeof VideoResolutionConstantSchema>

export const VideoFileSchema = Schema.Struct({
  fileDownloadUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'URL endpoint that transfers the video file as an attachment (so that the browser opens a download dialog)',
    }),
  ),
  fileUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Direct URL of the video',
    }),
  ),
  fps: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Frames per second of the video file' }),
  ),
  id: Schema.optionalKey(IdSchema),
  magnetUri: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.isPattern(/\/magnet:\?xt=urn:[a-z0-9]+:[a-z0-9]{32}\/i/),
    ).annotate({
      description:
        'magnet URI allowing to resolve the video via BitTorrent without a metainfo file',
    }),
  ),
  metadataUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL dereferencing the output of ffprobe on the file',
    }),
  ),
  resolution: Schema.optionalKey(VideoResolutionConstantSchema),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Video file size in bytes' }),
  ),
  torrentDownloadUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'URL endpoint that transfers the torrent file as an attachment (so that the browser opens a download dialog)',
    }),
  ),
  torrentUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Direct URL of the torrent file',
    }),
  ),
})
  .annotate({ readOnly: true })
  .annotate({ identifier: 'VideoFile' })

export type VideoFile = Schema.Schema.Type<typeof VideoFileSchema>

export const VideoStreamingPlaylistsHLSSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(VideoFileSchema).annotate({
      description:
        'Video files associated to this playlist.\n\nThe difference with the root `files` property is that these files are fragmented, so they can be used in this streaming playlist (HLS, etc.)\n',
    }),
  ),
  playlistUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  redundancies: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        baseUrl: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
      }),
    ),
  ),
  segmentsSha256Url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
}).annotate({ identifier: 'VideoStreamingPlaylists-HLS' })

export type VideoStreamingPlaylistsHLS = Schema.Schema.Type<typeof VideoStreamingPlaylistsHLSSchema>

export const VideoStreamingPlaylistsSchema = (() => {
  const M0 = Schema.Struct({
    id: Schema.optionalKey(IdSchema),
    type: Schema.optionalKey(
      Schema.Literal(1).annotate({ description: 'Playlist type:\n- `1`: HLS\n' }),
    ),
  })
  const M1 = VideoStreamingPlaylistsHLSSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'VideoStreamingPlaylists' })

export type VideoStreamingPlaylists = Schema.Schema.Type<typeof VideoStreamingPlaylistsSchema>

export const VideoDetailsSchema = (() => {
  const M0 = VideoSchema
  const M1 = Schema.Struct({
    account: Schema.optionalKey(AccountSchema),
    channel: Schema.optionalKey(VideoChannelSchema),
    commentsEnabled: Schema.optionalKey(Schema.Boolean),
    descriptionPath: Schema.optionalKey(
      Schema.String.annotate({
        description: 'path at which to get the full description of maximum `10000` characters',
        jsonSchemaExamples: ['/api/v1/videos/9c9de5e8-0a1e-484a-b099-e80766180a6d/description'],
      }),
    ),
    downloadEnabled: Schema.optionalKey(Schema.Boolean),
    files: Schema.optionalKey(
      Schema.Array(VideoFileSchema).annotate({
        description:
          'WebTorrent/raw video files. If WebTorrent is disabled on the server:\n\n- field will be empty\n- video files will be found in `streamingPlaylists[].files` field\n',
      }),
    ),
    streamingPlaylists: Schema.optionalKey(
      Schema.Array(VideoStreamingPlaylistsSchema).annotate({
        description:
          'HLS playlists/manifest files. If HLS is disabled on the server:\n\n- field will be empty\n- video files will be found in `files` field\n',
      }),
    ),
    support: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({
        description: 'A text tell the audience how to support the video creator',
        jsonSchemaExamples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 2, {
            expected: 'a string of at least 2 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 30, {
            expected: 'a string of at most 30 characters',
          }),
        ),
      )
        .check(Schema.isMinLength(1), Schema.isMaxLength(5))
        .annotate({ jsonSchemaExamples: [['flowers', 'gardening']] }),
    ),
    trackerUrls: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate(
        {
          jsonSchemaExamples: [
            ['https://peertube2.cpy.re/tracker/announce', 'wss://peertube2.cpy.re/tracker/socket'],
          ],
        },
      ),
    ),
    viewers: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'If the video is a live, you have the amount of current viewers',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'VideoDetails' })

export type VideoDetails = Schema.Schema.Type<typeof VideoDetailsSchema>

export const VideoImportStateConstantSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Literals([1, 2, 3]).annotate({
      description: 'The video import state (Pending = `1`, Success = `2`, Failed = `3`)',
    }),
  ),
  label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Pending'] })),
}).annotate({ identifier: 'VideoImportStateConstant' })

export type VideoImportStateConstant = Schema.Schema.Type<typeof VideoImportStateConstantSchema>

export const VideoImportSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  error: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(IdSchema.annotate({ readOnly: true })),
  magnetUri: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.isPattern(/\/magnet:\?xt=urn:[a-z0-9]+:[a-z0-9]{32}\/i/),
    ).annotate({ description: "magnet URI allowing to resolve the import's source video" }),
  ),
  state: Schema.optionalKey(VideoImportStateConstantSchema.annotate({ readOnly: true })),
  targetUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: "remote URL where to find the import's source video",
      jsonSchemaExamples: [
        'https://framatube.org/videos/watch/9c9de5e8-0a1e-484a-b099-e80766180a6d',
      ],
    }),
  ),
  torrentName: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  torrentfile: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'Torrent file containing only the video file',
      writeOnly: true,
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  video: Schema.optionalKey(Schema.NullOr(VideoSchema).annotate({ readOnly: true })),
}).annotate({ identifier: 'VideoImport' })

export type VideoImport = Schema.Schema.Type<typeof VideoImportSchema>

export const VideoImportsListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(VideoImportSchema).check(Schema.isMaxLength(100))),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({ identifier: 'VideoImportsList' })

export type VideoImportsList = Schema.Schema.Type<typeof VideoImportsListSchema>

export const VideoListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(VideoSchema).check(Schema.isMaxLength(100))),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({ identifier: 'VideoListResponse' })

export type VideoListResponse = Schema.Schema.Type<typeof VideoListResponseSchema>

export const VideoPlaylistPrivacySetSchema = Schema.Literals([1, 2, 3])
  .annotate({ description: 'Video playlist privacy policy (see [/video-playlists/privacies])' })
  .annotate({ identifier: 'VideoPlaylistPrivacySet' })

export type VideoPlaylistPrivacySet = Schema.Schema.Type<typeof VideoPlaylistPrivacySetSchema>

export const VideoPlaylistPrivacyConstantSchema = Schema.Struct({
  id: Schema.optionalKey(VideoPlaylistPrivacySetSchema),
  label: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'VideoPlaylistPrivacyConstant' })

export type VideoPlaylistPrivacyConstant = Schema.Schema.Type<
  typeof VideoPlaylistPrivacyConstantSchema
>

export const VideoPlaylistTypeSetSchema = Schema.Literals([1, 2])
  .annotate({ description: 'The video playlist type (Regular = `1`, Watch Later = `2`)' })
  .annotate({ identifier: 'VideoPlaylistTypeSet' })

export type VideoPlaylistTypeSet = Schema.Schema.Type<typeof VideoPlaylistTypeSetSchema>

export const VideoPlaylistTypeConstantSchema = Schema.Struct({
  id: Schema.optionalKey(VideoPlaylistTypeSetSchema),
  label: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'VideoPlaylistTypeConstant' })

export type VideoPlaylistTypeConstant = Schema.Schema.Type<typeof VideoPlaylistTypeConstantSchema>

export const VideoPlaylistSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ),
  displayName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(IdSchema),
  isLocal: Schema.optionalKey(Schema.Boolean),
  ownerAccount: Schema.optionalKey(AccountSummarySchema),
  privacy: Schema.optionalKey(VideoPlaylistPrivacyConstantSchema),
  shortUUID: Schema.optionalKey(ShortUUIDSchema),
  thumbnailPath: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(VideoPlaylistTypeConstantSchema),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  uuid: Schema.optionalKey(UUIDv4Schema),
  videoChannel: Schema.optionalKey(VideoChannelSummarySchema),
  videoLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({ identifier: 'VideoPlaylist' })

export type VideoPlaylist = Schema.Schema.Type<typeof VideoPlaylistSchema>

export const VideoRatingSchema = Schema.Struct({
  rating: Schema.Literals(['like', 'dislike', 'none']).annotate({
    description: 'Rating of the video',
  }),
  video: VideoSchema,
}).annotate({ identifier: 'VideoRating' })

export type VideoRating = Schema.Schema.Type<typeof VideoRatingSchema>

export const VideoRedundancySchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(Schema.String),
  redundancies: Schema.optionalKey(
    Schema.Struct({
      files: Schema.optionalKey(Schema.Array(FileRedundancyInformationSchema)),
      streamingPlaylists: Schema.optionalKey(Schema.Array(FileRedundancyInformationSchema)),
    }),
  ),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  uuid: Schema.optionalKey(UUIDv4Schema),
}).annotate({ identifier: 'VideoRedundancy' })

export type VideoRedundancy = Schema.Schema.Type<typeof VideoRedundancySchema>

export const VideoSourceSchema = Schema.Struct({
  filename: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'VideoSource' })

export type VideoSource = Schema.Schema.Type<typeof VideoSourceSchema>

export const VideoStatsOverallSchema = Schema.Struct({
  averageWatchTime: Schema.optionalKey(Schema.Number),
  countries: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        isoCode: Schema.optionalKey(Schema.String),
        viewers: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  totalWatchTime: Schema.optionalKey(Schema.Number),
  viewersPeak: Schema.optionalKey(Schema.Number),
  viewersPeakDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'VideoStatsOverall' })

export type VideoStatsOverall = Schema.Schema.Type<typeof VideoStatsOverallSchema>

export const VideoStatsRetentionSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        retentionPercent: Schema.optionalKey(Schema.Number),
        second: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
}).annotate({ identifier: 'VideoStatsRetention' })

export type VideoStatsRetention = Schema.Schema.Type<typeof VideoStatsRetentionSchema>

export const VideoStatsTimeserieSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        date: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
}).annotate({ identifier: 'VideoStatsTimeserie' })

export type VideoStatsTimeserie = Schema.Schema.Type<typeof VideoStatsTimeserieSchema>

export const VideoStudioCreateTaskSchema = Schema.Array(
  Schema.Union([
    Schema.Struct({
      name: Schema.optionalKey(Schema.Literal('cut')),
      options: Schema.optionalKey(
        Schema.Struct({
          end: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
    Schema.Struct({
      name: Schema.optionalKey(Schema.Literal('add-intro')),
      options: Schema.optionalKey(
        Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    }),
    Schema.Struct({
      name: Schema.optionalKey(Schema.Literal('add-outro')),
      options: Schema.optionalKey(
        Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    }),
    Schema.Struct({
      name: Schema.optionalKey(Schema.Literal('add-watermark')),
      options: Schema.optionalKey(
        Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    }),
  ]),
).annotate({ identifier: 'VideoStudioCreateTask' })

export type VideoStudioCreateTask = Schema.Schema.Type<typeof VideoStudioCreateTaskSchema>

export const VideoTokenResponseSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Struct({
      expires: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'VideoTokenResponse' })

export type VideoTokenResponse = Schema.Schema.Type<typeof VideoTokenResponseSchema>

export const VideoUploadRequestLegacySchema = (() => {
  const M0 = VideoUploadRequestCommonSchema
  const M1 = Schema.Struct({
    videofile: Schema.instanceOf(File).annotate({ description: 'Video file' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'VideoUploadRequestLegacy' })

export type VideoUploadRequestLegacy = Schema.Schema.Type<typeof VideoUploadRequestLegacySchema>

export const VideoUploadRequestResumableSchema = (() => {
  const M0 = VideoUploadRequestCommonSchema
  const M1 = Schema.Struct({
    filename: Schema.String.annotate({
      description: 'Video filename including extension',
      jsonSchemaExamples: ['what_is_peertube.mp4'],
    }),
    previewfile: Schema.optionalKey(
      Schema.instanceOf(File).annotate({ description: 'Video preview file' }),
    ),
    thumbnailfile: Schema.optionalKey(
      Schema.instanceOf(File).annotate({ description: 'Video thumbnail file' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'VideoUploadRequestResumable' })

export type VideoUploadRequestResumable = Schema.Schema.Type<
  typeof VideoUploadRequestResumableSchema
>

export const VideoUploadResponseSchema = Schema.Struct({
  video: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Unknown),
      shortUUID: Schema.optionalKey(Schema.Unknown),
      uuid: Schema.optionalKey(Schema.Unknown),
    }),
  ),
}).annotate({ identifier: 'VideoUploadResponse' })

export type VideoUploadResponse = Schema.Schema.Type<typeof VideoUploadResponseSchema>

export const VideosForXMLSchema = Schema.Array(
  Schema.Struct({
    'content:encoded': Schema.optionalKey(
      Schema.String.annotate({ description: 'video description' }),
    ),
    'dc:creator': Schema.optionalKey(
      Schema.String.annotate({ description: 'publisher user name' }),
    ),
    description: Schema.optionalKey(Schema.String.annotate({ description: 'video description' })),
    enclosure: Schema.optionalKey(
      Schema.Struct({
        length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        type: Schema.optionalKey(Schema.Literal('application/x-bittorrent')),
        url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
      }).annotate({ description: 'main streamable file for the video' }),
    ),
    guid: Schema.optionalKey(Schema.String.annotate({ description: 'video canonical URL' })),
    link: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'video watch page URL',
      }),
    ),
    'media:category': Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'video category (MRSS)' }),
    ),
    'media:community': Schema.optionalKey(
      Schema.Struct({
        'media:statistics': Schema.optionalKey(
          Schema.Struct({ views: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
        ),
      }).annotate({
        description:
          'see [media:community](https://www.rssboard.org/media-rss#media-community) (MRSS)',
      }),
    ),
    'media:description': Schema.optionalKey(Schema.String),
    'media:embed': Schema.optionalKey(
      Schema.Struct({
        url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'video embed path, relative to the canonical URL domain (MRSS)',
          }),
        ),
      }),
    ),
    'media:group': Schema.optionalKey(
      Schema.Array(Schema.Union([MRSSPeerLinkSchema, MRSSGroupContentSchema])).annotate({
        description:
          'list of streamable files for the video. see [media:peerLink](https://www.rssboard.org/media-rss#media-peerlink) and [media:content](https://www.rssboard.org/media-rss#media-content) or  (MRSS)',
      }),
    ),
    'media:player': Schema.optionalKey(
      Schema.Struct({
        url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'video watch path, relative to the canonical URL domain (MRSS)',
          }),
        ),
      }),
    ),
    'media:rating': Schema.optionalKey(
      Schema.Literals(['nonadult', 'adult']).annotate({
        description: 'see [media:rating](https://www.rssboard.org/media-rss#media-rating) (MRSS)',
      }),
    ),
    'media:thumbnail': Schema.optionalKey(
      Schema.Struct({
        height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
        width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
    'media:title': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'see [media:title](https://www.rssboard.org/media-rss#media-title) (MRSS). We only use `plain` titles.',
      }),
    ),
    pubDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'video publication date' }),
    ),
  }),
).annotate({ identifier: 'VideosForXML' })

export type VideosForXML = Schema.Schema.Type<typeof VideosForXMLSchema>

export const AbuseIdParamsSchema = resolver(Schema.toStandardSchemaV1(IdSchema))
export const AbuseMessageIdParamsSchema = resolver(Schema.toStandardSchemaV1(IdSchema))
export const AbusesSortParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['-id', '-createdAt', '-state'])),
)
export const ActorTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['Person', 'Application', 'Group', 'Service', 'Organization']),
  ),
)
export const BlacklistsSortParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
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
)
export const CaptionLanguageParamsSchema = resolver(
  Schema.toStandardSchemaV1(VideoLanguageSetSchema),
)
export const CategoryOneOfParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Union([
      VideoCategorySetSchema,
      Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(VideoCategorySetSchema)),
      ),
    ]),
  ),
)
export const ChannelHandleParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['my_username | my_username@example.com'] }),
  ),
)
export const ChannelSyncIdParamsSchema = resolver(Schema.toStandardSchemaV1(IdSchema))
export const CommentIdParamsSchema = resolver(Schema.toStandardSchemaV1(IdSchema))
export const CommentsSortParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['-createdAt', '-totalReplies'])),
)
export const CountParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
  ),
)
export const FollowStateParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['pending', 'accepted'])),
)
export const FollowersSortParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('createdAt')),
)
export const HasHLSFilesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const HasWebtorrentFilesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const IdParamsSchema = resolver(Schema.toStandardSchemaV1(IdSchema))
export const IdOrUUIDParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema])),
)
export const IncludeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 8]))),
  ),
)
export const IsLiveParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const IsLocalParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const JobTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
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
)
export const LanguageOneOfParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Union([
      VideoLanguageSetSchema,
      Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(VideoLanguageSetSchema)),
      ),
    ]),
  ),
)
export const LicenceOneOfParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Union([
      VideoLicenceSetSchema,
      Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(VideoLicenceSetSchema)),
      ),
    ]),
  ),
)
export const NameParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'] }),
  ),
)
export const NpmNameParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
  ),
)
export const NsfwParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['true', 'false'])),
)
export const PlaylistElementIdParamsSchema = resolver(Schema.toStandardSchemaV1(IdSchema))
export const PlaylistIdParamsSchema = resolver(Schema.toStandardSchemaV1(IdSchema))
export const PrivacyOneOfParamsSchema = resolver(Schema.toStandardSchemaV1(VideoPrivacySetSchema))
export const RegistrationIdParamsSchema = resolver(Schema.toStandardSchemaV1(IdSchema))
export const ReinjectVideoFileTokenParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const SearchParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SearchTargetParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['local', 'search-index'])),
)
export const SkipCountParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['true', 'false']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('false')),
    ),
  ),
)
export const SortParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
)
export const StartParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
)
export const StaticFilenameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SubscriptionHandleParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['my_username | my_username@example.com'] }),
  ),
)
export const SubscriptionsUrisParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
    ),
  ),
)
export const TagsAllOfParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.String,
      Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    ]),
  ),
)
export const TagsOneOfParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.String,
      Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(5))),
      ),
    ]),
  ),
)
export const ThreadIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const UsersBlockedParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const UsersSearchParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UsersSortParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['-id', '-username', '-createdAt'])),
)
export const UuidsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Unknown))
export const VideoFileTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const VideoPlaylistTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(VideoPlaylistTypeSetSchema),
)
export const VideoRedundanciesSortParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('name')),
)
export const VideosSearchSortParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'name',
      '-duration',
      '-createdAt',
      '-publishedAt',
      '-views',
      '-likes',
      '-match',
    ]),
  ),
)
export const VideosSortParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'name',
      '-duration',
      '-createdAt',
      '-publishedAt',
      '-views',
      '-likes',
      '-trending',
      '-hot',
      '-best',
    ]).annotate({
      description:
        'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
    }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VideoListResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      summary:
        'third-party search index MAY be used instead of the local index, if enabled by the instance admin. see `searchTarget`',
    },
  },
}
