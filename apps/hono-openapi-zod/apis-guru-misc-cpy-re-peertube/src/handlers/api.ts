import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AbuseSchema,
  AbuseMessageSchema,
  AbuseStateSetSchema,
  AccountSchema,
  ActorImageSchema,
  AddUserSchema,
  AddUserResponseSchema,
  BlockStatusSchema,
  CommentThreadPostResponseSchema,
  CommentThreadResponseSchema,
  CustomHomepageSchema,
  FollowSchema,
  GetMeVideoRatingSchema,
  ImportVideosInChannelCreateSchema,
  JobSchema,
  LiveVideoResponseSchema,
  LiveVideoSessionResponseSchema,
  LiveVideoUpdateSchema,
  NotificationListResponseSchema,
  NotificationSettingValueSchema,
  OAuthClientSchema,
  OAuthTokenPasswordSchema,
  OAuthTokenRefreshTokenSchema,
  PlaybackMetricCreateSchema,
  PluginSchema,
  PluginResponseSchema,
  PredefinedAbuseReasonsSchema,
  RegisterUserSchema,
  RequestTwoFactorResponseSchema,
  SendClientLogSchema,
  ServerConfigSchema,
  ServerConfigAboutSchema,
  ServerConfigCustomSchema,
  ServerStatsSchema,
  UUIDv4Schema,
  UpdateMeSchema,
  UpdateUserSchema,
  UserSchema,
  UserRegistrationSchema,
  UserRegistrationAcceptOrRejectSchema,
  UserRegistrationRequestSchema,
  UserViewingVideoSchema,
  UserWithStatsSchema,
  VideoBlacklistSchema,
  VideoCaptionSchema,
  VideoChannelSchema,
  VideoChannelCreateSchema,
  VideoChannelListSchema,
  VideoChannelSyncSchema,
  VideoChannelSyncCreateSchema,
  VideoChannelSyncListSchema,
  VideoChannelUpdateSchema,
  VideoCommentThreadTreeSchema,
  VideoDetailsSchema,
  VideoImportsListSchema,
  VideoLanguageSetSchema,
  VideoListResponseSchema,
  VideoPlaylistSchema,
  VideoRatingSchema,
  VideoRedundancySchema,
  VideoSourceSchema,
  VideoStatsOverallSchema,
  VideoStatsRetentionSchema,
  VideoStatsTimeserieSchema,
  VideoTokenResponseSchema,
  VideoUploadRequestResumableSchema,
  VideoUploadResponseSchema,
  IdSchema,
  ShortUUIDSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/abuses',
    describeRoute({
      operationId: 'getAbuses',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(AbuseSchema).exactOptional(),
                  total: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['admin', 'moderator'] }],
      summary: 'List abuses',
      tags: ['Abuses'],
    }),
    validator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        predefinedReason: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .max(8),
          )
          .meta({ description: 'Reason categories that help triage reports' })
          .exactOptional(),
        search: z.string().exactOptional(),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({ description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)' })
          .exactOptional(),
        searchReporter: z.string().exactOptional(),
        searchReportee: z.string().exactOptional(),
        searchVideo: z.string().exactOptional(),
        searchVideoChannel: z.string().exactOptional(),
        videoIs: z.enum(['deleted', 'blacklisted']).exactOptional(),
        filter: z.enum(['video', 'comment', 'account']).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.enum(['-id', '-createdAt', '-state']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abuses',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ abuse: z.object({ id: IdSchema.exactOptional() }).exactOptional() }),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'incorrect request parameters' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Report an abuse',
      tags: ['Abuses'],
    }),
    validator(
      'json',
      z.object({
        account: z
          .object({ id: z.int().meta({ description: 'Account id to report' }).exactOptional() })
          .exactOptional(),
        comment: z
          .object({ id: IdSchema.meta({ description: 'Comment id to report' }).exactOptional() })
          .exactOptional(),
        predefinedReasons: PredefinedAbuseReasonsSchema.exactOptional(),
        reason: z
          .string()
          .min(2)
          .max(3000)
          .meta({ description: 'Reason why the user reports this video' }),
        video: z
          .object({
            endAt: z
              .int()
              .min(0)
              .meta({ description: 'Timestamp in the video that marks the ending of the report' })
              .exactOptional(),
            id: z.unknown().meta({ description: 'Video id to report' }).exactOptional(),
            startAt: z
              .int()
              .min(0)
              .meta({
                description: 'Timestamp in the video that marks the beginning of the report',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/abuses/:abuseId',
    describeRoute({
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'abuse not found' },
      },
      security: [{ OAuth2: ['admin', 'moderator'] }],
      summary: 'Update an abuse',
      tags: ['Abuses'],
    }),
    validator(
      'param',
      z.object({
        abuseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator(
      'json',
      z.object({
        moderationComment: z
          .string()
          .min(2)
          .max(3000)
          .meta({ description: 'Update the report comment visible only to the moderation team' })
          .exactOptional(),
        state: AbuseStateSetSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abuses/:abuseId',
    describeRoute({
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'block not found' },
      },
      security: [{ OAuth2: ['admin', 'moderator'] }],
      summary: 'Delete an abuse',
      tags: ['Abuses'],
    }),
    validator(
      'param',
      z.object({
        abuseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abuses/:abuseId/messages',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(AbuseMessageSchema).exactOptional(),
                  total: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'List messages of an abuse',
      tags: ['Abuses'],
    }),
    validator(
      'param',
      z.object({
        abuseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abuses/:abuseId/messages',
    describeRoute({
      responses: {
        '200': { description: 'successful operation' },
        '400': { description: 'incorrect request parameters' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Add message to an abuse',
      tags: ['Abuses'],
    }),
    validator(
      'param',
      z.object({
        abuseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator(
      'json',
      z.object({ message: z.string().min(2).max(3000).meta({ description: 'Message to send' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abuses/:abuseId/messages/:abuseMessageId',
    describeRoute({
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Delete an abuse message',
      tags: ['Abuses'],
    }),
    validator(
      'param',
      z.object({
        abuseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        abuseMessageId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts',
    describeRoute({
      operationId: 'getAccounts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AccountSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'List accounts',
      tags: ['Accounts'],
    }),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name',
    describeRoute({
      operationId: 'getAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'successful operation',
        },
        '404': { description: 'account not found' },
      },
      summary: 'Get an account',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/followers',
    describeRoute({
      operationId: 'getAccountFollowers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(FollowSchema).exactOptional(),
                  total: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'List followers of an account',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.literal('createdAt').exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/ratings',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(VideoRatingSchema)) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'List ratings of an account',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        rating: z.enum(['like', 'dislike']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/video-channel-syncs',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoChannelSyncListSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'List the synchronizations of video channels of an account',
      tags: ['Video Channels', 'Channels Sync', 'Accounts'],
    }),
    validator(
      'param',
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/video-channels',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoChannelListSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'List video channels of an account',
      tags: ['Video Channels', 'Accounts'],
    }),
    validator(
      'param',
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
    ),
    validator(
      'query',
      z.object({
        withStats: z.stringbool().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/video-playlists',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(VideoPlaylistSchema).exactOptional(),
                  total: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'List playlists of an account',
      tags: ['Video Playlists', 'Accounts'],
    }),
    validator(
      'param',
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        search: z.string().exactOptional(),
        playlistType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2)]),
          )
          .meta({ description: 'The video playlist type (Regular = `1`, Watch Later = `2`)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/videos',
    describeRoute({
      operationId: 'getAccountVideos',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'List videos of an account',
      tags: ['Accounts', 'Video'],
    }),
    validator(
      'param',
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
    ),
    validator(
      'query',
      z.object({
        categoryOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'category id of the video (see [/videos/categories](#operation/getCategories))',
                examples: [15],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'category id of the video (see [/videos/categories](#operation/getCategories))',
                    examples: [15],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        isLive: z.stringbool().exactOptional(),
        tagsOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).max(5),
            ),
          ])
          .exactOptional(),
        tagsAllOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        licenceOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'licence id of the video (see [/videos/licences](#operation/getLicences))',
                examples: [2],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'licence id of the video (see [/videos/licences](#operation/getLicences))',
                    examples: [2],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        languageOneOf: z
          .union([
            VideoLanguageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoLanguageSetSchema),
            ),
          ])
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
          )
          .exactOptional(),
        privacyOneOf: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          })
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebtorrentFiles: z.stringbool().exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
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
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/blocklist/status',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BlockStatusSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Get block status of accounts/hosts',
      tags: ['Account Blocks', 'Server Blocks'],
    }),
    validator(
      'query',
      z.object({
        accounts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        hosts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config',
    describeRoute({
      operationId: 'getConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { nightly: { externalValue: 'https://peertube2.cpy.re/api/v1/config' } },
              schema: resolver(ServerConfigSchema),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'Get instance public configuration',
      tags: ['Config'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/about',
    describeRoute({
      operationId: 'getAbout',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/api/v1/config/about' },
              },
              schema: resolver(ServerConfigAboutSchema),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'Get instance "About" information',
      tags: ['Config'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/custom',
    describeRoute({
      operationId: 'getCustomConfig',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerConfigCustomSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Get instance runtime configuration',
      tags: ['Config'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/config/custom',
    describeRoute({
      operationId: 'putCustomConfig',
      responses: {
        '200': { description: 'successful operation' },
        '400': {
          description:
            'Arises when:\n  - the emailer is disabled and the instance is open to registrations\n  - webtorrent and hls are disabled with transcoding enabled - you need at least one enabled\n',
          'x-summary': 'field inconsistencies',
        },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Set instance runtime configuration',
      tags: ['Config'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/config/custom',
    describeRoute({
      operationId: 'delCustomConfig',
      responses: { '200': { description: 'successful operation' } },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Delete instance runtime configuration',
      tags: ['Config'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/custom-pages/homepage/instance',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomHomepageSchema) } },
          description: 'successful operation',
        },
        '404': { description: 'No homepage set' },
      },
      summary: 'Get instance custom homepage',
      tags: ['Homepage'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/custom-pages/homepage/instance',
    describeRoute({
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Set instance custom homepage',
      tags: ['Homepage'],
    }),
    validator(
      'json',
      z.object({
        content: z
          .string()
          .meta({ description: 'content of the homepage, that will be injected in the client' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/jobs/pause',
    describeRoute({
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Pause job queue',
      tags: ['Job'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/jobs/resume',
    describeRoute({
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Resume job queue',
      tags: ['Job'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/jobs/:state',
    describeRoute({
      operationId: 'getJobs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(JobSchema).max(100).exactOptional(),
                  total: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'List instance jobs',
      tags: ['Job'],
    }),
    validator(
      'param',
      z.object({ state: z.enum(['', 'active', 'completed', 'failed', 'waiting', 'delayed']) }),
    ),
    validator(
      'query',
      z.object({
        jobType: z
          .enum([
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
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/metrics/playback',
    describeRoute({
      description: 'These metrics are exposed by OpenTelemetry metrics exporter if enabled.',
      responses: { '204': { description: 'successful operation' } },
      summary: 'Create playback metrics',
      tags: ['Stats'],
    }),
    validator('json', PlaybackMetricCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/oauth-clients/local',
    describeRoute({
      description:
        'You need to retrieve a client id and secret before [logging in](#operation/getOAuthToken).',
      operationId: 'getOAuthClient',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OAuthClientSchema) } },
          description: 'successful operation',
          links: {
            UseOAuthClientToLogin: {
              operationId: 'getOAuthToken',
              parameters: {
                client_id: '$response.body#/client_id',
                client_secret: '$response.body#/client_secret',
              },
            },
          },
        },
      },
      summary: 'Login prerequisite',
      tags: ['Session'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins',
    describeRoute({
      operationId: 'getPlugins',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PluginResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'List plugins',
      tags: ['Plugins'],
    }),
    validator(
      'query',
      z.object({
        pluginType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        uninstalled: z.stringbool().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/available',
    describeRoute({
      operationId: 'getAvailablePlugins',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PluginResponseSchema) } },
          description: 'successful operation',
        },
        '503': { description: 'plugin index unavailable' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'List available plugins',
      tags: ['Plugins'],
    }),
    validator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        pluginType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        currentPeerTubeEngine: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plugins/install',
    describeRoute({
      operationId: 'addPlugin',
      responses: {
        '204': { description: 'successful operation' },
        '400': { description: 'should have either `npmName` or `path` set' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Install a plugin',
      tags: ['Plugins'],
    }),
    validator(
      'json',
      z.xor([
        z.strictObject({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
        z.strictObject({ path: z.string() }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plugins/uninstall',
    describeRoute({
      operationId: 'uninstallPlugin',
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'existing plugin not found' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Uninstall a plugin',
      tags: ['Plugins'],
    }),
    validator(
      'json',
      z.object({
        npmName: z
          .string()
          .meta({
            description: 'name of the plugin/theme in its package.json',
            examples: ['peertube-plugin-auth-ldap'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plugins/update',
    describeRoute({
      operationId: 'updatePlugin',
      responses: {
        '204': { description: 'successful operation' },
        '400': { description: 'should have either `npmName` or `path` set' },
        '404': { description: 'existing plugin not found' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Update a plugin',
      tags: ['Plugins'],
    }),
    validator(
      'json',
      z.xor([
        z.strictObject({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
        z.strictObject({ path: z.string() }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/:npmName',
    describeRoute({
      operationId: 'getPlugin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PluginSchema) } },
          description: 'successful operation',
        },
        '404': { description: 'plugin not found' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Get a plugin',
      tags: ['Plugins'],
    }),
    validator(
      'param',
      z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/:npmName/public-settings',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.any()) } },
          description: 'successful operation',
        },
        '404': { description: 'plugin not found' },
      },
      summary: "Get a plugin's public settings",
      tags: ['Plugins'],
    }),
    validator(
      'param',
      z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/:npmName/registered-settings',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.any()) } },
          description: 'successful operation',
        },
        '404': { description: 'plugin not found' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: "Get a plugin's registered settings",
      tags: ['Plugins'],
    }),
    validator(
      'param',
      z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/plugins/:npmName/settings',
    describeRoute({
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'plugin not found' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: "Set a plugin's settings",
      tags: ['Plugins'],
    }),
    validator(
      'param',
      z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
    ),
    validator('json', z.object({ settings: z.any().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search/video-channels',
    describeRoute({
      operationId: 'searchChannels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoChannelListSchema) } },
          description: 'successful operation',
        },
        '500': { description: 'search index unavailable' },
      },
      summary: 'Search channels',
      tags: ['Search'],
    }),
    validator(
      'query',
      z.object({
        search: z.string(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        searchTarget: z.enum(['local', 'search-index']).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search/video-playlists',
    describeRoute({
      operationId: 'searchPlaylists',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(VideoPlaylistSchema).exactOptional(),
                  total: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
        '500': { description: 'search index unavailable' },
      },
      summary: 'Search playlists',
      tags: ['Search'],
    }),
    validator(
      'query',
      z.object({
        search: z.string(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        searchTarget: z.enum(['local', 'search-index']).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search/videos',
    describeRoute({
      operationId: 'searchVideos',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
          description: 'successful operation',
        },
        '500': { description: 'search index unavailable' },
      },
      summary: 'Search videos',
      tags: ['Search'],
    }),
    validator(
      'query',
      z.object({
        search: z.string(),
        categoryOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'category id of the video (see [/videos/categories](#operation/getCategories))',
                examples: [15],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'category id of the video (see [/videos/categories](#operation/getCategories))',
                    examples: [15],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        isLive: z.stringbool().exactOptional(),
        tagsOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).max(5),
            ),
          ])
          .exactOptional(),
        tagsAllOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        licenceOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'licence id of the video (see [/videos/licences](#operation/getLicences))',
                examples: [2],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'licence id of the video (see [/videos/licences](#operation/getLicences))',
                    examples: [2],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        languageOneOf: z
          .union([
            VideoLanguageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoLanguageSetSchema),
            ),
          ])
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
          )
          .exactOptional(),
        privacyOneOf: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          })
          .exactOptional(),
        uuids: z.any().exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebtorrentFiles: z.stringbool().exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        searchTarget: z.enum(['local', 'search-index']).exactOptional(),
        sort: z
          .enum(['name', '-duration', '-createdAt', '-publishedAt', '-views', '-likes', '-match'])
          .exactOptional(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        originallyPublishedStartDate: z.iso.datetime({ offset: true }).exactOptional(),
        originallyPublishedEndDate: z.iso.datetime({ offset: true }).exactOptional(),
        durationMin: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        durationMax: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/audit-logs',
    describeRoute({
      operationId: 'getInstanceAuditLogs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Get instance audit logs',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/blocklist/accounts',
    describeRoute({
      responses: { '200': { description: 'successful operation' } },
      security: [{ OAuth2: ['admin'] }],
      summary: 'List account blocks',
      tags: ['Account Blocks'],
    }),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/blocklist/accounts',
    describeRoute({
      responses: {
        '200': { description: 'successful operation' },
        '409': { description: 'self-blocking forbidden' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Block an account',
      tags: ['Account Blocks'],
    }),
    validator(
      'json',
      z.object({
        accountName: z
          .string()
          .meta({
            description: 'account to block, in the form `username@domain`',
            examples: ['chocobozzz@example.org'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/server/blocklist/accounts/:accountName',
    describeRoute({
      responses: {
        '201': { description: 'successful operation' },
        '404': { description: 'account or account block does not exist' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Unblock an account by its handle',
      tags: ['Account Blocks'],
    }),
    validator('param', z.object({ accountName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/blocklist/servers',
    describeRoute({
      responses: { '200': { description: 'successful operation' } },
      security: [{ OAuth2: ['admin'] }],
      summary: 'List server blocks',
      tags: ['Server Blocks'],
    }),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/blocklist/servers',
    describeRoute({
      responses: {
        '204': { description: 'successful operation' },
        '409': { description: 'self-blocking forbidden' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Block a server',
      tags: ['Server Blocks'],
    }),
    validator(
      'json',
      z.object({ host: z.hostname().meta({ description: 'server domain to block' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/server/blocklist/servers/:host',
    describeRoute({
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'account block does not exist' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Unblock a server by its domain',
      tags: ['Server Blocks'],
    }),
    validator('param', z.object({ host: z.hostname() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/followers',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(FollowSchema).exactOptional(),
                  total: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'List instances following the server',
      tags: ['Instance Follows'],
    }),
    validator(
      'query',
      z.object({
        state: z.enum(['pending', 'accepted']).exactOptional(),
        actorType: z
          .enum(['Person', 'Application', 'Group', 'Service', 'Organization'])
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/server/followers/:nameWithHost',
    describeRoute({
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'follower not found' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Remove or reject a follower to your server',
      tags: ['Instance Follows'],
    }),
    validator('param', z.object({ nameWithHost: z.email() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/followers/:nameWithHost/accept',
    describeRoute({
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'follower not found' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Accept a pending follower to your server',
      tags: ['Instance Follows'],
    }),
    validator('param', z.object({ nameWithHost: z.email() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/followers/:nameWithHost/reject',
    describeRoute({
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'follower not found' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Reject a pending follower to your server',
      tags: ['Instance Follows'],
    }),
    validator('param', z.object({ nameWithHost: z.email() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/following',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(FollowSchema).exactOptional(),
                  total: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'List instances followed by the server',
      tags: ['Instance Follows'],
    }),
    validator(
      'query',
      z.object({
        state: z.enum(['pending', 'accepted']).exactOptional(),
        actorType: z
          .enum(['Person', 'Application', 'Group', 'Service', 'Organization'])
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/following',
    describeRoute({
      responses: {
        '204': { description: 'successful operation' },
        '500': { description: 'cannot follow a non-HTTPS server' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Follow a list of actors (PeerTube instance, channel or account)',
      tags: ['Instance Follows'],
    }),
    validator(
      'json',
      z.object({
        handles: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        hosts: z
          .array(z.hostname())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/server/following/:hostOrHandle',
    describeRoute({
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'host or handle not found' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Unfollow an actor (PeerTube instance, channel or account)',
      tags: ['Instance Follows'],
    }),
    validator('param', z.object({ hostOrHandle: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/logs',
    describeRoute({
      operationId: 'getInstanceLogs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Get instance logs',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/logs/client',
    describeRoute({
      operationId: 'sendClientLog',
      responses: { '204': { description: 'successful operation' } },
      summary: 'Send client log',
      tags: ['Logs'],
    }),
    validator('json', SendClientLogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/redundancy/videos',
    describeRoute({
      operationId: 'getMirroredVideos',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(VideoRedundancySchema)) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'List videos being mirrored',
      tags: ['Video Mirroring'],
    }),
    validator(
      'query',
      z.object({
        target: z.enum(['my-videos', 'remote-videos']),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.literal('name').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/redundancy/videos',
    describeRoute({
      operationId: 'putMirroredVideo',
      responses: {
        '204': { description: 'successful operation' },
        '400': { description: 'cannot mirror a local video' },
        '404': { description: 'video does not exist' },
        '409': { description: 'video is already mirrored' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Mirror a video',
      tags: ['Video Mirroring'],
    }),
    validator('json', z.object({ videoId: z.unknown() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/server/redundancy/videos/:redundancyId',
    describeRoute({
      operationId: 'delMirroredVideo',
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'video redundancy not found' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Delete a mirror done on a video',
      tags: ['Video Mirroring'],
    }),
    validator('param', z.object({ redundancyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/server/redundancy/:host',
    describeRoute({
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'server is not already known' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Update a server redundancy policy',
      tags: ['Instance Redundancy'],
    }),
    validator('param', z.object({ host: z.hostname() })),
    validator(
      'json',
      z.object({
        redundancyAllowed: z
          .boolean()
          .meta({ description: "allow mirroring of the host's local videos" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/stats',
    describeRoute({
      description: 'Get instance public statistics. This endpoint is cached.',
      operationId: 'getInstanceStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerStatsSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Get instance stats',
      tags: ['Stats'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users',
    describeRoute({
      operationId: 'getUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UserSchema)) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'List users',
      tags: ['Users'],
    }),
    validator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        blocked: z.stringbool().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.enum(['-id', '-username', '-createdAt']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users',
    describeRoute({
      operationId: 'addUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AddUserResponseSchema) } },
          description: 'user created',
          links: {
            DelUser: { operationId: 'delUser', parameters: { id: '$response.body#/user/id' } },
            GetUser: { operationId: 'getUser', parameters: { id: '$response.body#/user/id' } },
            PutUser: { operationId: 'putUser', parameters: { id: '$response.body#/user/id' } },
          },
        },
        '403': { description: 'insufficient authority to create an admin or moderator' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Create a user',
      tags: ['Users'],
    }),
    validator('json', AddUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/ask-send-verify-email',
    describeRoute({
      operationId: 'resendEmailToVerifyUser',
      responses: { '204': { description: 'successful operation' } },
      summary: 'Resend user verification link',
      tags: ['Users', 'Register'],
    }),
    validator('json', z.object({ email: z.string().meta({ description: 'User email' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me',
    describeRoute({
      operationId: 'getUserInfo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UserSchema)) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'Get my user information',
      tags: ['My User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/users/me',
    describeRoute({
      operationId: 'putUserInfo',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: ['user'] }],
      summary: 'Update my user information',
      tags: ['My User'],
    }),
    validator('json', UpdateMeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/abuses',
    describeRoute({
      operationId: 'getMyAbuses',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(AbuseSchema).exactOptional(),
                  total: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'List my abuses',
      tags: ['Abuses', 'My User'],
    }),
    validator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({ description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)' })
          .exactOptional(),
        sort: z.enum(['-id', '-createdAt', '-state']).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/me/avatar',
    describeRoute({
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Delete my avatar',
      tags: ['My User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/me/avatar/pick',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ avatars: z.array(ActorImageSchema).exactOptional() })),
            },
          },
          description: 'successful operation',
        },
        '413': {
          description: 'image file too large',
          headers: {
            'X-File-Maximum-Size': {
              description: 'Maximum file size for the avatar',
              schema: { format: 'Nginx size', type: 'string' },
            },
          },
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Update my user avatar',
      tags: ['My User'],
    }),
    validator(
      'form',
      z.object({
        avatarfile: z.file().meta({ description: 'The file to upload' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/history/videos',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'List watched videos history',
      tags: ['My History'],
    }),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/me/history/videos/remove',
    describeRoute({
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Clear video history',
      tags: ['My History'],
    }),
    validator(
      'form',
      z.object({
        beforeDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'history before this date will be deleted' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/me/history/videos/:videoId',
    describeRoute({
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Delete history element',
      tags: ['My History'],
    }),
    validator(
      'param',
      z.object({
        videoId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/users/me/notification-settings',
    describeRoute({
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Update my notification settings',
      tags: ['My Notifications'],
    }),
    validator(
      'json',
      z.object({
        abuseAsModerator: NotificationSettingValueSchema.exactOptional(),
        autoInstanceFollowing: NotificationSettingValueSchema.exactOptional(),
        blacklistOnMyVideo: NotificationSettingValueSchema.exactOptional(),
        commentMention: NotificationSettingValueSchema.exactOptional(),
        myVideoImportFinished: NotificationSettingValueSchema.exactOptional(),
        myVideoPublished: NotificationSettingValueSchema.exactOptional(),
        newCommentOnMyVideo: NotificationSettingValueSchema.exactOptional(),
        newFollow: NotificationSettingValueSchema.exactOptional(),
        newInstanceFollower: NotificationSettingValueSchema.exactOptional(),
        newUserRegistration: NotificationSettingValueSchema.exactOptional(),
        newVideoFromSubscription: NotificationSettingValueSchema.exactOptional(),
        videoAutoBlacklistAsModerator: NotificationSettingValueSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/notifications',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationListResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'List my notifications',
      tags: ['My Notifications'],
    }),
    validator(
      'query',
      z.object({
        unread: z.stringbool().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/me/notifications/read',
    describeRoute({
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Mark notifications as read by their id',
      tags: ['My Notifications'],
    }),
    validator(
      'json',
      z.object({
        ids: z.array(z.int()).meta({ description: 'ids of the notifications to mark as read' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/me/notifications/read-all',
    describeRoute({
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Mark all my notification as read',
      tags: ['My Notifications'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/subscriptions',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoChannelListSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'Get my user subscriptions',
      tags: ['My Subscriptions'],
    }),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/me/subscriptions',
    describeRoute({
      responses: { '200': { description: 'successful operation' } },
      security: [{ OAuth2: ['user'] }],
      summary: 'Add subscription to my user',
      tags: ['My Subscriptions'],
    }),
    validator(
      'json',
      z.object({ uri: z.url().meta({ description: 'uri of the video channels to subscribe to' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/subscriptions/exist',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'Get if subscriptions exist for my user',
      tags: ['My Subscriptions'],
    }),
    validator(
      'query',
      z.object({
        uris: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.url()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/subscriptions/videos',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'List videos of subscriptions of my user',
      tags: ['My Subscriptions', 'Videos'],
    }),
    validator(
      'query',
      z.object({
        categoryOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'category id of the video (see [/videos/categories](#operation/getCategories))',
                examples: [15],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'category id of the video (see [/videos/categories](#operation/getCategories))',
                    examples: [15],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        isLive: z.stringbool().exactOptional(),
        tagsOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).max(5),
            ),
          ])
          .exactOptional(),
        tagsAllOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        licenceOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'licence id of the video (see [/videos/licences](#operation/getLicences))',
                examples: [2],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'licence id of the video (see [/videos/licences](#operation/getLicences))',
                    examples: [2],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        languageOneOf: z
          .union([
            VideoLanguageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoLanguageSetSchema),
            ),
          ])
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
          )
          .exactOptional(),
        privacyOneOf: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          })
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebtorrentFiles: z.stringbool().exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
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
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/subscriptions/:subscriptionHandle',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoChannelSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'Get subscription of my user',
      tags: ['My Subscriptions'],
    }),
    validator(
      'param',
      z.object({
        subscriptionHandle: z
          .string()
          .meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/me/subscriptions/:subscriptionHandle',
    describeRoute({
      responses: { '200': { description: 'successful operation' } },
      security: [{ OAuth2: ['user'] }],
      summary: 'Delete subscription of my user',
      tags: ['My Subscriptions'],
    }),
    validator(
      'param',
      z.object({
        subscriptionHandle: z
          .string()
          .meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/video-playlists/videos-exist',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  videoId: z
                    .array(
                      z.object({
                        playlistElementId: z.int().exactOptional(),
                        playlistId: z.int().exactOptional(),
                        startTimestamp: z.int().exactOptional(),
                        stopTimestamp: z.int().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Check video exists in my playlists',
      tags: ['Video Playlists'],
    }),
    validator(
      'query',
      z.object({
        videoIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ examples: [42] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/video-quota-used',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  videoQuotaUsed: z
                    .number()
                    .meta({
                      description: 'The user video quota used so far in bytes',
                      examples: [16810141515],
                    })
                    .exactOptional(),
                  videoQuotaUsedDaily: z
                    .number()
                    .meta({
                      description: 'The user video quota used today in bytes',
                      examples: [1681014151],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'Get my user used quota',
      tags: ['My User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/videos',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'Get videos of my user',
      tags: ['My User', 'Videos'],
    }),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/videos/imports',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoImportsListSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'Get video imports of my user',
      tags: ['Videos', 'My User'],
    }),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        targetUrl: z.string().exactOptional(),
        videoChannelSyncId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/videos/:videoId/rating',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetMeVideoRatingSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get rate of my user for a video',
      tags: ['My User', 'Video Rates'],
    }),
    validator(
      'param',
      z.object({
        videoId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/register',
    describeRoute({
      description: 'Signup has to be enabled and signup approval is not required',
      operationId: 'registerUser',
      responses: {
        '204': { description: 'successful operation' },
        '400': { description: 'request error' },
        '403': {
          description:
            'user registration is not enabled, user limit is reached, registration is not allowed for the ip, requires approval or blocked by a plugin',
        },
        '409': { description: 'a user with this username, channel name or email already exists' },
      },
      summary: 'Register a user',
      tags: ['Register'],
    }),
    validator('json', RegisterUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/registrations',
    describeRoute({
      operationId: 'listRegistrations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(UserRegistrationSchema).exactOptional(),
                  total: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['admin', 'moderator'] }],
      summary: 'List registrations',
      tags: ['Register'],
    }),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.enum(['-createdAt', 'createdAt', 'state', '-state']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/registrations/ask-send-verify-email',
    describeRoute({
      operationId: 'resendEmailToVerifyRegistration',
      responses: { '204': { description: 'successful operation' } },
      summary: 'Resend verification link to registration email',
      tags: ['Register'],
    }),
    validator('json', z.object({ email: z.string().meta({ description: 'Registration email' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/registrations/request',
    describeRoute({
      description: 'Signup has to be enabled and require approval on the instance',
      operationId: 'requestRegistration',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserRegistrationSchema) } },
          description: 'successful operation',
        },
        '400': { description: 'request error or signup approval is not enabled on the instance' },
        '403': {
          description:
            'user registration is not enabled, user limit is reached, registration is not allowed for the ip or blocked by a plugin',
        },
        '409': {
          description:
            'a user or registration with this username, channel name or email already exists',
        },
      },
      summary: 'Request registration',
      tags: ['Register'],
    }),
    validator('json', UserRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/registrations/:registrationId',
    describeRoute({
      description:
        'Delete the registration entry. It will not remove the user associated with this registration (if any)',
      operationId: 'deleteRegistration',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: ['admin', 'moderator'] }],
      summary: 'Delete registration',
      tags: ['Register'],
    }),
    validator(
      'param',
      z.object({
        registrationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/registrations/:registrationId/accept',
    describeRoute({
      operationId: 'acceptRegistration',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: ['admin', 'moderator'] }],
      summary: 'Accept registration',
      tags: ['Register'],
    }),
    validator(
      'param',
      z.object({
        registrationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator('json', UserRegistrationAcceptOrRejectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/registrations/:registrationId/reject',
    describeRoute({
      operationId: 'rejectRegistration',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: ['admin', 'moderator'] }],
      summary: 'Reject registration',
      tags: ['Register'],
    }),
    validator(
      'param',
      z.object({
        registrationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator('json', UserRegistrationAcceptOrRejectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/registrations/:registrationId/verify-email',
    describeRoute({
      description:
        'Following a user registration request, the user will receive an email asking to click a link\ncontaining a secret.\n',
      operationId: 'verifyRegistrationEmail',
      responses: {
        '204': { description: 'successful operation' },
        '403': { description: 'invalid verification string' },
        '404': { description: 'registration not found' },
      },
      summary: 'Verify a registration email',
      tags: ['Register'],
    }),
    validator(
      'param',
      z.object({
        registrationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator('json', z.object({ verificationString: z.url() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/revoke-token',
    describeRoute({
      description:
        'Revokes your access token and its associated refresh token, destroying your current session.',
      operationId: 'revokeOAuthToken',
      responses: { '200': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Logout',
      tags: ['Session'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/token',
    describeRoute({
      description:
        'With your [client id and secret](#operation/getOAuthClient), you can retrieve an access and refresh tokens.',
      operationId: 'getOAuthToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  access_token: z
                    .string()
                    .meta({
                      description: 'valid for 1 day',
                      examples: ['90286a0bdf0f7315d9d3fe8dabf9e1d2be9c97d0'],
                    })
                    .exactOptional(),
                  expires_in: z
                    .int()
                    .min(0)
                    .meta({ examples: [14399] })
                    .exactOptional(),
                  refresh_token: z
                    .string()
                    .meta({
                      description: 'valid for 2 weeks',
                      examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'],
                    })
                    .exactOptional(),
                  refresh_token_expires_in: z
                    .int()
                    .min(0)
                    .meta({ examples: [1209600] })
                    .exactOptional(),
                  token_type: z
                    .string()
                    .meta({ examples: ['Bearer'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': {
          description:
            'Disambiguate via `type`:\n- `invalid_client` for an unmatched `client_id`\n- `invalid_grant` for unmatched credentials\n',
          'x-summary': 'client or credentials are invalid',
        },
        '401': {
          description:
            'Disambiguate via `type`:\n- default value for a regular authentication failure\n- `invalid_token` for an expired token\n',
          'x-summary': 'token expired',
        },
      },
      summary: 'Login',
      tags: ['Session'],
    }),
    validator(
      'form',
      z.union([
        z.intersection(OAuthTokenPasswordSchema, z.object({ grant_type: z.literal('password') })),
        z.intersection(
          OAuthTokenRefreshTokenSchema,
          z.object({ grant_type: z.literal('refresh_token') }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:id',
    describeRoute({
      operationId: 'getUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.xor([UserSchema, UserWithStatsSchema])) },
          },
          description:
            "As an admin/moderator, you can request a response augmented with statistics about the user's\nmoderation relations and videos usage, by using the `withStats` parameter.\n",
          'x-summary': 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get a user',
      tags: ['Users'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator('query', z.object({ withStats: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/users/:id',
    describeRoute({
      operationId: 'putUser',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Update a user',
      tags: ['Users'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator('json', UpdateUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:id',
    describeRoute({
      operationId: 'delUser',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Delete a user',
      tags: ['Users'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:id/two-factor/confirm-request',
    describeRoute({
      description: 'Confirm a two factor authentication request',
      operationId: 'confirmTwoFactorRequest',
      responses: {
        '204': { description: 'successful operation' },
        '403': { description: 'invalid request token or OTP token' },
        '404': { description: 'user not found' },
      },
      summary: 'Confirm two factor auth',
      tags: ['Users'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator(
      'json',
      z.object({
        otpToken: z.string().meta({ description: 'OTP token generated by the app' }),
        requestToken: z.string().meta({ description: 'Token to identify the two factor request' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:id/two-factor/disable',
    describeRoute({
      description: 'Disable two factor authentication of a user',
      operationId: 'disableTwoFactor',
      responses: {
        '204': { description: 'successful operation' },
        '403': { description: 'invalid password' },
        '404': { description: 'user not found' },
      },
      summary: 'Disable two factor auth',
      tags: ['Users'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator(
      'json',
      z.object({
        currentPassword: z
          .string()
          .meta({ description: 'Password of the currently authenticated user' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:id/two-factor/request',
    describeRoute({
      description: 'Request two factor authentication for a user',
      operationId: 'requestTwoFactor',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(RequestTwoFactorResponseSchema)) },
          },
          description: 'successful operation',
        },
        '403': { description: 'invalid password' },
        '404': { description: 'user not found' },
      },
      summary: 'Request two factor auth',
      tags: ['Users'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator(
      'json',
      z.object({
        currentPassword: z
          .string()
          .meta({ description: 'Password of the currently authenticated user' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:id/verify-email',
    describeRoute({
      description:
        'Following a user registration, the new user will receive an email asking to click a link\ncontaining a secret.\nThis endpoint can also be used to verify a new email set in the user account.\n',
      operationId: 'verifyUser',
      responses: {
        '204': { description: 'successful operation' },
        '403': { description: 'invalid verification string' },
        '404': { description: 'user not found' },
      },
      summary: 'Verify a user',
      tags: ['Users', 'Register'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator(
      'json',
      z.object({ isPendingEmail: z.boolean().exactOptional(), verificationString: z.url() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channel-syncs',
    describeRoute({
      operationId: 'addVideoChannelSync',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ videoChannelSync: VideoChannelSyncSchema.exactOptional() }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Create a synchronization for a video channel',
      tags: ['Channels Sync'],
    }),
    validator('json', VideoChannelSyncCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/video-channel-syncs/:channelSyncId',
    describeRoute({
      operationId: 'delVideoChannelSync',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Delete a video channel synchronization',
      tags: ['Channels Sync'],
    }),
    validator(
      'param',
      z.object({
        channelSyncId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channel-syncs/:channelSyncId/sync',
    describeRoute({
      operationId: 'triggerVideoChannelSync',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary:
        'Triggers the channel synchronization job, fetching all the videos from the remote channel',
      tags: ['Channels Sync'],
    }),
    validator(
      'param',
      z.object({
        channelSyncId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels',
    describeRoute({
      operationId: 'getVideoChannels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoChannelListSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'List video channels',
      tags: ['Video Channels'],
    }),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channels',
    describeRoute({
      operationId: 'addVideoChannel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  videoChannel: z.object({ id: IdSchema.exactOptional() }).exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Create a video channel',
      tags: ['Video Channels'],
    }),
    validator('json', VideoChannelCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels/:channelHandle',
    describeRoute({
      operationId: 'getVideoChannel',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoChannelSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Get a video channel',
      tags: ['Video Channels'],
    }),
    validator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/video-channels/:channelHandle',
    describeRoute({
      operationId: 'putVideoChannel',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Update a video channel',
      tags: ['Video Channels'],
    }),
    validator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    validator('json', VideoChannelUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/video-channels/:channelHandle',
    describeRoute({
      operationId: 'delVideoChannel',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Delete a video channel',
      tags: ['Video Channels'],
    }),
    validator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/video-channels/:channelHandle/avatar',
    describeRoute({
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Delete channel avatar',
      tags: ['Video Channels'],
    }),
    validator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channels/:channelHandle/avatar/pick',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ avatars: z.array(ActorImageSchema).exactOptional() })),
            },
          },
          description: 'successful operation',
        },
        '413': {
          description: 'image file too large',
          headers: {
            'X-File-Maximum-Size': {
              description: 'Maximum file size for the avatar',
              schema: { format: 'Nginx size', type: 'string' },
            },
          },
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Update channel avatar',
      tags: ['Video Channels'],
    }),
    validator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    validator(
      'form',
      z.object({
        avatarfile: z.file().meta({ description: 'The file to upload.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/video-channels/:channelHandle/banner',
    describeRoute({
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Delete channel banner',
      tags: ['Video Channels'],
    }),
    validator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channels/:channelHandle/banner/pick',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ banners: z.array(ActorImageSchema).exactOptional() })),
            },
          },
          description: 'successful operation',
        },
        '413': {
          description: 'image file too large',
          headers: {
            'X-File-Maximum-Size': {
              description: 'Maximum file size for the banner',
              schema: { format: 'Nginx size', type: 'string' },
            },
          },
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Update channel banner',
      tags: ['Video Channels'],
    }),
    validator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    validator(
      'form',
      z.object({
        bannerfile: z.file().meta({ description: 'The file to upload.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels/:channelHandle/followers',
    describeRoute({
      operationId: 'getVideoChannelFollowers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(FollowSchema).exactOptional(),
                  total: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'List followers of a video channel',
      tags: ['Video Channels'],
    }),
    validator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.literal('createdAt').exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channels/:channelHandle/import-videos',
    describeRoute({
      description: 'Import a remote channel/playlist videos into a channel',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Import videos in channel',
      tags: ['Video Channels', 'Channels Sync'],
    }),
    validator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    validator('json', ImportVideosInChannelCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels/:channelHandle/video-playlists',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(VideoPlaylistSchema).exactOptional(),
                  total: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'List playlists of a channel',
      tags: ['Video Playlists', 'Video Channels'],
    }),
    validator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        playlistType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2)]),
          )
          .meta({ description: 'The video playlist type (Regular = `1`, Watch Later = `2`)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels/:channelHandle/videos',
    describeRoute({
      operationId: 'getVideoChannelVideos',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'List videos of a video channel',
      tags: ['Video', 'Video Channels'],
    }),
    validator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        categoryOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'category id of the video (see [/videos/categories](#operation/getCategories))',
                examples: [15],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'category id of the video (see [/videos/categories](#operation/getCategories))',
                    examples: [15],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        isLive: z.stringbool().exactOptional(),
        tagsOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).max(5),
            ),
          ])
          .exactOptional(),
        tagsAllOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        licenceOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'licence id of the video (see [/videos/licences](#operation/getLicences))',
                examples: [2],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'licence id of the video (see [/videos/licences](#operation/getLicences))',
                    examples: [2],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        languageOneOf: z
          .union([
            VideoLanguageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoLanguageSetSchema),
            ),
          ])
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
          )
          .exactOptional(),
        privacyOneOf: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          })
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebtorrentFiles: z.stringbool().exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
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
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-playlists',
    describeRoute({
      operationId: 'getPlaylists',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(VideoPlaylistSchema).exactOptional(),
                  total: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'List video playlists',
      tags: ['Video Playlists'],
    }),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        playlistType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2)]),
          )
          .meta({ description: 'The video playlist type (Regular = `1`, Watch Later = `2`)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-playlists',
    describeRoute({
      description: 'If the video playlist is set as public, `videoChannelId` is mandatory.',
      operationId: 'addPlaylist',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  videoPlaylist: z
                    .object({
                      id: IdSchema.exactOptional(),
                      shortUUID: z.unknown().exactOptional(),
                      uuid: UUIDv4Schema.exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Create a video playlist',
      tags: ['Video Playlists'],
    }),
    validator(
      'form',
      z.object({
        description: z
          .string()
          .min(3)
          .max(1000)
          .meta({ description: 'Video playlist description' })
          .exactOptional(),
        displayName: z
          .string()
          .min(1)
          .max(120)
          .meta({ description: 'Video playlist display name' }),
        privacy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({ description: 'Video playlist privacy policy (see [/video-playlists/privacies])' })
          .exactOptional(),
        thumbnailfile: z
          .file()
          .meta({ description: 'Video playlist thumbnail file' })
          .exactOptional(),
        videoChannelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] })
          .meta({ description: 'Video channel in which the playlist will be published' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-playlists/privacies',
    describeRoute({
      operationId: 'getPlaylistPrivacyPolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/api/v1/video-playlists/privacies',
                },
              },
              schema: resolver(z.array(z.string())),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'List available playlist privacy policies',
      tags: ['Video Playlists'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-playlists/:playlistId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoPlaylistSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Get a video playlist',
      tags: ['Video Playlists'],
    }),
    validator(
      'param',
      z.object({
        playlistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/video-playlists/:playlistId',
    describeRoute({
      description:
        'If the video playlist is set as public, the playlist must have a assigned channel.',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Update a video playlist',
      tags: ['Video Playlists'],
    }),
    validator(
      'param',
      z.object({
        playlistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator(
      'form',
      z.object({
        description: z.string().meta({ description: 'Video playlist description' }).exactOptional(),
        displayName: z
          .string()
          .min(1)
          .max(120)
          .meta({ description: 'Video playlist display name' })
          .exactOptional(),
        privacy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({ description: 'Video playlist privacy policy (see [/video-playlists/privacies])' })
          .exactOptional(),
        thumbnailfile: z
          .file()
          .meta({ description: 'Video playlist thumbnail file' })
          .exactOptional(),
        videoChannelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] })
          .meta({ description: 'Video channel in which the playlist will be published' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/video-playlists/:playlistId',
    describeRoute({
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Delete a video playlist',
      tags: ['Video Playlists'],
    }),
    validator(
      'param',
      z.object({
        playlistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-playlists/:playlistId/videos',
    describeRoute({
      operationId: 'getVideoPlaylistVideos',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'List videos of a playlist',
      tags: ['Videos', 'Video Playlists'],
    }),
    validator(
      'param',
      z.object({
        playlistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-playlists/:playlistId/videos',
    describeRoute({
      operationId: 'addVideoPlaylistVideo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  videoPlaylistElement: z
                    .object({
                      id: z
                        .int()
                        .meta({ examples: [2] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Add a video in a playlist',
      tags: ['Videos', 'Video Playlists'],
    }),
    validator(
      'param',
      z.object({
        playlistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator(
      'json',
      z.object({
        startTimestamp: z
          .int()
          .meta({ description: 'Start the video at this specific timestamp' })
          .exactOptional(),
        stopTimestamp: z
          .int()
          .meta({ description: 'Stop the video at this specific timestamp' })
          .exactOptional(),
        videoId: z
          .xor([z.unknown(), z.unknown()])
          .meta({ description: 'Video to add in the playlist' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-playlists/:playlistId/videos/reorder',
    describeRoute({
      operationId: 'reorderVideoPlaylist',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Reorder a playlist',
      tags: ['Video Playlists'],
    }),
    validator(
      'param',
      z.object({
        playlistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator(
      'json',
      z.object({
        insertAfterPosition: z
          .int()
          .min(0)
          .meta({
            description:
              'New position for the block to reorder, to add the block before the first element',
          }),
        reorderLength: z
          .int()
          .min(1)
          .meta({ description: 'How many element from `startPosition` to reorder' })
          .exactOptional(),
        startPosition: z
          .int()
          .min(1)
          .meta({ description: 'Start position of the element to reorder' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/video-playlists/:playlistId/videos/:playlistElementId',
    describeRoute({
      operationId: 'putVideoPlaylistVideo',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Update a playlist element',
      tags: ['Video Playlists'],
    }),
    validator(
      'param',
      z.object({
        playlistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        playlistElementId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator(
      'json',
      z.object({
        startTimestamp: z
          .int()
          .meta({ description: 'Start the video at this specific timestamp' })
          .exactOptional(),
        stopTimestamp: z
          .int()
          .meta({ description: 'Stop the video at this specific timestamp' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/video-playlists/:playlistId/videos/:playlistElementId',
    describeRoute({
      operationId: 'delVideoPlaylistVideo',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Delete an element from a playlist',
      tags: ['Video Playlists'],
    }),
    validator(
      'param',
      z.object({
        playlistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        playlistElementId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos',
    describeRoute({
      operationId: 'getVideos',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'List videos',
      tags: ['Video'],
    }),
    validator(
      'query',
      z.object({
        categoryOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'category id of the video (see [/videos/categories](#operation/getCategories))',
                examples: [15],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'category id of the video (see [/videos/categories](#operation/getCategories))',
                    examples: [15],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        isLive: z.stringbool().exactOptional(),
        tagsOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).max(5),
            ),
          ])
          .exactOptional(),
        tagsAllOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        licenceOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'licence id of the video (see [/videos/licences](#operation/getLicences))',
                examples: [2],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'licence id of the video (see [/videos/licences](#operation/getLicences))',
                    examples: [2],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        languageOneOf: z
          .union([
            VideoLanguageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoLanguageSetSchema),
            ),
          ])
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
          )
          .exactOptional(),
        privacyOneOf: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          })
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebtorrentFiles: z.stringbool().exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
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
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/blacklist',
    describeRoute({
      operationId: 'getVideoBlocks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(VideoBlacklistSchema).exactOptional(),
                  total: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['admin', 'moderator'] }],
      summary: 'List video blocks',
      tags: ['Video Blocks'],
    }),
    validator(
      'query',
      z.object({
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2)]),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .enum([
            '-id',
            'name',
            '-duration',
            '-views',
            '-likes',
            '-dislikes',
            '-uuid',
            '-createdAt',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/categories',
    describeRoute({
      operationId: 'getCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/api/v1/videos/categories' },
              },
              schema: resolver(z.array(z.string())),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'List available video categories',
      tags: ['Video'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/imports',
    describeRoute({
      description:
        'Import a torrent or magnetURI or HTTP resource (if enabled by the instance administrator)',
      operationId: 'importVideo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoUploadResponseSchema) } },
          description: 'successful operation',
        },
        '400': { description: '`magnetUri` or `targetUrl` or a torrent file missing' },
        '403': { description: "video didn't pass pre-import filter" },
        '409': { description: 'HTTP or Torrent/magnetURI import not enabled' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Import a video',
      tags: ['Video Imports', 'Video Upload'],
    }),
    validator(
      'form',
      z.intersection(
        z.union([
          z.object({ targetUrl: z.unknown() }),
          z.object({ magnetUri: z.unknown() }),
          z.object({ torrentfile: z.unknown() }),
        ]),
        z.object({
          category: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'category id of the video (see [/videos/categories](#operation/getCategories))',
              examples: [15],
            })
            .exactOptional(),
          channelId: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ description: 'Channel id that will contain this video', examples: [3] }),
          commentsEnabled: z
            .stringbool()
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
            .stringbool()
            .meta({ description: 'Enable or disable downloading for this video' })
            .exactOptional(),
          language: VideoLanguageSetSchema.exactOptional(),
          licence: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'licence id of the video (see [/videos/licences](#operation/getLicences))',
              examples: [2],
            })
            .exactOptional(),
          name: z
            .string()
            .min(3)
            .max(120)
            .meta({ description: 'Video name', examples: ['What is PeerTube?'] }),
          nsfw: z
            .stringbool()
            .meta({ description: 'Whether or not this video contains sensitive content' })
            .exactOptional(),
          originallyPublishedAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Date when the content was originally published' })
            .exactOptional(),
          previewfile: z.file().meta({ description: 'Video preview file' }).exactOptional(),
          privacy: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
            )
            .meta({
              description:
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
            })
            .exactOptional(),
          scheduleUpdate: z
            .object({
              privacy: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
                )
                .meta({
                  description:
                    'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
                })
                .exactOptional(),
              updateAt: z.iso.date().meta({ description: 'When to update the video' }),
            })
            .exactOptional(),
          support: z
            .string()
            .meta({
              description: 'A text tell the audience how to support the video creator',
              examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
            })
            .exactOptional(),
          tags: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.string().min(2).max(30))
                .min(1)
                .max(5)
                .refine((val) => new Set(val).size === val.length),
            )
            .meta({
              description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
              examples: [['framasoft', 'peertube']],
            })
            .exactOptional(),
          thumbnailfile: z.file().meta({ description: 'Video thumbnail file' }).exactOptional(),
          waitTranscoding: z
            .stringbool()
            .meta({ description: 'Whether or not we wait transcoding before publish the video' })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/imports/:id',
    describeRoute({
      description: 'Delete ended video import',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Delete video import',
      tags: ['Video Imports'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/imports/:id/cancel',
    describeRoute({
      description: 'Cancel a pending video import',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Cancel video import',
      tags: ['Video Imports'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/languages',
    describeRoute({
      operationId: 'getLanguages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/api/v1/videos/languages' },
              },
              schema: resolver(z.array(z.string())),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'List available video languages',
      tags: ['Video'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/licences',
    describeRoute({
      operationId: 'getLicences',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/api/v1/videos/licences' },
              },
              schema: resolver(z.array(z.string())),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'List available video licences',
      tags: ['Video'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/live',
    describeRoute({
      operationId: 'addLive',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoUploadResponseSchema) } },
          description: 'successful operation',
        },
        '400': {
          description:
            'Disambiguate via `type`:\n- default type for a validation error\n- `live_conflicting_permanent_and_save_replay` for conflicting parameters set\n',
          'x-summary':
            'validation error, or conflicting `saveReplay` and `permanentLive` parameter set',
        },
        '403': {
          description:
            'Disambiguate via `type`:\n- `live_not_enabled` for a disabled live feature\n- `live_not_allowing_replay` for a disabled replay feature\n- `max_instance_lives_limit_reached` for the absolute concurrent live limit\n- `max_user_lives_limit_reached` for the user concurrent live limit\n',
          'x-summary':
            'live is not enabled, allow replay is not enabled, or max instance/user live videos limit is exceeded',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Create a live',
      tags: ['Live Videos', 'Video'],
    }),
    validator(
      'form',
      z.object({
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'category id of the video (see [/videos/categories](#operation/getCategories))',
            examples: [15],
          })
          .exactOptional(),
        channelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Channel id that will contain this live video' }),
        commentsEnabled: z
          .stringbool()
          .meta({ description: 'Enable or disable comments for this live video/replay' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Live video/replay description' })
          .exactOptional(),
        downloadEnabled: z
          .stringbool()
          .meta({ description: 'Enable or disable downloading for the replay of this live video' })
          .exactOptional(),
        language: VideoLanguageSetSchema.exactOptional(),
        latencyMode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({ description: 'User can select live latency mode if enabled by the instance' })
          .exactOptional(),
        licence: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
            examples: [2],
          })
          .exactOptional(),
        name: z.string().min(3).max(120).meta({ description: 'Live video/replay name' }),
        nsfw: z
          .stringbool()
          .meta({ description: 'Whether or not this live video/replay contains sensitive content' })
          .exactOptional(),
        permanentLive: z
          .stringbool()
          .meta({ description: 'User can stream multiple times in a permanent live' })
          .exactOptional(),
        previewfile: z
          .file()
          .meta({ description: 'Live video/replay preview file' })
          .exactOptional(),
        privacy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          })
          .exactOptional(),
        saveReplay: z.stringbool().exactOptional(),
        support: z
          .string()
          .meta({
            description: 'A text tell the audience how to support the creator',
            examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
          })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(2).max(30)).min(1).max(5),
          )
          .meta({
            description: 'Live video/replay tags (maximum 5 tags each between 2 and 30 characters)',
          })
          .exactOptional(),
        thumbnailfile: z
          .file()
          .meta({ description: 'Live video/replay thumbnail file' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/live/:id',
    describeRoute({
      operationId: 'getLiveId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiveVideoResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get information about a live',
      tags: ['Live Videos', 'Video'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/live/:id',
    describeRoute({
      operationId: 'updateLiveId',
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description: 'bad parameters or trying to update a live that has already started',
        },
        '403': {
          description:
            'trying to save replay of the live but saving replay is not enabled on the instance',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Update information about a live',
      tags: ['Live Videos', 'Video'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    validator('json', LiveVideoUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/live/:id/sessions',
    describeRoute({
      description: 'List all sessions created in a particular live',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(LiveVideoSessionResponseSchema).exactOptional(),
                  total: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'List live sessions',
      tags: ['Live Videos'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/ownership',
    describeRoute({
      responses: { '200': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'List video ownership changes',
      tags: ['Video Ownership Change'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/ownership/:id/accept',
    describeRoute({
      responses: {
        '204': { description: 'successful operation' },
        '403': { description: 'cannot terminate an ownership change of another user' },
        '404': { description: 'video ownership change not found' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Accept ownership change request',
      tags: ['Video Ownership Change'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/ownership/:id/refuse',
    describeRoute({
      responses: {
        '204': { description: 'successful operation' },
        '403': { description: 'cannot terminate an ownership change of another user' },
        '404': { description: 'video ownership change not found' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Refuse ownership change request',
      tags: ['Video Ownership Change'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/privacies',
    describeRoute({
      operationId: 'getPrivacyPolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/api/v1/videos/privacies' },
              },
              schema: resolver(z.array(z.string())),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'List available video privacy policies',
      tags: ['Video'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/upload',
    describeRoute({
      description: 'Uses a single request to upload a video.',
      operationId: 'uploadLegacy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoUploadResponseSchema) } },
          description: 'successful operation',
        },
        '403': { description: "video didn't pass upload filter" },
        '408': { description: 'upload has timed out' },
        '413': {
          description:
            "If the response has no body, it means the reverse-proxy didn't let it through. Otherwise disambiguate via `type`:\n- `quota_reached` for quota limits whether daily or global\n",
          headers: {
            'X-File-Maximum-Size': {
              description: 'Maximum file size for the video',
              schema: { format: 'Nginx size', type: 'string' },
            },
          },
          'x-summary':
            'video file too large, due to quota or max body size limit set by the reverse-proxy',
        },
        '415': { description: 'video type unsupported' },
        '422': { description: 'video unreadable' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Upload a video',
      tags: ['Video', 'Video Upload'],
    }),
    validator(
      'form',
      z.intersection(
        z.object({
          category: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'category id of the video (see [/videos/categories](#operation/getCategories))',
              examples: [15],
            })
            .exactOptional(),
          channelId: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ description: 'Channel id that will contain this video', examples: [3] }),
          commentsEnabled: z
            .stringbool()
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
            .stringbool()
            .meta({ description: 'Enable or disable downloading for this video' })
            .exactOptional(),
          language: VideoLanguageSetSchema.exactOptional(),
          licence: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'licence id of the video (see [/videos/licences](#operation/getLicences))',
              examples: [2],
            })
            .exactOptional(),
          name: z
            .string()
            .min(3)
            .max(120)
            .meta({ description: 'Video name', examples: ['What is PeerTube?'] }),
          nsfw: z
            .stringbool()
            .meta({ description: 'Whether or not this video contains sensitive content' })
            .exactOptional(),
          originallyPublishedAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Date when the content was originally published' })
            .exactOptional(),
          previewfile: z.file().meta({ description: 'Video preview file' }).exactOptional(),
          privacy: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
            )
            .meta({
              description:
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
            })
            .exactOptional(),
          scheduleUpdate: z
            .object({
              privacy: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
                )
                .meta({
                  description:
                    'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
                })
                .exactOptional(),
              updateAt: z.iso.date().meta({ description: 'When to update the video' }),
            })
            .exactOptional(),
          support: z
            .string()
            .meta({
              description: 'A text tell the audience how to support the video creator',
              examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
            })
            .exactOptional(),
          tags: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.string().min(2).max(30))
                .min(1)
                .max(5)
                .refine((val) => new Set(val).size === val.length),
            )
            .meta({
              description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
              examples: [['framasoft', 'peertube']],
            })
            .exactOptional(),
          thumbnailfile: z.file().meta({ description: 'Video thumbnail file' }).exactOptional(),
          waitTranscoding: z
            .stringbool()
            .meta({ description: 'Whether or not we wait transcoding before publish the video' })
            .exactOptional(),
        }),
        z.object({ videofile: z.file().meta({ description: 'Video file' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/upload-resumable',
    describeRoute({
      description:
        'Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to continue, pause or resume the upload of a video',
      operationId: 'uploadResumable',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoUploadResponseSchema) } },
          description: 'last chunk received',
          headers: { 'Content-Length': { schema: { type: 'number' } } },
        },
        '308': {
          description: 'resume incomplete',
          headers: {
            'Content-Length': { schema: { example: 0, type: 'number' } },
            Range: { schema: { example: 'bytes=0-262143', type: 'string' } },
          },
        },
        '403': { description: "video didn't pass upload filter" },
        '404': { description: 'upload not found' },
        '409': { description: "chunk doesn't match range" },
        '422': { description: 'video unreadable' },
        '429': { description: 'too many concurrent requests' },
        '503': {
          description: 'upload is already being processed',
          headers: { 'Retry-After': { schema: { example: 300, type: 'number' } } },
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Send chunk for the resumable upload of a video',
      tags: ['Video', 'Video Upload'],
    }),
    validator('query', z.object({ upload_id: z.string() })),
    validator(
      'header',
      z.object({
        'content-range': z.string().meta({ examples: ['bytes 0-262143/2469036'] }),
        'content-length': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [262144] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/upload-resumable',
    describeRoute({
      description:
        'Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to initialize the upload of a video',
      operationId: 'uploadResumableInit',
      responses: {
        '200': {
          description:
            'file already exists, send a [`resume`](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) request instead',
        },
        '201': {
          description: 'created',
          headers: {
            'Content-Length': { schema: { example: 0, type: 'number' } },
            Location: {
              schema: {
                example:
                  '/api/v1/videos/upload-resumable?upload_id=471e97554f21dec3b8bb5d4602939c51',
                format: 'url',
                type: 'string',
              },
            },
          },
        },
        '413': {
          description:
            'Disambiguate via `type`:\n- `max_file_size_reached` for the absolute file size limit\n- `quota_reached` for quota limits whether daily or global\n',
          'x-summary':
            'video file too large, due to quota, absolute max file size or concurrent partial upload limit',
        },
        '415': { description: 'video type unsupported' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Initialize the resumable upload of a video',
      tags: ['Video', 'Video Upload'],
    }),
    validator(
      'header',
      z.object({
        'x-upload-content-length': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [2469036] }),
        'x-upload-content-type': z.string().meta({ examples: ['video/mp4'] }),
      }),
    ),
    validator('json', VideoUploadRequestResumableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/upload-resumable',
    describeRoute({
      description:
        'Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to cancel the upload of a video',
      operationId: 'uploadResumableCancel',
      responses: {
        '204': {
          description: 'upload cancelled',
          headers: { 'Content-Length': { schema: { example: 0, type: 'number' } } },
        },
        '404': { description: 'upload not found' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Cancel the resumable upload of a video, deleting any data uploaded so far',
      tags: ['Video', 'Video Upload'],
    }),
    validator('query', z.object({ upload_id: z.string() })),
    validator(
      'header',
      z.object({
        'content-length': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id',
    describeRoute({
      operationId: 'getVideo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoDetailsSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Get a video',
      tags: ['Video'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/:id',
    describeRoute({
      operationId: 'putVideo',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Update a video',
      tags: ['Video'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    validator(
      'form',
      z.object({
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'category id of the video (see [/videos/categories](#operation/getCategories))',
            examples: [15],
          })
          .exactOptional(),
        commentsEnabled: z
          .stringbool()
          .meta({ description: 'Enable or disable comments for this video' })
          .exactOptional(),
        description: z.string().meta({ description: 'Video description' }).exactOptional(),
        downloadEnabled: z
          .stringbool()
          .meta({ description: 'Enable or disable downloading for this video' })
          .exactOptional(),
        language: VideoLanguageSetSchema.exactOptional(),
        licence: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
            examples: [2],
          })
          .exactOptional(),
        name: z.string().min(3).max(120).meta({ description: 'Video name' }).exactOptional(),
        nsfw: z
          .stringbool()
          .meta({ description: 'Whether or not this video contains sensitive content' })
          .exactOptional(),
        originallyPublishedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Date when the content was originally published' })
          .exactOptional(),
        previewfile: z.file().meta({ description: 'Video preview file' }).exactOptional(),
        privacy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          })
          .exactOptional(),
        scheduleUpdate: z
          .object({
            privacy: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              )
              .meta({
                description:
                  'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
              })
              .exactOptional(),
            updateAt: z.iso.date().meta({ description: 'When to update the video' }),
          })
          .exactOptional(),
        support: z
          .string()
          .meta({
            description: 'A text tell the audience how to support the video creator',
            examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
          })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(2).max(30)).min(1).max(5),
          )
          .meta({ description: 'Video tags (maximum 5 tags each between 2 and 30 characters)' })
          .exactOptional(),
        thumbnailfile: z.file().meta({ description: 'Video thumbnail file' }).exactOptional(),
        waitTranscoding: z
          .string()
          .meta({ description: 'Whether or not we wait transcoding before publish the video' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id',
    describeRoute({
      operationId: 'delVideo',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Delete a video',
      tags: ['Video'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/blacklist',
    describeRoute({
      operationId: 'addVideoBlock',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: ['admin', 'moderator'] }],
      summary: 'Block a video',
      tags: ['Video Blocks'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id/blacklist',
    describeRoute({
      operationId: 'delVideoBlock',
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'block not found' },
      },
      security: [{ OAuth2: ['admin', 'moderator'] }],
      summary: 'Unblock a video by its id',
      tags: ['Video Blocks'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/captions',
    describeRoute({
      operationId: 'getVideoCaptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(VideoCaptionSchema).exactOptional(),
                  total: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'List captions of a video',
      tags: ['Video Captions'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/:id/captions/:captionLanguage',
    describeRoute({
      operationId: 'addVideoCaption',
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'video or language not found' },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'Add or replace a video caption',
      tags: ['Video Captions'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
        captionLanguage: VideoLanguageSetSchema,
      }),
    ),
    validator(
      'form',
      z.object({
        captionfile: z.file().meta({ description: 'The file to upload.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id/captions/:captionLanguage',
    describeRoute({
      operationId: 'delVideoCaption',
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'video or language or caption for that language not found' },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'Delete a video caption',
      tags: ['Video Captions'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
        captionLanguage: VideoLanguageSetSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/comment-threads',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentThreadResponseSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'List threads of a video',
      tags: ['Video Comments'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.enum(['-createdAt', '-totalReplies']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/comment-threads',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentThreadPostResponseSchema) } },
          description: 'successful operation',
        },
        '404': { description: 'video does not exist' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Create a thread',
      tags: ['Video Comments'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    validator('json', z.object({ text: z.unknown() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/comment-threads/:threadId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoCommentThreadTreeSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Get a thread',
      tags: ['Video Comments'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
        threadId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/comments/:commentId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentThreadPostResponseSchema) } },
          description: 'successful operation',
        },
        '404': { description: 'thread or video does not exist' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Reply to a thread of a video',
      tags: ['Video Comments'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
        commentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    validator('json', z.object({ text: z.unknown() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id/comments/:commentId',
    describeRoute({
      responses: {
        '204': { description: 'successful operation' },
        '403': { description: 'cannot remove comment of another user' },
        '404': { description: 'comment or video does not exist' },
        '409': { description: 'comment is already deleted' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Delete a comment or a reply',
      tags: ['Video Comments'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
        commentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/description',
    describeRoute({
      operationId: 'getVideoDesc',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .string()
                  .min(3)
                  .max(10000)
                  .nullable()
                  .meta({
                    examples: [
                      '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
                    ],
                  }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'Get complete video description',
      tags: ['Video'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/give-ownership',
    describeRoute({
      responses: {
        '204': { description: 'successful operation' },
        '400': { description: 'changing video ownership to a remote account is not supported yet' },
        '404': { description: 'video not found' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Request ownership change',
      tags: ['Video Ownership Change'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    validator('form', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id/hls',
    describeRoute({
      operationId: 'delVideoHLS',
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'video does not exist' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Delete video HLS files',
      tags: ['Video Files'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/live-session',
    describeRoute({
      description:
        'If the video is a replay of a live, you can find the associated live session using this endpoint',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiveVideoSessionResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get live session of a replay',
      tags: ['Live Videos'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/:id/rate',
    describeRoute({
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'video does not exist' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Like/dislike a video',
      tags: ['Video Rates'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    validator('json', z.object({ rating: z.enum(['like', 'dislike']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/source',
    describeRoute({
      operationId: 'getVideoSource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoSourceSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Get video source file metadata',
      tags: ['Video'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/stats/overall',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoStatsOverallSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get overall stats of a video',
      tags: ['Video Stats'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/stats/retention',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoStatsRetentionSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get retention stats of a video',
      tags: ['Video Stats'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/stats/timeseries/:metric',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoStatsTimeserieSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get timeserie stats of a video',
      tags: ['Video Stats'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
        metric: z.enum(['viewers', 'aggregateWatchTime']),
      }),
    ),
    validator(
      'query',
      z.object({
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/studio/edit',
    describeRoute({
      description: 'Create a task to edit a video  (cut, add intro/outro etc)',
      responses: {
        '204': { description: 'successful operation' },
        '400': { description: 'incorrect parameters' },
        '404': { description: 'video not found' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Create a studio task',
      tags: ['Video Transcoding', 'Video'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.object({
              name: z.literal('cut').exactOptional(),
              options: z
                .object({
                  end: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .exactOptional(),
                  start: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .exactOptional(),
                })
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
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/token',
    describeRoute({
      description:
        'Request special tokens that expire quickly to use them in some context (like accessing private static files)',
      operationId: 'requestVideoToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VideoTokenResponseSchema) } },
          description: 'successful operation',
        },
        '400': { description: 'incorrect parameters' },
        '404': { description: 'video not found' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Request video token',
      tags: ['Video'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/transcoding',
    describeRoute({
      operationId: 'createVideoTranscoding',
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'video does not exist' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Create a transcoding job',
      tags: ['Video Transcoding'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    validator('json', z.object({ transcodingType: z.enum(['hls', 'webtorrent']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/views',
    describeRoute({
      description:
        "Call this endpoint regularly (every 5-10 seconds for example) to notify the server the user is watching the video. After a while, PeerTube will increase video's viewers counter. If the user is authenticated, PeerTube will also store the current player time.",
      operationId: 'addView',
      responses: { '204': { description: 'successful operation' } },
      summary: 'Notify user is watching a video',
      tags: ['Video'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    validator('json', UserViewingVideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/:id/watching',
    describeRoute({
      deprecated: true,
      description: 'This endpoint has been deprecated. Use `/videos/{id}/views` instead',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Set watching progress of a video',
      tags: ['Video'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    validator('json', UserViewingVideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id/webtorrent',
    describeRoute({
      operationId: 'delVideoWebTorrent',
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'video does not exist' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Delete video WebTorrent files',
      tags: ['Video Files'],
    }),
    validator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
