import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  IdSchema,
  UUIDv4Schema,
  ShortUUIDSchema,
  CurrentPasswordSchema,
  VideoLanguageSetSchema,
  BlockStatusSchema,
  UserExportStateSchema,
  UserImportStateSchema,
  AbuseStateSetSchema,
  VideoSchema,
  ServerErrorSchema,
  VideoDetailsSchema,
  VideoRedundancySchema,
  AccountBlockSchema,
  ServerBlockSchema,
  BlocklistSubscriptionSchema,
  AutoMuteListSchema,
  CommentAutoTagPoliciesSchema,
  VideoAutoTagPoliciesSchema,
  AutomaticTagAvailableSchema,
  VideoImportsListSchema,
  AbuseSchema,
  AbuseMessageSchema,
  VideoBlacklistSchema,
  VideoBlacklistCreateSchema,
  VideoBlacklistUpdateSchema,
  ChangeOwnershipSchema,
  VideoPlaylistSchema,
  VideoCommentThreadTreeSchema,
  VideoCommentForOwnerOrAdminSchema,
  StoryboardSchema,
  VideoCaptionSchema,
  VideoChaptersSchema,
  VideoSourceSchema,
  ActorImageSchema,
  AccountSchema,
  UserViewingVideoSchema,
  VideoStatsOverallSchema,
  VideoStatsUserAgentSchema,
  VideoStatsRetentionSchema,
  VideoStatsTimeserieSchema,
  ServerConfigSchema,
  SendClientLogSchema,
  ServerStatsSchema,
  ServerConfigAboutSchema,
  ServerConfigCustomSchema,
  CustomHomepageSchema,
  FollowSchema,
  PredefinedAbuseReasonsSchema,
  JobTypeSchema,
  JobSchema,
  AddUserResponseSchema,
  VideoUploadRequestResumableSchema,
  VideoUploadResponseSchema,
  VideoReplaceSourceRequestResumableSchema,
  UserImportResumableSchema,
  CommentThreadResponseSchema,
  CommentThreadPostResponseSchema,
  VideoTokenResponseSchema,
  VideoListResponseSchema,
  ChannelActivityListResponseSchema,
  UserNotificationSettingsSchema,
  UserSchema,
  UserWithStatsSchema,
  AddUserSchema,
  UpdateUserSchema,
  UpdateMeSchema,
  GetMeVideoRatingSchema,
  VideoRatingSchema,
  RegisterUserSchema,
  UserRegistrationRequestSchema,
  UserRegistrationAcceptOrRejectSchema,
  AuditLogActionSchema,
  AuditLogEntityTypeSchema,
  AuditLogSchema,
  UserRegistrationStateSchema,
  UserRegistrationSchema,
  OAuthClientSchema,
  OAuthTokenPasswordSchema,
  OAuthTokenRefreshTokenSchema,
  VideoChannelSchema,
  VideoChannelCreateSchema,
  VideoChannelUpdateSchema,
  VideoChannelListSchema,
  ImportVideosInChannelCreateSchema,
  VideoChannelSyncSchema,
  VideoChannelSyncListSchema,
  VideoChannelSyncCreateSchema,
  NewFeatureInfoTypeSchema,
  NotificationListResponseSchema,
  PluginSchema,
  PluginResponseSchema,
  LiveVideoUpdateSchema,
  LiveVideoResponseSchema,
  LiveScheduleSchema,
  TokenSessionSchema,
  RequestTwoFactorResponseSchema,
  LiveVideoSessionResponseSchema,
  PlaybackMetricCreateSchema,
  RunnerRegistrationTokenSchema,
  RunnerSchema,
  RunnerVersionSchema,
  RunnerJobTypeSchema,
  RunnerJobPayloadSchema,
  RunnerJobSchema,
  RunnerJobAdminSchema,
  WatchedWordsListsSchema,
  WatchedWordsSubscriptionSchema,
  VideoPasswordListSchema,
  AddVideoPasswordsSchema,
  VideoEmbedPrivacySchema,
  PlayerVideoSettingsSchema,
  PlayerChannelSettingsSchema,
  PlayerVideoSettingsUpdateSchema,
  PlayerChannelSettingsUpdateSchema,
  VideoChannelCollaboratorSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/accounts/:name',
    describeRoute({
      tags: ['Accounts'],
      summary: 'Get an account',
      operationId: 'getAccount',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(AccountSchema) } },
        },
        '404': { description: 'account not found' },
      },
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/videos',
    describeRoute({
      tags: ['Accounts', 'Video'],
      summary: 'List videos of an account',
      operationId: 'getAccountVideos',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
        },
      },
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
        'skipCount?': "'true' | 'false'",
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
        'nsfw?': "'true' | 'false'",
        'nsfwFlagsIncluded?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4')
          .describe(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        'nsfwFlagsExcluded?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4')
          .describe(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        'aiUsageOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3 | 4')
              .describe(
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('1 | 2 | 3 | 4')
                  .describe(
                    '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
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
        'includeScheduledLive?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'categoryOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe(
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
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
                    'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                  ),
              ).array(),
            ),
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
              .describe(
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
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
                    'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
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
        'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
        'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasWebVideoFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'host?': 'string',
        'autoTagOneOf?': type('unknown').pipe((data, ctx) => {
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
        'stateOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type('unknown').pipe(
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
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'privacyOneOf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4 | 5')
          .describe(
            'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          ),
        'excludeAlreadyWatched?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/followers',
    describeRoute({
      tags: ['Accounts'],
      summary: 'List followers of an account',
      security: [{ OAuth2: [] }],
      operationId: 'getAccountFollowers',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(FollowSchema).array() }),
              ),
            },
          },
        },
      },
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
    '/api/v1/accounts',
    describeRoute({
      tags: ['Accounts'],
      summary: 'List accounts',
      operationId: 'getAccounts',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(AccountSchema).array() }),
              ),
            },
          },
        },
      },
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
    '/api/v1/config',
    describeRoute({
      tags: ['Config'],
      summary: 'Get instance public configuration',
      operationId: 'getConfig',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ServerConfigSchema),
              examples: { nightly: { externalValue: 'https://peertube2.cpy.re/api/v1/config' } },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/about',
    describeRoute({
      summary: 'Get instance "About" information',
      description:
        'Translatable information is returned in the language of the request, using the `x-peertube-language` header\nor the `Accept-Language` header. If the instance has no translation for this language, the default information is returned.\n',
      operationId: 'getAbout',
      tags: ['Config'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ServerConfigAboutSchema),
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/api/v1/config/about' },
              },
            },
          },
        },
      },
    }),
    validator('header', type({ 'x-peertube-language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/custom',
    describeRoute({
      summary: 'Get instance runtime configuration',
      operationId: 'getCustomConfig',
      tags: ['Config'],
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(ServerConfigCustomSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/config/custom',
    describeRoute({
      summary: 'Set instance runtime configuration',
      description:
        'Changing `instance.customizations.javascript` or `instance.customizations.css` requires a [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation): set `currentPassword` at the root of the request body.\n',
      operationId: 'putCustomConfig',
      tags: ['Config'],
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '200': { description: 'successful operation' },
        '400': {
          'x-summary': 'field inconsistencies',
          description:
            'Arises when:\n  - the emailer is disabled and the instance is open to registrations\n  - web videos and hls are disabled with transcoding enabled - you need at least one enabled\n  - the custom JavaScript or CSS changed and `currentPassword` is missing\n',
        },
        '403': {
          description:
            'invalid `currentPassword`, or password confirmation unavailable for this user',
        },
        '429': { description: 'too many failed password confirmations' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/config/custom',
    describeRoute({
      summary: 'Delete instance runtime configuration',
      operationId: 'delCustomConfig',
      tags: ['Config'],
      security: [{ OAuth2: ['admin'] }],
      responses: { '200': { description: 'successful operation' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/config/instance-banner/pick',
    describeRoute({
      summary: 'Update instance banner',
      operationId: 'updateInstanceBanner',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Config'],
      responses: {
        '204': { description: 'successful operation' },
        '413': {
          description: 'image file too large',
          headers: {
            'X-File-Maximum-Size': {
              schema: { type: 'string', format: 'Nginx size' },
              description: 'Maximum file size for the banner',
            },
          },
        },
      },
    }),
    validator('form', type({ 'bannerfile?': type('File').describe('The file to upload.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/config/instance-banner',
    describeRoute({
      summary: 'Delete instance banner',
      operationId: 'deleteInstanceBanner',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Config'],
      responses: { '204': { description: 'successful operation' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/config/instance-avatar/pick',
    describeRoute({
      summary: 'Update instance avatar',
      operationId: 'updateInstanceAvatar',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Config'],
      responses: {
        '204': { description: 'successful operation' },
        '413': {
          description: 'image file too large',
          headers: {
            'X-File-Maximum-Size': {
              schema: { type: 'string', format: 'Nginx size' },
              description: 'Maximum file size for the avatar',
            },
          },
        },
      },
    }),
    validator('form', type({ 'avatarfile?': type('File').describe('The file to upload.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/config/instance-avatar',
    describeRoute({
      summary: 'Delete instance avatar',
      operationId: 'deleteInstanceAvatar',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Config'],
      responses: { '204': { description: 'successful operation' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/config/instance-logo/:logoType/pick',
    describeRoute({
      summary: 'Update instance logo',
      operationId: 'updateInstanceLogo',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Config'],
      responses: {
        '204': { description: 'successful operation' },
        '413': {
          description: 'image file too large',
          headers: {
            'X-File-Maximum-Size': {
              schema: { type: 'string', format: 'Nginx size' },
              description: 'Maximum file size for the banner',
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({ logoType: "'favicon' | 'header-wide' | 'header-square' | 'opengraph'" }),
    ),
    validator('form', type({ 'logofile?': type('File').describe('The file to upload.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/config/instance-logo/:logoType',
    describeRoute({
      summary: 'Delete instance logo',
      operationId: 'deleteInstanceLogo',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Config'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator(
      'param',
      type({ logoType: "'favicon' | 'header-wide' | 'header-square' | 'opengraph'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/custom-pages/homepage/instance',
    describeRoute({
      summary: 'Get instance custom homepage',
      operationId: 'getInstanceHomepage',
      tags: ['Homepage'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(CustomHomepageSchema) } },
        },
        '404': { description: 'No homepage set' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/custom-pages/homepage/instance',
    describeRoute({
      summary: 'Set instance custom homepage',
      operationId: 'updateInstanceHomepage',
      tags: ['Homepage'],
      security: [{ OAuth2: ['admin'] }],
      responses: { '204': { description: 'successful operation' } },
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
      summary: 'Pause job queue',
      operationId: 'pauseJobQueue',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Job'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator(
      'json',
      type({
        'processRoles?': type(type("'primary' | 'secondary'").array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Roles of the PeerTube processes that must pause their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/jobs/resume',
    describeRoute({
      summary: 'Resume job queue',
      operationId: 'resumeJobQueue',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Job'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator(
      'json',
      type({
        'processRoles?': type(type("'primary' | 'secondary'").array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Roles of the PeerTube processes that must resume their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/jobs/:state',
    describeRoute({
      summary: 'List instance jobs',
      operationId: 'getJobs',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Job'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'total?': 'number.integer',
                  'data?': type(type(JobSchema).array()).and(type('unknown[] <= 100')),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({ state: "'' | 'active' | 'completed' | 'failed' | 'waiting' | 'delayed'" }),
    ),
    validator(
      'query',
      type({
        'jobType?': JobTypeSchema,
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
    '/api/v1/jobs/:jobType/:jobId/cancel',
    describeRoute({
      summary: 'Cancel a job',
      description:
        'Abort a running job and its underlying ffmpeg/child process. Only active jobs that support cancellation can be cancelled.',
      operationId: 'cancelJob',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Job'],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'job not found' },
        '409': { description: 'job cannot be cancelled (not active or not cancellable)' },
      },
    }),
    validator('param', type({ jobType: JobTypeSchema, jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/followers',
    describeRoute({
      operationId: 'listInstanceFollowers',
      tags: ['Instance Follows'],
      summary: 'List instances following the server',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(FollowSchema).array() }),
              ),
            },
          },
        },
      },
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
    '/api/v1/server/followers/:handle',
    describeRoute({
      summary: 'Remove or reject a follower to your server',
      operationId: 'removeInstanceFollower',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Instance Follows'],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'follower not found' },
      },
    }),
    validator('param', type({ handle: 'string.email' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/followers/:handle/reject',
    describeRoute({
      summary: 'Reject a pending follower to your server',
      operationId: 'rejectInstanceFollower',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Instance Follows'],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'follower not found' },
      },
    }),
    validator('param', type({ handle: 'string.email' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/followers/:handle/accept',
    describeRoute({
      summary: 'Accept a pending follower to your server',
      operationId: 'acceptInstanceFollower',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Instance Follows'],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'follower not found' },
      },
    }),
    validator('param', type({ handle: 'string.email' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/following',
    describeRoute({
      operationId: 'listInstanceFollowing',
      tags: ['Instance Follows'],
      summary: 'List instances followed by the server',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(FollowSchema).array() }),
              ),
            },
          },
        },
      },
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
      operationId: 'followActors',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Instance Follows'],
      summary: 'Follow a list of actors (PeerTube instance, channel or account)',
      responses: {
        '204': { description: 'successful operation' },
        '500': { description: 'cannot follow a non-HTTPS server' },
      },
    }),
    validator(
      'json',
      type({
        'hosts?': type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'handles?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/server/following/:hostOrHandle',
    describeRoute({
      summary: 'Unfollow an actor (PeerTube instance, channel or account)',
      operationId: 'unfollowActor',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Instance Follows'],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'host or handle not found' },
      },
    }),
    validator('param', type({ hostOrHandle: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users',
    describeRoute({
      summary: 'List users',
      operationId: 'getUsers',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Users'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(type(UserSchema).array()) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'search?': 'string',
        'blocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'role?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2')
          .describe('The user role (Admin = `0`, Moderator = `1`, User = `2`)'),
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
      summary: 'Create a user',
      operationId: 'addUser',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Users'],
      responses: {
        '200': {
          description: 'user created',
          content: { 'application/json': { schema: resolver(AddUserResponseSchema) } },
          links: {
            GetUser: { operationId: 'getUser', parameters: { id: '$response.body#/user/id' } },
            PutUser: { operationId: 'putUser', parameters: { id: '$response.body#/user/id' } },
            DelUser: { operationId: 'delUser', parameters: { id: '$response.body#/user/id' } },
          },
        },
        '403': { description: 'insufficient authority to create an admin or moderator' },
      },
    }),
    validator('json', AddUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:id',
    describeRoute({
      summary: 'Get a user',
      security: [{ OAuth2: [] }],
      tags: ['Users'],
      operationId: 'getUser',
      responses: {
        '200': {
          'x-summary': 'successful operation',
          description:
            "As an admin/moderator, you can request a response augmented with statistics about the user's\nmoderation relations and videos usage, by using the `withStats` parameter.\n",
          content: {
            'application/json': { schema: resolver(type(UserSchema).or(UserWithStatsSchema)) },
          },
        },
      },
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
      summary: 'Update a user',
      security: [{ OAuth2: [] }],
      tags: ['Users'],
      operationId: 'putUser',
      responses: { '204': { description: 'successful operation' } },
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
      summary: 'Delete a user',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Users'],
      operationId: 'delUser',
      responses: { '204': { description: 'successful operation' } },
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
    '/api/v1/users/:id/block',
    describeRoute({
      summary: 'Block a user',
      operationId: 'blockUser',
      description: 'Prevent a user from logging in and interacting with the instance',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Users'],
      responses: {
        '204': { description: 'successful operation' },
        '400': { description: 'invalid user id' },
        '403': { description: 'insufficient permissions to block users' },
        '404': { description: 'user not found' },
      },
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
        'reason?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Optional reason for blocking the user'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:id/unblock',
    describeRoute({
      summary: 'Unblock a user',
      operationId: 'unblockUser',
      description: 'Allow a previously blocked user to login and interact with the instance',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Users'],
      responses: {
        '204': { description: 'successful operation' },
        '400': { description: 'invalid user id' },
        '403': { description: 'insufficient permissions to unblock users' },
        '404': { description: 'user not found' },
      },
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
    '/api/v1/oauth-clients/local',
    describeRoute({
      summary: 'Login prerequisite',
      description:
        'You need to retrieve a client id and secret before [logging in](https://docs.joinpeertube.org/api-rest-reference/api/operations/getoauthtoken.html).',
      operationId: 'getOAuthClient',
      tags: ['Session'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(OAuthClientSchema) } },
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
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/token',
    describeRoute({
      summary: 'Login',
      operationId: 'getOAuthToken',
      description:
        'With your [client id and secret](https://docs.joinpeertube.org/api-rest-reference/api/operations/getoauthclient.html), you can retrieve an access and refresh tokens.',
      tags: ['Session'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'token_type?': 'string',
                  'access_token?': type('string').describe('valid for 1 day'),
                  'refresh_token?': type('string').describe('valid for 2 weeks'),
                  'expires_in?': 'number.integer >= 0',
                  'refresh_token_expires_in?': 'number.integer >= 0',
                }),
              ),
            },
          },
        },
        '400': {
          'x-summary': 'client or credentials are invalid',
          description:
            'Disambiguate via `code`:\n- `invalid_client` for an unmatched `client_id`\n- `invalid_grant` for unmatched credentials\n',
        },
        '401': {
          'x-summary': 'token expired or two factor header is missing',
          description:
            'Disambiguate via `code`:\n- default value for a regular authentication failure\n- `invalid_token` for an expired token\n- `missing_two_factor` if two factor header is missing\n',
        },
      },
    }),
    validator('header', type({ 'x-peertube-otp?': 'string' })),
    validator(
      'form',
      type(type(OAuthTokenPasswordSchema).and({ grant_type: "'password'" })).or(
        type(OAuthTokenRefreshTokenSchema).and({ grant_type: "'refresh_token'" }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/revoke-token',
    describeRoute({
      summary: 'Logout',
      description:
        'Revokes your access token and its associated refresh token, destroying your current session.',
      operationId: 'revokeOAuthToken',
      tags: ['Session'],
      security: [{ OAuth2: [] }],
      responses: { '200': { description: 'successful operation' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:id/token-sessions',
    describeRoute({
      summary: 'List token sessions',
      operationId: 'listUserTokenSessions',
      tags: ['Session'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(TokenSessionSchema).array() }),
              ),
            },
          },
        },
      },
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
    '/api/v1/users/:id/token-sessions/:tokenSessionId/revoke',
    describeRoute({
      summary: 'Revoke a token session',
      operationId: 'revokeUserTokenSession',
      tags: ['Session'],
      security: [{ OAuth2: [] }],
      responses: { '200': { description: 'successful operation' } },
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
        tokenSessionId: type('string')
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
    '/api/v1/users/ask-send-verify-email',
    describeRoute({
      summary: 'Resend user verification link',
      operationId: 'resendEmailToVerifyUser',
      tags: ['Users', 'Register'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('json', type({ email: type('string').describe('User email') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/registrations/ask-send-verify-email',
    describeRoute({
      summary: 'Resend verification link to registration request email',
      operationId: 'resendEmailToVerifyRegistration',
      tags: ['Register'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('json', type({ email: type('string').describe('Registration email') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:id/verify-email',
    describeRoute({
      summary: 'Verify a user',
      operationId: 'verifyUser',
      description:
        'Following a user registration, the new user will receive an email asking to click a link\ncontaining a secret.\nThis endpoint can also be used to verify a new email set in the user account.\n',
      tags: ['Users', 'Register'],
      responses: {
        '204': { description: 'successful operation' },
        '403': { description: 'invalid verification string' },
        '404': { description: 'user not found' },
      },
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
    validator('json', type({ verificationString: 'string.url', 'isPendingEmail?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/registrations/:registrationId/verify-email',
    describeRoute({
      summary: 'Verify a registration email',
      operationId: 'verifyRegistrationEmail',
      description:
        'Following a user registration request, the user will receive an email asking to click a link\ncontaining a secret.\n',
      tags: ['Register'],
      responses: {
        '204': { description: 'successful operation' },
        '403': { description: 'invalid verification string' },
        '404': { description: 'registration not found' },
      },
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
    '/api/v1/users/ask-reset-password',
    describeRoute({
      summary: 'Ask to reset password',
      operationId: 'askResetPassword',
      description: 'An email containing a reset password link',
      tags: ['Users'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('json', type({ email: type('string').describe('User email') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:id/reset-password',
    describeRoute({
      summary: 'Reset password',
      operationId: 'resetPassword',
      tags: ['Users'],
      responses: {
        '204': { description: 'successful operation' },
        '403': { description: 'invalid verification string' },
        '404': { description: 'user not found' },
      },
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
    validator('json', type({ verificationString: 'string.url', password: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:id/two-factor/request',
    describeRoute({
      summary: 'Request two factor auth',
      operationId: 'requestTwoFactor',
      description: 'Request two factor authentication for a user',
      security: [{ OAuth2: [] }],
      tags: ['Users'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(type(RequestTwoFactorResponseSchema).array()) },
          },
        },
        '403': { description: 'invalid password' },
        '404': { description: 'user not found' },
        '429': { description: 'too many password checks for this user' },
      },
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
    '/api/v1/users/:id/two-factor/confirm-request',
    describeRoute({
      summary: 'Confirm two factor auth',
      operationId: 'confirmTwoFactorRequest',
      description: 'Confirm a two factor authentication request',
      security: [{ OAuth2: [] }],
      tags: ['Users'],
      responses: {
        '204': { description: 'successful operation' },
        '403': { description: 'invalid request token or OTP token' },
        '404': { description: 'user not found' },
      },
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
        requestToken: type('string').describe('Token to identify the two factor request'),
        otpToken: type('string').describe('OTP token generated by the app'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:id/two-factor/disable',
    describeRoute({
      summary: 'Disable two factor auth',
      operationId: 'disableTwoFactor',
      description: 'Disable two factor authentication of a user',
      security: [{ OAuth2: [] }],
      tags: ['Users'],
      responses: {
        '204': { description: 'successful operation' },
        '403': { description: 'invalid password' },
        '404': { description: 'user not found' },
        '429': { description: 'too many password checks for this user' },
      },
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
        'currentPassword?': type('string').describe(
          'Password of the currently authenticated user. Users of an id and pass auth plugin must use the password they log in with',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/users/:userId/imports/import-resumable',
    describeRoute({
      summary: 'Send chunk for the resumable user import',
      description:
        '**PeerTube >= 6.1** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to continue, pause or resume the import of the archive',
      operationId: 'userImportResumable',
      security: [{ OAuth2: [] }],
      tags: ['User Imports'],
      responses: {
        '204': { description: 'last chunk received: successful operation' },
        '308': {
          description: 'resume incomplete',
          headers: {
            Range: { schema: { type: 'string', example: 'bytes=0-262143' } },
            'Content-Length': { schema: { type: 'number', example: 0 } },
          },
        },
        '400': {
          description:
            'chunk is smaller than `import.users.resumableUpload.minChunkSize` of the server config or 1/10,000 of the file size (and is not the last one)',
        },
        '503': {
          description: 'upload is already being processed',
          headers: { 'Retry-After': { schema: { type: 'number', example: 300 } } },
        },
      },
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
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
    '/api/v1/users/:userId/imports/import-resumable',
    describeRoute({
      summary: 'Initialize the resumable user import',
      description:
        '**PeerTube >= 6.1** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to initialize the import of the archive',
      operationId: 'userImportResumableInit',
      security: [{ OAuth2: [] }],
      tags: ['User Imports'],
      responses: {
        '201': {
          description: 'created',
          headers: {
            Location: { schema: { type: 'string', format: 'url' } },
            'Content-Length': { schema: { type: 'number', example: 0 } },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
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
    validator('json', UserImportResumableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:userId/imports/import-resumable',
    describeRoute({
      summary: 'Cancel the resumable user import',
      description:
        '**PeerTube >= 6.1** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to cancel the resumable user import',
      operationId: 'userImportResumableCancel',
      security: [{ OAuth2: [] }],
      tags: ['User Imports'],
      responses: {
        '204': {
          description: 'import cancelled',
          headers: { 'Content-Length': { schema: { type: 'number', example: 0 } } },
        },
      },
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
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
    '/api/v1/users/:userId/imports/latest',
    describeRoute({
      summary: 'Get latest user import',
      description: '**PeerTube >= 6.1**',
      operationId: 'getLatestUserImport',
      security: [{ OAuth2: [] }],
      tags: ['User Imports'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': 'number.integer',
                  'state?': type({ 'id?': UserImportStateSchema, 'label?': 'string' }),
                  'createdAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        userId: type('string')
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
    '/api/v1/users/:userId/exports/request',
    describeRoute({
      summary: 'Request user export',
      operationId: 'requestUserExport',
      description: 'Request an archive of user data. An email is sent when the archive is ready.',
      security: [{ OAuth2: [] }],
      tags: ['User Exports'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(type({ 'export?': type({ 'id?': 'number.integer' }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        userId: type('string')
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
        'withVideoFiles?': type('boolean').describe(
          'Whether to include video files in the archive',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:userId/exports',
    describeRoute({
      summary: 'List user exports',
      description: '**PeerTube >= 6.1**',
      operationId: 'listUserExports',
      security: [{ OAuth2: [] }],
      tags: ['User Exports'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': 'number.integer',
                  'state?': type({ 'id?': UserExportStateSchema, 'label?': 'string' }),
                  'size?': type('number.integer').describe('Size of the archive file in bytes'),
                  'privateDownloadUrl?': type('string').describe(
                    'This URL already contains the JWT token, so no additional authentication credentials are required',
                  ),
                  'createdAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  'expiresOn?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:userId/exports/:id',
    describeRoute({
      summary: 'Delete a user export',
      description: '**PeerTube >= 6.1**',
      operationId: 'deleteUserExport',
      security: [{ OAuth2: [] }],
      tags: ['User Exports'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
    '/api/v1/users/me',
    describeRoute({
      summary: 'Get my user information',
      operationId: 'getUserInfo',
      security: [{ OAuth2: ['user'] }],
      tags: ['My User'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(type(UserSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/users/me',
    describeRoute({
      summary: 'Update my user information',
      operationId: 'putUserInfo',
      security: [{ OAuth2: ['user'] }],
      tags: ['My User'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('json', UpdateMeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/me',
    describeRoute({
      summary: 'Delete my account',
      operationId: 'deleteMe',
      description: "Delete the authenticated user's account and all associated data",
      security: [{ OAuth2: ['user'] }],
      tags: ['My User'],
      responses: {
        '204': { description: 'successful operation - account deleted' },
        '400': { description: 'invalid request parameters' },
        '401': { description: 'authentication required' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/videos/comments',
    describeRoute({
      summary: "List comments on user's videos",
      operationId: 'listMyVideosComments',
      description: '**PeerTube >= 6.2**',
      security: [{ OAuth2: [] }],
      tags: ['Video Comments'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'total?': 'number.integer',
                  'data?': type(VideoCommentForOwnerOrAdminSchema).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'search?': 'string',
        'searchAccount?': 'string',
        'searchVideo?': 'string',
        'videoId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'videoChannelId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'autoTagOneOf?': type('unknown').pipe((data, ctx) => {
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
        'isHeldForReview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCollaborations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/videos/imports',
    describeRoute({
      summary: 'Get video imports of my user',
      operationId: 'getMyVideoImports',
      security: [{ OAuth2: ['user'] }],
      tags: ['Videos', 'My User'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoImportsListSchema) } },
        },
      },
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
        'includeCollaborations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'videoId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'targetUrl?': 'string',
        'videoChannelSyncId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'search?': 'string',
        'stateOneOf?': type('unknown').pipe(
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
      summary: 'Get my user used quota',
      operationId: 'getMyVideoQuotaUsed',
      security: [{ OAuth2: ['user'] }],
      tags: ['My User'],
      responses: {
        '200': {
          description: 'successful operation',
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
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/videos/:videoIdOrUUID/rating',
    describeRoute({
      summary: 'Get rate of my user for a video',
      operationId: 'getMyVideoRating',
      security: [{ OAuth2: [] }],
      tags: ['My User', 'Video Rates'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(GetMeVideoRatingSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        videoIdOrUUID: type('unknown').pipe((data, ctx) => {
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
    '/api/v1/users/me/videos',
    describeRoute({
      summary: 'List videos of my user',
      operationId: 'listMyVideos',
      security: [{ OAuth2: ['user'] }],
      tags: ['My User', 'Videos'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'channelNameOneOf?': type('unknown').pipe((data, ctx) => {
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
        'skipCount?': "'true' | 'false'",
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
        'nsfw?': "'true' | 'false'",
        'nsfwFlagsIncluded?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4')
          .describe(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        'nsfwFlagsExcluded?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4')
          .describe(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        'aiUsageOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3 | 4')
              .describe(
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('1 | 2 | 3 | 4')
                  .describe(
                    '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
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
        'includeScheduledLive?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'categoryOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe(
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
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
                    'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                  ),
              ).array(),
            ),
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
              .describe(
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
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
                    'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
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
        'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
        'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasWebVideoFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'host?': 'string',
        'autoTagOneOf?': type('unknown').pipe((data, ctx) => {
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
        'stateOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type('unknown').pipe(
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
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'privacyOneOf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4 | 5')
          .describe(
            'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          ),
        'excludeAlreadyWatched?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search?': 'string',
        'includeCollaborations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/subscriptions',
    describeRoute({
      summary: 'List my user subscriptions',
      operationId: 'listMySubscriptions',
      security: [{ OAuth2: ['user'] }],
      tags: ['My Subscriptions'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoChannelListSchema) } },
        },
      },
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
        'sort?': "'-id' | '-createdAt' | '-channelUpdatedAt'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/me/subscriptions',
    describeRoute({
      operationId: 'addMySubscription',
      tags: ['My Subscriptions'],
      summary: 'Add subscription to my user',
      security: [{ OAuth2: ['user'] }],
      responses: { '204': { description: 'successful operation' } },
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
      summary: 'Get if subscriptions exist for my user',
      operationId: 'getMySubscriptionsExist',
      security: [{ OAuth2: ['user'] }],
      tags: ['My Subscriptions'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
      },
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
      summary: 'List videos of subscriptions of my user',
      operationId: 'listMySubscriptionsVideos',
      security: [{ OAuth2: ['user'] }],
      tags: ['My Subscriptions', 'Videos'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
        },
      },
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
        'skipCount?': "'true' | 'false'",
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
        'nsfw?': "'true' | 'false'",
        'nsfwFlagsIncluded?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4')
          .describe(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        'nsfwFlagsExcluded?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4')
          .describe(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        'aiUsageOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3 | 4')
              .describe(
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('1 | 2 | 3 | 4')
                  .describe(
                    '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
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
        'includeScheduledLive?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'categoryOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe(
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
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
                    'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                  ),
              ).array(),
            ),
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
              .describe(
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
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
                    'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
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
        'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
        'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasWebVideoFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'host?': 'string',
        'autoTagOneOf?': type('unknown').pipe((data, ctx) => {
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
        'stateOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type('unknown').pipe(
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
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'privacyOneOf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4 | 5')
          .describe(
            'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          ),
        'excludeAlreadyWatched?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/subscriptions/:subscriptionHandle',
    describeRoute({
      summary: 'Get subscription of my user',
      operationId: 'getMySubscription',
      security: [{ OAuth2: ['user'] }],
      tags: ['My Subscriptions'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoChannelSchema) } },
        },
      },
    }),
    validator('param', type({ subscriptionHandle: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/me/subscriptions/:subscriptionHandle',
    describeRoute({
      summary: 'Delete subscription of my user',
      operationId: 'deleteMySubscription',
      security: [{ OAuth2: ['user'] }],
      tags: ['My Subscriptions'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ subscriptionHandle: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/notifications',
    describeRoute({
      summary: 'List my notifications',
      operationId: 'listMyNotifications',
      security: [{ OAuth2: [] }],
      tags: ['My Notifications'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(NotificationListResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'typeOneOf?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .pipe(
                type.enumerated(
                  1,
                  2,
                  3,
                  4,
                  5,
                  6,
                  7,
                  8,
                  9,
                  10,
                  11,
                  12,
                  13,
                  14,
                  15,
                  16,
                  17,
                  18,
                  19,
                  20,
                  21,
                  22,
                  23,
                  24,
                  25,
                  26,
                  27,
                  28,
                  29,
                  30,
                  31,
                  32,
                  33,
                  34,
                ),
              )
              .describe(
                'Notification type. One of the following values:\n\n  - `1` NEW_VIDEO_FROM_SUBSCRIPTION\n\n  - `2` NEW_COMMENT_ON_MY_VIDEO\n\n  - `3` NEW_ABUSE_FOR_MODERATORS\n\n  - `4` BLACKLIST_ON_MY_VIDEO\n\n  - `5` UNBLACKLIST_ON_MY_VIDEO\n\n  - `6` MY_VIDEO_PUBLISHED\n\n  - `7` MY_VIDEO_IMPORT_SUCCESS\n\n  - `8` MY_VIDEO_IMPORT_ERROR\n\n  - `9` NEW_USER_REGISTRATION\n\n  - `10` NEW_FOLLOW\n\n  - `11` COMMENT_MENTION\n\n  - `12` VIDEO_AUTO_BLACKLIST_FOR_MODERATORS\n\n  - `13` NEW_INSTANCE_FOLLOWER\n\n  - `14` AUTO_INSTANCE_FOLLOWING\n\n  - `15` ABUSE_STATE_CHANGE\n\n  - `16` ABUSE_NEW_MESSAGE\n\n  - `17` NEW_PLUGIN_VERSION\n\n  - `18` NEW_PEERTUBE_VERSION\n\n  - `19` MY_VIDEO_STUDIO_EDITION_FINISHED\n\n  - `20` NEW_USER_REGISTRATION_REQUEST\n\n  - `21` NEW_LIVE_FROM_SUBSCRIPTION\n\n  - `22` MY_VIDEO_TRANSCRIPTION_GENERATED\n\n  - `23` INVITED_TO_COLLABORATE_TO_CHANNEL\n\n  - `24` ACCEPTED_TO_COLLABORATE_TO_CHANNEL\n\n  - `25` REFUSED_TO_COLLABORATE_TO_CHANNEL\n\n  - `26` VIDEO_OWNERSHIP_CHANGED_REQUEST\n\n  - `27` VIDEO_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `28` VIDEO_OWNERSHIP_CHANGED_REJECTED\n\n  - `29` CHANNEL_OWNERSHIP_CHANGED_REQUEST\n\n  - `30` CHANNEL_OWNERSHIP_CHANGED_ACCEPTED\n\n  - `31` CHANNEL_OWNERSHIP_CHANGED_REJECTED\n\n  - `32` AUTOMATIC_BLOCKLIST_UPDATE\n\n  - `33` MY_VIDEO_STUDIO_EDITION_ERROR\n\n  - `34` MY_VIDEO_DUPLICATION_ERROR\n',
              ),
          ).array(),
        ),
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
      summary: 'Mark notifications as read by their id',
      operationId: 'markMyNotificationsAsRead',
      security: [{ OAuth2: [] }],
      tags: ['My Notifications'],
      responses: { '204': { description: 'successful operation' } },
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
      summary: 'Mark all my notification as read',
      operationId: 'markAllMyNotificationsAsRead',
      security: [{ OAuth2: [] }],
      tags: ['My Notifications'],
      responses: { '204': { description: 'successful operation' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/users/me/notification-settings',
    describeRoute({
      summary: 'Update my notification settings',
      operationId: 'updateMyNotificationSettings',
      security: [{ OAuth2: [] }],
      tags: ['My Notifications'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('json', UserNotificationSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/me/new-feature-info/read',
    describeRoute({
      operationId: 'markMyNewFeatureInfoAsRead',
      tags: ['My User'],
      summary: 'Mark feature info as read',
      description: '**PeerTube >= v8.0.0',
      security: [{ OAuth2: ['user'] }],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('json', type({ feature: NewFeatureInfoTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/history/videos',
    describeRoute({
      summary: 'List watched videos history',
      operationId: 'listMyVideoHistory',
      security: [{ OAuth2: [] }],
      tags: ['My History'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
        },
      },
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
  .delete(
    '/api/v1/users/me/history/videos/:videoIdOrUUID',
    describeRoute({
      summary: 'Delete history element',
      operationId: 'deleteMyVideoHistoryElement',
      security: [{ OAuth2: [] }],
      tags: ['My History'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator(
      'param',
      type({
        videoIdOrUUID: type('unknown').pipe((data, ctx) => {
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
    '/api/v1/users/me/history/videos/remove',
    describeRoute({
      summary: 'Clear video history',
      operationId: 'clearMyVideoHistory',
      security: [{ OAuth2: [] }],
      tags: ['My History'],
      responses: { '204': { description: 'successful operation' } },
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
  .post(
    '/api/v1/users/me/avatar/pick',
    describeRoute({
      summary: 'Update my user avatar',
      operationId: 'updateMyAvatar',
      security: [{ OAuth2: [] }],
      tags: ['My User'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(type({ 'avatars?': type(ActorImageSchema).array() })),
            },
          },
        },
        '413': {
          description: 'image file too large',
          headers: {
            'X-File-Maximum-Size': {
              schema: { type: 'string', format: 'Nginx size' },
              description: 'Maximum file size for the avatar',
            },
          },
        },
      },
    }),
    validator('form', type({ 'avatarfile?': type('File').describe('The file to upload') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/me/avatar',
    describeRoute({
      summary: 'Delete my avatar',
      operationId: 'deleteMyAvatar',
      security: [{ OAuth2: [] }],
      tags: ['My User'],
      responses: { '204': { description: 'successful operation' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/register',
    describeRoute({
      summary: 'Register a user',
      operationId: 'registerUser',
      description:
        'Signup has to be enabled and signup approval is not required.\n\nA plugin can still require approval for this registration: the user is not created, a registration request is created instead\nand returned with a `pending` state. If no `registrationReason` is provided, a default one is used.\n',
      tags: ['Register'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'state?': type({ 'id?': UserRegistrationStateSchema, 'label?': 'string' }),
                }),
              ),
            },
          },
        },
        '400': { description: 'request error' },
        '403': {
          description:
            'user registration is not enabled, user limit is reached, registration is not allowed for the ip, requires approval or blocked by a plugin',
        },
        '409': { description: 'a user with this username, channel name or email already exists' },
      },
    }),
    validator(
      'json',
      type(RegisterUserSchema).and(
        type({
          'registrationReason?': type('string').describe(
            'reason for the user to register on the instance, stored if a plugin requires approval of this registration',
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/registrations/request',
    describeRoute({
      summary: 'Request registration',
      description: 'Signup has to be enabled and require approval on the instance',
      operationId: 'requestRegistration',
      tags: ['Register'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'state?': type({ 'id?': UserRegistrationStateSchema, 'label?': 'string' }),
                }),
              ),
            },
          },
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
    }),
    validator('json', UserRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/registrations/:registrationId/accept',
    describeRoute({
      security: [{ OAuth2: ['admin', 'moderator'] }],
      summary: 'Accept registration',
      operationId: 'acceptRegistration',
      tags: ['Register'],
      responses: { '204': { description: 'successful operation' } },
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
      security: [{ OAuth2: ['admin', 'moderator'] }],
      summary: 'Reject registration',
      operationId: 'rejectRegistration',
      tags: ['Register'],
      responses: { '204': { description: 'successful operation' } },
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
  .delete(
    '/api/v1/users/registrations/:registrationId',
    describeRoute({
      security: [{ OAuth2: ['admin', 'moderator'] }],
      summary: 'Delete registration',
      description:
        'Delete the registration entry. It will not remove the user associated with this registration (if any)',
      operationId: 'deleteRegistration',
      tags: ['Register'],
      responses: { '204': { description: 'successful operation' } },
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
  .get(
    '/api/v1/users/registrations',
    describeRoute({
      security: [{ OAuth2: ['admin', 'moderator'] }],
      summary: 'List registrations',
      operationId: 'listRegistrations',
      tags: ['Register'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(UserRegistrationSchema).array() }),
              ),
            },
          },
        },
      },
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
        'stateOneOf?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3')
              .describe('The registration state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/ownership',
    describeRoute({
      summary: 'List video ownership changes',
      operationId: 'listVideoOwnershipChanges',
      description:
        'List ownership change requests received by the authenticated user and requests sent by a channel managed by the authenticated user',
      tags: ['Ownership Change'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(ChangeOwnershipSchema).array() }),
              ),
            },
          },
        },
        '401': { description: 'authentication required' },
      },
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
        'sort?': "'-createdAt' | 'createdAt'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/ownership/:id/accept',
    describeRoute({
      summary: 'Accept ownership change request',
      operationId: 'acceptVideoOwnershipChange',
      tags: ['Ownership Change'],
      security: [{ OAuth2: [] }],
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description:
            'ownership change request already accepted/refused or invalid target channel id',
        },
        '403': { description: 'cannot terminate an ownership change of another user' },
        '404': { description: 'video ownership change not found' },
        '413': { description: 'quota exceeded for the target account/channel' },
      },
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
      'json',
      type({
        channelId: type('number.integer').describe(
          'Target channel id owned by the authenticated user',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/ownership/:id/refuse',
    describeRoute({
      summary: 'Refuse ownership change request',
      operationId: 'refuseVideoOwnershipChange',
      tags: ['Ownership Change'],
      security: [{ OAuth2: [] }],
      responses: {
        '204': { description: 'successful operation' },
        '400': { description: 'ownership change request already accepted/refused' },
        '403': { description: 'cannot terminate an ownership change of another user' },
        '404': { description: 'video ownership change not found' },
      },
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
    '/api/v1/videos/ownership/:id',
    describeRoute({
      summary: 'Delete ownership change request',
      operationId: 'deleteVideoOwnershipChange',
      description:
        'Delete an ownership change request. Only users who can manage the video can delete the request.',
      tags: ['Ownership Change'],
      security: [{ OAuth2: [] }],
      responses: {
        '204': { description: 'successful operation' },
        '400': { description: 'ownership request already accepted or refused' },
        '403': {
          description: 'only users who can manage the video can delete an ownership change request',
        },
        '404': { description: 'video ownership change not found' },
      },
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
    '/api/v1/videos/:videoIdOrUUID/ownership',
    describeRoute({
      summary: 'List ownership change requests for a video',
      operationId: 'listOwnershipChangesOfVideo',
      description:
        'List all ownership change requests for a specific video. The authenticated user must be able to manage the video.',
      tags: ['Ownership Change'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(ChangeOwnershipSchema).array() }),
              ),
            },
          },
        },
        '403': { description: 'cannot manage the video' },
        '404': { description: 'video not found' },
      },
    }),
    validator(
      'param',
      type({
        videoIdOrUUID: type('unknown').pipe((data, ctx) => {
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
        'state?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3')
          .describe('The ownership change state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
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
        'sort?': "'-createdAt' | 'createdAt'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:videoIdOrUUID/give-ownership',
    describeRoute({
      summary: 'Request ownership change',
      operationId: 'requestVideoOwnershipChange',
      tags: ['Ownership Change'],
      security: [{ OAuth2: [] }],
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description:
            'changing video ownership to a remote account is not supported yet or there is already a pending ownership request',
        },
        '403': { description: 'cannot change ownership of this video' },
        '404': { description: 'video not found' },
      },
    }),
    validator(
      'param',
      type({
        videoIdOrUUID: type('unknown').pipe((data, ctx) => {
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
    validator('json', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels/ownership',
    describeRoute({
      summary: 'List channel ownership changes',
      operationId: 'listChannelOwnershipChanges',
      description:
        'List ownership change requests received by the authenticated user and requests sent by channels managed by the authenticated user',
      tags: ['Ownership Change'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(ChangeOwnershipSchema).array() }),
              ),
            },
          },
        },
        '401': { description: 'authentication required' },
      },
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
        'sort?': "'-createdAt' | 'createdAt'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channels/ownership/:id/accept',
    describeRoute({
      summary: 'Accept channel ownership change request',
      operationId: 'acceptChannelOwnershipChange',
      tags: ['Ownership Change'],
      security: [{ OAuth2: [] }],
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description: 'ownership change request already accepted/refused or request type mismatch',
        },
        '403': { description: 'cannot terminate an ownership change of another user' },
        '404': { description: 'channel ownership change not found' },
        '409': {
          description: 'cannot accept transferring the last channel of the initiator account',
        },
        '413': { description: 'quota exceeded for the target account' },
      },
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
    '/api/v1/video-channels/ownership/:id/refuse',
    describeRoute({
      summary: 'Refuse channel ownership change request',
      operationId: 'refuseChannelOwnershipChange',
      tags: ['Ownership Change'],
      security: [{ OAuth2: [] }],
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description: 'ownership change request already accepted/refused or request type mismatch',
        },
        '403': { description: 'cannot terminate an ownership change of another user' },
        '404': { description: 'channel ownership change not found' },
      },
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
    '/api/v1/video-channels/ownership/:id',
    describeRoute({
      summary: 'Delete channel ownership change request',
      operationId: 'deleteChannelOwnershipChange',
      description:
        'Delete a channel ownership change request. Only channel owners can delete the request.',
      tags: ['Ownership Change'],
      security: [{ OAuth2: [] }],
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description: 'ownership request already accepted/refused or request type mismatch',
        },
        '403': { description: 'only channel owners can delete a channel ownership change request' },
        '404': { description: 'channel ownership change not found' },
      },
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
    '/api/v1/video-channels/:channelHandle/ownership',
    describeRoute({
      summary: 'List ownership change requests for a channel',
      operationId: 'listOwnershipChangesOfChannel',
      description:
        'List all ownership change requests for a specific channel. The authenticated user must be able to manage the channel.',
      tags: ['Ownership Change'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(ChangeOwnershipSchema).array() }),
              ),
            },
          },
        },
        '400': { description: 'invalid parameters' },
        '403': { description: 'cannot manage the channel' },
        '404': { description: 'channel not found' },
      },
    }),
    validator('param', type({ channelHandle: 'string' })),
    validator(
      'query',
      type({
        'state?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3')
          .describe('The ownership change state (Pending = `1`, Rejected = `2`, Accepted = `3`)'),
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
        'sort?': "'-createdAt' | 'createdAt'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channels/:channelHandle/give-ownership',
    describeRoute({
      summary: 'Request channel ownership change',
      operationId: 'requestChannelOwnershipChange',
      tags: ['Ownership Change'],
      security: [{ OAuth2: [] }],
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description:
            'changing channel ownership to this target is invalid or there is already a pending ownership request',
        },
        '403': { description: 'cannot change ownership of this channel' },
        '404': { description: 'channel not found' },
      },
    }),
    validator('param', type({ channelHandle: 'string' })),
    validator('json', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/token',
    describeRoute({
      summary: 'Request video token',
      operationId: 'requestVideoToken',
      description:
        'Request special tokens that expire quickly to use them in some context (like accessing private static files)',
      tags: ['Video'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoTokenResponseSchema) } },
        },
        '400': { description: 'incorrect parameters' },
        '404': { description: 'video not found' },
      },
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
    validator('header', type({ 'x-peertube-video-password?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/studio/edit',
    describeRoute({
      summary: 'Create a studio task',
      operationId: 'createVideoStudioTask',
      tags: ['Video Transcoding', 'Video'],
      description:
        'Create a task to edit a video (cut, add intro/outro etc). By default the video is edited in place. Set `saveAsNewVideo` to keep it untouched and save the result in a new video.',
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description:
            'successful operation, when `saveAsNewVideo` is `true`. Returns the identifiers of the new video',
          content: { 'application/json': { schema: resolver(VideoUploadResponseSchema) } },
        },
        '204': { description: 'successful operation, when the source video is edited in place' },
        '400': { description: 'incorrect parameters' },
        '403': {
          description:
            'the user cannot manage this video, or `saveAsNewVideo` is `true` on a blocked video and the user cannot manage blocks',
        },
        '404': { description: 'video not found' },
        '409': { description: 'video is already being processed' },
      },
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
        tasks: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type({
                  'name?': "'cut'",
                  'options?': type({
                    'start?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'end?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                  }),
                }),
                type({ 'name?': "'add-intro'", 'options?': type({ 'file?': 'File' }) }),
                type({ 'name?': "'add-outro'", 'options?': type({ 'file?': 'File' }) }),
                type({ 'name?': "'add-watermark'", 'options?': type({ 'file?': 'File' }) }),
                type({
                  'name?': "'remove-segments'",
                  'options?': type({
                    segments: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type(
                          type({
                            start: type('string')
                              .pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              })
                              .to('number.integer >= 0'),
                            end: type('string')
                              .pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              })
                              .to('number.integer >= 1'),
                          }),
                        ).array(),
                      ).and(type('unknown[] >= 1')),
                    ),
                  }),
                }),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'saveAsNewVideo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Keep the source video untouched: duplicate it, and edit the duplicate. The duplicate is created private, in the same channel as the source video, with the source video metadata. The size of the source video counts towards the user quota.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/duplicate',
    describeRoute({
      summary: 'Duplicate a video',
      operationId: 'duplicateVideo',
      tags: ['Video'],
      description:
        'Create a copy of a local video, in the same channel.\n\nThe copy of a blocked video (that only moderators can duplicate) is blocked for the same reason.\n',
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation. Returns the identifiers of the new video',
          content: { 'application/json': { schema: resolver(VideoUploadResponseSchema) } },
        },
        '400': { description: 'incorrect parameters' },
        '403': {
          description:
            'the user cannot manage this video, the video is not local, or the video is blocked and the user cannot manage blocks',
        },
        '404': { description: 'video not found' },
        '409': { description: 'video is already being processed' },
        '413': { description: 'the user video quota is exceeded' },
      },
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
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
          .describe(
            'Name of the copy. Defaults to the name of the source video followed by "(Copy)"',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos',
    describeRoute({
      summary: 'List videos',
      operationId: 'getVideos',
      tags: ['Video'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
        },
      },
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
        'skipCount?': "'true' | 'false'",
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
        'nsfw?': "'true' | 'false'",
        'nsfwFlagsIncluded?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4')
          .describe(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        'nsfwFlagsExcluded?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4')
          .describe(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        'aiUsageOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3 | 4')
              .describe(
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('1 | 2 | 3 | 4')
                  .describe(
                    '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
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
        'includeScheduledLive?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'categoryOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe(
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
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
                    'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                  ),
              ).array(),
            ),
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
              .describe(
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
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
                    'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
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
        'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
        'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasWebVideoFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'host?': 'string',
        'autoTagOneOf?': type('unknown').pipe((data, ctx) => {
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
        'stateOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type('unknown').pipe(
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
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'privacyOneOf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4 | 5')
          .describe(
            'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          ),
        'excludeAlreadyWatched?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/recommendations/videos',
    describeRoute({
      summary: 'List recommended videos',
      description:
        'Return videos recommended next to a reference video (or general recommendations if no reference video is given).\n\nPeerTube decides the recommendation algorithm: it currently lists videos sharing tags with the reference video\n(excluding videos already watched by the authenticated user), then the latest videos.\nAll returned videos are restricted to the `scope`, which defaults to the `recommendationScope` of the reference video.\n',
      operationId: 'getRecommendationVideos',
      tags: ['Video'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
        },
        '400': { description: 'invalid parameters or missing `videoId`' },
        '401': { description: 'reference video requires authentication or a password' },
        '403': {
          description: 'reference video is not visible by the user or the password is invalid',
        },
        '404': { description: 'reference video not found' },
      },
    }),
    validator(
      'query',
      type({
        'scope?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4')
          .describe(
            'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
          ),
        'videoId?': type('unknown').pipe((data, ctx) => {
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
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 30'),
        'excludeVideoIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
            ).array(),
          ).and(type('unknown[] <= 50')),
        ),
        'nsfw?': "'true' | 'false'",
        'nsfwFlagsIncluded?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4')
          .describe(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        'nsfwFlagsExcluded?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4')
          .describe(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        'aiUsageOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3 | 4')
              .describe(
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('1 | 2 | 3 | 4')
                  .describe(
                    '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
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
      }),
    ),
    validator('header', type({ 'x-peertube-video-password?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/categories',
    describeRoute({
      summary: 'List available video categories',
      operationId: 'getCategories',
      tags: ['Video'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(type('string[]')),
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/api/v1/videos/categories' },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/licences',
    describeRoute({
      summary: 'List available video licences',
      operationId: 'getLicences',
      tags: ['Video'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(type('string[]')),
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/api/v1/videos/licences' },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/languages',
    describeRoute({
      summary: 'List available video languages',
      operationId: 'getLanguages',
      tags: ['Video'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(type('string[]')),
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/api/v1/videos/languages' },
              },
            },
          },
        },
      },
    }),
    validator('query', type({ 'scope?': "'subtitle'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/privacies',
    describeRoute({
      summary: 'List available video privacy policies',
      operationId: 'getVideoPrivacyPolicies',
      tags: ['Video'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(type('string[]')),
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/api/v1/videos/privacies' },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id',
    describeRoute({
      summary: 'Get a video',
      operationId: 'getVideo',
      tags: ['Video'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoDetailsSchema) } },
        },
        '401': {
          description: 'Requires authentication or the video requires a password',
          content: { 'application/json': { schema: resolver(ServerErrorSchema) } },
        },
        '403': {
          description: 'Invalid authentication or the video requires a password',
          content: { 'application/json': { schema: resolver(ServerErrorSchema) } },
        },
      },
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
    validator('header', type({ 'x-peertube-video-password?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/:id',
    describeRoute({
      summary: 'Update a video',
      operationId: 'putVideo',
      security: [{ OAuth2: [] }],
      tags: ['Video'],
      responses: { '204': { description: 'successful operation' } },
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
        'channelId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'New channel of the video. The channel must be owned by the same account as the previous one. Use the "change ownership" endpoints to give a video to a channel owned by another account on the local PeerTube instance.',
          ),
        'thumbnailfile?': type('File').describe('Video thumbnail file'),
        'previewfile?': type('File').describe(
          'Deprecated in PeerTube v8.1, use thumbnailfile instead',
        ),
        'category?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
          ),
        'licence?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
          ),
        'language?': VideoLanguageSetSchema,
        'privacy?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4 | 5')
          .describe(
            'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          ),
        'description?': type('string').describe('Video description'),
        'waitTranscoding?': type('string').describe(
          'Whether or not we wait transcoding before publish the video',
        ),
        'support?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        )
          .or('null')
          .describe('A text tell the audience how to support the video creator'),
        'nsfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether or not this video contains sensitive content'),
        'nsfwSummary?': type('unknown').describe(
          'More information about the sensitive content of the video',
        ),
        'nsfwFlags?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4')
          .describe(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
          .describe('Video name'),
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
        'commentsPolicy?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3')
          .describe(
            'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
          ),
        'recommendationScope?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4')
          .describe(
            'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
          ),
        'aiUsage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4')
          .describe(
            '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          ),
        'commercialContent?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3')
          .describe(
            '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
          ),
        'downloadEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Enable or disable downloading for this video'),
        'originallyPublishedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Date when the content was originally published'),
        'scheduleUpdate?': type({
          'privacy?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3 | 4 | 5')
            .describe(
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
            ),
          updateAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When to update the video'),
        }),
        'videoPasswords?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('unknown[]')
            .and(type('unknown[] <= 100'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id',
    describeRoute({
      summary: 'Delete a video',
      operationId: 'delVideo',
      security: [{ OAuth2: [] }],
      tags: ['Video'],
      responses: { '204': { description: 'successful operation' } },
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
    '/api/v1/videos/:id/views',
    describeRoute({
      summary: 'Notify user is watching a video',
      description:
        "Call this endpoint regularly (every 5-10 seconds for example) to notify the server the user is watching the video. After a while, PeerTube will increase video's viewers counter. If the user is authenticated, PeerTube will also store the current player time.",
      operationId: 'addView',
      tags: ['Video'],
      responses: { '204': { description: 'successful operation' } },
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
  .get(
    '/api/v1/videos/:id/stats/overall',
    describeRoute({
      summary: 'Get overall stats of a video',
      operationId: 'getVideoOverallStats',
      tags: ['Video Stats'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoStatsOverallSchema) } },
        },
      },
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
    '/api/v1/videos/:id/stats/user-agent',
    describeRoute({
      summary: 'Get user agent stats of a video',
      operationId: 'getVideoUserAgentStats',
      tags: ['Video Stats'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoStatsUserAgentSchema) } },
        },
      },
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
      summary: 'Get retention stats of a video',
      operationId: 'getVideoRetentionStats',
      tags: ['Video Stats'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoStatsRetentionSchema) } },
        },
      },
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
      summary: 'Get timeserie stats of a video',
      operationId: 'getVideoTimeserieStats',
      tags: ['Video Stats'],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoStatsTimeserieSchema) } },
        },
      },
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
    '/api/v1/videos/upload',
    describeRoute({
      summary: 'Upload a video',
      description: 'Uses a single request to upload a video.',
      operationId: 'uploadLegacy',
      security: [{ OAuth2: [] }],
      tags: ['Video', 'Video Upload'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoUploadResponseSchema) } },
        },
        '403': { description: "video didn't pass upload filter" },
        '408': { description: 'upload has timed out' },
        '413': {
          'x-summary':
            'video file too large, due to quota or max body size limit set by the reverse-proxy',
          description:
            "If the response has no body, it means the reverse-proxy didn't let it through. Otherwise disambiguate via `code`:\n- `quota_reached` for quota limits whether daily or global\n",
          headers: {
            'X-File-Maximum-Size': {
              schema: { type: 'string', format: 'Nginx size' },
              description: 'Maximum file size for the video',
            },
          },
        },
        '415': { description: 'video type unsupported' },
        '422': { description: 'video unreadable' },
      },
    }),
    validator(
      'form',
      type(
        type({
          name: type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
            .describe('Video name'),
          channelId: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Channel id that will contain this video'),
          'privacy?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3 | 4 | 5')
            .describe(
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
            ),
          'category?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
            ),
          'licence?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
            ),
          'language?': VideoLanguageSetSchema,
          'description?': type('string').describe('Video description'),
          'waitTranscoding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Whether or not we wait transcoding before publish the video'),
          'generateTranscription?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              '**PeerTube >= 6.2** If enabled by the admin, automatically generate a subtitle of the video',
            ),
          'support?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              ),
          )
            .or('null')
            .describe('A text tell the audience how to support the video creator'),
          'nsfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Whether or not this video contains sensitive content'),
          'nsfwSummary?': type('unknown').describe(
            'More information about the sensitive content of the video',
          ),
          'nsfwFlags?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 4')
            .describe(
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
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
          'commentsPolicy?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3')
            .describe(
              'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
            ),
          'recommendationScope?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3 | 4')
            .describe(
              'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
            ),
          'aiUsage?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3 | 4')
            .describe(
              '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
            ),
          'commercialContent?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3')
            .describe(
              '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
            ),
          'downloadEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Enable or disable downloading for this video'),
          'originallyPublishedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date when the content was originally published'),
          'scheduleUpdate?': type({
            'privacy?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3 | 4 | 5')
              .describe(
                'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
              ),
            updateAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('When to update the video'),
          }),
          'thumbnailfile?': type('File').describe('Video thumbnail file'),
          'previewfile?': type('File').describe(
            'Deprecated in PeerTube v8.1, use thumbnailfile instead',
          ),
          'videoPasswords?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('unknown[]')
              .and(type('unknown[] <= 100'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        }),
      ).and(type({ videofile: type('File').describe('Video file') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/upload-resumable',
    describeRoute({
      summary: 'Send chunk for the resumable upload of a video',
      description:
        'Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to continue, pause or resume the upload of a video',
      operationId: 'uploadResumable',
      security: [{ OAuth2: [] }],
      tags: ['Video', 'Video Upload'],
      responses: {
        '200': {
          description: 'last chunk received',
          headers: { 'Content-Length': { schema: { type: 'number' } } },
          content: { 'application/json': { schema: resolver(VideoUploadResponseSchema) } },
        },
        '308': {
          description: 'resume incomplete',
          headers: {
            Range: { schema: { type: 'string', example: 'bytes=0-262143' } },
            'Content-Length': { schema: { type: 'number', example: 0 } },
          },
        },
        '400': {
          description:
            'chunk is smaller than `client.videos.resumableUpload.minChunkSize` of the server config or 1/10,000 of the file size (and is not the last one)',
        },
        '403': { description: "video didn't pass upload filter" },
        '404': { description: 'upload not found' },
        '409': { description: "chunk doesn't match range" },
        '422': { description: 'video unreadable' },
        '429': { description: 'too many concurrent requests' },
        '503': {
          description: 'upload is already being processed',
          headers: { 'Retry-After': { schema: { type: 'number', example: 300 } } },
        },
      },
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
      summary: 'Initialize the resumable upload of a video',
      description:
        'Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to initialize the upload of a video',
      operationId: 'uploadResumableInit',
      security: [{ OAuth2: [] }],
      tags: ['Video', 'Video Upload'],
      responses: {
        '200': {
          description:
            'file already exists, send a [`resume`](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) request instead',
        },
        '201': {
          description: 'created',
          headers: {
            Location: {
              schema: {
                type: 'string',
                format: 'url',
                example:
                  '/api/v1/videos/upload-resumable?upload_id=471e97554f21dec3b8bb5d4602939c51',
              },
            },
            'Content-Length': { schema: { type: 'number', example: 0 } },
          },
        },
        '413': {
          'x-summary':
            'video file too large, due to quota, absolute max file size or concurrent partial upload limit',
          description:
            'Disambiguate via `code`:\n- `max_file_size_reached` for the absolute file size limit\n- `quota_reached` for quota limits whether daily or global\n',
        },
        '415': { description: 'video type unsupported' },
      },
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
      summary: 'Cancel the resumable upload of a video, deleting any data uploaded so far',
      description:
        'Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to cancel the upload of a video',
      operationId: 'uploadResumableCancel',
      security: [{ OAuth2: [] }],
      tags: ['Video', 'Video Upload'],
      responses: {
        '204': {
          description: 'upload cancelled',
          headers: { 'Content-Length': { schema: { type: 'number', example: 0 } } },
        },
        '404': { description: 'upload not found' },
      },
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
  .post(
    '/api/v1/videos/imports',
    describeRoute({
      summary: 'Import a video',
      description:
        'Import a torrent or magnetURI or HTTP resource (if enabled by the instance administrator)',
      operationId: 'importVideo',
      security: [{ OAuth2: [] }],
      tags: ['Video Imports', 'Video Upload'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoUploadResponseSchema) } },
        },
        '400': { description: '`magnetUri` or `targetUrl` or a torrent file missing' },
        '403': { description: "video didn't pass pre-import filter" },
        '409': { description: 'HTTP or Torrent/magnetURI import not enabled' },
      },
    }),
    validator(
      'form',
      type(
        type(type(type({ targetUrl: 'unknown' })).or(type({ magnetUri: 'unknown' }))).or(
          type({ torrentfile: 'unknown' }),
        ),
      ).and(
        type({
          name: type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
            .describe('Video name'),
          channelId: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1')
            .describe('Channel id that will contain this video'),
          'privacy?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3 | 4 | 5')
            .describe(
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
            ),
          'category?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
            ),
          'licence?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
            ),
          'language?': VideoLanguageSetSchema,
          'description?': type('string').describe('Video description'),
          'waitTranscoding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Whether or not we wait transcoding before publish the video'),
          'generateTranscription?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              '**PeerTube >= 6.2** If enabled by the admin, automatically generate a subtitle of the video',
            ),
          'support?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              ),
          )
            .or('null')
            .describe('A text tell the audience how to support the video creator'),
          'nsfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Whether or not this video contains sensitive content'),
          'nsfwSummary?': type('unknown').describe(
            'More information about the sensitive content of the video',
          ),
          'nsfwFlags?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 4')
            .describe(
              '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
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
          'commentsPolicy?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3')
            .describe(
              'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
            ),
          'recommendationScope?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3 | 4')
            .describe(
              'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
            ),
          'aiUsage?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3 | 4')
            .describe(
              '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
            ),
          'commercialContent?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3')
            .describe(
              '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
            ),
          'downloadEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Enable or disable downloading for this video'),
          'originallyPublishedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date when the content was originally published'),
          'scheduleUpdate?': type({
            'privacy?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3 | 4 | 5')
              .describe(
                'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
              ),
            updateAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('When to update the video'),
          }),
          'thumbnailfile?': type('File').describe('Video thumbnail file'),
          'previewfile?': type('File').describe(
            'Deprecated in PeerTube v8.1, use thumbnailfile instead',
          ),
          'videoPasswords?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('unknown[]')
              .and(type('unknown[] <= 100'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/imports/:id/cancel',
    describeRoute({
      summary: 'Cancel video import',
      operationId: 'cancelVideoImport',
      description: 'Cancel a pending video import',
      security: [{ OAuth2: [] }],
      tags: ['Video Imports'],
      responses: { '204': { description: 'successful operation' } },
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
    '/api/v1/videos/imports/:id/retry',
    describeRoute({
      summary: 'Retry video import',
      operationId: 'retryVideoImport',
      description:
        '**PeerTube >= 8.0** Retry a failed or cancelled (**PeerTube >= 8.3**) video import.\n',
      security: [{ OAuth2: [] }],
      tags: ['Video Imports'],
      responses: { '204': { description: 'successful operation' } },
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
    '/api/v1/videos/:id/import/retry',
    describeRoute({
      summary: 'Retry the import of a video',
      operationId: 'retryImportOfVideo',
      description:
        '**PeerTube >= 9.0** Retry the failed or cancelled import of a video, without having to know the video import id.\n',
      security: [{ OAuth2: [] }],
      tags: ['Video Imports'],
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description:
            'the import is not failed or cancelled, or has reached the maximum number of attempts',
        },
        '403': { description: 'the user cannot manage this video import' },
        '404': { description: 'the video does not exist or has not been imported' },
      },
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
    '/api/v1/videos/imports/:id',
    describeRoute({
      summary: 'Delete video import',
      operationId: 'deleteVideoImport',
      description: 'Delete ended video import',
      security: [{ OAuth2: [] }],
      tags: ['Video Imports'],
      responses: { '204': { description: 'successful operation' } },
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
    '/api/v1/videos/live',
    describeRoute({
      summary: 'Create a live',
      operationId: 'addLive',
      security: [{ OAuth2: [] }],
      tags: ['Live Videos', 'Video'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoUploadResponseSchema) } },
        },
        '400': {
          'x-summary':
            'validation error (including a `dvrWindow` higher than the max DVR window of the instance), or conflicting `saveReplay` and `permanentLive` parameter set',
          description:
            'Disambiguate via `code`:\n- default type for a validation error, including a `dvrWindow` higher than the max DVR window of the instance\n- `live_conflicting_permanent_and_save_replay` for conflicting parameters set\n',
        },
        '403': {
          'x-summary':
            'live is not enabled, allow replay is not enabled, or max instance/user live videos limit is exceeded',
          description:
            'Disambiguate via `code`:\n- `live_not_enabled` for a disabled live feature\n- `live_not_allowing_replay` for a disabled replay feature\n- `max_instance_lives_limit_reached` for the absolute concurrent live limit\n- `max_user_lives_limit_reached` for the user concurrent live limit\n',
        },
      },
    }),
    validator(
      'form',
      type({
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Channel id that will contain this live video'),
        'saveReplay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'replaySettings?': type({
          'privacy?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3 | 4 | 5')
            .describe(
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
            ),
        }),
        'permanentLive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('User can stream multiple times in a permanent live'),
        'latencyMode?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3')
          .describe(
            'The live latency mode (Default = `1`, High latency = `2`, Small Latency = `3`)',
          )
          .describe('User can select live latency mode if enabled by the instance'),
        'dvrWindow?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe(
            'Defaults to the max DVR window of the instance (`live.dvr.maxWindow` in `GET /api/v1/config`), so DVR is enabled by default if the instance allows it',
          ),
        'thumbnailfile?': type('File').describe('Live video/replay thumbnail file'),
        'previewfile?': type('File').describe(
          'Deprecated in PeerTube v8.1, use thumbnailfile instead',
        ),
        'privacy?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4 | 5')
          .describe(
            'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          ),
        'category?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
          ),
        'licence?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
          ),
        'language?': VideoLanguageSetSchema,
        'description?': type('string').describe('Live video/replay description'),
        'support?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        )
          .or('null')
          .describe('A text tell the audience how to support the creator'),
        'nsfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether or not this live video/replay contains sensitive content'),
        'nsfwSummary?': type('unknown').describe(
          'More information about the sensitive content of the video',
        ),
        'nsfwFlags?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4')
          .describe(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
          .describe('Live video/replay name'),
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
        'commentsPolicy?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3')
          .describe(
            'Comments policy of the video (Enabled = `1`, Disabled = `2`, Requires Approval = `3`)',
          ),
        'recommendationScope?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4')
          .describe(
            'Videos that can be recommended next to a video:\n  - `1` All videos\n  - `2` Only videos of the platform that owns the reference video (or of the current platform if no video is given)\n  - `3` Only videos of the account that owns the reference video\n  - `4` Only videos of the channel of the reference video\n\nThis is a preference of the video owner: applications displaying recommendations may not apply it\n',
          ),
        'aiUsage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4')
          .describe(
            '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
          ),
        'commercialContent?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3')
          .describe(
            '**PeerTube >= 9.0** Commercial content in the video, declared by the video creator:\n  - `1` None\n  - `2` Promotional content: the creator promotes their own products, services or business\n  - `3` Paid partnership: a third party paid, or provided goods or services, in exchange for the promotion\n',
          ),
        'downloadEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Enable or disable downloading for the replay of this live video'),
        'schedules?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(LiveScheduleSchema).array()).and(type('unknown[] <= 10')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/live/:id',
    describeRoute({
      summary: 'Get information about a live',
      operationId: 'getLiveId',
      security: [{ OAuth2: [] }],
      tags: ['Live Videos', 'Video'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(LiveVideoResponseSchema) } },
        },
      },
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
      summary: 'Update information about a live',
      operationId: 'updateLiveId',
      security: [{ OAuth2: [] }],
      tags: ['Live Videos', 'Video'],
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description:
            'bad parameters (including a `dvrWindow` higher than the max DVR window of the instance) or trying to update a live that has already started\n',
        },
        '403': {
          description:
            'trying to save replay of the live but saving replay is not enabled on the instance',
        },
      },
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
      summary: 'List live sessions',
      operationId: 'listLiveSessions',
      description: 'List all sessions created in a particular live',
      security: [{ OAuth2: [] }],
      tags: ['Live Videos'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'total?': 'number.integer',
                  'data?': type(LiveVideoSessionResponseSchema).array(),
                }),
              ),
            },
          },
        },
      },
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
    validator('query', type({ 'sort?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/live-session',
    describeRoute({
      summary: 'Get live session of a replay',
      operationId: 'getReplayLiveSession',
      description:
        'If the video is a replay of a live, you can find the associated live session using this endpoint',
      security: [{ OAuth2: [] }],
      tags: ['Live Videos'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(LiveVideoSessionResponseSchema) } },
        },
      },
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
    validator('header', type({ 'x-peertube-video-password?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/source',
    describeRoute({
      summary: 'Get video source file metadata',
      description: 'Get metadata and download link of original video file',
      operationId: 'getVideoSource',
      security: [{ OAuth2: [] }],
      tags: ['Video'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoSourceSchema) } },
        },
      },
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
    '/api/v1/videos/:id/source/file',
    describeRoute({
      summary: 'Delete video source file',
      operationId: 'deleteVideoSourceFile',
      tags: ['Video'],
      security: [{ OAuth2: ['admin', 'moderator'] }],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'video source not found' },
      },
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
    '/api/v1/videos/:id/source/replace-resumable',
    describeRoute({
      summary: 'Send chunk for the resumable replacement of a video',
      description:
        '**PeerTube >= 6.0** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to continue, pause or resume the replacement of a video',
      operationId: 'replaceVideoSourceResumable',
      security: [{ OAuth2: [] }],
      tags: ['Video', 'Video Upload'],
      responses: {
        '204': { description: 'last chunk received: successful operation' },
        '308': {
          description: 'resume incomplete',
          headers: {
            Range: { schema: { type: 'string', example: 'bytes=0-262143' } },
            'Content-Length': { schema: { type: 'number', example: 0 } },
          },
        },
        '400': {
          description:
            'chunk is smaller than `client.videos.resumableUpload.minChunkSize` of the server config or 1/10,000 of the file size (and is not the last one)',
        },
        '403': { description: "video didn't pass file replacement filter" },
        '404': { description: 'replace upload not found' },
        '409': { description: "chunk doesn't match range" },
        '422': { description: 'video unreadable' },
        '429': { description: 'too many concurrent requests' },
        '503': {
          description: 'upload is already being processed',
          headers: { 'Retry-After': { schema: { type: 'number', example: 300 } } },
        },
      },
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
    '/api/v1/videos/:id/source/replace-resumable',
    describeRoute({
      summary: 'Initialize the resumable replacement of a video',
      description:
        '**PeerTube >= 6.0** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to initialize the replacement of a video',
      operationId: 'replaceVideoSourceResumableInit',
      security: [{ OAuth2: [] }],
      tags: ['Video', 'Video Upload'],
      responses: {
        '200': {
          description:
            'file already exists, send a [`resume`](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) request instead',
        },
        '201': {
          description: 'created',
          headers: {
            Location: { schema: { type: 'string', format: 'url' } },
            'Content-Length': { schema: { type: 'number', example: 0 } },
          },
        },
        '413': {
          'x-summary':
            'video file too large, due to quota, absolute max file size or concurrent partial upload limit',
          description:
            'Disambiguate via `code`:\n- `max_file_size_reached` for the absolute file size limit\n- `quota_reached` for quota limits whether daily or global\n',
        },
        '415': { description: 'video type unsupported' },
      },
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
    validator('json', VideoReplaceSourceRequestResumableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id/source/replace-resumable',
    describeRoute({
      summary: 'Cancel the resumable replacement of a video',
      description:
        '**PeerTube >= 6.0** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to cancel the replacement of a video',
      operationId: 'replaceVideoSourceResumableCancel',
      security: [{ OAuth2: [] }],
      tags: ['Video', 'Video Upload'],
      responses: {
        '204': {
          description: 'source file replacement cancelled',
          headers: { 'Content-Length': { schema: { type: 'number', example: 0 } } },
        },
        '404': { description: 'source file replacement not found' },
      },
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
    '/api/v1/users/me/abuses',
    describeRoute({
      summary: 'List my abuses',
      operationId: 'getMyAbuses',
      security: [{ OAuth2: [] }],
      tags: ['Abuses', 'My User'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(AbuseSchema).array() }),
              ),
            },
          },
        },
      },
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
  .get(
    '/api/v1/abuses',
    describeRoute({
      summary: 'List abuses',
      operationId: 'getAbuses',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      tags: ['Abuses'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(AbuseSchema).array() }),
              ),
            },
          },
        },
      },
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
      summary: 'Report an abuse',
      operationId: 'reportAbuse',
      description:
        'You cannot report a video that you own or on which you are a collaborator (video channel editor).\n',
      security: [{ OAuth2: [] }],
      tags: ['Abuses'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(type({ 'abuse?': type({ 'id?': IdSchema }) })) },
          },
        },
        '400': { description: 'incorrect request parameters' },
        '403': { description: 'cannot report a video you own or that you collaborate on' },
      },
    }),
    validator('header', type({ 'x-peertube-video-password?': 'string' })),
    validator(
      'json',
      type({
        reason: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
          .describe('Reason why the user reports this video'),
        'predefinedReasons?': PredefinedAbuseReasonsSchema,
        'video?': type({
          'id?': type('unknown').describe('Video id to report'),
          'startAt?': type('number.integer >= 0').describe(
            'Timestamp in the video that marks the beginning of the report',
          ),
          'endAt?': type('number.integer >= 0').describe(
            'Timestamp in the video that marks the ending of the report',
          ),
        }),
        'comment?': type({
          'id?': IdSchema.describe('Comment id to report'),
          'videoUUID?': type('string.uuid').describe(
            'UUID of the video of the comment, required to report a comment of an unlisted video',
          ),
        }),
        'account?': type({ 'id?': type('number.integer').describe('Account id to report') }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/abuses/:abuseId',
    describeRoute({
      summary: 'Update an abuse',
      operationId: 'updateAbuse',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      tags: ['Abuses'],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'abuse not found' },
      },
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
        'state?': AbuseStateSetSchema,
        'moderationComment?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
          .describe('Update the report comment visible only to the moderation team'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abuses/:abuseId',
    describeRoute({
      operationId: 'deleteAbuse',
      tags: ['Abuses'],
      summary: 'Delete an abuse',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'block not found' },
      },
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
      summary: 'List messages of an abuse',
      operationId: 'listAbuseMessages',
      security: [{ OAuth2: [] }],
      tags: ['Abuses'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(AbuseMessageSchema).array() }),
              ),
            },
          },
        },
      },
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
      summary: 'Add message to an abuse',
      operationId: 'addAbuseMessage',
      security: [{ OAuth2: [] }],
      tags: ['Abuses'],
      responses: {
        '200': { description: 'successful operation' },
        '400': { description: 'incorrect request parameters' },
      },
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
      summary: 'Delete an abuse message',
      operationId: 'deleteAbuseMessage',
      security: [{ OAuth2: [] }],
      tags: ['Abuses'],
      responses: { '204': { description: 'successful operation' } },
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
  .put(
    '/api/v1/videos/:id/blacklist',
    describeRoute({
      summary: 'Update a video block',
      operationId: 'updateVideoBlock',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      tags: ['Video Blocks'],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'block not found' },
      },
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
    validator('json', VideoBlacklistUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/blacklist',
    describeRoute({
      summary: 'Block a video',
      operationId: 'addVideoBlock',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      tags: ['Video Blocks'],
      responses: { '204': { description: 'successful operation' } },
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
    validator('json', VideoBlacklistCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id/blacklist',
    describeRoute({
      summary: 'Unblock a video by its id',
      operationId: 'delVideoBlock',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      tags: ['Video Blocks'],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'block not found' },
      },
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
    '/api/v1/videos/blacklist',
    describeRoute({
      tags: ['Video Blocks'],
      summary: 'List video blocks',
      operationId: 'getVideoBlocks',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(VideoBlacklistSchema).array() }),
              ),
            },
          },
        },
      },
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
    '/api/v1/videos/:id/storyboards',
    describeRoute({
      summary: 'List storyboards of a video',
      description: '**PeerTube >= 6.0**',
      operationId: 'listVideoStoryboards',
      tags: ['Video'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(type({ 'storyboards?': type(StoryboardSchema).array() })),
            },
          },
        },
      },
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
      summary: 'List captions of a video',
      operationId: 'getVideoCaptions',
      tags: ['Video Captions'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(VideoCaptionSchema).array() }),
              ),
            },
          },
        },
      },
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
    validator('header', type({ 'x-peertube-video-password?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/captions/generate',
    describeRoute({
      summary: 'Generate a video caption',
      operationId: 'generateVideoCaption',
      description: '**PeerTube >= 6.2** This feature has to be enabled by the administrator',
      security: [{ OAuth2: ['user'] }],
      tags: ['Video Captions'],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'video not found' },
      },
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
    validator('json', type({ 'forceTranscription?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/:id/captions/:captionLanguage',
    describeRoute({
      summary: 'Add or replace a video caption',
      operationId: 'addVideoCaption',
      security: [{ OAuth2: ['user'] }],
      tags: ['Video Captions'],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'video or language not found' },
      },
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
      summary: 'Delete a video caption',
      operationId: 'delVideoCaption',
      security: [{ OAuth2: ['user'] }],
      tags: ['Video Captions'],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'video or language or caption for that language not found' },
      },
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
    '/api/v1/videos/:id/chapters',
    describeRoute({
      summary: 'Get chapters of a video',
      description: '**PeerTube >= 6.0**',
      operationId: 'getVideoChapters',
      tags: ['Video Chapters'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoChaptersSchema) } },
        },
      },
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
    validator('header', type({ 'x-peertube-video-password?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/:id/chapters',
    describeRoute({
      summary: 'Replace video chapters',
      description: '**PeerTube >= 6.0**',
      operationId: 'replaceVideoChapters',
      security: [{ OAuth2: ['user'] }],
      tags: ['Video Chapters'],
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description:
            'invalid chapters (invalid title or timecode, duplicate timecode or more than 500 chapters)',
        },
        '404': { description: 'video not found' },
      },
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
      'json',
      type({
        'chapters?': type(
          type(type({ 'title?': 'string', 'timecode?': 'number.integer' })).array(),
        ).and(type('unknown[] <= 500')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/embed-privacy',
    describeRoute({
      summary: 'Get video embed privacy',
      description: '**PeerTube >= 8.1**',
      operationId: 'getVideoEmbedPrivacy',
      security: [{ OAuth2: ['user'] }],
      tags: ['Video Embed Privacy'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'policy?': type({ 'id?': VideoEmbedPrivacySchema, 'label?': 'string' }),
                  'domains?': 'string[]',
                }),
              ),
            },
          },
        },
        '400': { description: 'invalid request' },
      },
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
    '/api/v1/videos/:id/embed-privacy',
    describeRoute({
      summary: 'Update video embed privacy',
      description: '**PeerTube >= 8.1**',
      operationId: 'updateVideoEmbedPrivacy',
      security: [{ OAuth2: ['user'] }],
      tags: ['Video Embed Privacy'],
      responses: {
        '204': { description: 'successful operation' },
        '400': { description: 'invalid request' },
      },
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
      'json',
      type({
        'policy?': VideoEmbedPrivacySchema,
        'domains?': type('string[]').and(type('unknown[] <= 500')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/embed-privacy/allowed',
    describeRoute({
      summary: 'Check if embed is allowed',
      description:
        '**PeerTube >= 8.1** Check if video embed is allowed on a specific domain according to the video embed privacy settings',
      operationId: 'isVideoEmbedOnDomainAllowed',
      security: [{ OAuth2: ['user'] }],
      tags: ['Video Embed Privacy'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'domainAllowed?': 'boolean',
                  'userBypassAllowed?': type('boolean | null').describe(
                    'Whether the user can bypass embed restrictions for this video, either because they are the owner/editor of the video or because they have a moderator or admin role',
                  ),
                }),
              ),
            },
          },
        },
        '400': { description: 'invalid request' },
      },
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
    validator('query', type({ domain: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/passwords',
    describeRoute({
      summary: 'List video passwords',
      description: '**PeerTube >= 6.0**',
      operationId: 'listVideoPasswords',
      security: [{ OAuth2: ['user'] }],
      tags: ['Video Passwords'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoPasswordListSchema) } },
        },
        '400': { description: 'video is not password protected' },
      },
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
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/:id/passwords',
    describeRoute({
      summary: 'Update video passwords',
      description: '**PeerTube >= 6.0**',
      operationId: 'updateVideoPasswordList',
      security: [{ OAuth2: ['user'] }],
      tags: ['Video Passwords'],
      responses: {
        '204': { description: 'successful operation' },
        '400': { description: 'video is not password protected' },
      },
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
    validator('json', type({ 'passwords?': AddVideoPasswordsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/passwords',
    describeRoute({
      summary: 'Add a video password',
      description: '**PeerTube >= 8.0**',
      operationId: 'addVideoPassword',
      security: [{ OAuth2: ['user'] }],
      tags: ['Video Passwords'],
      responses: {
        '204': { description: 'successful operation' },
        '400': { description: 'video is not password protected' },
      },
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
    validator('json', type({ 'password?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id/passwords/:passwordId',
    describeRoute({
      summary: 'Delete a video password',
      description: '**PeerTube >= 6.0**',
      operationId: 'removeVideoPassword',
      security: [{ OAuth2: ['user'] }],
      tags: ['Video Passwords'],
      responses: {
        '204': { description: 'successful operation' },
        '400': { description: 'video is not password protected' },
        '403': { description: 'cannot delete the last password of the protected video' },
      },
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
        passwordId: type('string')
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
      summary: 'List video channels',
      operationId: 'getVideoChannels',
      tags: ['Video Channels'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoChannelListSchema) } },
        },
      },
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
      summary: 'Create a video channel',
      operationId: 'addVideoChannel',
      security: [{ OAuth2: [] }],
      tags: ['Video Channels'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(type({ 'videoChannel?': type({ 'id?': IdSchema }) })),
            },
          },
        },
      },
    }),
    validator('json', VideoChannelCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels/:channelHandle',
    describeRoute({
      summary: 'Get a video channel',
      operationId: 'getVideoChannel',
      tags: ['Video Channels'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoChannelSchema) } },
        },
      },
    }),
    validator('param', type({ channelHandle: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/video-channels/:channelHandle',
    describeRoute({
      summary: 'Update a video channel',
      operationId: 'putVideoChannel',
      security: [{ OAuth2: [] }],
      tags: ['Video Channels'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ channelHandle: 'string' })),
    validator('json', VideoChannelUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/video-channels/:channelHandle',
    describeRoute({
      summary: 'Delete a video channel',
      operationId: 'delVideoChannel',
      security: [{ OAuth2: [] }],
      tags: ['Video Channels'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ channelHandle: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels/:channelHandle/videos',
    describeRoute({
      summary: 'List videos of a video channel',
      operationId: 'getVideoChannelVideos',
      tags: ['Video', 'Video Channels'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
        },
      },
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
        'skipCount?': "'true' | 'false'",
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
        'nsfw?': "'true' | 'false'",
        'nsfwFlagsIncluded?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4')
          .describe(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        'nsfwFlagsExcluded?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4')
          .describe(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        'aiUsageOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3 | 4')
              .describe(
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('1 | 2 | 3 | 4')
                  .describe(
                    '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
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
        'includeScheduledLive?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'categoryOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe(
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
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
                    'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                  ),
              ).array(),
            ),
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
              .describe(
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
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
                    'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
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
        'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
        'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasWebVideoFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'host?': 'string',
        'autoTagOneOf?': type('unknown').pipe((data, ctx) => {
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
        'stateOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type('unknown').pipe(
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
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'privacyOneOf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4 | 5')
          .describe(
            'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          ),
        'excludeAlreadyWatched?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels/:channelHandle/activities',
    describeRoute({
      summary: 'List activities of a video channel',
      description: '**PeerTube >= 8.0**',
      operationId: 'listVideoChannelActivities',
      tags: ['Video Channels'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(ChannelActivityListResponseSchema) } },
        },
      },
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels/:channelHandle/video-playlists',
    describeRoute({
      summary: 'List playlists of a channel',
      operationId: 'getVideoChannelPlaylists',
      tags: ['Video Playlists', 'Video Channels'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(VideoPlaylistSchema).array() }),
              ),
            },
          },
        },
      },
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
  .post(
    '/api/v1/video-channels/:channelHandle/video-playlists/reorder',
    describeRoute({
      summary: 'Reorder channel playlists',
      operationId: 'reorderVideoPlaylistsOfChannel',
      security: [{ OAuth2: [] }],
      tags: ['Video Playlists', 'Video Channels'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ channelHandle: 'string' })),
    validator(
      'json',
      type({
        startPosition: type('number.integer >= 1').describe(
          'Start position of the element to reorder',
        ),
        insertAfterPosition: type('number.integer >= 0').describe(
          'New position for the block to reorder, to add the block before the first element',
        ),
        'reorderLength?': type('number.integer >= 1').describe(
          'How many element from `startPosition` to reorder',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels/:channelHandle/followers',
    describeRoute({
      tags: ['Video Channels'],
      summary: 'List followers of a video channel',
      security: [{ OAuth2: [] }],
      operationId: 'getVideoChannelFollowers',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(FollowSchema).array() }),
              ),
            },
          },
        },
      },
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
    '/api/v1/video-channels/:channelHandle/avatar/pick',
    describeRoute({
      summary: 'Update channel avatar',
      operationId: 'updateVideoChannelAvatar',
      security: [{ OAuth2: [] }],
      tags: ['Video Channels'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(type({ 'avatars?': type(ActorImageSchema).array() })),
            },
          },
        },
        '413': {
          description: 'image file too large',
          headers: {
            'X-File-Maximum-Size': {
              schema: { type: 'string', format: 'Nginx size' },
              description: 'Maximum file size for the avatar',
            },
          },
        },
      },
    }),
    validator('param', type({ channelHandle: 'string' })),
    validator('form', type({ 'avatarfile?': type('File').describe('The file to upload.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/video-channels/:channelHandle/avatar',
    describeRoute({
      summary: 'Delete channel avatar',
      operationId: 'deleteVideoChannelAvatar',
      security: [{ OAuth2: [] }],
      tags: ['Video Channels'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ channelHandle: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channels/:channelHandle/banner/pick',
    describeRoute({
      summary: 'Update channel banner',
      operationId: 'updateVideoChannelBanner',
      security: [{ OAuth2: [] }],
      tags: ['Video Channels'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(type({ 'banners?': type(ActorImageSchema).array() })),
            },
          },
        },
        '413': {
          description: 'image file too large',
          headers: {
            'X-File-Maximum-Size': {
              schema: { type: 'string', format: 'Nginx size' },
              description: 'Maximum file size for the banner',
            },
          },
        },
      },
    }),
    validator('param', type({ channelHandle: 'string' })),
    validator('form', type({ 'bannerfile?': type('File').describe('The file to upload.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/video-channels/:channelHandle/banner',
    describeRoute({
      summary: 'Delete channel banner',
      operationId: 'deleteVideoChannelBanner',
      security: [{ OAuth2: [] }],
      tags: ['Video Channels'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ channelHandle: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channels/:channelHandle/import-videos',
    describeRoute({
      summary: 'Import videos in channel',
      operationId: 'importVideosInChannel',
      description: 'Import a remote channel/playlist videos into a channel',
      security: [{ OAuth2: [] }],
      tags: ['Video Channels', 'Channels Sync'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ channelHandle: 'string' })),
    validator('json', ImportVideosInChannelCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channel-syncs',
    describeRoute({
      summary: 'Create a synchronization for a video channel',
      operationId: 'addVideoChannelSync',
      security: [{ OAuth2: [] }],
      tags: ['Channels Sync'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(type({ 'videoChannelSync?': VideoChannelSyncSchema })),
            },
          },
        },
      },
    }),
    validator('json', VideoChannelSyncCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/video-channel-syncs/:channelSyncId',
    describeRoute({
      summary: 'Delete a video channel synchronization',
      operationId: 'delVideoChannelSync',
      security: [{ OAuth2: [] }],
      tags: ['Channels Sync'],
      responses: { '204': { description: 'successful operation' } },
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
      summary:
        'Triggers the channel synchronization job, fetching all the videos from the remote channel',
      operationId: 'triggerVideoChannelSync',
      security: [{ OAuth2: [] }],
      tags: ['Channels Sync'],
      responses: { '204': { description: 'successful operation' } },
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
    '/api/v1/player-settings/videos/:id',
    describeRoute({
      summary: 'Get video player settings',
      description:
        'Get player settings for a specific video. Returns video-specific settings merged with channel player settings.',
      operationId: 'getVideoPlayerSettings',
      tags: ['Player Settings'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(PlayerVideoSettingsSchema) } },
        },
        '404': { description: 'video not found' },
      },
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
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/player-settings/videos/:id',
    describeRoute({
      summary: 'Update video player settings',
      description: 'Update player settings for a specific video',
      operationId: 'updateVideoPlayerSettings',
      security: [{ OAuth2: [] }],
      tags: ['Player Settings'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(PlayerVideoSettingsSchema) } },
        },
        '404': { description: 'video not found' },
      },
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
    validator('json', PlayerVideoSettingsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/player-settings/video-channels/:channelHandle',
    describeRoute({
      summary: 'Get channel player settings',
      description: 'Get player settings for a video channel.',
      operationId: 'getChannelPlayerSettings',
      tags: ['Player Settings'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(PlayerChannelSettingsSchema) } },
        },
        '404': { description: 'video channel not found' },
      },
    }),
    validator('param', type({ channelHandle: 'string' })),
    validator(
      'query',
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/player-settings/video-channels/:channelHandle',
    describeRoute({
      summary: 'Update channel player settings',
      description: 'Update default player settings for a video channel.',
      operationId: 'updateChannelPlayerSettings',
      security: [{ OAuth2: [] }],
      tags: ['Player Settings'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(PlayerChannelSettingsSchema) } },
        },
        '404': { description: 'video channel not found' },
      },
    }),
    validator('param', type({ channelHandle: 'string' })),
    validator('json', PlayerChannelSettingsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-playlists/privacies',
    describeRoute({
      summary: 'List available playlist privacy policies',
      operationId: 'getPlaylistPrivacyPolicies',
      tags: ['Video Playlists'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(type('string[]')),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/api/v1/video-playlists/privacies',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-playlists',
    describeRoute({
      summary: 'List video playlists',
      operationId: 'getPlaylists',
      tags: ['Video Playlists'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(VideoPlaylistSchema).array() }),
              ),
            },
          },
        },
      },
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
      summary: 'Create a video playlist',
      description: 'If the video playlist is set as public, `videoChannelId` is mandatory.',
      operationId: 'addPlaylist',
      security: [{ OAuth2: [] }],
      tags: ['Video Playlists'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'videoPlaylist?': type({
                    'id?': IdSchema,
                    'uuid?': UUIDv4Schema,
                    'shortUUID?': 'unknown',
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        displayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
          .describe('Video playlist display name'),
        'thumbnailfile?': type('File').describe('Video playlist thumbnail file'),
        'privacy?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3')
          .describe(
            'Video playlist privacy policy (see [/video-playlists/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getplaylistprivacypolicies.html))',
          ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Video playlist description'),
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
    '/api/v1/video-playlists/:playlistId',
    describeRoute({
      summary: 'Get a video playlist',
      operationId: 'getVideoPlaylist',
      tags: ['Video Playlists'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoPlaylistSchema) } },
        },
      },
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
      summary: 'Update a video playlist',
      operationId: 'updateVideoPlaylist',
      description:
        'If the video playlist is set as public, the playlist must have a assigned channel.',
      security: [{ OAuth2: [] }],
      tags: ['Video Playlists'],
      responses: { '204': { description: 'successful operation' } },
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
        'displayName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
          .describe('Video playlist display name'),
        'thumbnailfile?': type('File').describe('Video playlist thumbnail file'),
        'privacy?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3')
          .describe(
            'Video playlist privacy policy (see [/video-playlists/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getplaylistprivacypolicies.html))',
          ),
        'description?': type('string').describe('Video playlist description'),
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
      summary: 'Delete a video playlist',
      operationId: 'deleteVideoPlaylist',
      security: [{ OAuth2: [] }],
      tags: ['Video Playlists'],
      responses: { '204': { description: 'successful operation' } },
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
      summary: 'List videos of a playlist',
      operationId: 'getVideoPlaylistVideos',
      tags: ['Videos', 'Video Playlists'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'total?': 'number.integer',
                  'data?': type(
                    type(
                      type({
                        'id?': IdSchema.describe('Playlist element id'),
                        'position?': 'number.integer',
                        'startTimestamp?': 'number.integer | null',
                        'stopTimestamp?': 'number.integer | null',
                        'video?': VideoSchema,
                      }),
                    ).array(),
                  ).and(type('unknown[] <= 100')),
                }),
              ),
            },
          },
        },
      },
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
      summary: 'Add a video in a playlist',
      operationId: 'addVideoPlaylistVideo',
      security: [{ OAuth2: [] }],
      tags: ['Videos', 'Video Playlists'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'videoPlaylistElement?': type({ 'id?': 'number.integer' }) }),
              ),
            },
          },
        },
      },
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
        videoId: type('unknown | unknown').describe('Video to add in the playlist'),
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
  .post(
    '/api/v1/video-playlists/:playlistId/videos/reorder',
    describeRoute({
      summary: 'Reorder playlist elements',
      operationId: 'reorderVideoPlaylist',
      security: [{ OAuth2: [] }],
      tags: ['Video Playlists'],
      responses: { '204': { description: 'successful operation' } },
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
        startPosition: type('number.integer >= 1').describe(
          'Start position of the element to reorder',
        ),
        insertAfterPosition: type('number.integer >= 0').describe(
          'New position for the block to reorder, to add the block before the first element',
        ),
        'reorderLength?': type('number.integer >= 1').describe(
          'How many element from `startPosition` to reorder',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/video-playlists/:playlistId/videos/:playlistElementId',
    describeRoute({
      summary: 'Update a playlist element',
      operationId: 'putVideoPlaylistVideo',
      security: [{ OAuth2: [] }],
      tags: ['Video Playlists'],
      responses: { '204': { description: 'successful operation' } },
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
      summary: 'Delete an element from a playlist',
      operationId: 'delVideoPlaylistVideo',
      security: [{ OAuth2: [] }],
      tags: ['Video Playlists'],
      responses: { '204': { description: 'successful operation' } },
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
    '/api/v1/users/me/video-playlists/videos-exist',
    describeRoute({
      summary: 'Check video exists in my playlists',
      operationId: 'getMyPlaylistsVideosExist',
      security: [{ OAuth2: [] }],
      tags: ['Video Playlists'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'videoId?': type(
                    type({
                      'playlistElementId?': 'number.integer',
                      'playlistId?': 'number.integer',
                      'startTimestamp?': 'number.integer | null',
                      'stopTimestamp?': 'number.integer | null',
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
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
    '/api/v1/accounts/:name/video-playlists',
    describeRoute({
      summary: 'List playlists of an account',
      operationId: 'getAccountPlaylists',
      tags: ['Video Playlists', 'Accounts'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(VideoPlaylistSchema).array() }),
              ),
            },
          },
        },
      },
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
        'includeCollaborations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'channelNameOneOf?': type('unknown').pipe((data, ctx) => {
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/video-channels',
    describeRoute({
      summary: 'List video channels of an account',
      operationId: 'getAccountVideoChannels',
      tags: ['Video Channels', 'Accounts'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoChannelListSchema) } },
        },
      },
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'withStats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'statsDays?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('30 | 90 | 365 | 0'),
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
        'sort?': 'string',
        'includeCollaborations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/video-channel-syncs',
    describeRoute({
      summary: 'List the synchronizations of video channels of an account',
      operationId: 'getAccountVideoChannelSyncs',
      tags: ['Video Channels', 'Channels Sync', 'Accounts'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoChannelSyncListSchema) } },
        },
      },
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
        'includeCollaborations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/ratings',
    describeRoute({
      summary: 'List ratings of an account',
      operationId: 'getAccountRatings',
      security: [{ OAuth2: [] }],
      tags: ['Accounts'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(type(VideoRatingSchema).array()) } },
        },
      },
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
    '/api/v1/videos/:id/comment-threads',
    describeRoute({
      summary: 'List threads of a video',
      operationId: 'listVideoCommentThreads',
      tags: ['Video Comments'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(CommentThreadResponseSchema) } },
        },
      },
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
    validator('header', type({ 'x-peertube-video-password?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/comment-threads',
    describeRoute({
      summary: 'Create a thread',
      operationId: 'addVideoCommentThread',
      security: [{ OAuth2: [] }],
      tags: ['Video Comments'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(CommentThreadPostResponseSchema) } },
        },
        '404': { description: 'video does not exist' },
      },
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
      summary: 'Get a thread',
      operationId: 'getVideoCommentThread',
      description:
        'Since PeerTube 8.3 the returned tree is truncated: only the first replies of each comment are included, and only down to `maxDepth` nesting levels. Use `GET /api/v1/videos/{id}/comments/{commentId}/replies` to fetch the replies that are missing, comparing `children` and `totalChildren` of each node of the tree.\n',
      tags: ['Video Comments'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoCommentThreadTreeSchema) } },
        },
      },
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
    validator(
      'query',
      type({
        'maxDepth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10'),
        'repliesPerLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 30'),
      }),
    ),
    validator('header', type({ 'x-peertube-video-password?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/comments/:commentId/replies',
    describeRoute({
      summary: 'List replies of a comment',
      operationId: 'listVideoCommentReplies',
      description:
        '**PeerTube >= 8.3** List the direct replies of a comment, each of them nested up to `maxDepth` levels. Used to unfold the parts of a thread that `GET /api/v1/videos/{id}/comment-threads/{threadId}` truncated.\n',
      tags: ['Video Comments'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'total?': type('number.integer').describe(
                    'Total number of direct replies of the comment',
                  ),
                  'data?': type(VideoCommentThreadTreeSchema).array(),
                }),
              ),
            },
          },
        },
      },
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
        'sort?': "'createdAt' | '-createdAt'",
        'maxDepth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10'),
        'repliesPerLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 30'),
      }),
    ),
    validator('header', type({ 'x-peertube-video-password?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/comments',
    describeRoute({
      summary: 'List instance comments',
      operationId: 'listInstanceComments',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      tags: ['Video Comments'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'total?': 'number.integer',
                  'data?': type(VideoCommentForOwnerOrAdminSchema).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'search?': 'string',
        'searchAccount?': 'string',
        'searchVideo?': 'string',
        'videoId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'videoChannelId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'autoTagOneOf?': type('unknown').pipe((data, ctx) => {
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
        'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onLocalVideo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeMuted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/comments/:commentId',
    describeRoute({
      summary: 'Reply to a thread of a video',
      operationId: 'replyVideoComment',
      security: [{ OAuth2: [] }],
      tags: ['Video Comments'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(CommentThreadPostResponseSchema) } },
        },
        '404': { description: 'thread or video does not exist' },
      },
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
    validator('header', type({ 'x-peertube-video-password?': 'string' })),
    validator('json', type({ text: 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id/comments/:commentId',
    describeRoute({
      summary: 'Delete a comment or a reply',
      operationId: 'deleteVideoComment',
      security: [{ OAuth2: [] }],
      tags: ['Video Comments'],
      responses: {
        '204': { description: 'successful operation' },
        '403': { description: 'cannot remove comment of another user' },
        '404': { description: 'comment or video does not exist' },
        '409': { description: 'comment is already deleted' },
      },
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
  .post(
    '/api/v1/videos/:id/comments/:commentId/approve',
    describeRoute({
      summary: 'Approve a comment',
      operationId: 'approveVideoComment',
      description: '**PeerTube >= 6.2** Approve a comment that requires a review',
      security: [{ OAuth2: [] }],
      tags: ['Video Comments'],
      responses: { '204': { description: 'successful operation' } },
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
  .put(
    '/api/v1/videos/:id/rate',
    describeRoute({
      summary: 'Like/dislike a video',
      operationId: 'rateVideo',
      security: [{ OAuth2: [] }],
      tags: ['Video Rates'],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'video does not exist' },
      },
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
    validator('header', type({ 'x-peertube-video-password?': 'string' })),
    validator('json', type({ rating: "'like' | 'dislike'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id/hls',
    describeRoute({
      summary: 'Delete video HLS files',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Video Files'],
      operationId: 'delVideoHLS',
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'video does not exist' },
      },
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
    '/api/v1/videos/:id/web-videos',
    describeRoute({
      summary: 'Delete video Web Video files',
      description: '**PeerTube >= 6.0**',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Video Files'],
      operationId: 'delVideoWebVideos',
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'video does not exist' },
      },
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
      summary: 'Create a transcoding job',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Video Transcoding'],
      operationId: 'createVideoTranscoding',
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'video does not exist' },
      },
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
      'json',
      type({
        transcodingType: "'hls' | 'web-video'",
        'forceTranscoding?': type('boolean').describe(
          'If the video is stuck in transcoding state, do it anyway',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search/videos',
    describeRoute({
      tags: ['Search', 'Video'],
      summary: 'Search videos',
      operationId: 'searchVideos',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoListResponseSchema) } },
        },
        '500': { description: 'search index unavailable' },
      },
    }),
    validator(
      'query',
      type({
        search: 'string',
        'uuids?': 'unknown',
        'searchTarget?': "'local' | 'search-index'",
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
        'skipCount?': "'true' | 'false'",
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
        'nsfw?': "'true' | 'false'",
        'nsfwFlagsIncluded?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4')
          .describe(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        'nsfwFlagsExcluded?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4')
          .describe(
            '\nNSFW flags (can be combined using bitwise or operator)\n- `0` NONE\n- `1` VIOLENT\n- `2` EXPLICIT_SEX\n',
          ),
        'aiUsageOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3 | 4')
              .describe(
                '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
              ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('1 | 2 | 3 | 4')
                  .describe(
                    '**PeerTube >= 9.0** Use of AI in the video, declared by the video creator:\n  - `1` Not specified\n  - `2` No AI-generated content: nothing seen or heard in the video has been generated by AI\n  - `3` Contains AI-generated content: some parts of the video have been generated by AI\n  - `4` AI-generated: the whole video, or most of it, has been generated by AI\n',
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
        'includeScheduledLive?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'categoryOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe(
                'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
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
                    'category id of the video (see [/videos/categories](https://docs.joinpeertube.org/api-rest-reference/api/operations/getcategories.html))',
                  ),
              ).array(),
            ),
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
              .describe(
                'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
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
                    'licence id of the video (see [/videos/licences](https://docs.joinpeertube.org/api-rest-reference/api/operations/getlicences.html))',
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
        'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
        'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasWebVideoFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'host?': 'string',
        'autoTagOneOf?': type('unknown').pipe((data, ctx) => {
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
        'stateOneOf?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type('unknown').pipe(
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
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'privacyOneOf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4 | 5')
          .describe(
            'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          ),
        'excludeAlreadyWatched?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    '/api/v1/search/video-channels',
    describeRoute({
      tags: ['Search', 'Video Channels'],
      summary: 'Search channels',
      operationId: 'searchChannels',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoChannelListSchema) } },
        },
        '500': { description: 'search index unavailable' },
      },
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
        'host?': 'string',
        'handles?': 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search/video-playlists',
    describeRoute({
      tags: ['Search', 'Video Playlists'],
      summary: 'Search playlists',
      operationId: 'searchPlaylists',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(VideoPlaylistSchema).array() }),
              ),
            },
          },
        },
        '500': { description: 'search index unavailable' },
      },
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
        'host?': 'string',
        'uuids?': 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/blocklist/status',
    describeRoute({
      operationId: 'getBlocklistStatus',
      tags: ['Account Blocklist', 'Server Blocklist'],
      summary: 'Get block status of accounts/hosts',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(BlockStatusSchema) } },
        },
      },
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
    '/api/v1/users/me/blocklist/accounts',
    describeRoute({
      summary: 'List accounts blocked by my account',
      description: 'Get the list of accounts that the authenticated user has blocked',
      operationId: 'getMyBlockedAccounts',
      security: [{ OAuth2: ['user'] }],
      tags: ['Account Blocklist'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(AccountBlockSchema).array() }),
              ),
            },
          },
        },
        '401': { description: 'authentication required' },
      },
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
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/me/blocklist/accounts',
    describeRoute({
      summary: 'Block an account by my account',
      description: "Add an account to the authenticated user's blocklist",
      operationId: 'blockAccount',
      security: [{ OAuth2: ['user'] }],
      tags: ['Account Blocklist'],
      responses: {
        '204': { description: 'successful operation - account blocked' },
        '400': { description: 'invalid account name' },
        '401': { description: 'authentication required' },
        '404': { description: 'account not found' },
      },
    }),
    validator(
      'json',
      type({ accountName: type('string').describe('Account name to block (format: name@host)') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/me/blocklist/accounts/:accountName',
    describeRoute({
      summary: 'Unblock an account by my account',
      description: "Remove an account from the authenticated user's blocklist",
      operationId: 'unblockAccount',
      security: [{ OAuth2: ['user'] }],
      tags: ['Account Blocklist'],
      responses: {
        '204': { description: 'successful operation - account unblocked' },
        '400': { description: 'invalid account name' },
        '401': { description: 'authentication required' },
        '404': { description: 'account block not found' },
      },
    }),
    validator('param', type({ accountName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/blocklist/servers',
    describeRoute({
      summary: 'List servers blocked by my account',
      description: 'Get the list of servers that the authenticated user has blocked',
      operationId: 'getMyBlockedServers',
      security: [{ OAuth2: ['user'] }],
      tags: ['Account Blocklist'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(ServerBlockSchema).array() }),
              ),
            },
          },
        },
        '401': { description: 'authentication required' },
      },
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
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/me/blocklist/servers',
    describeRoute({
      summary: 'Block a server by my account',
      description: "Add a server to the authenticated user's blocklist",
      operationId: 'blockServer',
      security: [{ OAuth2: ['user'] }],
      tags: ['Account Blocklist'],
      responses: {
        '204': { description: 'successful operation - server blocked' },
        '400': { description: 'invalid server host' },
        '401': { description: 'authentication required' },
        '404': { description: 'server not found' },
      },
    }),
    validator('json', type({ host: type('string').describe('Server host to block') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/me/blocklist/servers/:host',
    describeRoute({
      summary: 'Unblock a server by my account',
      description: "Remove a server from the authenticated user's blocklist",
      operationId: 'unblockServer',
      security: [{ OAuth2: ['user'] }],
      tags: ['Account Blocklist'],
      responses: {
        '204': { description: 'successful operation - server unblocked' },
        '400': { description: 'invalid server host' },
        '401': { description: 'authentication required' },
        '404': { description: 'server block not found' },
      },
    }),
    validator('param', type({ host: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/blocklist/accounts',
    describeRoute({
      operationId: 'getServerBlockedAccounts',
      tags: ['Server Blocklist'],
      summary: 'List blocked accounts by server',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(AccountBlockSchema).array() }),
              ),
            },
          },
        },
      },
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
        'subscriptionName?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/blocklist/accounts',
    describeRoute({
      operationId: 'blockAccountByServer',
      tags: ['Server Blocklist'],
      summary: 'Block an account by server',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '200': { description: 'successful operation' },
        '409': { description: 'self-blocking forbidden' },
      },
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
      operationId: 'unblockAccountByServer',
      tags: ['Server Blocklist'],
      summary: 'Unblock an account by server',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '201': { description: 'successful operation' },
        '404': { description: 'account or account block does not exist' },
      },
    }),
    validator('param', type({ accountName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/blocklist/servers',
    describeRoute({
      operationId: 'getServerBlockedServers',
      tags: ['Server Blocklist'],
      summary: 'List blocked servers by server',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(ServerBlockSchema).array() }),
              ),
            },
          },
        },
      },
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
        'subscriptionName?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/blocklist/servers',
    describeRoute({
      operationId: 'blockServerByServer',
      tags: ['Server Blocklist'],
      summary: 'Block a server by server',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '204': { description: 'successful operation' },
        '409': { description: 'self-blocking forbidden' },
      },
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
      operationId: 'unblockServerByServer',
      tags: ['Server Blocklist'],
      summary: 'Unblock a server by server',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'server block does not exist' },
      },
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
    '/api/v1/server/blocklist/subscriptions',
    describeRoute({
      operationId: 'listServerBlocklistSubscriptions',
      tags: ['Server Blocklist'],
      summary: 'List server blocklist subscriptions',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'total?': 'number.integer',
                  'data?': type(BlocklistSubscriptionSchema).array(),
                }),
              ),
            },
          },
        },
      },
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
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/blocklist/subscriptions',
    describeRoute({
      operationId: 'addServerBlocklistSubscription',
      tags: ['Server Blocklist'],
      summary: 'Add a server blocklist subscription',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(BlocklistSubscriptionSchema) } },
        },
        '409': { description: 'subscription already exists' },
      },
    }),
    validator('json', type({ url: 'string.url' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/server/blocklist/subscriptions/:id',
    describeRoute({
      operationId: 'deleteServerBlocklistSubscription',
      tags: ['Server Blocklist'],
      summary: 'Delete a server blocklist subscription',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'subscription does not exist' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/blocklist/public-log',
    describeRoute({
      operationId: 'listServerBlocklistPublicLog',
      tags: ['Server Blocklist'],
      summary: 'List publicly shared server blocklist log entries',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(AutoMuteListSchema) } },
        },
        '403': { description: 'public log is disabled' },
      },
    }),
    validator(
      'query',
      type({
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/server/redundancy/:host',
    describeRoute({
      operationId: 'updateServerRedundancy',
      tags: ['Instance Redundancy'],
      summary: 'Update a server redundancy policy',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'server is not already known' },
      },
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
    '/api/v1/server/redundancy/videos',
    describeRoute({
      tags: ['Video Mirroring'],
      summary: 'List videos being mirrored',
      operationId: 'getMirroredVideos',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(type(VideoRedundancySchema).array()) },
          },
        },
      },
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
      tags: ['Video Mirroring'],
      summary: 'Mirror a video',
      operationId: 'putMirroredVideo',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '204': { description: 'successful operation' },
        '400': { description: 'cannot mirror a local video' },
        '404': { description: 'video does not exist' },
        '409': { description: 'video is already mirrored' },
      },
    }),
    validator('json', type({ videoId: 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/server/redundancy/videos/:redundancyId',
    describeRoute({
      tags: ['Video Mirroring'],
      summary: 'Delete a mirror done on a video',
      operationId: 'delMirroredVideo',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'video redundancy not found' },
      },
    }),
    validator('param', type({ redundancyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/stats',
    describeRoute({
      tags: ['Stats'],
      summary: 'Get instance stats',
      description: 'Get instance public statistics. This endpoint is cached.',
      operationId: 'getInstanceStats',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(ServerStatsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/contact',
    describeRoute({
      tags: ['Contact'],
      summary: 'Contact the instance administrators',
      operationId: 'contactAdministrator',
      responses: {
        '204': { description: 'successful operation' },
        '403': { description: 'a contact form was already sent recently from this IP address' },
        '409': { description: 'contact form or SMTP is not configured on this instance' },
      },
    }),
    validator(
      'json',
      type({
        fromName: type('string').describe('Display name of the sender'),
        fromEmail: type('string.email').describe('Email address of the sender'),
        'subject?': type('string').describe('Subject of the message'),
        body: type('string').describe('Message body'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/debug',
    describeRoute({
      tags: ['Debug'],
      summary: 'Get debug information',
      description: 'Retrieve internal debug information for administrators.',
      operationId: 'getDebug',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'ip?': 'string',
                  'activityPubMessagesWaiting?': 'number.integer',
                  'secondariesUp?': type('number.integer').describe(
                    'Number of secondary processes that recently sent a heartbeat',
                  ),
                  'processes?': type(
                    type({
                      'id?': 'string',
                      'role?': "'primary' | 'secondary'",
                      'hostname?': 'string',
                      'pid?': 'number.integer',
                      'version?': 'string',
                      'startedAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('When the process started to serve requests'),
                      'lastSeenAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    }),
                  )
                    .array()
                    .describe(
                      'Processes of the platform that recently sent a heartbeat, the primary first',
                    ),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/debug/run-command',
    describeRoute({
      tags: ['Debug'],
      summary: 'Run a debug command',
      description: 'Run an internal debug command as an administrator.',
      operationId: 'runDebugCommand',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '204': { description: 'successful operation' },
        '400': { description: 'invalid command or invalid email' },
      },
    }),
    validator(
      'json',
      type(
        type({
          command:
            "'remove-dandling-resumable-uploads' | 'remove-expired-user-exports' | 'process-video-stats-buffer' | 'process-video-viewers' | 'process-update-videos-scheduler' | 'process-video-channel-sync-latest' | 'process-remove-old-stats' | 'process-video-files-lifecycle'",
        }),
      ).or(type({ command: "'test-emails'", email: 'string.email' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/logs/client',
    describeRoute({
      tags: ['Logs'],
      summary: 'Send client log',
      operationId: 'sendClientLog',
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('json', SendClientLogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/logs',
    describeRoute({
      tags: ['Logs'],
      summary: 'Get instance logs',
      operationId: 'getInstanceLogs',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/audit-logs',
    describeRoute({
      tags: ['Logs'],
      summary: 'Get instance audit logs',
      description:
        'User, administration and moderation actions recorded by all the PeerTube processes of the instance.\n\nBy default (`format=array`), returns an array of at most the 10,000 most recent entries of the requested date range, oldest first.\n`startDate` is then required and pagination parameters are ignored.\n\nWith `format=list`, returns a paginated list.\n',
      operationId: 'getInstanceAuditLogs',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type(type(AuditLogSchema).array().describe('Default `array` format')).or(
                  type({
                    'total?': 'number.integer',
                    'data?': type(AuditLogSchema).array(),
                  }).describe('`list` format'),
                ),
              ),
            },
          },
        },
        '403': { description: 'audit log is disabled' },
      },
    }),
    validator(
      'query',
      type({
        'format?': "'array' | 'list'",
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
        'sort?': "'-createdAt' | 'createdAt'",
        'search?': 'string',
        'entityType?': AuditLogEntityTypeSchema,
        'entityId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'action?': AuditLogActionSchema,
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
    '/api/v1/plugins',
    describeRoute({
      tags: ['Plugins'],
      summary: 'List plugins',
      operationId: 'getPlugins',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(PluginResponseSchema) } },
        },
      },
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
      tags: ['Plugins'],
      summary: 'List available plugins',
      operationId: 'getAvailablePlugins',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(PluginResponseSchema) } },
        },
        '503': { description: 'plugin index unavailable' },
      },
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
      tags: ['Plugins'],
      summary: 'Install a plugin',
      operationId: 'addPlugin',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description:
            'should have either `npmName` or `path` set, or `currentPassword` is missing',
        },
        '403': {
          description:
            'invalid `currentPassword`, or password confirmation unavailable for this user',
        },
        '429': { description: 'too many failed password confirmations' },
      },
    }),
    validator(
      'json',
      type(
        type({ npmName: 'string', 'currentPassword?': CurrentPasswordSchema, '+': 'reject' }),
      ).or(type({ path: 'string', 'currentPassword?': CurrentPasswordSchema, '+': 'reject' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plugins/update',
    describeRoute({
      tags: ['Plugins'],
      summary: 'Update a plugin',
      operationId: 'updatePlugin',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description:
            'should have either `npmName` or `path` set, or `currentPassword` is missing',
        },
        '403': {
          description:
            'invalid `currentPassword`, or password confirmation unavailable for this user',
        },
        '404': { description: 'existing plugin not found' },
        '429': { description: 'too many failed password confirmations' },
      },
    }),
    validator(
      'json',
      type(
        type({ npmName: 'string', 'currentPassword?': CurrentPasswordSchema, '+': 'reject' }),
      ).or(type({ path: 'string', 'currentPassword?': CurrentPasswordSchema, '+': 'reject' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plugins/uninstall',
    describeRoute({
      tags: ['Plugins'],
      summary: 'Uninstall a plugin',
      operationId: 'uninstallPlugin',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'existing plugin not found' },
      },
    }),
    validator(
      'json',
      type({ npmName: type('string').describe('name of the plugin/theme in its package.json') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/:npmName',
    describeRoute({
      tags: ['Plugins'],
      summary: 'Get a plugin',
      operationId: 'getPlugin',
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(PluginSchema) } },
        },
        '404': { description: 'plugin not found' },
      },
    }),
    validator('param', type({ npmName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/plugins/:npmName/settings',
    describeRoute({
      operationId: 'updatePluginSettings',
      tags: ['Plugins'],
      summary: "Set a plugin's settings",
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'plugin not found' },
      },
    }),
    validator('param', type({ npmName: 'string' })),
    validator('json', type({ 'settings?': 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/:npmName/public-settings',
    describeRoute({
      operationId: 'getPluginPublicSettings',
      tags: ['Plugins'],
      summary: "Get a plugin's public settings",
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(type('unknown')) } },
        },
        '404': { description: 'plugin not found' },
      },
    }),
    validator('param', type({ npmName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/:npmName/registered-settings',
    describeRoute({
      operationId: 'getPluginRegisteredSettings',
      tags: ['Plugins'],
      summary: "Get a plugin's registered settings",
      security: [{ OAuth2: ['admin'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(type('unknown')) } },
        },
        '404': { description: 'plugin not found' },
      },
    }),
    validator('param', type({ npmName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/metrics/playback',
    describeRoute({
      summary: 'Create playback metrics',
      operationId: 'createPlaybackMetrics',
      description: 'These metrics are exposed by OpenTelemetry metrics exporter if enabled.',
      tags: ['Stats'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('json', PlaybackMetricCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/runners/registration-tokens/generate',
    describeRoute({
      summary: 'Generate registration token',
      operationId: 'generateRunnerRegistrationToken',
      description: 'Generate a new runner registration token',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Runner Registration Token'],
      responses: { '204': { description: 'successful operation' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/runners/registration-tokens/:registrationTokenId',
    describeRoute({
      summary: 'Remove registration token',
      operationId: 'deleteRunnerRegistrationToken',
      description:
        'Remove a registration token. Runners that used this token for their registration are automatically removed.',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Runner Registration Token'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator(
      'param',
      type({
        registrationTokenId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/runners/registration-tokens',
    describeRoute({
      summary: 'List registration tokens',
      operationId: 'listRunnerRegistrationTokens',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Runner Registration Token'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'total?': 'number.integer',
                  'data?': type(RunnerRegistrationTokenSchema).array(),
                }),
              ),
            },
          },
        },
      },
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
        'sort?': "'createdAt'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/runners/register',
    describeRoute({
      summary: 'Register a new runner',
      operationId: 'registerRunner',
      description: 'API used by PeerTube runners',
      tags: ['Runners'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('number.integer').describe('Runner id'),
                  'runnerToken?': 'string',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      type({
        registrationToken: 'string',
        name: 'string',
        'description?': 'string',
        'version?': RunnerVersionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/runners/unregister',
    describeRoute({
      summary: 'Unregister a runner',
      operationId: 'unregisterRunner',
      description: 'API used by PeerTube runners',
      tags: ['Runners'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('json', type({ runnerToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/runners/:runnerId',
    describeRoute({
      summary: 'Delete a runner',
      operationId: 'deleteRunner',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Runners'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator(
      'param',
      type({
        runnerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ runnerToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/runners',
    describeRoute({
      summary: 'List runners',
      operationId: 'listRunners',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Runners'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(RunnerSchema).array() }),
              ),
            },
          },
        },
      },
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
        'sort?': "'createdAt'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/runners/jobs/request',
    describeRoute({
      summary: 'Request a new job',
      operationId: 'requestRunnerJob',
      description: 'API used by PeerTube runners',
      tags: ['Runner Jobs'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'availableJobs?': type(
                    type({
                      'uuid?': UUIDv4Schema,
                      'type?': RunnerJobTypeSchema,
                      'payload?': RunnerJobPayloadSchema,
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      type({
        runnerToken: 'string',
        'jobTypes?': type('string[]').describe('Filter jobs depending on their types'),
        'version?': RunnerVersionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/accept',
    describeRoute({
      summary: 'Accept job',
      operationId: 'acceptRunnerJob',
      description: 'API used by PeerTube runners',
      tags: ['Runner Jobs'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'job?': type(RunnerJobSchema).and(type({ 'jobToken?': 'string' })) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ jobUUID: UUIDv4Schema })),
    validator('json', type({ runnerToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/abort',
    describeRoute({
      summary: 'Abort job',
      operationId: 'abortRunnerJob',
      description: 'API used by PeerTube runners',
      tags: ['Runner Jobs'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ jobUUID: UUIDv4Schema })),
    validator(
      'json',
      type({
        runnerToken: 'string',
        jobToken: 'string',
        reason: type('string').describe('Why the runner aborts this job'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/update',
    describeRoute({
      summary: 'Update job',
      operationId: 'updateRunnerJob',
      description: 'API used by PeerTube runners',
      tags: ['Runner Jobs'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ jobUUID: UUIDv4Schema })),
    validator(
      'json',
      type({
        runnerToken: 'string',
        jobToken: 'string',
        'progress?': type('number.integer').describe(
          'Update job progression percentage (optional)',
        ),
        'payload?': type({
          'type?': "'add-chunk' | 'remove-chunk'",
          'masterPlaylistFile?': 'File',
          'resolutionPlaylistFile?': 'File',
          'resolutionPlaylistFilename?': 'string',
          'videoChunkFile?': 'File',
          'videoChunkFilename?': 'string',
        }).describe('Provide live transcoding chunks update'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/error',
    describeRoute({
      summary: 'Post job error',
      operationId: 'errorRunnerJob',
      description: 'API used by PeerTube runners',
      tags: ['Runner Jobs'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ jobUUID: UUIDv4Schema })),
    validator(
      'json',
      type({
        runnerToken: 'string',
        jobToken: 'string',
        message: type('string').describe('Why the runner failed to process this job'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/success',
    describeRoute({
      summary: 'Post job success',
      operationId: 'successRunnerJob',
      description: 'API used by PeerTube runners',
      tags: ['Runner Jobs'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ jobUUID: UUIDv4Schema })),
    validator(
      'json',
      type({
        runnerToken: 'string',
        jobToken: 'string',
        payload: type(
          type(
            type(type({ 'videoFile?': 'File' })).or(
              type({ 'videoFile?': 'File', 'resolutionPlaylistFile?': 'File' }),
            ),
          ).or(type({ 'videoFile?': 'File' })),
        ).or(type({})),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/files/videos/:videoIdOrUUID/max-quality/audio',
    describeRoute({
      summary: 'Download the max-quality audio file for a job video',
      operationId: 'downloadRunnerJobMaxQualityAudio',
      description: 'API used by PeerTube runners.',
      tags: ['Runner Jobs'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
        },
        '403': { description: 'the job is not associated with this video' },
      },
    }),
    validator(
      'param',
      type({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: type('unknown').pipe((data, ctx) => {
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
    validator('json', type({ runnerToken: 'string', jobToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/files/videos/:videoIdOrUUID/max-quality',
    describeRoute({
      summary: 'Download the max-quality video file for a job video',
      operationId: 'downloadRunnerJobMaxQualityVideo',
      description: 'API used by PeerTube runners.',
      tags: ['Runner Jobs'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
        },
        '403': { description: 'the job is not associated with this video' },
      },
    }),
    validator(
      'param',
      type({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: type('unknown').pipe((data, ctx) => {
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
    validator('json', type({ runnerToken: 'string', jobToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/files/videos/:videoIdOrUUID/thumbnails/max-quality',
    describeRoute({
      summary: 'Download the max-quality thumbnail for a job video',
      operationId: 'downloadRunnerJobMaxQualityThumbnail',
      description: 'API used by PeerTube runners.',
      tags: ['Runner Jobs'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
        },
        '403': { description: 'the job is not associated with this video' },
      },
    }),
    validator(
      'param',
      type({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: type('unknown').pipe((data, ctx) => {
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
    validator('json', type({ runnerToken: 'string', jobToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/files/videos/:videoIdOrUUID/previews/max-quality',
    describeRoute({
      summary: 'Download the max-quality preview for a job video',
      operationId: 'downloadRunnerJobMaxQualityPreview',
      description: 'API used by PeerTube runners.',
      tags: ['Runner Jobs'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
        },
        '403': { description: 'the job is not associated with this video' },
      },
    }),
    validator(
      'param',
      type({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: type('unknown').pipe((data, ctx) => {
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
    validator('json', type({ runnerToken: 'string', jobToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/files/videos/:videoIdOrUUID/studio/task-files/:filename',
    describeRoute({
      summary: 'Download a video studio task file for a job video',
      operationId: 'downloadRunnerJobStudioTaskFile',
      description: 'API used by PeerTube runners.',
      tags: ['Runner Jobs'],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
        },
        '400': { description: 'the file is not associated with this edition task' },
        '403': { description: 'the job is not associated with this video' },
      },
    }),
    validator(
      'param',
      type({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: type('unknown').pipe((data, ctx) => {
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
        filename: 'string',
      }),
    ),
    validator('json', type({ runnerToken: 'string', jobToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/cancel',
    describeRoute({
      summary: 'Cancel a job',
      operationId: 'cancelRunnerJob',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Runner Jobs'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ jobUUID: UUIDv4Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/runners/jobs/:jobUUID',
    describeRoute({
      summary: 'Delete a job',
      operationId: 'deleteRunnerJob',
      description:
        'The endpoint will first cancel the job if needed, and then remove it from the database. Children jobs will also be removed',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Runner Jobs'],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ jobUUID: UUIDv4Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/runners/jobs',
    describeRoute({
      summary: 'List jobs',
      operationId: 'listRunnerJobs',
      security: [{ OAuth2: ['admin'] }],
      tags: ['Runner Jobs'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'total?': 'number.integer', 'data?': type(RunnerJobAdminSchema).array() }),
              ),
            },
          },
        },
      },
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
        'sort?': "'updatedAt' | 'createdAt' | 'priority' | 'state' | 'progress'",
        'search?': 'string',
        'stateOneOf?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8')
              .describe(
                'The runner job state:\n  - `1` Pending\n  - `2` Processing\n  - `3` Completed\n  - `4` Errored\n  - `5` Waiting for a parent job\n  - `6` Cancelled\n  - `7` Parent had an error\n  - `8` Parent has been cancelled\n',
              ),
          ).array(),
        ),
        'typeOneOf?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RunnerJobTypeSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/automatic-tags/policies/accounts/:accountName/comments',
    describeRoute({
      operationId: 'getAccountCommentAutoTagPolicies',
      tags: ['Automatic Tags'],
      summary: 'Get account auto tag policies on comments',
      description: '**PeerTube >= 6.2**',
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(CommentAutoTagPoliciesSchema) } },
        },
      },
    }),
    validator('param', type({ accountName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/automatic-tags/policies/accounts/:accountName/comments',
    describeRoute({
      operationId: 'updateAccountCommentAutoTagPolicies',
      tags: ['Automatic Tags'],
      summary: 'Update account auto tag policies on comments',
      description: '**PeerTube >= 6.2**',
      security: [{ OAuth2: [] }],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ accountName: 'string' })),
    validator(
      'json',
      type({
        'review?': type('string[]').describe(
          'Auto tags that automatically set the comment in review state',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/automatic-tags/accounts/:accountName/available',
    describeRoute({
      operationId: 'getAccountAvailableAutoTags',
      tags: ['Automatic Tags'],
      summary: 'Get account available auto tags',
      description: '**PeerTube >= 6.2**',
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(AutomaticTagAvailableSchema) } },
        },
      },
    }),
    validator('param', type({ accountName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/automatic-tags/server/available',
    describeRoute({
      operationId: 'getServerAvailableAutoTags',
      tags: ['Automatic Tags'],
      summary: 'Get server available auto tags',
      description: '**PeerTube >= 6.2**',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(AutomaticTagAvailableSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/automatic-tags/policies/server/videos',
    describeRoute({
      operationId: 'getServerVideoAutoTagPolicies',
      tags: ['Automatic Tags'],
      summary: 'Get server auto tag policies for videos',
      description: '**PeerTube >= 8.3**',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(VideoAutoTagPoliciesSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/automatic-tags/policies/server/videos',
    describeRoute({
      operationId: 'updateServerVideoAutoTagPolicies',
      tags: ['Automatic Tags'],
      summary: 'Update server auto tag policies for videos',
      description: '**PeerTube >= 8.3**',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator(
      'json',
      type({
        'autoBlock?': type('string[]').describe(
          'Auto tags that will automatically block videos matching these tags',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/watched-words/accounts/:accountName/lists',
    describeRoute({
      operationId: 'listAccountWatchedWords',
      tags: ['Watched Words'],
      summary: 'List account watched words',
      description: '**PeerTube >= 6.2**',
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'total?': 'number.integer',
                  'data?': type(WatchedWordsListsSchema).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ accountName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/watched-words/accounts/:accountName/lists',
    describeRoute({
      operationId: 'addAccountWatchedWords',
      tags: ['Watched Words'],
      summary: 'Add account watched words',
      description: '**PeerTube >= 6.2**',
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(type({ 'watchedWordsList?': type({ 'id?': 'number.integer' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ accountName: 'string' })),
    validator('json', type({ 'listName?': 'string', 'words?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/watched-words/accounts/:accountName/lists/:listId',
    describeRoute({
      operationId: 'updateAccountWatchedWords',
      tags: ['Watched Words'],
      summary: 'Update account watched words',
      description: '**PeerTube >= 6.2**',
      security: [{ OAuth2: [] }],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ accountName: 'string', listId: 'string' })),
    validator('json', type({ 'listName?': 'string', 'words?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/watched-words/accounts/:accountName/lists/:listId',
    describeRoute({
      operationId: 'deleteAccountWatchedWords',
      tags: ['Watched Words'],
      summary: 'Delete account watched words',
      description: '**PeerTube >= 6.2**',
      security: [{ OAuth2: [] }],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ accountName: 'string', listId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/watched-words/server/lists',
    describeRoute({
      operationId: 'listServerWatchedWords',
      tags: ['Watched Words'],
      summary: 'List server watched words',
      description: '**PeerTube >= 6.2**',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'total?': 'number.integer',
                  'data?': type(WatchedWordsListsSchema).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/watched-words/server/lists',
    describeRoute({
      operationId: 'addServerWatchedWords',
      tags: ['Watched Words'],
      summary: 'Add server watched words',
      description: '**PeerTube >= 6.2**',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(type({ 'watchedWordsList?': type({ 'id?': 'number.integer' }) })),
            },
          },
        },
      },
    }),
    validator('json', type({ 'listName?': 'string', 'words?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/watched-words/server/lists/:listId',
    describeRoute({
      operationId: 'updateServerWatchedWords',
      tags: ['Watched Words'],
      summary: 'Update server watched words',
      description: '**PeerTube >= 6.2**',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ listId: 'string' })),
    validator('json', type({ 'listName?': 'string', 'words?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/watched-words/server/lists/:listId',
    describeRoute({
      operationId: 'deleteServerWatchedWords',
      tags: ['Watched Words'],
      summary: 'Delete server watched words',
      description: '**PeerTube >= 6.2**',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('param', type({ listId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/watched-words/accounts/:accountName/subscriptions',
    describeRoute({
      operationId: 'listAccountWatchedWordsSubscriptions',
      tags: ['Watched Words'],
      summary: 'List account watched words subscriptions',
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'total?': 'number.integer',
                  'data?': type(WatchedWordsSubscriptionSchema).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ accountName: 'string' })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/watched-words/accounts/:accountName/subscriptions',
    describeRoute({
      operationId: 'addAccountWatchedWordsSubscription',
      tags: ['Watched Words'],
      summary: 'Add account watched words subscription',
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(WatchedWordsSubscriptionSchema) } },
        },
        '400': { description: 'cannot fetch or parse watched words URL' },
        '409': {
          description:
            'subscription already exists or watched words list with fetched name already exists',
        },
      },
    }),
    validator('param', type({ accountName: 'string' })),
    validator('json', type({ url: 'string.url' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/watched-words/accounts/:accountName/subscriptions/:id',
    describeRoute({
      operationId: 'deleteAccountWatchedWordsSubscription',
      tags: ['Watched Words'],
      summary: 'Delete account watched words subscription',
      security: [{ OAuth2: [] }],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'watched words subscription does not exist' },
      },
    }),
    validator(
      'param',
      type({
        accountName: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/watched-words/server/subscriptions',
    describeRoute({
      operationId: 'listServerWatchedWordsSubscriptions',
      tags: ['Watched Words'],
      summary: 'List server watched words subscriptions',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'total?': 'number.integer',
                  'data?': type(WatchedWordsSubscriptionSchema).array(),
                }),
              ),
            },
          },
        },
      },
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
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/watched-words/server/subscriptions',
    describeRoute({
      operationId: 'addServerWatchedWordsSubscription',
      tags: ['Watched Words'],
      summary: 'Add server watched words subscription',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(WatchedWordsSubscriptionSchema) } },
        },
        '400': { description: 'cannot fetch or parse watched words URL' },
        '409': {
          description:
            'subscription already exists or watched words list with fetched name already exists',
        },
      },
    }),
    validator('json', type({ url: 'string.url' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/watched-words/server/subscriptions/:id',
    describeRoute({
      operationId: 'deleteServerWatchedWordsSubscription',
      tags: ['Watched Words'],
      summary: 'Delete server watched words subscription',
      security: [{ OAuth2: ['admin', 'moderator'] }],
      responses: {
        '204': { description: 'successful operation' },
        '404': { description: 'watched words subscription does not exist' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/client-config/update-language',
    describeRoute({
      tags: ['Client Config'],
      summary: 'Update client language',
      description:
        'Set a cookie so that the next time the client refreshes the HTML of the web interface, PeerTube uses the selected language.',
      operationId: 'updateClientLanguage',
      deprecated: true,
      responses: { '204': { description: 'successful operation' } },
    }),
    validator('json', type({ language: type('string | null').describe('Language code to set') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/client-config/update-interface-language',
    describeRoute({
      tags: ['Client Config'],
      summary: 'Update client language',
      description:
        'Set a cookie so that the next time the client refreshes the HTML of the web interface, PeerTube uses the selected language.',
      operationId: 'updateClientInterfaceLanguage',
      responses: { '204': { description: 'successful operation' } },
    }),
    validator(
      'json',
      type({
        language: type('string | null').describe(
          'Language code to set, or `null` to clear the preference',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels/:channelHandle/collaborators',
    describeRoute({
      tags: ['Video Channels'],
      summary: 'List channel collaborators',
      description: '**PeerTube >= 8.0**',
      operationId: 'listVideoChannelCollaborators',
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'total?': 'number.integer',
                  'data?': type(VideoChannelCollaboratorSchema).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ channelHandle: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channels/:channelHandle/collaborators/invite',
    describeRoute({
      tags: ['Video Channels'],
      summary: 'Invite a collaborator',
      operationId: 'inviteVideoChannelCollaborator',
      description:
        '**PeerTube >= 8.0**  Invite a local user to collaborate on the specified video channel.',
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'Collaborator invited',
          content: {
            'application/json': {
              schema: resolver(type({ 'collaborator?': VideoChannelCollaboratorSchema })),
            },
          },
        },
      },
    }),
    validator('param', type({ channelHandle: 'string' })),
    validator(
      'json',
      type({ 'accountHandle?': type('string').describe('Local user username to invite') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channels/:channelHandle/collaborators/:collaboratorId/accept',
    describeRoute({
      tags: ['Video Channels'],
      summary: 'Accept a collaboration invitation',
      description: '**PeerTube >= 8.0**',
      operationId: 'acceptVideoChannelCollaborator',
      security: [{ OAuth2: [] }],
      responses: { '204': { description: 'Collaboration accepted' } },
    }),
    validator(
      'param',
      type({
        channelHandle: 'string',
        collaboratorId: type('string')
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
    '/api/v1/video-channels/:channelHandle/collaborators/:collaboratorId/reject',
    describeRoute({
      tags: ['Video Channels'],
      summary: 'Reject a collaboration invitation',
      description: '**PeerTube >= 8.0**',
      operationId: 'rejectVideoChannelCollaborator',
      security: [{ OAuth2: [] }],
      responses: { '204': { description: 'Collaboration rejected' } },
    }),
    validator(
      'param',
      type({
        channelHandle: 'string',
        collaboratorId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/video-channels/:channelHandle/collaborators/:collaboratorId',
    describeRoute({
      tags: ['Video Channels'],
      summary: 'Remove a channel collaborator',
      description:
        '**PeerTube >= 8.0** Only the channel owner or the collaborator themselves can remove a collaborator from a channel',
      operationId: 'removeVideoChannelCollaborator',
      security: [{ OAuth2: [] }],
      responses: { '204': { description: 'successful operation' } },
    }),
    validator(
      'param',
      type({
        channelHandle: 'string',
        collaboratorId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
