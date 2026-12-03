import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({ 'data?': type(AbuseSchema).array(), 'total?': 'number.integer' }),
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
      type({
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'predefinedReason?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'violentOrAbusive' | 'hatefulOrAbusive' | 'spamOrMisleading' | 'privacy' | 'rights' | 'serverRules' | 'thumbnails' | 'captions'",
              ).array(),
            ).and(type('unknown[] <= 8')),
          )
          .describe('Reason categories that help triage reports'),
        'search?': 'string',
        'state?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3')
          .describe('The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
        'searchReporter?': 'string',
        'searchReportee?': 'string',
        'searchVideo?': 'string',
        'searchVideoChannel?': 'string',
        'videoIs?': "'deleted' | 'blacklisted'",
        'filter?': "'video' | 'comment' | 'account'",
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': "'-id' | '-createdAt' | '-state'",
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
            'application/json': { schema: resolver(type({ 'abuse?': type({ 'id?': IdSchema }) })) },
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
      type({
        'account?': type({ 'id?': type('number.integer').describe('Account id to report') }),
        'comment?': type({ 'id?': IdSchema.describe('Comment id to report') }),
        'predefinedReasons?': PredefinedAbuseReasonsSchema,
        reason: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
          .describe('Reason why the user reports this video'),
        'video?': type({
          'endAt?': type('number.integer >= 0').describe(
            'Timestamp in the video that marks the ending of the report',
          ),
          'id?': type('unknown').describe('Video id to report'),
          'startAt?': type('number.integer >= 0').describe(
            'Timestamp in the video that marks the beginning of the report',
          ),
        }),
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
      type({
        abuseId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    validator(
      'json',
      type({
        'moderationComment?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
          .describe('Update the report comment visible only to the moderation team'),
        'state?': AbuseStateSetSchema,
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
      type({
        abuseId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
                type({ 'data?': type(AbuseMessageSchema).array(), 'total?': 'number.integer' }),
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
      type({
        abuseId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        abuseId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    validator(
      'json',
      type({
        message: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
          .describe('Message to send'),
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
      type({
        abuseId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        abuseMessageId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
          content: { 'application/json': { schema: resolver(type(AccountSchema).array()) } },
          description: 'successful operation',
        },
      },
      summary: 'List accounts',
      tags: ['Accounts'],
    }),
    validator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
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
    validator('param', type({ name: 'string' })),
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
                type({ 'data?': type(FollowSchema).array(), 'total?': 'number.integer' }),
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': "'createdAt'",
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/ratings',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(VideoRatingSchema).array()) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'List ratings of an account',
      tags: ['Accounts'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
        'rating?': "'like' | 'dislike'",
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'withStats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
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
                type({ 'data?': type(VideoPlaylistSchema).array(), 'total?': 'number.integer' }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'List playlists of an account',
      tags: ['Video Playlists', 'Accounts'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
        'search?': 'string',
        'playlistType?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2')
          .describe('The video playlist type (Regular = `1`, Watch Later = `2`)'),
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'categoryOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe(
                'category id of the video (see [/videos/categories](#operation/getCategories))',
              ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'category id of the video (see [/videos/categories](#operation/getCategories))',
                  ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'isLive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tagsOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type('string[]').and(type('unknown[] <= 5')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'tagsAllOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'licenceOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('licence id of the video (see [/videos/licences](#operation/getLicences))'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'licence id of the video (see [/videos/licences](#operation/getLicences))',
                  ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'languageOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            VideoLanguageSetSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(VideoLanguageSetSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'nsfw?': "'true' | 'false'",
        'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4 | 8'),
        'privacyOneOf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4')
          .describe(
            'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          ),
        'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasWebtorrentFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'skipCount?': "'true' | 'false'",
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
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
      type({
        'accounts?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'hosts?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        'content?': type('string').describe(
          'content of the homepage, that will be injected in the client',
        ),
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
                type({
                  'data?': type(type(JobSchema).array()).and(type('unknown[] <= 100')),
                  'total?': 'number.integer',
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
      type({ state: "'' | 'active' | 'completed' | 'failed' | 'waiting' | 'delayed'" }),
    ),
    validator(
      'query',
      type({
        'jobType?':
          "'activitypub-follow' | 'activitypub-http-broadcast' | 'activitypub-http-fetcher' | 'activitypub-http-unicast' | 'email' | 'video-transcoding' | 'video-file-import' | 'video-import' | 'videos-views-stats' | 'activitypub-refresher' | 'video-redundancy' | 'video-live-ending' | 'video-channel-import'",
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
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
      type({
        'pluginType?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'uninstalled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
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
      type({
        'search?': 'string',
        'pluginType?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currentPeerTubeEngine?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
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
      type(type({ npmName: 'string', '+': 'reject' })).or(type({ path: 'string', '+': 'reject' })),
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
      type({ npmName: type('string').describe('name of the plugin/theme in its package.json') }),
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
      type(type({ npmName: 'string', '+': 'reject' })).or(type({ path: 'string', '+': 'reject' })),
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
    validator('param', type({ npmName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/:npmName/public-settings',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('unknown')) } },
          description: 'successful operation',
        },
        '404': { description: 'plugin not found' },
      },
      summary: "Get a plugin's public settings",
      tags: ['Plugins'],
    }),
    validator('param', type({ npmName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/:npmName/registered-settings',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('unknown')) } },
          description: 'successful operation',
        },
        '404': { description: 'plugin not found' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: "Get a plugin's registered settings",
      tags: ['Plugins'],
    }),
    validator('param', type({ npmName: 'string' })),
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
    validator('param', type({ npmName: 'string' })),
    validator('json', type({ 'settings?': 'unknown' })),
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
      type({
        search: 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'searchTarget?': "'local' | 'search-index'",
        'sort?': 'string',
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
                type({ 'data?': type(VideoPlaylistSchema).array(), 'total?': 'number.integer' }),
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
      type({
        search: 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'searchTarget?': "'local' | 'search-index'",
        'sort?': 'string',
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
      type({
        search: 'string',
        'categoryOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe(
                'category id of the video (see [/videos/categories](#operation/getCategories))',
              ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'category id of the video (see [/videos/categories](#operation/getCategories))',
                  ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'isLive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tagsOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type('string[]').and(type('unknown[] <= 5')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'tagsAllOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'licenceOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('licence id of the video (see [/videos/licences](#operation/getLicences))'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'licence id of the video (see [/videos/licences](#operation/getLicences))',
                  ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'languageOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            VideoLanguageSetSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(VideoLanguageSetSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'nsfw?': "'true' | 'false'",
        'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4 | 8'),
        'privacyOneOf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4')
          .describe(
            'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          ),
        'uuids?': 'unknown',
        'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasWebtorrentFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'skipCount?': "'true' | 'false'",
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'searchTarget?': "'local' | 'search-index'",
        'sort?':
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-match'",
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'originallyPublishedStartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'originallyPublishedEndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'durationMin?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'durationMax?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
          content: { 'application/json': { schema: resolver(type('string[]')) } },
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
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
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
      type({
        accountName: type('string').describe('account to block, in the form `username@domain`'),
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
    validator('param', type({ accountName: 'string' })),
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
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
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
      type({
        host: type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ).describe('server domain to block'),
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
      type({
        host: type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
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
                type({ 'data?': type(FollowSchema).array(), 'total?': 'number.integer' }),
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
      type({
        'state?': "'pending' | 'accepted'",
        'actorType?': "'Person' | 'Application' | 'Group' | 'Service' | 'Organization'",
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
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
    validator('param', type({ nameWithHost: 'string.email' })),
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
    validator('param', type({ nameWithHost: 'string.email' })),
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
    validator('param', type({ nameWithHost: 'string.email' })),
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
                type({ 'data?': type(FollowSchema).array(), 'total?': 'number.integer' }),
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
      type({
        'state?': "'pending' | 'accepted'",
        'actorType?': "'Person' | 'Application' | 'Group' | 'Service' | 'Organization'",
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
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
      type({
        'handles?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'hosts?': type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
    validator('param', type({ hostOrHandle: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/logs',
    describeRoute({
      operationId: 'getInstanceLogs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string[]')) } },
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
          content: {
            'application/json': { schema: resolver(type(VideoRedundancySchema).array()) },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'List videos being mirrored',
      tags: ['Video Mirroring'],
    }),
    validator(
      'query',
      type({
        target: "'my-videos' | 'remote-videos'",
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': "'name'",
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
    validator('json', type({ videoId: 'unknown' })),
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
    validator('param', type({ redundancyId: 'string' })),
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
      type({
        host: type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      }),
    ),
    validator(
      'json',
      type({
        redundancyAllowed: type('boolean').describe("allow mirroring of the host's local videos"),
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
          content: { 'application/json': { schema: resolver(type(UserSchema).array()) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'List users',
      tags: ['Users'],
    }),
    validator(
      'query',
      type({
        'search?': 'string',
        'blocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': "'-id' | '-username' | '-createdAt'",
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
    validator('json', type({ email: type('string').describe('User email') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me',
    describeRoute({
      operationId: 'getUserInfo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(UserSchema).array()) } },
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
                type({ 'data?': type(AbuseSchema).array(), 'total?': 'number.integer' }),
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
      type({
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'state?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3')
          .describe('The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
        'sort?': "'-id' | '-createdAt' | '-state'",
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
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
              schema: resolver(type({ 'avatars?': type(ActorImageSchema).array() })),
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
    validator('form', type({ 'avatarfile?': type('File').describe('The file to upload') })),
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
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'search?': 'string',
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
      type({
        'beforeDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('history before this date will be deleted'),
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
      type({
        videoId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        'abuseAsModerator?': NotificationSettingValueSchema,
        'autoInstanceFollowing?': NotificationSettingValueSchema,
        'blacklistOnMyVideo?': NotificationSettingValueSchema,
        'commentMention?': NotificationSettingValueSchema,
        'myVideoImportFinished?': NotificationSettingValueSchema,
        'myVideoPublished?': NotificationSettingValueSchema,
        'newCommentOnMyVideo?': NotificationSettingValueSchema,
        'newFollow?': NotificationSettingValueSchema,
        'newInstanceFollower?': NotificationSettingValueSchema,
        'newUserRegistration?': NotificationSettingValueSchema,
        'newVideoFromSubscription?': NotificationSettingValueSchema,
        'videoAutoBlacklistAsModerator?': NotificationSettingValueSchema,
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
      type({
        'unread?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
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
      type({ ids: type('number.integer[]').describe('ids of the notifications to mark as read') }),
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
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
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
      type({ uri: type('string.url').describe('uri of the video channels to subscribe to') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/subscriptions/exist',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({})) } },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'Get if subscriptions exist for my user',
      tags: ['My Subscriptions'],
    }),
    validator(
      'query',
      type({
        uris: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.url[]'),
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
      type({
        'categoryOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe(
                'category id of the video (see [/videos/categories](#operation/getCategories))',
              ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'category id of the video (see [/videos/categories](#operation/getCategories))',
                  ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'isLive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tagsOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type('string[]').and(type('unknown[] <= 5')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'tagsAllOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'licenceOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('licence id of the video (see [/videos/licences](#operation/getLicences))'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'licence id of the video (see [/videos/licences](#operation/getLicences))',
                  ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'languageOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            VideoLanguageSetSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(VideoLanguageSetSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'nsfw?': "'true' | 'false'",
        'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4 | 8'),
        'privacyOneOf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4')
          .describe(
            'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          ),
        'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasWebtorrentFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'skipCount?': "'true' | 'false'",
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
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
    validator('param', type({ subscriptionHandle: 'string' })),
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
    validator('param', type({ subscriptionHandle: 'string' })),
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
                type({
                  'videoId?': type(
                    type({
                      'playlistElementId?': 'number.integer',
                      'playlistId?': 'number.integer',
                      'startTimestamp?': 'number.integer',
                      'stopTimestamp?': 'number.integer',
                    }),
                  ).array(),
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
      type({
        videoIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
          ).array(),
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
                type({
                  'videoQuotaUsed?': type('number').describe(
                    'The user video quota used so far in bytes',
                  ),
                  'videoQuotaUsedDaily?': type('number').describe(
                    'The user video quota used today in bytes',
                  ),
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
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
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
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
        'targetUrl?': 'string',
        'videoChannelSyncId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'search?': 'string',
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
      type({
        videoId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
                type({ 'data?': type(UserRegistrationSchema).array(), 'total?': 'number.integer' }),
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
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'search?': 'string',
        'sort?': "'-createdAt' | 'createdAt' | 'state' | '-state'",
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
    validator('json', type({ email: type('string').describe('Registration email') })),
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
      type({
        registrationId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        registrationId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        registrationId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        registrationId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    validator('json', type({ verificationString: 'string.url' })),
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
                type({
                  'access_token?': type('string').describe('valid for 1 day'),
                  'expires_in?': 'number.integer >= 0',
                  'refresh_token?': type('string').describe('valid for 2 weeks'),
                  'refresh_token_expires_in?': 'number.integer >= 0',
                  'token_type?': 'string',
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
      type(type(OAuthTokenPasswordSchema).and({ grant_type: "'password'" })).or(
        type(OAuthTokenRefreshTokenSchema).and({ grant_type: "'refresh_token'" }),
      ),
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
            'application/json': { schema: resolver(type(UserSchema).or(UserWithStatsSchema)) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    validator(
      'query',
      type({
        'withStats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    validator(
      'json',
      type({
        otpToken: type('string').describe('OTP token generated by the app'),
        requestToken: type('string').describe('Token to identify the two factor request'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    validator(
      'json',
      type({
        'currentPassword?': type('string').describe('Password of the currently authenticated user'),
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
            'application/json': { schema: resolver(type(RequestTwoFactorResponseSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    validator(
      'json',
      type({
        'currentPassword?': type('string').describe('Password of the currently authenticated user'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    validator('json', type({ 'isPendingEmail?': 'boolean', verificationString: 'string.url' })),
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
              schema: resolver(type({ 'videoChannelSync?': VideoChannelSyncSchema })),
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
      type({
        channelSyncId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        channelSyncId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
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
              schema: resolver(type({ 'videoChannel?': type({ 'id?': IdSchema }) })),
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
    validator('param', type({ channelHandle: 'string' })),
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
    validator('param', type({ channelHandle: 'string' })),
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
    validator('param', type({ channelHandle: 'string' })),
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
    validator('param', type({ channelHandle: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channels/:channelHandle/avatar/pick',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'avatars?': type(ActorImageSchema).array() })),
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
    validator('param', type({ channelHandle: 'string' })),
    validator('form', type({ 'avatarfile?': type('File').describe('The file to upload.') })),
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
    validator('param', type({ channelHandle: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channels/:channelHandle/banner/pick',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'banners?': type(ActorImageSchema).array() })),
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
    validator('param', type({ channelHandle: 'string' })),
    validator('form', type({ 'bannerfile?': type('File').describe('The file to upload.') })),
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
                type({ 'data?': type(FollowSchema).array(), 'total?': 'number.integer' }),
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
    validator('param', type({ channelHandle: 'string' })),
    validator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': "'createdAt'",
        'search?': 'string',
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
    validator('param', type({ channelHandle: 'string' })),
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
                type({ 'data?': type(VideoPlaylistSchema).array(), 'total?': 'number.integer' }),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'List playlists of a channel',
      tags: ['Video Playlists', 'Video Channels'],
    }),
    validator('param', type({ channelHandle: 'string' })),
    validator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
        'playlistType?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2')
          .describe('The video playlist type (Regular = `1`, Watch Later = `2`)'),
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
    validator('param', type({ channelHandle: 'string' })),
    validator(
      'query',
      type({
        'categoryOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe(
                'category id of the video (see [/videos/categories](#operation/getCategories))',
              ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'category id of the video (see [/videos/categories](#operation/getCategories))',
                  ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'isLive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tagsOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type('string[]').and(type('unknown[] <= 5')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'tagsAllOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'licenceOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('licence id of the video (see [/videos/licences](#operation/getLicences))'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'licence id of the video (see [/videos/licences](#operation/getLicences))',
                  ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'languageOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            VideoLanguageSetSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(VideoLanguageSetSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'nsfw?': "'true' | 'false'",
        'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4 | 8'),
        'privacyOneOf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4')
          .describe(
            'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          ),
        'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasWebtorrentFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'skipCount?': "'true' | 'false'",
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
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
                type({ 'data?': type(VideoPlaylistSchema).array(), 'total?': 'number.integer' }),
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
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': 'string',
        'playlistType?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2')
          .describe('The video playlist type (Regular = `1`, Watch Later = `2`)'),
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
                type({
                  'videoPlaylist?': type({
                    'id?': IdSchema,
                    'shortUUID?': 'unknown',
                    'uuid?': UUIDv4Schema,
                  }),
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
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Video playlist description'),
        displayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
          .describe('Video playlist display name'),
        'privacy?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3')
          .describe('Video playlist privacy policy (see [/video-playlists/privacies])'),
        'thumbnailfile?': type('File').describe('Video playlist thumbnail file'),
        'videoChannelId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1')
          .describe('Video channel in which the playlist will be published'),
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
              schema: resolver(type('string[]')),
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
      type({
        playlistId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        playlistId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    validator(
      'form',
      type({
        'description?': type('string').describe('Video playlist description'),
        'displayName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
          .describe('Video playlist display name'),
        'privacy?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3')
          .describe('Video playlist privacy policy (see [/video-playlists/privacies])'),
        'thumbnailfile?': type('File').describe('Video playlist thumbnail file'),
        'videoChannelId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1')
          .describe('Video channel in which the playlist will be published'),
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
      type({
        playlistId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        playlistId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    validator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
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
                type({ 'videoPlaylistElement?': type({ 'id?': 'number.integer' }) }),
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
      type({
        playlistId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    validator(
      'json',
      type({
        'startTimestamp?': type('number.integer').describe(
          'Start the video at this specific timestamp',
        ),
        'stopTimestamp?': type('number.integer').describe(
          'Stop the video at this specific timestamp',
        ),
        videoId: type('unknown | unknown').describe('Video to add in the playlist'),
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
      type({
        playlistId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    validator(
      'json',
      type({
        insertAfterPosition: type('number.integer >= 0').describe(
          'New position for the block to reorder, to add the block before the first element',
        ),
        'reorderLength?': type('number.integer >= 1').describe(
          'How many element from `startPosition` to reorder',
        ),
        startPosition: type('number.integer >= 1').describe(
          'Start position of the element to reorder',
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
      type({
        playlistId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        playlistElementId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    validator(
      'json',
      type({
        'startTimestamp?': type('number.integer').describe(
          'Start the video at this specific timestamp',
        ),
        'stopTimestamp?': type('number.integer').describe(
          'Stop the video at this specific timestamp',
        ),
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
      type({
        playlistId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        playlistElementId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        'categoryOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe(
                'category id of the video (see [/videos/categories](#operation/getCategories))',
              ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'category id of the video (see [/videos/categories](#operation/getCategories))',
                  ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'isLive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tagsOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type('string[]').and(type('unknown[] <= 5')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'tagsAllOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'licenceOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('licence id of the video (see [/videos/licences](#operation/getLicences))'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'licence id of the video (see [/videos/licences](#operation/getLicences))',
                  ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'languageOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            VideoLanguageSetSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(VideoLanguageSetSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'nsfw?': "'true' | 'false'",
        'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4 | 8'),
        'privacyOneOf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4')
          .describe(
            'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          ),
        'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasWebtorrentFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'skipCount?': "'true' | 'false'",
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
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
                type({ 'data?': type(VideoBlacklistSchema).array(), 'total?': 'number.integer' }),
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
      type({
        'type?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2'),
        'search?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?':
          "'-id' | 'name' | '-duration' | '-views' | '-likes' | '-dislikes' | '-uuid' | '-createdAt'",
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
              schema: resolver(type('string[]')),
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
      type(
        type(type(type({ targetUrl: 'unknown' })).or(type({ magnetUri: 'unknown' }))).or(
          type({ torrentfile: 'unknown' }),
        ),
      ).and(
        type({
          'category?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'category id of the video (see [/videos/categories](#operation/getCategories))',
            ),
          channelId: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Channel id that will contain this video'),
          'commentsEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Enable or disable comments for this video'),
          'description?': type('string').describe('Video description'),
          'downloadEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Enable or disable downloading for this video'),
          'language?': VideoLanguageSetSchema,
          'licence?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('licence id of the video (see [/videos/licences](#operation/getLicences))'),
          name: type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
            .describe('Video name'),
          'nsfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Whether or not this video contains sensitive content'),
          'originallyPublishedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date when the content was originally published'),
          'previewfile?': type('File').describe('Video preview file'),
          'privacy?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3 | 4')
            .describe(
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
            ),
          'scheduleUpdate?': type({
            'privacy?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3 | 4')
              .describe(
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
              ),
            updateAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('When to update the video'),
          }),
          'support?': type('string').describe(
            'A text tell the audience how to support the video creator',
          ),
          'tags?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
                    ),
                ).array(),
              )
                .and(type('1 <= unknown[] <= 5'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            )
            .describe('Video tags (maximum 5 tags each between 2 and 30 characters)'),
          'thumbnailfile?': type('File').describe('Video thumbnail file'),
          'waitTranscoding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Whether or not we wait transcoding before publish the video'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
              schema: resolver(type('string[]')),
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
              schema: resolver(type('string[]')),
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
      type({
        'category?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'category id of the video (see [/videos/categories](#operation/getCategories))',
          ),
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Channel id that will contain this live video'),
        'commentsEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Enable or disable comments for this live video/replay'),
        'description?': type('string').describe('Live video/replay description'),
        'downloadEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Enable or disable downloading for the replay of this live video'),
        'language?': VideoLanguageSetSchema,
        'latencyMode?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3')
          .describe('User can select live latency mode if enabled by the instance'),
        'licence?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('licence id of the video (see [/videos/licences](#operation/getLicences))'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
          .describe('Live video/replay name'),
        'nsfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether or not this live video/replay contains sensitive content'),
        'permanentLive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('User can stream multiple times in a permanent live'),
        'previewfile?': type('File').describe('Live video/replay preview file'),
        'privacy?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4')
          .describe(
            'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          ),
        'saveReplay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'support?': type('string').describe('A text tell the audience how to support the creator'),
        'tags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
                  ),
              ).array(),
            ).and(type('1 <= unknown[] <= 5')),
          )
          .describe('Live video/replay tags (maximum 5 tags each between 2 and 30 characters)'),
        'thumbnailfile?': type('File').describe('Live video/replay thumbnail file'),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
                type({
                  'data?': type(LiveVideoSessionResponseSchema).array(),
                  'total?': 'number.integer',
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
              schema: resolver(type('string[]')),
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
      type(
        type({
          'category?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'category id of the video (see [/videos/categories](#operation/getCategories))',
            ),
          channelId: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Channel id that will contain this video'),
          'commentsEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Enable or disable comments for this video'),
          'description?': type('string').describe('Video description'),
          'downloadEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Enable or disable downloading for this video'),
          'language?': VideoLanguageSetSchema,
          'licence?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('licence id of the video (see [/videos/licences](#operation/getLicences))'),
          name: type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
            .describe('Video name'),
          'nsfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Whether or not this video contains sensitive content'),
          'originallyPublishedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date when the content was originally published'),
          'previewfile?': type('File').describe('Video preview file'),
          'privacy?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3 | 4')
            .describe(
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
            ),
          'scheduleUpdate?': type({
            'privacy?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3 | 4')
              .describe(
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
              ),
            updateAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('When to update the video'),
          }),
          'support?': type('string').describe(
            'A text tell the audience how to support the video creator',
          ),
          'tags?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
                    ),
                ).array(),
              )
                .and(type('1 <= unknown[] <= 5'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            )
            .describe('Video tags (maximum 5 tags each between 2 and 30 characters)'),
          'thumbnailfile?': type('File').describe('Video thumbnail file'),
          'waitTranscoding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Whether or not we wait transcoding before publish the video'),
        }),
      ).and(type({ videofile: type('File').describe('Video file') })),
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
    validator('query', type({ upload_id: 'string' })),
    validator(
      'header',
      type({
        'content-range': 'string',
        'content-length': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
      type({
        'x-upload-content-length': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'x-upload-content-type': 'string',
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
    validator('query', type({ upload_id: 'string' })),
    validator(
      'header',
      type({
        'content-length': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'form',
      type({
        'category?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'category id of the video (see [/videos/categories](#operation/getCategories))',
          ),
        'commentsEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Enable or disable comments for this video'),
        'description?': type('string').describe('Video description'),
        'downloadEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Enable or disable downloading for this video'),
        'language?': VideoLanguageSetSchema,
        'licence?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('licence id of the video (see [/videos/licences](#operation/getLicences))'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
          .describe('Video name'),
        'nsfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether or not this video contains sensitive content'),
        'originallyPublishedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date when the content was originally published'),
        'previewfile?': type('File').describe('Video preview file'),
        'privacy?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4')
          .describe(
            'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          ),
        'scheduleUpdate?': type({
          'privacy?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3 | 4')
            .describe(
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
            ),
          updateAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('When to update the video'),
        }),
        'support?': type('string').describe(
          'A text tell the audience how to support the video creator',
        ),
        'tags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
                  ),
              ).array(),
            ).and(type('1 <= unknown[] <= 5')),
          )
          .describe('Video tags (maximum 5 tags each between 2 and 30 characters)'),
        'thumbnailfile?': type('File').describe('Video thumbnail file'),
        'waitTranscoding?': type('string').describe(
          'Whether or not we wait transcoding before publish the video',
        ),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
                type({ 'data?': type(VideoCaptionSchema).array(), 'total?': 'number.integer' }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        captionLanguage: VideoLanguageSetSchema,
      }),
    ),
    validator('form', type({ 'captionfile?': type('File').describe('The file to upload.') })),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sort?': "'-createdAt' | '-totalReplies'",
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator('json', type({ text: 'unknown' })),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        threadId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    validator('json', type({ text: 'unknown' })),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
                type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                    ),
                ).or('null'),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator('form', type({ username: 'string' })),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator('json', type({ rating: "'like' | 'dislike'" })),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        metric: "'viewers' | 'aggregateWatchTime'",
      }),
    ),
    validator(
      'query',
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type({
                'name?': "'cut'",
                'options?': type({
                  'end?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  'start?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                }),
              }),
              type({ 'name?': "'add-intro'", 'options?': type({ 'file?': 'File' }) }),
              type({ 'name?': "'add-outro'", 'options?': type({ 'file?': 'File' }) }),
              type({ 'name?': "'add-watermark'", 'options?': type({ 'file?': 'File' }) }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).array(),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator('json', type({ transcodingType: "'hls' | 'webtorrent'" })),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
