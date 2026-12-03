import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    data: v.array(AbuseSchema),
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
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
      v.object({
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
                v.partial(v.object({ abuse: v.partial(v.object({ id: IdSchema })) })),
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
      v.object({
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
      v.object({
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
    ),
    validator(
      'json',
      v.partial(
        v.object({
          moderationComment: v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
            v.description('Update the report comment visible only to the moderation team'),
          ),
          state: AbuseStateSetSchema,
        }),
      ),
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
      v.object({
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
                v.partial(
                  v.object({
                    data: v.array(AbuseMessageSchema),
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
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
      v.object({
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
      v.object({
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
    ),
    validator(
      'json',
      v.object({
        message: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
          v.description('Message to send'),
        ),
      }),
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
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts',
    describeRoute({
      operationId: 'getAccounts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AccountSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'List accounts',
      tags: ['Accounts'],
    }),
    validator(
      'query',
      v.object({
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
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
      }),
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
                v.partial(
                  v.object({
                    data: v.array(FollowSchema),
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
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
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
      }),
    ),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/ratings',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(VideoRatingSchema)) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'List ratings of an account',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
      }),
    ),
    validator(
      'query',
      v.object({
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
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
      }),
    ),
    validator(
      'query',
      v.object({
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
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
      }),
    ),
    validator(
      'query',
      v.object({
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
                v.partial(
                  v.object({
                    data: v.array(VideoPlaylistSchema),
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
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
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
      }),
    ),
    validator(
      'query',
      v.object({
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
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
      }),
    ),
    validator(
      'query',
      v.object({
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.description(
                'licence id of the video (see [/videos/licences](#operation/getLicences))',
              ),
              v.metadata({ examples: [2] }),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
      v.partial(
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
      v.partial(
        v.object({
          content: v.pipe(
            v.string(),
            v.description('content of the homepage, that will be injected in the client'),
          ),
        }),
      ),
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
                v.partial(
                  v.object({
                    data: v.pipe(v.array(JobSchema), v.maxLength(100)),
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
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
      v.object({ state: v.picklist(['', 'active', 'completed', 'failed', 'waiting', 'delayed']) }),
    ),
    validator(
      'query',
      v.object({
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
      v.object({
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
      v.object({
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
      v.union([
        v.strictObject({
          npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
        }),
        v.strictObject({ path: v.string() }),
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
      v.object({
        npmName: v.pipe(
          v.string(),
          v.description('name of the plugin/theme in its package.json'),
          v.metadata({ examples: ['peertube-plugin-auth-ldap'] }),
        ),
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
      v.union([
        v.strictObject({
          npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
        }),
        v.strictObject({ path: v.string() }),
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
      v.object({
        npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/:npmName/public-settings',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.any()) } },
          description: 'successful operation',
        },
        '404': { description: 'plugin not found' },
      },
      summary: "Get a plugin's public settings",
      tags: ['Plugins'],
    }),
    validator(
      'param',
      v.object({
        npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/:npmName/registered-settings',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.any()) } },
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
      v.object({
        npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
      }),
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
      v.object({
        npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
      }),
    ),
    validator('json', v.partial(v.object({ settings: v.any() }))),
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
      v.object({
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
                v.partial(
                  v.object({
                    data: v.array(VideoPlaylistSchema),
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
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
      v.object({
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
      v.object({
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.description(
                'licence id of the video (see [/videos/licences](#operation/getLicences))',
              ),
              v.metadata({ examples: [2] }),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
          v.picklist([
            'name',
            '-duration',
            '-createdAt',
            '-publishedAt',
            '-views',
            '-likes',
            '-match',
          ]),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/audit-logs',
    describeRoute({
      operationId: 'getInstanceAuditLogs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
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
      v.object({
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
      v.object({
        accountName: v.pipe(
          v.string(),
          v.description('account to block, in the form `username@domain`'),
          v.metadata({ examples: ['chocobozzz@example.org'] }),
        ),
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
    validator('param', v.object({ accountName: v.string() })),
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
      v.object({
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
      v.object({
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
    validator(
      'param',
      v.object({
        host: v.pipe(
          v.string(),
          v.regex(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ),
      }),
    ),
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
                v.partial(
                  v.object({
                    data: v.array(FollowSchema),
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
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
      v.object({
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
    validator('param', v.object({ nameWithHost: v.pipe(v.string(), v.email()) })),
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
    validator('param', v.object({ nameWithHost: v.pipe(v.string(), v.email()) })),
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
    validator('param', v.object({ nameWithHost: v.pipe(v.string(), v.email()) })),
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
                v.partial(
                  v.object({
                    data: v.array(FollowSchema),
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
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
      v.object({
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
      v.partial(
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
    validator('param', v.object({ hostOrHandle: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/logs',
    describeRoute({
      operationId: 'getInstanceLogs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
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
          content: { 'application/json': { schema: resolver(v.array(VideoRedundancySchema)) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'List videos being mirrored',
      tags: ['Video Mirroring'],
    }),
    validator(
      'query',
      v.object({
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
    validator('json', v.object({ videoId: v.unknown() })),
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
    validator('param', v.object({ redundancyId: v.string() })),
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
    validator(
      'param',
      v.object({
        host: v.pipe(
          v.string(),
          v.regex(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        redundancyAllowed: v.pipe(
          v.boolean(),
          v.description("allow mirroring of the host's local videos"),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(UserSchema)) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'List users',
      tags: ['Users'],
    }),
    validator(
      'query',
      v.object({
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
    validator('json', v.object({ email: v.pipe(v.string(), v.description('User email')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me',
    describeRoute({
      operationId: 'getUserInfo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(UserSchema)) } },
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
                v.partial(
                  v.object({
                    data: v.array(AbuseSchema),
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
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
      v.object({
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
              schema: resolver(v.partial(v.object({ avatars: v.array(ActorImageSchema) }))),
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
      v.partial(v.object({ avatarfile: v.pipe(v.file(), v.description('The file to upload')) })),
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
      v.object({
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
      v.partial(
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
      v.object({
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
      v.partial(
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
      v.object({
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
      v.object({
        ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('ids of the notifications to mark as read'),
        ),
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
      v.object({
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
      v.object({
        uri: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('uri of the video channels to subscribe to'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/subscriptions/exist',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'Get if subscriptions exist for my user',
      tags: ['My Subscriptions'],
    }),
    validator(
      'query',
      v.object({
        uris: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.url())),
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
      v.object({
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.description(
                'licence id of the video (see [/videos/licences](#operation/getLicences))',
              ),
              v.metadata({ examples: [2] }),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
      v.object({
        subscriptionHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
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
      v.object({
        subscriptionHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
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
                v.partial(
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
      v.object({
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
                v.partial(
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
      v.object({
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
      v.object({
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
      v.object({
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
                v.partial(
                  v.object({
                    data: v.array(UserRegistrationSchema),
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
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
      v.object({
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
    validator('json', v.object({ email: v.pipe(v.string(), v.description('Registration email')) })),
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
      v.object({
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
      v.object({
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
      v.object({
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
      v.object({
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
    ),
    validator('json', v.object({ verificationString: v.pipe(v.string(), v.url()) })),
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
                v.partial(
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
      v.union([
        v.intersect([OAuthTokenPasswordSchema, v.object({ grant_type: v.literal('password') })]),
        v.intersect([
          OAuthTokenRefreshTokenSchema,
          v.object({ grant_type: v.literal('refresh_token') }),
        ]),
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
            'application/json': { schema: resolver(v.union([UserSchema, UserWithStatsSchema])) },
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
      v.object({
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
    ),
    validator(
      'query',
      v.partial(
        v.object({
          withStats: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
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
      v.object({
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
      v.object({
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
      v.object({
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
    ),
    validator(
      'json',
      v.object({
        otpToken: v.pipe(v.string(), v.description('OTP token generated by the app')),
        requestToken: v.pipe(v.string(), v.description('Token to identify the two factor request')),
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
      v.object({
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
    ),
    validator(
      'json',
      v.partial(
        v.object({
          currentPassword: v.pipe(
            v.string(),
            v.description('Password of the currently authenticated user'),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(v.array(RequestTwoFactorResponseSchema)) },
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
      v.object({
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
    ),
    validator(
      'json',
      v.partial(
        v.object({
          currentPassword: v.pipe(
            v.string(),
            v.description('Password of the currently authenticated user'),
          ),
        }),
      ),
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
      v.object({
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
    ),
    validator(
      'json',
      v.object({
        isPendingEmail: v.optional(v.boolean()),
        verificationString: v.pipe(v.string(), v.url()),
      }),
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
              schema: resolver(v.partial(v.object({ videoChannelSync: VideoChannelSyncSchema }))),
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
      v.object({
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
      v.object({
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
      v.object({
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
                v.partial(v.object({ videoChannel: v.partial(v.object({ id: IdSchema })) })),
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
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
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
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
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
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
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
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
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
              schema: resolver(v.partial(v.object({ avatars: v.array(ActorImageSchema) }))),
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
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(v.object({ avatarfile: v.pipe(v.file(), v.description('The file to upload.')) })),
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
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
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
              schema: resolver(v.partial(v.object({ banners: v.array(ActorImageSchema) }))),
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
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(v.object({ bannerfile: v.pipe(v.file(), v.description('The file to upload.')) })),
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
                v.partial(
                  v.object({
                    data: v.array(FollowSchema),
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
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
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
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
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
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
                v.partial(
                  v.object({
                    data: v.array(VideoPlaylistSchema),
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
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
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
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
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.description(
                'licence id of the video (see [/videos/licences](#operation/getLicences))',
              ),
              v.metadata({ examples: [2] }),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
                v.partial(
                  v.object({
                    data: v.array(VideoPlaylistSchema),
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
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
      v.object({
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
                v.partial(
                  v.object({
                    videoPlaylist: v.partial(
                      v.object({ id: IdSchema, shortUUID: v.unknown(), uuid: UUIDv4Schema }),
                    ),
                  }),
                ),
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
      v.object({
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
              schema: resolver(v.array(v.string())),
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
      v.object({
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
      v.object({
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
    ),
    validator(
      'form',
      v.partial(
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
      v.object({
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
      v.object({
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
    ),
    validator(
      'query',
      v.object({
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
                v.partial(
                  v.object({
                    videoPlaylistElement: v.partial(
                      v.object({
                        id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
                      }),
                    ),
                  }),
                ),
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
      v.object({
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
    ),
    validator(
      'json',
      v.object({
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
      v.object({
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
    ),
    validator(
      'json',
      v.object({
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
      v.object({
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
    ),
    validator(
      'json',
      v.partial(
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
      v.object({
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
      v.object({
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.description(
                'licence id of the video (see [/videos/licences](#operation/getLicences))',
              ),
              v.metadata({ examples: [2] }),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
                v.partial(
                  v.object({
                    data: v.array(VideoBlacklistSchema),
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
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
      v.object({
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
              schema: resolver(v.array(v.string())),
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
      v.intersect([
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
              v.description(
                'licence id of the video (see [/videos/licences](#operation/getLicences))',
              ),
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
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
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
      v.object({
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
      v.object({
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
              schema: resolver(v.array(v.string())),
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
              schema: resolver(v.array(v.string())),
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
            v.description(
              'licence id of the video (see [/videos/licences](#operation/getLicences))',
            ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
              v.minLength(1),
              v.maxLength(5),
            ),
            v.description(
              'Live video/replay tags (maximum 5 tags each between 2 and 30 characters)',
            ),
          ),
        ),
        thumbnailfile: v.optional(
          v.pipe(v.file(), v.description('Live video/replay thumbnail file')),
        ),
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
      v.object({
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
      v.object({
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
                v.partial(
                  v.object({
                    data: v.array(LiveVideoSessionResponseSchema),
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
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
      v.object({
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
      v.object({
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
      v.object({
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
              schema: resolver(v.array(v.string())),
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
      v.intersect([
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
              v.description(
                'licence id of the video (see [/videos/licences](#operation/getLicences))',
              ),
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
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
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
    validator('query', v.object({ upload_id: v.string() })),
    validator(
      'header',
      v.object({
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
      v.object({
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
    validator('query', v.object({ upload_id: v.string() })),
    validator(
      'header',
      v.object({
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
      v.object({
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
      v.object({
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
    ),
    validator(
      'form',
      v.partial(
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
            v.description(
              'licence id of the video (see [/videos/licences](#operation/getLicences))',
            ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
      v.object({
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
      v.object({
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
      v.object({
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
                v.partial(
                  v.object({
                    data: v.array(VideoCaptionSchema),
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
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
      v.object({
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
      v.object({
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
    ),
    validator(
      'form',
      v.partial(v.object({ captionfile: v.pipe(v.file(), v.description('The file to upload.')) })),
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
      v.object({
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
      v.object({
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
    ),
    validator(
      'query',
      v.object({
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
      v.object({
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
    ),
    validator('json', v.object({ text: v.unknown() })),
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
      v.object({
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
      v.object({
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
    ),
    validator('json', v.object({ text: v.unknown() })),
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
      v.object({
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
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(10000))),
                  v.metadata({
                    examples: [
                      '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
                    ],
                  }),
                ),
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
      v.object({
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
      v.object({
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
    ),
    validator('form', v.object({ username: v.string() })),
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
      v.object({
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
      v.object({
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
      v.object({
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
    ),
    validator('json', v.object({ rating: v.picklist(['like', 'dislike']) })),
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
      v.object({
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
      v.object({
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
    ),
    validator(
      'query',
      v.partial(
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
      v.object({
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
      v.object({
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
    ),
    validator(
      'query',
      v.partial(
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
      v.object({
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
    ),
    validator(
      'form',
      v.pipe(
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
      v.object({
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
      v.object({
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
    ),
    validator('json', v.object({ transcodingType: v.picklist(['hls', 'webtorrent']) })),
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
      v.object({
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
      v.object({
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
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
